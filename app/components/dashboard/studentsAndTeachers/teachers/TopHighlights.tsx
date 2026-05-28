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




// import { Card } from "../../locationsAndSubjects/Card";

// export const TeacherHighlights = ({ teachers, level }: any) => {
//   const filtered = teachers.filter((t: any) => t.level === level);

//   const principal =
//     level === 'Primary'
//       ? filtered.find((t: any) => t.role === 'Head Master')
//       : filtered.find((t: any) => t.role === 'Principal');

//   const assistant =
//     level === 'Primary'
//       ? filtered.find((t: any) => t.role === 'Assistant Head Master')
//       : filtered.find((t: any) => t.role === 'Vice Principal');

//   const senior = filtered.find((t: any) => t.role === 'Senior Master');

//   const data = [
//     { title: 'Head', person: principal },
//     { title: 'Deputy', person: assistant },
//     { title: 'Senior Master', person: senior }
//   ];

//   return (
//     <div className="grid md:grid-cols-3 gap-4">
//       {data.map((item, i) => (
//         <Card key={i} className="p-4 text-center">
//           <p className="text-sm text-zinc-500">{item.title}</p>
//           <h3 className="font-semibold text-lg">
//             {item.person?.fullName || '—'}
//           </h3>
//          <p className="text-xs text-zinc-400">{item.person?.subject}</p>
//         </Card>
//       ))}
//     </div>
//   );
// };



// 'use client';
// import { useTheme } from '@/app/context/ThemeContext';
// import { Trophy, Star, Crown, UserCircle } from 'lucide-react';

// export const TopHighlights = ({ students, level }: any) => {
//   const { theme } = useTheme();

//   const filtered = students.filter((s: any) => s.academicHistory.at(-1).level === level);

//   if (!filtered.length) return null;

//   const head = filtered[0];
//   const deputy = filtered[1];
//   const best = filtered.sort((a: any, b: any) => parseInt(a.academicHistory.at(-1).classPosition) - parseInt(b.academicHistory.at(-1).classPosition))[0];

//   const Card = ({ title, icon, icon2, student }: any) => (
//     <div className={`p-4 rounded-xl border flex items-center gap-4
//       ${theme === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-zinc-200'}`}>
//       {icon}
//       {icon2}
//       <div>
//         <p className="text-xs text-zinc-400">{title}</p>
//         <h4 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-zinc-800'}`}>
//           {student?.fullName}
//         </h4>
//       </div>

//     </div>
//   );

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

//       <Card title="Head Student" 
//       icon={<UserCircle className="text-yellow-500 h-20 w-20"/>}
//       icon2={<Crown className="text-yellow-500 h-10 w-10"/>} 
//       student={head} />

//       <Card title="Deputy Head" 
//       icon={<UserCircle className="text-blue-500 h-20 w-20"/>} 
//       icon2={<Star className="text-blue-500 h-10 w-10"/>} 
//       student={deputy} />

//       <Card title="Best Student" 
//       icon={<UserCircle className="text-emerald-500 h-20 w-20"/>} 
//       icon2={<Trophy className="text-emerald-500 h-10 w-10"/>} 
//       student={best} />

//     </div>
//   );
// };