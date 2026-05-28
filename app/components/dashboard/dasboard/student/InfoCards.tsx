'use client';
import { Building2, GraduationCap, Users, MapPin, UserCheck, CalendarDays, Layers} from 'lucide-react';
import { useTheme } from '@/app/context/ThemeContext';

export const InfoCards = ({ data }: any) => {
  const { theme } = useTheme();

  const baseCard = theme === 'dark' ? 'bg-zinc-800 border-zinc-700 text-zinc-200' : 'bg-white border-zinc-200 text-zinc-800';

  const mutedText = theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500';

  const cards = [
    {
      title: 'Branch Overview',
      icon: <Building2 className="text-blue-500" />,
      accent: '',
      items: [
        { label: 'Branch Name', value: data.branch.name, icon: <Layers size={14}/> },
        { label: 'State', value: data.branch.state, icon: <MapPin size={14}/> },
        { label: 'Area', value: data.branch.area, icon: <MapPin size={14}/> },
        { label: 'Branch Head', value: data.branch.head, icon: <UserCheck size={14}/> }
      ]
    },
    {
      title: 'Academy Structure',
      icon: <GraduationCap className="text-purple-500" />,
      accent: '',
      items: [
        { label: 'Level', value: data.academy.level, icon: <Layers size={14}/> },
        { label: 'Focus', value: data.academy.focus, icon: <Layers size={14}/> },
        { label: 'Head of Academy', value: data.academy.head, icon: <UserCheck size={14}/> },
        { label: 'Class Level', value: data.academy.classLevel, icon: <Layers size={14}/> }
      ]
    },
    {
      title: 'Class Information',
      icon: <Users className="text-emerald-500" />,
      accent: '',
      items: [
        { label: 'Class Name', value: data.class.name, icon: <Layers size={14}/> },
        { label: 'Class Teacher', value: data.class.teacher, icon: <UserCheck size={14}/> },
        { label: 'Enrolled At', value: data.class.enrolledAt, icon: <CalendarDays size={14}/> },
        { label: 'Completion Date', value: data.class.finishAt, icon: <CalendarDays size={14}/> }
      ]
    }
  ];

  return (
    <div className="grid md:grid-cols-3 sm:gap-4 gap-2.5  -mt-3 sm:-mt-2">

      {cards.map((card, i) => (
        <div
          key={i}
          className={`relative p-6 rounded-2xl border shadow-sm overflow-hidden
          ${baseCard}`}
        >
          {/* subtle gradient accent */}
          <div className={`absolute inset-0 bg-gradient-to-br ${card.accent} pointer-events-none`} />

          {/* HEADER */}
          <div className="relative flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800">
                {card.icon}
              </div>
              <h3 className="font-semibold text-lg tracking-tight">
                {card.title}
              </h3>
            </div>

            <span className={`text-xs px-2 py-1 rounded-full ${theme === 'dark'  ? 'bg-zinc-100 border-zinc-700 text-black' 
              : 'bg-zinc-800 border-zinc-200  text-white'}`}>
              Info
            </span>
          </div>

          {/* CONTENT */}
          <div className="relative space-y-3">
            {card.items.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 group"
              >
                {/* bullet icon */}
                <div className="mt-[3px] text-zinc-400 group-hover:text-primary transition">
                  {item.icon}
                </div>

                <div className="flex flex-col">
                  <span className={`text-xs ${mutedText}`}>
                    {item.label}
                  </span>
                  <span className="text-sm font-medium">
                    {item.value}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* FOOTER subtle */}
          <div className={`mt-5 pt-4 border-t border-zinc-200 dark:border-zinc-700 text-xs 
            ${theme === 'dark'  ? 'text-white' : 'text-black'}`}>
            Updated recently
          </div>
        </div>
      ))}

    </div>
  );
};
