'use client';

import  { useEffect, useState, useMemo } from 'react';
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import { fetchStudentsData } from './students.api';
import { Student } from './types';
import { Input } from '../locationsAndSubjects/Input';
import { Select } from '../locationsAndSubjects/Select';
import { StudentCard } from './StudentCard';
import { StudentModal } from './StudentModal';
import { TopHighlights } from './TopHighlights';
import { useTheme } from '@/app/context/ThemeContext';

export const StudentsView = () => {
  const { theme } = useTheme();

  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('Secondary');
  const [branch, setBranch] = useState('All');
  const [classLevel, setClassLevel] = useState('All');
  const [status, setStatus] = useState('All');

  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const classOptions = {
    Nursery: ['Nursery 1', 'Nursery 2'],
    Primary: ['Primary 1','Primary 2','Primary 3','Primary 4','Primary 5','Primary 6'],
    Secondary: ['JSS 1','JSS 2','JSS 3','SS 1','SS 2','SS 3']
  };

  // 🔌 FETCH DATA
  useEffect(() => {
    fetchStudentsData().then(data => {
      setStudents(data);
      setLoading(false);
    });
  }, []);

  // 🔥 FILTER ENGINE
  const filtered = useMemo(() => {
    return students.filter(s => {
      const current = s.academicHistory.at(-1);
      if (!current) return false;

      const matchesSearch =
        s.fullName.toLowerCase().includes(search.toLowerCase()) ||
        s.studentId.toLowerCase().includes(search.toLowerCase()) ||
        s.parentId.toLowerCase().includes(search.toLowerCase());

      const matchesLevel = level === 'All' || current.level === level;
      const matchesBranch = branch === 'All' || current.branchName === branch;
      const matchesClass = classLevel === 'All' || current.classLevel === classLevel;
      const matchesStatus = status === 'All' || current.status === status;

      return matchesSearch && matchesLevel && matchesBranch && matchesClass && matchesStatus;
    });
  }, [students, search, level, branch, classLevel, status]);

  const showHighlights =
    !search &&
    branch === 'All' &&
    classLevel === 'All' &&
    status === 'All';

  return (
    <DashboardLayout>
      <DashboardContent
        title="Students Management"
        description="All students across branches and academic levels."
      >

       

        {/* 🔍 FILTER PANEL */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5  gap-4 mb-6 p-4 rounded-xl border
          ${theme === 'dark'
            ? 'bg-zinc-800 border-zinc-700'
            : 'bg-white border-zinc-200'}`}
        >

          <Input
            placeholder="Search by name or id..."
            value={search}
            onChange={(e: any) => setSearch(e.target.value)}
          />

          <Select
            value={level}
            onChange={(e: any) => {
              setLevel(e.target.value);
              setClassLevel('All'); // reset class when level changes
            }}
            options={[
              { label: 'All Levels', value: 'All' },
              { label: 'Nursery', value: 'Nursery' },
              { label: 'Primary', value: 'Primary' },
              { label: 'Secondary', value: 'Secondary' }
            ]}
          />

          <Select
            value={branch}
            onChange={(e: any) => setBranch(e.target.value)}
            options={[
              { label: 'All Branches', value: 'All' },
              { label: 'Kano', value: 'Kano' },
              { label: 'Kaduna', value: 'Kaduna' },
              { label: 'Abuja', value: 'Abuja' }
            ]}
          />

          <Select
            value={classLevel}
            onChange={(e: any) => setClassLevel(e.target.value)}
            options={[
              { label: 'All Classes', value: 'All' },
              ...(level !== 'All'
                ? classOptions[level as keyof typeof classOptions]?.map(c => ({
                    label: c,
                    value: c
                  })) || []
                : [])
            ]}
          />

          <Select
            value={status}
            onChange={(e: any) => setStatus(e.target.value)}
            options={[
              { label: 'All Status', value: 'All' },
              { label: 'Active', value: 'Active' },
              { label: 'Completed', value: 'Completed' },
              { label: 'Left', value: 'Left' },
              { label: 'Graduated', value: 'Graduated' }
            ]}
          />

        </div>

         {/* 🏆 TOP HIGHLIGHTS */}
        {showHighlights && (
          <div className="mb-6">
            <TopHighlights students={students} level={level} />
          </div>
        )}

        {/* 📊 CONTENT */}
        {loading ? (
          <div className="text-center py-10">
            <p className={theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}>
              Loading students...
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-10">
            <p className={theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}>
              No students found.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(student => (
              <StudentCard
                key={student.studentId}
                student={student}
                onView={() => {
                  setSelectedStudent(student);
                  setIsModalOpen(true);
                }}
              />
            ))}
          </div>
        )}

        <StudentModal
          student={selectedStudent}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />

      </DashboardContent>
    </DashboardLayout>
  );
};