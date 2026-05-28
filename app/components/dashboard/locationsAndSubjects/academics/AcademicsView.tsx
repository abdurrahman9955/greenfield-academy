import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Users, Search, Filter, MapPin, GraduationCap } from 'lucide-react';
import { Badge } from '../Badge';
import { Card } from '../Card';
import { SkeletonCard } from '../SkeletonCard';
import { EmptyState } from '../EmptyState';
import { Input } from '../Input';
import { Select } from '../Select';
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import { useTheme } from "@/app/context/ThemeContext";
import { AcademicUnit, API, Branch } from '../Api';

export const AcademicsView = () => {
  const { theme } = useTheme();
  const [data, setData] = useState<AcademicUnit[]>([]);
  const [branchesList, setBranchesList] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [stateFilter, setStateFilter] = useState('All');

  useEffect(() => {
    Promise.all([API.getAcademics(), API.getBranches()])
      .then(([academicsData, branchesData]) => {
        setData(academicsData);
        setBranchesList(branchesData);
        setLoading(false);
      });
  }, []);

  const filteredData = useMemo(() => {
    return data.filter(item => {
      const branch = branchesList.find(b => b.id === item.branchId);

      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
      const matchesType = typeFilter === 'All' || item.type === typeFilter;
      const matchesState = stateFilter === 'All' || (branch && branch.state === stateFilter);

      return matchesSearch && matchesType && matchesState;
    });
  }, [data, branchesList, search, typeFilter, stateFilter]);

  const levelIcons: Record<string, React.ReactNode> = {
    Nursery: (
      <span className={`p-2 rounded-lg
        ${theme === 'dark' ? 'bg-pink-900/30 text-pink-400' : 'bg-pink-100 text-pink-500'}`}>
        <BookOpen size={20} />
      </span>
    ),
    Primary: (
      <span className={`p-2 rounded-lg
        ${theme === 'dark' ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-500'}`}>
        <Users size={20} />
      </span>
    ),
    Secondary: (
      <span className={`p-2 rounded-lg
        ${theme === 'dark' ? 'bg-indigo-900/30 text-indigo-400' : 'bg-indigo-100 text-indigo-500'}`}>
        <GraduationCap size={20} />
      </span>
    ),
    Tahfiz: (
      <span className={`p-2 rounded-lg
        ${theme === 'dark' ? 'bg-amber-900/30 text-amber-400' : 'bg-amber-100 text-amber-500'}`}>
        <BookOpen size={20} />
      </span>
    )
  };

  const title = "Branch Units";
  const description = "Branch divisions across all branches.";

  return (
    <DashboardLayout>
      <DashboardContent title={title} description={description}>

        <div
          className={`flex flex-col md:flex-row gap-4 mb-6 p-4 rounded-xl shadow-sm border
          ${theme === 'dark'
            ? 'bg-zinc-800 border-zinc-700'
            : 'bg-white border-zinc-200'}`}
        >
          <div className="flex-1">
            <Input
              icon={Search}
              placeholder="Search academic units..."
              value={search}
              onChange={(e: any) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Select
              icon={Filter}
              value={typeFilter}
              onChange={(e: any) => setTypeFilter(e.target.value)}
              options={[
                { label: 'All Levels', value: 'All' },
                { label: 'Nursery', value: 'Nursery' },
                { label: 'Primary', value: 'Primary' },
                { label: 'Secondary', value: 'Secondary' },
                { label: 'Tahfiz', value: 'Tahfiz' }
              ]}
            />

            <Select
              icon={MapPin}
              value={stateFilter}
              onChange={(e: any) => setStateFilter(e.target.value)}
              options={[
                { label: 'All Locations', value: 'All' },
                { label: 'Kano (12)', value: 'Kano' },
                { label: 'Abuja (4)', value: 'Abuja' },
                { label: 'Kaduna (4)', value: 'Kaduna' }
              ]}
            />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => <SkeletonCard key={i} />)}
          </div>
        ) : filteredData.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No units found"
            description="Try adjusting your search or filters."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredData.map((unit) => (
                <motion.div
                  key={unit.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <Card hover className="h-full flex flex-col group">

                    <div className="p-5 flex-1">

                      <div className="flex justify-between items-start mb-4">
                        {levelIcons[unit.type]}
                        <Badge variant={unit.status === 'Active' ? 'success' : 'danger'}>
                          {unit.status}
                        </Badge>
                      </div>

                      <h3
                        className={`text-lg font-semibold transition-colors
                        ${theme === 'dark' ? 'text-zinc-100' : 'text-zinc-900'}
                        group-hover:text-emerald-600`}
                      >
                        {unit.name}
                      </h3>

                      <p
                        className={`text-sm mt-1 flex items-center
                        ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'}`}
                      >
                        <MapPin className="w-4 h-4 mr-1" />
                        {branchesList.find(b => b.id === unit.branchId)?.state} State Branch
                      </p>

                      <div
                        className={`mt-6 grid grid-cols-2 gap-4 pt-4 border-t
                        ${theme === 'dark' ? 'border-zinc-700' : 'border-zinc-200'}`}
                      >
                        <div>
                          <p className="text-xs uppercase font-semibold text-zinc-500">
                            Students
                          </p>
                          <p className={`${theme === 'dark' ? 'text-zinc-100' : 'text-zinc-900'} text-lg`}>
                            {unit.studentCount}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs uppercase font-semibold text-zinc-500">
                            Staff
                          </p>
                          <p className={`${theme === 'dark' ? 'text-zinc-100' : 'text-zinc-900'} text-lg`}>
                            {unit.staffCount}
                          </p>
                        </div>
                      </div>

                    </div>

                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

      </DashboardContent>
    </DashboardLayout>
  );
};
