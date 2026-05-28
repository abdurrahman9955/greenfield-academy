'use client';
import { UserCircle, Pencil } from 'lucide-react';
import { useTheme } from '@/app/context/ThemeContext';
import { Badge } from '../locationsAndSubjects/Badge';
import { Button } from '../locationsAndSubjects/Button';

export const StudentCard = ({ student, onView }: any) => {
  const { theme } = useTheme();

  const current = student.academicHistory.at(-1);

  const age = new Date().getFullYear() - new Date(student.dateOfBirth).getFullYear();

  return (
    <div className={`p-5 rounded-xl border transition-all
      ${theme === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-zinc-200'}`}>

      <div className="flex items-center gap-4">
        <UserCircle className="w-14 h-14 text-zinc-400" />

        <div>
          <h3 className={`font-semibold text-lg ${theme === 'dark' ? 'text-white' : 'text-zinc-800'}`}>
            {student.fullName}
          </h3>
          <p className="text-sm text-zinc-500">Age: {age}</p>
        </div>
      </div>

      <div className="mt-4 space-y-1 text-sm">
        <p>{current.branchName} Branch</p>
        <p>{current.level}</p>
        <p>{current.classLevel} {current.className}</p>
        <p>Position: {current.classPosition}</p>
      </div>

      <div className="mt-3 flex justify-between items-center">
        <Badge variant={
          current.status === 'Active' ? 'success'
          : current.status === 'Completed' ? 'primary'
          : current.status === 'Left' ? 'danger'
          : 'default'
        }>
          {current.status}
        </Badge>

        <Button size="sm" onClick={onView}>
          View Details
        </Button>
      </div>
    </div>
  );
};