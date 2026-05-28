'use client';
import { useEffect, useState, useMemo } from 'react';
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import { fetchTeachersData } from './MockApi';
import { Input } from '../../locationsAndSubjects/Input';
import { Select } from '../../locationsAndSubjects/Select';
import { TeacherCard } from './TeacherCard';
import { TeacherModal } from './TeacherModal';
import { TeacherHighlights } from './TopHighlights';
import { useTheme } from '@/app/context/ThemeContext';

export const TeachersView = () => {
  const { theme } = useTheme();

  const [teachers, setTeachers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('Secondary');
  const [branch, setBranch] = useState('All');
  const [status, setStatus] = useState('All');

  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchTeachersData().then(data => {
      setTeachers(data);
      setLoading(false);
    });
  }, []);

  const filtered = useMemo(() => {
    return teachers.filter(t => {

      const matchesSearch =
        t.fullName.toLowerCase().includes(search.toLowerCase()) ||
        t.teacherId.toLowerCase().includes(search.toLowerCase());

      const matchesLevel = level === 'All' || t.level === level;
      const matchesBranch = branch === 'All' || t.branch === branch;
      const matchesStatus = status === 'All' || t.status === status;

      return matchesSearch && matchesLevel && matchesBranch && matchesStatus;
    });
  }, [teachers, search, level, branch, status]);

  const showHighlights =
    !search && branch === 'All' && status === 'All';

  return (
    <DashboardLayout>
      <DashboardContent title="Teachers Management" description="Manage teachers across branches and levels.">

       
        {/* FILTERS */}
        <div className={`grid md:grid-cols-2 lg:md:grid-cols-4 gap-4 mb-6 p-4 rounded-xl border
          ${theme === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-zinc-200'}`}>

          <Input value={search} onChange={(e:any)=>setSearch(e.target.value)} placeholder="Search teachers..." />

          <Select value={level} onChange={(e:any)=>setLevel(e.target.value)} options={[
            {label:'All Levels',value:'All'},
            {label:'Nursery',value:'Nursery'},
            {label:'Primary',value:'Primary'},
            {label:'Secondary',value:'Secondary'}
          ]}/>

          <Select value={branch} onChange={(e:any)=>setBranch(e.target.value)} options={[
            {label:'All Branches',value:'All'},
            {label:'Kano',value:'Kano'},
            {label:'Kaduna',value:'Kaduna'},
            {label:'Abuja',value:'Abuja'}
          ]}/>

          <Select value={status} onChange={(e:any)=>setStatus(e.target.value)} options={[
            {label:'All Status',value:'All'},
            {label:'Active',value:'Active'},
            {label:'Dismissed',value:'Dismissed'},
            {label:'Resigned',value:'Resigned'},
            {label:'Retired',value:'Retired'}
          ]}/>

        </div>

        {showHighlights && (
          <div className="mb-6">
            <TeacherHighlights teachers={teachers} level={level} />
          </div>
        )}

        {/* LIST */}
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(t => (
              <TeacherCard
                key={t.teacherId}
                teacher={t}
                onView={() => {
                  setSelected(t);
                  setOpen(true);
                }}
              />
            ))}
          </div>
        )}

        {/* MODAL */}
        <TeacherModal
          teacher={selected}
          isOpen={open}
          onClose={() => setOpen(false)}
        />

      </DashboardContent>
    </DashboardLayout>
  );
};