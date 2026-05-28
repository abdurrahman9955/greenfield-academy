'use client';

import { useEffect, useState } from 'react';

export const useStudentData = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      await new Promise((res) => setTimeout(res, 800));

      const subjectsData = [
        {
          name: 'Mathematics',
          teacher: 'Malam Abdulrahman Sadiq',
          qualification: 'B.Sc Mathematics, M.Ed',
          specialization: 'Algebra & Statistics'
        },
        {
          name: 'English Language',
          teacher: 'Hajiya Zainab Musa',
          qualification: 'B.A English, PGDE',
          specialization: 'Grammar & Communication'
        },
        {
          name: 'Biology',
          teacher: 'Dr. Ibrahim Lawal',
          qualification: 'B.Sc Biology, M.Sc',
          specialization: 'Human Anatomy'
        },
        {
          name: 'Chemistry',
          teacher: 'Malam Sulaiman Abdullahi',
          qualification: 'B.Sc Chemistry',
          specialization: 'Organic Chemistry'
        },
        {
          name: 'Physics',
          teacher: 'Malam Yusuf Garba',
          qualification: 'B.Sc Physics, M.Sc',
          specialization: 'Mechanics'
        },
        {
          name: 'Computer Studies',
          teacher: 'Engr. Bashir Bello',
          qualification: 'B.Eng Computer Eng',
          specialization: 'Programming & ICT'
        },
        {
          name: 'Economics',
          teacher: 'Hajiya Maryam Sani',
          qualification: 'B.Sc Economics',
          specialization: 'Microeconomics'
        },
        {
          name: 'Government',
          teacher: 'Malam Kabir Usman',
          qualification: 'B.Sc Political Science',
          specialization: 'Public Administration'
        },
        {
          name: 'Islamic Studies',
          teacher: 'Sheikh Ahmad Tijjani',
          qualification: 'B.A Islamic Studies',
          specialization: 'Fiqh & Hadith'
        },
        {
          name: 'Geography',
          teacher: 'Malam Haruna Bello',
          qualification: 'B.Sc Geography',
          specialization: 'Physical Geography'
        },
        {
          name: 'Literature',
          teacher: 'Hajiya Safiya Abdullahi',
          qualification: 'B.A Literature',
          specialization: 'African Literature'
        },
        {
          name: 'Agriculture',
          teacher: 'Malam Musa Danladi',
          qualification: 'B.Sc Agriculture',
          specialization: 'Crop Science'
        }
      ];

      setData({
        kpis: {
          position: 13,
          grade: 'A',
          attendance: 92,
          performance: 8.5
        },
        branch: {
          name: 'Kano Central School',
          state: 'Kano',
          area: 'Nasarawa',
          address: 'No. 12 School Road',
          head: 'Dr. Musa Bello'
        },
        academy: {
          level: 'Primary',
          head: 'Hajiya Aisha Yusuf',
          focus: 'Science & Arts',
          classLevel: 'Primary 5'
        },
        class: {
          name: 'Primary 5 A',
          teacher: 'Malam Ibrahim Sani',
          enrolledAt: '2025',
          finishAt: '2026'
        },
        subjects: subjectsData
      });

      setLoading(false);
    };

    fetchData();
  }, []);

  return { data, loading };
};

