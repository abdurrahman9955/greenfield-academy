'use client';
import {
  Trophy,
  Activity,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Medal,
  Target
} from 'lucide-react';
import { useTheme } from '@/app/context/ThemeContext';

export const KPIGrid = ({ data }: any) => {
  const { theme } = useTheme();

  const getPerformanceStatus = (val: number) => {
    if (val > 5) return { label: 'Excellent Growth', color: 'text-emerald-600' };
    if (val > 0) return { label: 'Improving', color: 'text-blue-600' };
    if (val === 0) return { label: 'Stable', color: 'text-zinc-500' };
    return { label: 'Declining', color: 'text-red-500' };
  };

  const performanceStatus = getPerformanceStatus(data.performance);

  const cards = [
    {
      title: 'Class Position',
      value: `#${data.position}`,
      mainIcon: <Trophy className="w-6 h-6 text-yellow-500" />,
      subIcon: <Medal className="w-4 h-4" />,
      insights: [
        `Overall Grade: ${data.grade}`,
        `Top ${Math.ceil((data.position / 30) * 100)}% of class`
      ],
      footer: 'Rank based on cumulative academic performance',
      trend: null
    },
    {
      title: 'Attendance Rate',
      value: `${data.attendance}%`,
      mainIcon: <Activity className="w-6 h-6 text-emerald-500" />,
      subIcon: <Target className="w-4 h-4" />,
      insights: [
        data.attendance > 90 ? 'Excellent consistency' : 'Needs improvement',
        'Based on weekly attendance logs'
      ],
      footer: 'Attendance directly impacts performance',
      trend: null
    },
    {
      title: 'Performance Trend',
      value: `${data.performance > 0 ? '+' : ''}${data.performance}%`,
      mainIcon:
        data.performance > 0 ? (
          <TrendingUp className="w-6 h-6 text-green-500" />
        ) : (
          <TrendingDown className="w-6 h-6 text-red-500" />
        ),
      subIcon:
        data.performance > 0 ? (
          <ArrowUpRight className="w-4 h-4 text-green-500" />
        ) : (
          <ArrowDownRight className="w-4 h-4 text-red-500" />
        ),
      insights: [
        performanceStatus.label,
        'Compared to previous term results'
      ],
      footer: 'Calculated from exam + test improvement',
      trend: data.performance
    }
  ];

  return (
    <div className="grid md:grid-cols-3 sm:gap-4 gap-2.5">
      {cards.map((card, i) => (
        <div
          key={i}
          className={`relative p-6 rounded-2xl border transition-all duration-300
          hover:shadow-lg hover:-translate-y-1
          ${theme === 'dark'
            ? 'bg-zinc-800 border-zinc-700 text-zinc-200'
            : 'bg-white border-zinc-200 text-zinc-800'}`}>
         
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className={`text-sm  ${theme === 'dark'  ? 'text-white' : 'text-black'} `}>{card.title}</p>
              <h2 className="text-3xl font-bold mt-1 tracking-tight">
                {card.value}
              </h2>
            </div>

            <div className="flex flex-col items-end gap-2">
              <div className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 shadow-inner">
                {card.mainIcon}
              </div>
              <div className="text-zinc-400">
                {card.subIcon}
              </div>
            </div>
          </div>

          <div className="space-y-1 mb-4">
            {card.insights.map((text, idx) => (
              <p key={idx} className={`text-sm   ${theme === 'dark'  ? 'text-white' : 'text-black'}`}>
                • {text}
              </p>
            ))}
          </div>

          <div className=" pt-3 border-t border-zinc-200 dark:border-zinc-700">
            <p className={`text-xs ${theme === 'dark'  ? 'text-white' : 'text-black'}`}>
              {card.footer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
