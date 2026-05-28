'use client';
import {
  BookOpen,
  User,
  GraduationCap,
  Award,
  BadgeCheck
} from 'lucide-react';

import { useTheme } from '@/app/context/ThemeContext';

export const SubjectsGrid = ({ subjects }: any) => {
  const { theme } = useTheme();

  const baseCard =
    theme === 'dark'
      ? 'bg-zinc-800 border-zinc-700 text-zinc-200'
      : 'bg-white border-zinc-200 text-zinc-800';

  const muted = theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500';

  return (
    <div className="mt-0">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold tracking-tight">
          Subjects & Instructors
        </h3>

        <span className={`text-xs px-2 py-1 rounded-full 
          ${theme === 'dark'  ? 'bg-zinc-100 border-zinc-700 text-black' 
              : 'bg-zinc-800 border-zinc-200  text-white'}`}>
          {subjects.length} Subjects
        </span>
      </div>



      {/* GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-cols-4 sm:gap-4 gap-2.5">

        {subjects.map((s: any, i: number) => (
          <div
            key={i}
            className={`relative p-4 rounded-2xl border shadow-sm transition hover:shadow-md
            ${baseCard}`}
          >

            {/* HEADER */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="py-0 rounded-lg bg-zinc-100 dark:bg-zinc-800">
                  <BookOpen size={16} />
                </div>
                <p className="font-semibold text-sm">
                  {s.name}
                </p>
              </div>

              <BadgeCheck className="text-emerald-500" size={16} />
            </div>

            {/* TEACHER */}
            <div className="space-y-2">

              <div className="flex items-center gap-2 text-sm">
                <User size={14} className="text-blue-500" />
                <span className="font-medium">{s.teacher}</span>
              </div>

              <div className={`flex items-center gap-2 text-xs ${muted}`}>
                <GraduationCap size={14} className="text-purple-500" />
                <span>{s.qualification}</span>
              </div>

              <div className={`flex items-center gap-2 text-xs ${muted}`}>
                <Award size={14} className="text-amber-500" />
                <span>{s.specialization}</span>
              </div>

            </div>

            {/* FOOTER TAG */}
            <div className={`flex justify-between mt-3 pt-3 border-t border-zinc-200 dark:border-zinc-700 text-xs 
               ${theme === 'dark'  ? 'text-white' : 'text-black'}`}>
              <span>Assigned Instructor</span>  <span>{s.teacher}</span>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
};
