'use client';

import { ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { useTheme } from '@/app/context/ThemeContext';

type KPIProps = {
  title: string;
  value: string;
  delta: number;
  subtitle?: string;
  icon: React.ReactNode;
};

export const KPISection = ({ data }: { data?: KPIProps[] }) => {
  if (!data || data.length === 0) {
    return (
      <div className="text-sm text-zinc-500">
        No KPI data available
      </div>
    );
  }

  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {data.map((kpi, i) => (
        <KPICard key={i} {...kpi} />
      ))}
    </div>
  );
};

const KPICard = ({ title, value, delta, subtitle, icon }: KPIProps) => {
  const { theme } = useTheme();

  const deltaType =
    delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';

  const deltaColor =
    deltaType === 'up'
      ? 'text-emerald-600'
      : deltaType === 'down'
      ? 'text-red-500'
      : 'text-zinc-500';

  return (
    <div
      className={`min-w-[260px] w-full p-4 rounded-2xl border shadow-sm
      ${theme === 'dark'
        ? 'bg-zinc-900 border-zinc-700 text-zinc-200'
        : 'bg-white border-zinc-200 text-zinc-800'
      }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm">{title}</p>
          <h3 className="text-2xl font-bold mt-1">{value}</h3>

          <div className={`flex items-center gap-1 mt-1 text-sm ${deltaColor}`}>
            {deltaType === 'up' && <ArrowUpRight size={16} />}
            {deltaType === 'down' && <ArrowDownRight size={16} />}
            {deltaType === 'flat' && <Activity size={16} />}
            {Math.abs(delta)}%
          </div>

          {subtitle && (
            <p className="text-xs mt-1 text-zinc-400">{subtitle}</p>
          )}
        </div>

        <div className="p-2 rounded-md bg-zinc-100 dark:bg-zinc-800">
          {icon}
        </div>
      </div>
    </div>
  );
};