'use client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, LabelList} from 'recharts';
import { useTheme } from '@/app/context/ThemeContext';

export const MarksCharts = ({ examData, testData }: any) => {
  const { theme } = useTheme();

  const renderTooltipStyle = {
    backgroundColor: theme === "dark" ? "#18181b" : "#FFFFFF",
    borderColor: theme === "dark" ? "#3f3f46" : "#D1D5DB",
    color: theme === "dark" ? "#F4F4F5" : "#18181b",
    borderRadius: "8px",
    padding: "10px"
  };

  const barWidth = 40;
  const chartInnerWidth = examData.length * 70;

  return (
    <div className="space-y-10">

      {/* EXAM */}
      <div>
        <h3 className="font-semibold mb-2">Exam Results (60 Marks)</h3>

        <div className="w-full overflow-x-auto">
          <div style={{ width: chartInnerWidth, minWidth: '100%', height: 400 }}>

            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={examData}
                barSize={barWidth}
                margin={{ top: 20, right: 0, left: 0, bottom: 15 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={theme === 'dark' ? '#52525b' : '#e5e7eb'}
                />

                <XAxis
                  dataKey="name"
                  stroke={theme === 'dark' ? '#d4d4d8' : '#374151'}
                  angle={-30}
                  textAnchor="end"
                  interval={0}
                />

                <YAxis
                  stroke={theme === 'dark' ? '#d4d4d8' : '#374151'}
                />

                <Tooltip
                  cursor={{ fill: theme === 'dark' ? '#18181b' : '#f4f4f5' }}
                  contentStyle={renderTooltipStyle}
                />

                <Bar
                  dataKey="value"
                  fill="#3b82f6"
                  radius={[60, 60, 0, 0]}
                >
                  <LabelList
                    dataKey="value"
                    position="top"
                    stroke={theme === 'dark' ? '#d4d4d8' : '#374151'}
                  />
                </Bar>

              </BarChart>
            </ResponsiveContainer>

          </div>
        </div>
      </div>

      {/* TEST */}
      <div>
        <h3 className="font-semibold mb-2">Test Results (40 Marks)</h3>

        <div className="w-full overflow-x-auto">
          <div style={{ width: chartInnerWidth, minWidth: '100%', height: 350 }}>

            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={testData}
                barSize={barWidth}
                margin={{ top: 20, right: 0, left: 0, bottom: 15 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={theme === 'dark' ? '#52525b' : '#e5e7eb'}
                />

                <XAxis
                  dataKey="name"
                  stroke={theme === 'dark' ? '#d4d4d8' : '#374151'}
                  angle={-30}
                  textAnchor="end"
                  interval={0}
                />

                <YAxis
                  stroke={theme === 'dark' ? '#d4d4d8' : '#374151'}
                />

                <Tooltip
                  cursor={{ fill: theme === 'dark' ? '#18181b' : '#f4f4f5' }}
                  contentStyle={renderTooltipStyle}
                />

                <Bar
                  dataKey="value"
                  fill="#8b5cf6"
                  radius={[60, 60, 0, 0]}
                >
                  <LabelList
                    dataKey="value"
                    position="top"
                    stroke={theme === 'dark' ? '#d4d4d8' : '#374151'}
                  />
                </Bar>

              </BarChart>
            </ResponsiveContainer>

          </div>
        </div>
      </div>

    </div>
  );
};
