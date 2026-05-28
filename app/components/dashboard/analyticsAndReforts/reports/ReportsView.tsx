'use client';
import { useState, useMemo, useEffect } from 'react';
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import { Card } from '../../locationsAndSubjects/Card';
import { Select } from '../../locationsAndSubjects/Select';
import { Input } from '../../locationsAndSubjects/Input';
import { useTheme } from '@/app/context/ThemeContext';

const subjects = [
  'Mathematics','English','Biology','Chemistry','Physics',
  'Computer','Economics','Government','Civic','Islamic Studies'
];

const getGrade = (score: number) => {
  if (score >= 75) return 'A';
  if (score >= 65) return 'B';
  if (score >= 50) return 'C';
  if (score >= 40) return 'D';
  return 'F';
};

const getRemark = (score: number) => {
  if (score >= 75) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 50) return 'Average';
  if (score >= 40) return 'Poor';
  return 'Fail';
};

const generateStudents = () => {
  return Array.from({ length: 30 }).map((_, i) => ({
    id: `STD-${i + 1}`,
    name: `Student ${i + 1}`,
    scores: subjects.map(sub => ({
      subject: sub,
      score: Math.floor(Math.random() * 100)
    }))
  }));
};

const getColor = (score: number) => {
  if (score >= 75) return 'text-emerald-500';
  if (score >= 65) return 'text-blue-500';
  if (score >= 50) return 'text-yellow-500';
  if (score >= 40) return 'text-orange-500';
  return 'text-red-500';
};

