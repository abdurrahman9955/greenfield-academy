'use client';

import { useEffect, useState, useMemo } from 'react';
import {
  Calendar, Clock, BookOpen, User, MapPin, AlertTriangle,
  Plus
} from 'lucide-react';

import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';

import { fetchTimetable, createTimetable } from './Timetable.api';
import { TimetableEntry } from './Timetable.types';

import { Select } from '../../locationsAndSubjects/Select';
import { Card } from '../../locationsAndSubjects/Card';
import { Input } from '../../locationsAndSubjects/Input';
import { Button } from '../../locationsAndSubjects/Button';

//import { Countdown } from './Countdown';
import { useTheme } from '@/app/context/ThemeContext';

const classOptions = {
  Nursery: ['Nursery 1','Nursery 2'],
  Primary: ['Primary 1','Primary 2','Primary 3','Primary 4','Primary 5','Primary 6'],
  Secondary: ['JSS 1','JSS 2','JSS 3','SS 1','SS 2','SS 3']
};

const classNames = ['A','B','C'];

export const TimetableView = () => {
  const { theme } = useTheme();

  const [mode, setMode] = useState<'Group' | 'Individual'>('Individual');
  const [type, setType] = useState<'Exam' | 'Test'>('Exam');

  const [data, setData] = useState<TimetableEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);

  //const [dragItem, setDragItem] = useState<any>(null);

  const [branch, setBranch] = useState('All');
  const [level, setLevel] = useState('All');
  const [classLevel, setClassLevel] = useState('All');
  const [className, setClassName] = useState('All');
  const [day, setDay] = useState('All');

  const [form, setForm] = useState<any>({});

  useEffect(() => {
    fetchTimetable().then(res => {
      setData(res);
      setLoading(false);
    });
  }, []);

  // ✅ FILTER ENGINE
  const filtered = useMemo(() => {
    return data.filter(t => (
      (branch === 'All' || t.branch === branch) &&
      (level === 'All' || t.level === level) &&
      (classLevel === 'All' || t.classLevel === classLevel) &&
      (className === 'All' || t.className === className) &&
      (day === 'All' || t.day === day)
    ));
  }, [data, branch, level, classLevel, className, day]);

  // ✅ CONFLICT DETECTION
  const hasConflict = (entry: TimetableEntry) => {
    return data.some(e =>
      e.teacher === entry.teacher &&
      e.day === entry.day &&
      e.startTime === entry.startTime &&
      e.id !== entry.id
    );
  };

  // ✅ CREATE
  const handleCreate = async () => {
    const newEntry: TimetableEntry = {
      ...form,
      id: Math.random().toString(),
      date: new Date().toISOString()
    };

    if (hasConflict(newEntry)) {
      alert('Teacher already assigned at this time!');
      return;
    }

    await createTimetable(newEntry);
    setData(prev => [...prev, newEntry]);
    setShowModal(false);
  };

  return (
    <DashboardLayout>
      <DashboardContent
        title="Timetable System"
        description="Advanced scheduling with real-time tracking.">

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
        
        
                  <Select value={mode} onChange={(e:any)=>setMode(e.target.value)} options={[
                    {label:'Select Date',value:'Date'},
                   
                  ]}/>

                  <Select value={mode} onChange={(e:any)=>setMode(e.target.value)} options={[
                    {label:'Select Time',value:'Time'},
                   
                  ]}/>
        
                  
                  <Select value={mode} onChange={(e:any)=>setType(e.target.value)} options={[
                    {label:'Select Subject',value:'Subject'},
                  ]}/>
        
        </div>

        {/* FILTERS */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6 p-4 rounded-xl border
          ${theme === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-zinc-200'}`}>

          <Select value={branch} onChange={(e:any)=>setBranch(e.target.value)} options={[
            {label:'All Branches',value:'All'},
            {label:'Kano',value:'Kano'},
            {label:'Kaduna',value:'Kaduna'},
            {label:'Abuja',value:'Abuja'}
          ]}/>

          <Select value={level} onChange={(e:any)=>{
            setLevel(e.target.value);
            setClassLevel('All');
          }} options={[
            {label:'All Levels',value:'All'},
            {label:'Nursery',value:'Nursery'},
            {label:'Primary',value:'Primary'},
            {label:'Secondary',value:'Secondary'}
          ]}/>

          <Select value={classLevel} onChange={(e:any)=>setClassLevel(e.target.value)}
            options={[
              {label:'All Classes',value:'All'},
              ...(classOptions[level as keyof typeof classOptions] || []).map(c=>({label:c,value:c}))
            ]}
          />

          {/* <Select value={className} onChange={(e:any)=>setClassName(e.target.value)}
            options={[
              {label:'All Names',value:'All'},
              ...classNames.map(n=>({label:n,value:n}))
            ]}
          /> */}

          <Select value={day} onChange={(e:any)=>setDay(e.target.value)} options={[
            {label:'All Days',value:'All'},
            {label:'Monday',value:'Monday'},
            {label:'Tuesday',value:'Tuesday'},
            {label:'Wednesday',value:'Wednesday'},
            {label:'Thursday',value:'Thursday'},
            {label:'Friday',value:'Friday'}
          ]}/>

          <button className={`flex flex-row justify-center max-lg:h-10 shadow-sm items-center text-sm  border rounded-md
          ${theme === 'dark' ? 'bg-zinc-900 border border-zinc-700' : 'border border-zinc-200'}`}
           onClick={()=>setShowModal(true)}><Plus /> <span className='ml-1'>Add New</span></button>
        </div>

        {/* GRID */}
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {filtered.map(item => {
              const conflict = hasConflict(item);

              return (
                <Card
                  key={item.id}
                  className="p-5 space-y-4 hover:shadow-xl transition-all">

                  <div className="flex justify-between">
                    <h3 className="font-semibold flex items-center gap-2">
                      <BookOpen size={18}/> {item.subject}
                    </h3>

                    {conflict && <AlertTriangle className="text-red-500"/>}
                  </div>

                  <div className="text-sm text-zinc-400 flex items-center gap-2">
                    <User size={14}/> {item.teacher}
                  </div>

                  <div className="text-sm flex items-center gap-2">
                    <MapPin size={14}/> {item.branch} • {item.classLevel}{item.className}
                  </div>

                  <div className="text-xs flex items-center gap-2">
                    <Calendar size={14}/> {item.day}
                  </div>

                  <div className="text-xs flex items-center gap-2">
                    <Clock size={14}/> {item.startTime} - {item.endTime} 
                  </div>

                  <div className="text-xs text-zinc-400">
                   Current Time:  {new Date(item.date).toLocaleString()}
                  </div>

                  {/* <Countdown time={item.date} /> */}

                </Card>
              );
            })}
          </div>
        )}

        {/* MODAL */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <Card className="p-6 w-full max-w-xl space-y-4">

              <h2 className="font-semibold text-lg">Create Timetable</h2>

              <Select onChange={(e:any)=>setForm({...form, level:e.target.value})}
                options={[
                  {label:'Nursery',value:'Nursery'},
                  {label:'Primary',value:'Primary'},
                  {label:'Secondary',value:'Secondary'}
                ]}
              />

              <Select onChange={(e:any)=>setForm({...form, classLevel:e.target.value})}
              // @ts-ignore
                options={(classOptions[form.level] || []).map((c:any)=>({label:c,value:c}))}
              />

              <Select onChange={(e:any)=>setForm({...form, className:e.target.value})}
                options={classNames.map(n=>({label:n,value:n}))}
              />

              <Input placeholder="Subject" onChange={(e:any)=>setForm({...form, subject:e.target.value})}/>
              <Input placeholder="Teacher" onChange={(e:any)=>setForm({...form, teacher:e.target.value})}/>

              <Select onChange={(e:any)=>setForm({...form, day:e.target.value})}
                options={[
                  {label:'Monday',value:'Monday'},
                  {label:'Tuesday',value:'Tuesday'},
                  {label:'Wednesday',value:'Wednesday'},
                  {label:'Thursday',value:'Thursday'},
                  {label:'Friday',value:'Friday'}
                ]}
              />

              <Input type="time" onChange={(e:any)=>setForm({...form, startTime:e.target.value})}/>
              <Input type="time" onChange={(e:any)=>setForm({...form, endTime:e.target.value})}/>

              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={()=>setShowModal(false)}>Cancel</Button>
                <Button onClick={handleCreate}>Create</Button>
              </div>

            </Card>
          </div>
        )}

      </DashboardContent>
    </DashboardLayout>
  );
};

