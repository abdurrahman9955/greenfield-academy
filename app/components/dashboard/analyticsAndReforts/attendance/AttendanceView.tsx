'use client';
import { useEffect, useState, useMemo } from 'react';
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import { Card } from '../../locationsAndSubjects/Card';
import { Select } from '../../locationsAndSubjects/Select';
import { Button } from '../../locationsAndSubjects/Button';
import { useTheme } from '@/app/context/ThemeContext';
import { CheckCircle2, XCircle, Clock, Plus } from 'lucide-react';
import {fetchStudents, createAttendanceRegister } from './Attendance.api';

const classOptions: Record<string, string[]> = {
  Nursery: ['Nursery 1', 'Nursery 2'],
  Primary: [
    'Primary 1', 'Primary 2', 'Primary 3',
    'Primary 4', 'Primary 5', 'Primary 6'
  ],
  Secondary: [
    'JSS 1', 'JSS 2', 'JSS 3',
    'SS 1', 'SS 2', 'SS 3'
  ]
};

export const AttendanceView = () => {
  const { theme } = useTheme();
  const [students, setStudents] = useState<any[]>([]);
  
  const [mode, setMode] = useState<'Group' | 'Individual'>('Individual');
  const [type, setType] = useState<'Exam' | 'Test'>('Exam');


   useEffect(() => {
    fetchStudents().then((data: any) => setStudents(data));
  }, []);

  const [branch, setBranch] = useState('All');
  const [level, setLevel] = useState('Primary');
  const [classLevel, setClassLevel] = useState('Primary 1');
  const [className, setClassName] = useState('A');

  const [weekDates, setWeekDates] = useState<string[]>([]);
  const [records, setRecords] = useState<any>({});

  useEffect(() => {
    const today = new Date();
    const monday = new Date(today.setDate(today.getDate() - today.getDay() + 1));

    const days = Array.from({ length: 5 }).map((_, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      return d.toISOString();
    });

    setWeekDates(days);
  }, []);

  const filteredStudents = useMemo(() => {
  const base = students.filter((s) => {
    const current = s.academicHistory?.[0];
    if (!current) return false;

    return (
      (branch === 'All' || current.branchName === branch) &&
      current.level === level
    );
  });

  return base.slice(0, 10);
}, [students, branch, level]);

  useEffect(() => {
    if (!filteredStudents.length || !weekDates.length) return;

    const initial: any = {};

    filteredStudents.forEach((student: any) => {
      weekDates.forEach((date) => {
        const key = `${student.studentId}_${date}`;
        initial[key] = 'Late';
      });
    });

    setRecords(initial);
  }, [filteredStudents, weekDates]);

  const toggleStatus = (studentId: string, date: string) => {
    const key = `${studentId}_${date}`;
    const current = records[key];

    const next =
      current === 'Present'
        ? 'Absent'
        : current === 'Absent'
        ? 'Late'
        : 'Present';

    setRecords({ ...records, [key]: next });
  };

  const handleSave = async () => {
    await createAttendanceRegister({
      branch,
      level,
      classLevel,
      className,
      weekDates,
      records
    } as any);

    alert('Attendance Saved');
  };

  return (
    <DashboardLayout>
      <DashboardContent
        title="Attendance Register"
        description="Digital classroom attendance system">

          
                   <div className={`grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6 p-4 rounded-xl border
                   ${theme === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-zinc-200'}`}>
                  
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

                             
                            <Select value={mode} onChange={(e:any)=>setType(e.target.value)} options={[
                              {label:'Select Month',value:'Month'},
                            ]}/>
                  
                  
                            <Select value={mode} onChange={(e:any)=>setMode(e.target.value)} options={[
                              {label:'Select Day',value:'Day'},
                             
                            ]}/>
          
                            <Select value={mode} onChange={(e:any)=>setMode(e.target.value)} options={[
                              {label:'Select Date',value:'Date'},
                             
                            ]}/>
                
                  
                  </div>
          

        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6 p-4 rounded-xl border
          ${theme === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-zinc-200'}`}>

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
            (classOptions[level as keyof typeof classOptions] || []).map((c) => ({
              label: c,
              value: c
            }))
          }/>

          <Select value={className} onChange={(e:any)=>setClassName(e.target.value)} options={[
            {label:'A',value:'A'},
            {label:'B',value:'B'},
            {label:'C',value:'C'}
          ]}/>

           <button className={`flex flex-row justify-center max-lg:h-10  items-center text-sm  shadow-sm border rounded-md 
            ${theme === 'dark' ? 'bg-zinc-900 border border-zinc-700'  : 'border border-zinc-200'}`}
            onClick={handleSave}><Plus /> <span className='ml-1'>Add Register</span></button>

        </div>

        {filteredStudents.length === 0 ? (
          <div className="text-center py-10 text-zinc-500">
            No students found for this class
          </div>
        ) : (

        <Card className="p-4">
          <div className="w-full overflow-x-auto">
            <table className="min-w-[900px] w-full border-collapse table-auto">

          <thead>
          
            <tr className="border-b">
               <th className="p-3 text-left whitespace-nowrap min-w-[180px]">
               Student
            </th>

            {weekDates.map((d) => (
              <th key={d}
              className="p-3 text-center text-xs whitespace-nowrap min-w-[120px]">
              {new Date(d).toLocaleDateString(undefined, {
                weekday: 'short',
                day: 'numeric',
                month: 'short'
              })}
               </th>
              ))}
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student: any) => (
               <tr key={student.studentId} className="border-b">

            <td className="p-3 font-medium whitespace-nowrap min-w-[180px]">
              {student.fullName}
            </td>

            {weekDates.map((date) => {
              const key = `${student.studentId}_${date}`;
              const value = records[key];

              return (
                <td
                  key={date}
                  className="p-3 text-center cursor-pointer whitespace-nowrap min-w-[120px] hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  onClick={() => toggleStatus(student.studentId, date)}
                >
                  {value === 'Present' && (
                    <CheckCircle2 className="text-emerald-500 mx-auto" />
                  )}
                  {value === 'Absent' && (
                    <XCircle className="text-red-500 mx-auto" />
                  )}
                  {value === 'Late' && (
                    <Clock className="text-yellow-500 mx-auto" />
                  )}

                  {!value && (
                    <div className="w-4 h-4 border border-zinc-400 rounded mx-auto opacity-40" />
                  )}
                </td>
                 );
                })}
               </tr>
               ))}
               </tbody>

              </table>
              </div>
              </Card>

           )}

      </DashboardContent>
    </DashboardLayout>
  );
};

