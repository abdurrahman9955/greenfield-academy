'use client';

import { useState } from 'react';
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import { Select } from '../locationsAndSubjects/Select';

import { MarksView } from './MarksView';
import { AttendanceView } from './AttendanceView';
import { PerformanceView } from './PerformanceView';

export const StudentAnalyticsPage = () => {
  const [tab, setTab] = useState<'marks' | 'attendance' | 'performance'>('marks');

  return (
    <DashboardLayout>
      <DashboardContent
        title="Student Analytics"
        description="Enterprise-level academic intelligence system" >

        <div className="mb-6">
          <Select
            value={tab}
            onChange={(e:any)=>setTab(e.target.value)}
            options={[
              { label: 'Marks Analytics', value: 'marks' },
              { label: 'Attendance Analytics', value: 'attendance' },
              { label: 'Performance Analytics', value: 'performance' }
            ]}
          />
        </div>

        {tab === 'marks' && <MarksView />}
        {tab === 'attendance' && <AttendanceView />}
        {tab === 'performance' && <PerformanceView />}

      </DashboardContent>
    </DashboardLayout>
  );
};