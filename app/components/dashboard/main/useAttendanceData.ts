'use client';

import { useMemo, useState } from 'react';

type RangeType = 'days' | 'weeks' | 'months';

export const useAttendanceData = () => {

  const [range, setRange] = useState<RangeType>('weeks');

  const baseSeries = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => ({
      name: `${range === 'days' ? 'Day' : range === 'weeks' ? 'Week' : 'Month'} ${i + 1}`,
      value: Math.floor(Math.random() * 30) + 60
    }));
  }, [range]);

  const avg =
    baseSeries.reduce((a, b) => a + b.value, 0) / baseSeries.length;

  const trend =
    baseSeries[baseSeries.length - 1].value -
    baseSeries[0].value;

  const max = Math.max(...baseSeries.map(d => d.value));
  const min = Math.min(...baseSeries.map(d => d.value));

  const kpis = [
    {
      title: 'Attendance Rate',
      value: `${avg.toFixed(1)}%`,
      delta: trend,
      subtitle: 'Average performance',
      icon: '📊'
    },
    {
      title: 'Peak Attendance',
      value: `${max}%`,
      delta: 0,
      subtitle: 'Highest recorded',
      icon: '🏆'
    },
    {
      title: 'Lowest Attendance',
      value: `${min}%`,
      delta: 0,
      subtitle: 'Needs attention',
      icon: '⚠️'
    }
  ];

  const chartData = baseSeries.map((d) => ({
    name: d.name,
    value: d.value
  }));

  return {
    range,
    setRange,
    kpis,
    chartData
  };
};

