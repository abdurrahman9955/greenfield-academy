'use client';
import { Select } from '../locationsAndSubjects/Select';
import { KPISection } from './KPISection';
import { AttendanceCharts } from './AttendanceCharts';
import { useAttendanceData } from './useAttendanceData';

export const AttendanceView = () => {

  const {
    range,
    setRange,
    kpis,
    chartData
  } = useAttendanceData();

  return (
    <div className="space-y-6">

      {/* FILTER */}
      <Select
        value={range}
        onChange={(e:any)=>setRange(e.target.value)}
        options={[
          { label: 'Days', value: 'days' },
          { label: 'Weeks', value: 'weeks' },
          { label: 'Months', value: 'months' }
        ]}
      />

      <KPISection data={kpis} />
      <AttendanceCharts data={chartData} />

    </div>
  );
};
