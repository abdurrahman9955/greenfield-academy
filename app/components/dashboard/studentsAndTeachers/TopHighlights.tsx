'use client';
import { useTheme } from '@/app/context/ThemeContext';
import { Trophy, Star, Crown, UserCircle } from 'lucide-react';

export const TopHighlights = ({ students, level }: any) => {
  const { theme } = useTheme();

  const filtered = students.filter((s: any) => s.academicHistory.at(-1).level === level);

  if (!filtered.length) return null;

  const head = filtered[0];
  const deputy = filtered[1];
  const best = filtered.sort((a: any, b: any) => parseInt(a.academicHistory.at(-1).classPosition) - parseInt(b.academicHistory.at(-1).classPosition))[0];

  const Card = ({ title, icon, icon2, student }: any) => (
    <div className={`p-4 rounded-xl border flex items-center gap-4
      ${theme === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-zinc-200'}`}>
      {icon}
      {icon2}
      <div>
        <p className="text-xs text-zinc-400">{title}</p>
        <h4 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-zinc-800'}`}>
          {student?.fullName}
        </h4>
      </div>

    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">

      <Card title="Head Student" 
      icon={<UserCircle className="text-yellow-500 h-20 w-20"/>}
      icon2={<Crown className="text-yellow-500 h-10 w-10"/>} 
      student={head} />

      <Card title="Deputy Head" 
      icon={<UserCircle className="text-blue-500 h-20 w-20"/>} 
      icon2={<Star className="text-blue-500 h-10 w-10"/>} 
      student={deputy} />

      <Card title="Best Student" 
      icon={<UserCircle className="text-emerald-500 h-20 w-20"/>} 
      icon2={<Trophy className="text-emerald-500 h-10 w-10"/>} 
      student={best} />

    </div>
  );
};