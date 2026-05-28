'use client';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList
} from 'recharts';

import { useTheme } from '@/app/context/ThemeContext';

export const PerformanceCharts = ({ data }: any) => {

  const { theme } = useTheme();

  const barWidth = 40;

  return (
    <div className="w-full overflow-x-auto">

      <div style={{ width: data.length * 90, minWidth: '100%', height: 500 }}>

        <ResponsiveContainer width="100%" height="100%">

          <BarChart
            data={data}
            barSize={barWidth}
            margin={{ top: 20, right: 10, left: 0, bottom: 10 }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              stroke={theme === 'dark' ? '#3f3f46' : '#e5e7eb'}
            />

            <XAxis
              dataKey="name"
              stroke={theme === 'dark' ? '#cbd5e1' : '#475569'}
              angle={-30}
              textAnchor="end"
              interval={0}
            />
 
             <YAxis
              stroke={theme === 'dark' ? '#cbd5e1' : '#475569'}
            /> 

            <Tooltip
              cursor={{ fill: theme === 'dark' ? '#1f2937' : '#f3f4f6' }}
              contentStyle={{
                backgroundColor: theme === 'dark' ? '#18181b' : '#ffffff',
                borderColor: theme === 'dark' ? '#3f3f46' : '#d1d5db',
                borderRadius: 10,
                padding: 10
              }}
            />

            <Legend wrapperStyle={{ paddingTop: 20 }} />

            <Bar dataKey="revenue" stackId="1" fill="#3b82f6" />
            <Bar dataKey="spending" stackId="1" fill="#f59e0b" />

            <Bar dataKey="profits" stackId="1" fill="#22c55e">
              {/* <LabelList
                dataKey="profits"
                position="top"
                stroke={theme === 'dark' ? '#e4e4e7' : '#374151'}
              /> */}
            </Bar>

          </BarChart>

        </ResponsiveContainer>

      </div>
    </div>
  );
};


