'use client';

import { useMemo, useState } from 'react';

const SUBJECTS = [
  'Mathematics','English','Biology','Chemistry','Physics',
  'Computer','Economics','Government','Civic','Islamic Studies',
  'Geography','Literature','Agriculture'
];

export const useMarksData = () => {

  // 🎯 FILTER STATES (THIS FIXES YOUR ERROR)
  const [level, setLevel] = useState('Primary');
  const [year, setYear] = useState('2026');
  const [term, setTerm] = useState('1');

  // 📊 MARKS DATA
  const marksData = useMemo(() => {
    return SUBJECTS.map((subject) => {
      const exam = Math.floor(Math.random() * 60) + 1;
      const test = Math.floor(Math.random() * 40) + 1;

      return {
        subject,
        exam,
        test,
        total: exam + test
      };
    });
  }, [level, year, term]); // 🔥 re-generate when filters change

  const totalScore = marksData.reduce((a, b) => a + b.total, 0);
  const avg = totalScore / marksData.length;

  const bestSubject = marksData.reduce((prev, curr) =>
    curr.total > prev.total ? curr : prev
  );

  const prevAvg = avg - (Math.random() * 10 - 5);
  const growth = ((avg - prevAvg) / prevAvg) * 100;

  // 📦 KPI FORMAT (FIXED TYPE)
  const kpis = [
    {
      title: 'Average Score',
      value: `${avg.toFixed(1)}%`,
      delta: Number(growth.toFixed(1)),
      subtitle: 'Compared to last term',
      icon: '📊'
    },
    {
      title: 'Best Subject',
      value: bestSubject.subject,
      delta: 0,
      subtitle: `${bestSubject.total}/100`,
      icon: '🏆'
    },
    {
      title: 'Total Marks',
      value: `${totalScore}`,
      delta: 0,
      subtitle: 'Across all subjects',
      icon: '📚'
    }
  ];

  // 📊 CHARTS
  const examData = marksData.map(m => ({
    name: m.subject,
    value: m.exam
  }));

  const testData = marksData.map(m => ({
    name: m.subject,
    value: m.test
  }));

  return {
    // filters
    level,
    setLevel,
    year,
    setYear,
    term,
    setTerm,

    // data
    kpis,
    examData,
    testData,
    marksData
  };
};