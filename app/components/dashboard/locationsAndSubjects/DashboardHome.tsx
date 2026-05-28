
import { BookOpen, Users, Building, Calendar, Plus, CheckCircle2,} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import { useTheme } from "@/app/context/ThemeContext";
import { Card } from './Card';


export const DashboardHome = () => {
  const chartData = [
    { name: 'Nursery', students: 850, capacity: 1000 },
    { name: 'Primary', students: 2100, capacity: 2500 },
    { name: 'Secondary', students: 1800, capacity: 2000 },
    { name: 'Tahfiz', students: 450, capacity: 500 },
  ];

  const title = "Platform Overview";
  const description = "Executive summary of Green Field Academy operations.";

  return (
    <DashboardLayout>
      <DashboardContent title={title} description={description}>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { title: 'Total Students', value: '5,200', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/30' },
          { title: 'Active Branches', value: '20', icon: Building, color: 'text-emerald-600', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
          { title: 'Teaching Staff', value: '342', icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-100 dark:bg-indigo-900/30' },
          { title: 'Upcoming Events', value: '3', icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-100 dark:bg-amber-900/30' },
        ].map((stat, i) => (
          <Card key={i} className="p-6">
            <div className="flex items-center">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} mr-4`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{stat.title}</p>
                <p className="text-2xl font-bold text-zinc-900 dark:text-white">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-6">Enrollment by Academic Level</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#52525b" opacity={0.2} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} />
                <RechartsTooltip 
                  cursor={{ fill: '#f4f4f5', opacity: 0.1 }}
                  contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Bar dataKey="students" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
           <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-6">Recent System Activity</h3>
           <div className="space-y-6">
             {[
               { text: 'New class "JSS 1 Science" created in Kaduna Central', time: '2 hours ago', icon: Plus },
               { text: 'Parent-Teacher meeting scheduled for next week', time: '5 hours ago', icon: Calendar },
               { text: 'Updated curriculum for Advanced Mathematics', time: '1 day ago', icon: BookOpen },
               { text: 'New branch "Abuja Elite Campus 4" status set to Active', time: '2 days ago', icon: CheckCircle2 },
             ].map((log, i) => (
               <div key={i} className="flex items-start">
                 <div className="bg-zinc-100 dark:bg-zinc-800 p-2 rounded-full mr-4 text-zinc-500">
                   <log.icon className="w-4 h-4" />
                 </div>
                 <div>
                   <p className="text-sm text-zinc-800 dark:text-zinc-200">{log.text}</p>
                   <p className="text-xs text-zinc-500 mt-1">{log.time}</p>
                 </div>
               </div>
             ))}
           </div>
        </Card>
      </div>
      </DashboardContent>
    </DashboardLayout>
  );
};