export const ReportsView = () => {
  const { theme } = useTheme();

  const [mode, setMode] = useState<'Group' | 'Individual'>('Individual');
  const [type, setType] = useState<'Exam' | 'Test'>('Exam');
  const [branch, setBranch] = useState('All');
  const [level, setLevel] = useState('Primary');
  const [classLevel, setClassLevel] = useState('Primary 1');
  const [className, setClassName] = useState('A');
  const [subject, setSubject] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const students = useMemo(() => generateStudents(), []);

  useEffect(() => {
  const savedId = localStorage.getItem('selectedStudentId');

  if (savedId) {
    const found = students.find(s => s.id === savedId);
    if (found) setSelectedStudent(found);
  } else {
    setSelectedStudent(students[0]); // fallback
  }
}, [students]);

const randomPosition = useMemo(() => Math.floor(Math.random() * 30) + 1, []);

  const classLevels = useMemo(() => {
    if (level === 'Nursery') return ['Nursery 1', 'Nursery 2'];
    if (level === 'Primary') return ['Primary 1','Primary 2','Primary 3','Primary 4','Primary 5','Primary 6'];
    return ['JSS 1','JSS 2','JSS 3','SS 1','SS 2','SS 3'];
  }, [level]);

  const filtered = useMemo(() => {
    return students.filter(s =>
      s.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [students, search]);

  const groupData = filtered.map((s, i) => {
    const total = s.scores.reduce((a, b) => a + b.score, 0);
    const percentage = total / s.scores.length;

    return {
      index: i + 1,
      name: s.name,
      score: total,
      percentage: percentage.toFixed(1),
      grade: getGrade(percentage),
      remark: getRemark(percentage)
    };
  });

  const individualData = selectedStudent?.scores.map((s: any, i: number) => ({
    index: i + 1,
    subject: s.subject,
    score: s.score,
    percentage: s.score,
    grade: getGrade(s.score),
    remark: getRemark(s.score)
  }));

  const totalScore = selectedStudent?.scores.reduce((a:any,b:any)=>a+b.score,0);
  const avg = totalScore ? totalScore / subjects.length : 0;

  return (
    <DashboardLayout>
      <DashboardContent
        title="Results & Reports"
        description="Comprehensive academic reporting system">

        <div className={`grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6 p-4 rounded-xl border
          ${theme === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-zinc-200'}`}>

          {/* <Input placeholder="Search Student..." value={search} onChange={(e:any)=>setSearch(e.target.value)} /> */}



         {/* <div className='grid grid-cols-1 lg:grid-cols-5 gap-4'> */}

            <Select value={mode} onChange={(e:any)=>setMode(e.target.value)} options={[
            {label:'2026',value:'2026'},
            {label:'2025',value:'2025'},
            {label:'2024',value:'2024'},
            {label:'2023',value:'2023'},
            {label:'2022',value:'2022'},
            {label:'2021',value:'2021'},
            {label:'2020',value:'2020'},
            {label:'2019',value:'2019'},
            {label:'2018',value:'2018'},
            {label:'2017',value:'2017'}
          ]}/>

          
          <Select value={mode} onChange={(e:any)=>setType(e.target.value)} options={[
            {label:'First Term',value:'1'},
            {label:'Second Term',value:'2'},
            {label:'Third Term',value:'3'}
          ]}/>

          {/* ss */}

          <Select value={subject} 
            onChange={(e:any)=>setSubject(e.target.value)} options={[
            {label:'All Subjects',value:'All'},
            ...subjects.map(s=>({label:s,value:s}))
          ]}/>

          <Select value={mode} onChange={(e:any)=>setMode(e.target.value)} options={[
            {label:'Group Report',value:'Group'},
            {label:'Individual Report',value:'Individual'}
          ]}/>

          
          <Select value={mode} onChange={(e:any)=>setType(e.target.value)} options={[
            {label:'Exam Result',value:'Exam'},
            {label:'Test Result',value:'Test'}
          ]}/>

          {/* </div> */}
         

        </div>

        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6 p-4 rounded-xl border
          ${theme === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-zinc-200'}`}>

          {/* <Select value={mode} onChange={(e:any)=>setMode(e.target.value)} options={[
            {label:'Group Report',value:'Group'},
            {label:'Individual Report',value:'Individual'}
          ]}/> */}

          <Select value={branch} onChange={(e:any)=>setBranch(e.target.value)} options={[
            {label:'All Branches',value:'All'},
            {label:'Kano',value:'Kano'},
            {label:'Kaduna',value:'Kaduna'},
            {label:'Abuja',value:'Abuja'}
          ]}/>

          <Select value={level} onChange={(e:any)=>setLevel(e.target.value)} options={[
            {label:'Nursery',value:'Nursery'},
            {label:'Primary',value:'Primary'},
            {label:'Secondary',value:'Secondary'}
          ]}/>

          <Select value={classLevel} onChange={(e:any)=>setClassLevel(e.target.value)} options={
            classLevels.map(c=>({label:c,value:c}))
          }/>

          <Select value={className} onChange={(e:any)=>setClassName(e.target.value)} options={[
            {label:'A',value:'A'},
            {label:'B',value:'B'},
            {label:'C',value:'C'}
          ]}/>

          
          <Select value={selectedStudent?.id || ''} onChange={(e: any) => {
          const found = students.find(s => s.id === e.target.value);
          setSelectedStudent(found); localStorage.setItem('selectedStudentId', found!.id); }}
          options={[ { label: 'Select Student', value: '' }, ...filtered.map(s => ({ label: s.name, value: s.id })) ]}/>


          {/* <Select value={subject} onChange={(e:any)=>setSubject(e.target.value)} options={[
            {label:'All Subjects',value:'All'},
            ...subjects.map(s=>({label:s,value:s}))
          ]}/> */}

          {/* <Input placeholder="Search Student..." value={search} onChange={(e:any)=>setSearch(e.target.value)} /> */}

        </div>

        {mode === 'Group' && (
          <Card className="p-4 overflow-x-auto">
            <table className="min-w-[900px] w-full">

              <thead>
                <tr className="border-b text-left">
                  <th className="p-3">#</th>
                  <th className="p-3">Student</th>
                  <th className="p-3">Total Score</th>
                  <th className="p-3">%</th>
                  <th className="p-3">Grade</th>
                  <th className="p-3">Remark</th>
                </tr>
              </thead>

              <tbody>
                {groupData.map((row) => (
                  <tr
                    key={row.index}
                    className="border-b hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer"
                    onClick={()=>setSelectedStudent(filtered[row.index-1])}
                  >
                    <td className="p-3">{row.index}</td>
                    <td className="p-3 font-medium">{row.name}</td>
                    {/* <td className="p-3">{row.score}</td>
                    <td className="p-3">{row.percentage}%</td>
                    <td className="p-3">{row.grade}</td>
                    <td className="p-3">{row.remark}</td> */}

                    
                    <td className={`p-3 font-semibold ${getColor(row.score)}`}>{row.score}</td>
                    <td className={`p-3 ${getColor(row.percentage as any)}`}>{row.percentage}%</td>
                    <td className={`p-3 font-bold ${getColor(row.score)}`}>{row.grade}</td>
                      
                    <td className={`p-3 font-medium ${ row.remark === 'Excellent' ? 'text-emerald-500' :
                    row.remark === 'Good' ? 'text-blue-500' : row.remark === 'Average' ? 'text-yellow-500' :
                    row.remark === 'Poor' ? 'text-orange-500' : 'text-red-500'}`}>{row.remark}</td>  

                  </tr>
                ))}
              </tbody>

            </table>
          </Card>
        )}

        {mode === 'Individual'  && (
          <Card className="p-4 space-y-4">

            {!selectedStudent ? (
            <div className="text-center py-10 text-zinc-500">Select a student to view report </div>
             ) : (
             <div>

              
            <h3 className="text-lg font-semibold">
              {selectedStudent.name} - Result Sheet
            </h3>

            <div className="overflow-x-auto">
              <table className="min-w-[800px] w-full">

                <thead>
                  <tr className="border-b text-left">
                    <th className="p-3">#</th>
                    <th className="p-3">Subject</th>
                    <th className="p-3">Score</th>
                    <th className="p-3">%</th>
                    <th className="p-3">Grade</th>
                    <th className="p-3">Remark</th>
                  </tr>
                </thead>

                <tbody>
                  {individualData?.map((row:any)=>(
                    <tr key={row.index} className="border-b">
                      <td className="p-3">{row.index}</td>
                      <td className="p-3">{row.subject}</td>
                      {/* <td className="p-3">{row.score}</td>
                      <td className="p-3">{row.percentage}%</td>
                      <td className="p-3">{row.grade}</td>
                      <td className="p-3">{row.remark}</td> */}
                      
                      <td className={`p-3 font-semibold ${getColor(row.score)}`}>{row.score}</td>
                      <td className={`p-3 ${getColor(row.percentage)}`}>{row.percentage}%</td>
                      <td className={`p-3 font-bold ${getColor(row.score)}`}>{row.grade}</td>
                      
                      <td className={`p-3 font-medium ${ row.remark === 'Excellent' ? 'text-emerald-500' :
                      row.remark === 'Good' ? 'text-blue-500' : row.remark === 'Average' ? 'text-yellow-500' :
                      row.remark === 'Poor' ? 'text-orange-500' : 'text-red-500'}`}>{row.remark}</td>  

                    </tr>
                  ))}
                </tbody>   

              </table>
            </div>

            <div className="grid md:grid-cols-4 gap-4 mt-4">

              <div className="p-4 text-center border rounded-xl">
                <p className={`text-sm `}>Total Score</p>
                <h3 className={`text-xl font-bold  ${getColor(totalScore)}`}>{totalScore}</h3>
              </div>

              <div className="p-4 text-center border rounded-xl">
                <p className={`text-sm `}>Average</p>
                <h3 className={`text-xl font-bold ${getColor(avg)}`}>{avg.toFixed(1)}%</h3>
              </div>

             <div className="p-4 text-center border rounded-xl">
                <p className={`text-sm `}>Overall Grade</p>
                <h3 className={`text-xl font-bold ${getColor(avg)}`}>{getGrade(avg)}</h3>
              </div>

             <div className="p-4 text-center border rounded-xl">
                <p className={`text-sm `}>Position In The Class</p>
                <h3 className={`text-xl font-bold text-green-600`}>#{randomPosition}</h3>
              </div>

            </div>

             </div>
            )}

          </Card>
        )}

      </DashboardContent>
    </DashboardLayout>
  );
};