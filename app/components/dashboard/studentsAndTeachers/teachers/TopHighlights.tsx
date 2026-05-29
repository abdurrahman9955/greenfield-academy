'use client';

import { useTheme } from '@/app/context/ThemeContext';
import { Crown, Star, Trophy, UserCircle } from 'lucide-react';

export const TeacherHighlights = ({ teachers, level }: any) => {
  const { theme } = useTheme();

  const filtered = teachers.filter((t: any) => t.level === level);

  if (!filtered.length) return null;

  // 🎯 ROLE MAPPING BASED ON LEVEL
  const head =
    level === 'Primary'
      ? filtered.find((t: any) => t.role === 'Headmaster')
      : filtered.find((t: any) => t.role === 'Principal');

  const deputy =
    level === 'Primary'
      ? filtered.find((t: any) => t.role === 'Assistant Headmaster')
      : filtered.find((t: any) => t.role === 'Vice Principal');

  const senior = filtered.find((t: any) => t.role === 'Senior Master');

  // 🎯 REUSABLE CARD (SAME AS STUDENTS)
  const HighlightCard = ({ title, icon, icon2, teacher }: any) => (
    <div
      className={`p-4 rounded-xl border flex items-center gap-4
        ${theme === 'dark'
          ? 'bg-zinc-800 border-zinc-700'
          : 'bg-white border-zinc-200'}`}
    >
      {icon}
      {icon2}

      <div>
        <p className="text-xs text-zinc-400">{title}</p>

        <h4
          className={`font-semibold ${
            theme === 'dark' ? 'text-white' : 'text-zinc-800'
          }`}
        >
          {teacher?.fullName || '—'}
        </h4>

        {/* EXTRA CONTEXT (IMPORTANT DIFFERENCE FROM STUDENTS) */}
        <p className="text-xs text-zinc-400">
          {teacher?.qualifications || '—'}
        </p>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">

      <HighlightCard
        title={
          level === 'Primary' ? 'Headmaster' : 'Principal'
        }
        icon={<UserCircle className="text-yellow-500 h-20 w-20" />}
        icon2={<Crown className="text-yellow-500 h-10 w-10" />}
        teacher={head}
      />

      <HighlightCard
        title={
          level === 'Primary' ? 'Assistant Headmaster' : 'Vice Principal'
        }
        icon={<UserCircle className="text-blue-500 h-20 w-20" />}
        icon2={<Star className="text-blue-500 h-10 w-10" />}
        teacher={deputy}
      />

      <HighlightCard
        title="Senior Master"
        icon={<UserCircle className="text-emerald-500 h-20 w-20" />}
        icon2={<Trophy className="text-emerald-500 h-10 w-10" />}
        teacher={senior}
      />

    </div>
  );
};

