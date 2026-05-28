'use client';

import { useMemo } from 'react';

export const usePerformanceData = () => {

  const performanceSeries = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => {
      const totalScore = Math.floor(Math.random() * 200) + 700; 
      const previous = totalScore - (Math.random() * 80 - 40);

      const position = Math.floor(Math.random() * 30) + 1;

      return {
        name: `Term ${i + 1}`,

        total: totalScore,
        position: position * 10,

        previousTotal: previous,
        growth: totalScore - previous,

        exam: Math.floor(totalScore * 0.7),
        test: Math.floor(totalScore * 0.3)
      };
    });
  }, []);

  const latest = performanceSeries[performanceSeries.length - 1];

  const avg =
    performanceSeries.reduce((a, b) => a + b.total, 0) /
    performanceSeries.length;

  const growth =
    latest.total - performanceSeries[0].total;

  const kpis = [
    {
      title: 'Current Score',
      value: `${latest.total}/900`,
      delta: latest.growth,
      subtitle: 'Latest term performance',
      icon: '📊'
    },
    {
      title: 'Class Position',
      value: `#${Math.max(1, 30 - Math.floor(latest.total / 30))}`,
      delta: 0,
      subtitle: 'Rank in class',
      icon: '🏆'
    },
    {
      title: 'Overall Growth',
      value: `${growth > 0 ? '+' : ''}${growth}`,
      delta: growth,
      subtitle: 'From term 1 → latest',
      icon: '📈'
    }
  ];

  const chartData = performanceSeries.map(d => ({
    name: d.name,
    revenue: d.total,
    spending: d.position,
    profits: d.growth
  }));

  return {
    performanceSeries,
    kpis,
    chartData
  };
};