import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Users, Search, ChevronDown } from 'lucide-react';
import { Input } from '../Input';
import { EmptyState } from '../EmptyState';
import { Card } from '../Card';
import { Badge } from '../Badge';
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import { useTheme } from "@/app/context/ThemeContext";
import { API, ClassModel } from '../Api';

export const ClassesView = () => {
  const { theme } = useTheme();
  const [classes, setClasses] = useState<ClassModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('cl-1');

  useEffect(() => {
    API.getClasses().then(data => {
      setClasses(data);
      setLoading(false);
    });
  }, []);

  const filtered = classes.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.academicType.toLowerCase().includes(search.toLowerCase())
  );

  const title = "Academic Management";
  const description = "View academics, assigned subjects, and teaching staff.";

  return (
    <DashboardLayout>
      <DashboardContent title={title} description={description}>

        <div className="mb-6 max-w-md">
          <Input
            icon={Search}
            placeholder="Search classes by name or level..."
            value={search}
            onChange={(e: any) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div
                key={i}
                className={`h-24 rounded-xl animate-pulse
                  ${theme === 'dark' ? 'bg-zinc-800' : 'bg-zinc-200'}`}
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No classes found"
            description="Adjust your search parameters."
          />
        ) : (
          <div className="space-y-4">
            {filtered.map((cls) => (
              <Card key={cls.id} className="overflow-hidden">

                <div
                  className={`p-5 flex items-center justify-between cursor-pointer transition-colors
                    ${theme === 'dark'
                      ? 'hover:bg-zinc-700'
                      : 'hover:bg-zinc-50'}`}
                  onClick={() =>
                    setExpandedId(expandedId === cls.id ? null : cls.id)
                  }
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">

                    <div
                      className={`h-12 w-12 rounded-full flex items-center justify-center font-bold text-lg
                        ${theme === 'dark'
                          ? 'bg-emerald-900/30 text-emerald-400'
                          : 'bg-emerald-100 text-emerald-600'}`}
                    >
                      {cls.name.charAt(0)}
                    </div>

                    <div>
                      <h3
                        className={`text-lg font-semibold
                        ${theme === 'dark' ? 'text-zinc-100' : 'text-zinc-900'}`}
                      >
                        {cls.name}
                      </h3>

                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline">{cls.academicType}</Badge>

                        <span
                          className={`text-sm flex items-center
                          ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'}`}
                        >
                          <Users className="w-3 h-3 mr-1" />
                          {cls.enrolled}/{cls.capacity} Enrolled
                        </span>
                      </div>
                    </div>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 text-zinc-400 transition-transform duration-300
                    ${expandedId === cls.id ? 'rotate-180' : ''}`}
                  />
                </div>

                <AnimatePresence>
                  {expandedId === cls.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className={`border-t
                        ${theme === 'dark'
                          ? 'border-zinc-700 bg-zinc-800'
                          : 'border-zinc-200 bg-zinc-50'}`}
                    >
                      <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div>
                          <h4
                            className={`text-sm font-semibold mb-2 uppercase tracking-wider
                            ${theme === 'dark' ? 'text-zinc-100' : 'text-zinc-900'}`}
                          >
                            Class Overview
                          </h4>

                          <p
                            className={`text-sm mb-4 leading-relaxed
                            ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}`}
                          >
                            {cls.description}
                          </p>

                          <h4
                            className={`text-sm font-semibold mb-2 uppercase tracking-wider
                            ${theme === 'dark' ? 'text-zinc-100' : 'text-zinc-900'}`}
                          >
                            Assigned Teacher
                          </h4>

                          <div className="flex flex-wrap gap-2">
                            {cls.teachers.map(t => (
                              <Badge key={t} variant="primary" className="text-xs">
                                {t}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4
                            className={`text-sm font-semibold mb-2 uppercase tracking-wider
                            ${theme === 'dark' ? 'text-zinc-100' : 'text-zinc-900'}`}
                          >
                            Curriculum / Subjects
                          </h4>

                          <ul className="space-y-2">
                            {cls.subjects.map(sub => (
                              <li
                                key={sub}
                                className={`flex items-center text-sm p-2 rounded-md border
                                  ${theme === 'dark'
                                    ? 'bg-zinc-700 border-zinc-600 text-zinc-300'
                                    : 'bg-white border-zinc-200 text-zinc-600'}`}
                              >
                                <BookOpen className="w-4 h-4 mr-2 text-zinc-400" />
                                {sub}
                              </li>
                            ))}
                          </ul>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </Card>
            ))}
          </div>
        )}

      </DashboardContent>
    </DashboardLayout>
  );
};
