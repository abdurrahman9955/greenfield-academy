'use client';
import { useState } from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import { KPISection } from './KPISection';
import { PerformanceCharts } from './PerformanceCharts';
import { usePerformanceData } from './usePerformanceData';

export const PerformanceView = () => {

  const { theme } = useTheme();
  const [tab, setTab] = useState<'marks' | 'attendance' | 'performance'>('performance');

  const {
    kpis,
    chartData
  } = usePerformanceData();

  return (
    <div className="space-y-6">

      <div className="flex gap-2 overflow-x-auto">

        {['marks', 'attendance', 'performance'].map(t => (
          <button
            key={t}
            onClick={() => setTab(t as any)}
            className={`px-4 py-2 rounded-xl border text-sm
              ${tab === t
                ? 'bg-emerald-600 text-white'
                : theme === 'dark'
                  ? 'border-zinc-700 text-zinc-300'
                  : 'border-zinc-300 text-zinc-700'
              }`}
          >
            {t.toUpperCase()}
          </button>
        ))}

      </div>

      <KPISection data={kpis} />

      <PerformanceCharts data={chartData} />

    </div>
  );
};

