import  { useState, useEffect, useMemo } from 'react';
import { Clock, Edit, Loader2, Search } from 'lucide-react';
import { Card } from '../Card';
import { Badge } from '../Badge';
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import { useTheme } from "@/app/context/ThemeContext";
import { Select } from '../Select';
import { Input } from '../Input';
import { API, Subject } from '../Api';

export const SubjectsView = () => {
  const { theme } = useTheme();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [levelFilter, setLevelFilter] = useState('All');

  useEffect(() => {
    API.getSubjects().then(data => {
      setSubjects(data);
      setLoading(false);
    });
  }, []);

  const filteredSubjects = useMemo(() => {
    return subjects.filter(sub => {
      const matchesSearch =
        sub.name.toLowerCase().includes(search.toLowerCase()) ||
        sub.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        categoryFilter === 'All' || sub.category === categoryFilter;

      const matchesLevel =
        levelFilter === 'All' || sub.levels.includes(levelFilter as any);

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [subjects, search, categoryFilter, levelFilter]);

  const title = "Curriculum & Subjects";
  const description =
    "List of subjects offered across all academic levels.";

  return (
    <DashboardLayout>
      <DashboardContent title={title} description={description}>

        <div
          className={`flex flex-col md:flex-row gap-4 mb-6 p-4 rounded-xl border
            ${theme === 'dark'
              ? 'bg-zinc-900 border-zinc-700'
              : 'bg-white border-zinc-200'}`}
        >

          <div className="flex-1">
            <Input
              icon={Search}
              placeholder="Search subjects..."
              value={search}
              onChange={(e: any) => setSearch(e.target.value)}
            />
          </div>

          <Select
            value={categoryFilter}
            onChange={(e: any) => setCategoryFilter(e.target.value)}
            options={[
              { label: 'All Categories', value: 'All' },
              { label: 'Mathematics', value: 'Mathematics' },
              { label: 'Science', value: 'Science' },
              { label: 'Language', value: 'Language' },
              { label: 'Islamic', value: 'Islamic' },
              { label: 'Social Science', value: 'Social Science' },
              { label: 'Technology', value: 'Technology' },
              { label: 'Arts', value: 'Arts' },
            ]}
          />

          <Select
            
            value={levelFilter}
            onChange={(e: any) => setLevelFilter(e.target.value)}
            options={[
              { label: 'All Levels', value: 'All' },
              { label: 'Nursery', value: 'Nursery' },
              { label: 'Primary', value: 'Primary' },
              { label: 'Secondary', value: 'Secondary' },
              { label: 'Tahfiz', value: 'Tahfiz' },
            ]}
          />

        </div>

        <Card className="overflow-x-auto">

          {loading ? (
            <div className="p-8 text-center flex items-center justify-center">
              <Loader2
                className={`w-6 h-6 animate-spin mr-2
                  ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}
              />
              <span className={theme === 'dark' ? 'text-zinc-300' : 'text-zinc-600'}>
                Loading curriculum...
              </span>
            </div>
          ) : filteredSubjects.length === 0 ? (
            <div className="p-10 text-center">
              <p className={theme === 'dark' ? 'text-zinc-200' : 'text-zinc-600'}>
                No subjects found.
              </p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">

              <thead>
                <tr
                  className={`border-b
                    ${theme === 'dark'
                      ? 'bg-zinc-800 border-zinc-700 text-zinc-300'
                      : 'bg-zinc-50 border-zinc-200 text-zinc-600'}`}
                >
                  <th className="px-6 py-4 text-xs font-semibold uppercase ">
                    Subject Name
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase ">
                    Category
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase ">
                    Levels
                  </th>

                  <th className="px-6 w-40 py-4 text-xs font-semibold uppercase ">
                    Weekly Hours
                  </th>
                </tr>
              </thead>

              <tbody
                className={`divide-y
                  ${theme === 'dark'
                    ? 'divide-zinc-700'
                    : 'divide-zinc-200'}`}
              >
                {filteredSubjects.map((sub) => (
                  <tr
                    key={sub.id}
                    className={`transition-colors
                      ${theme === 'dark'
                        ? 'hover:bg-zinc-800/40'
                        : 'hover:bg-zinc-50'}`}
                  >

                    <td className="px-6 w-auto py-4">
                      <div
                        className={
                          theme === 'dark'
                            ? 'text-zinc-100 font-medium'
                            : 'text-zinc-900 font-medium'
                        }
                      >
                        {sub.name}
                      </div>

                      <div className={`text-xs mt-1 line-clamp-1  ${theme === 'dark' ? ' text-zinc-300' : ' text-zinc-600'}`}>
                        {sub.description}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          sub.category === 'Science'
                            ? 'primary'
                            : sub.category === 'Islamic'
                              ? 'success'
                              : 'default'
                        }
                      >
                        {sub.category}
                      </Badge>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {sub.levels.map((l) => (
                          <span
                            key={l}
                            className={`text-xs px-1.5 py-0.5 rounded
                              ${theme === 'dark'
                                ? 'bg-zinc-800 text-zinc-300'
                                : 'bg-zinc-100 text-zinc-600'}`}
                          >
                            {l}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`flex items-center text-sm
                          ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}`}
                      >
                        {sub.weeklyHours}h
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          )}

        </Card>

      </DashboardContent>
    </DashboardLayout>
  );
};
