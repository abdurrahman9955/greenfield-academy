'use client';
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import { useStudentData } from './useStudentData';
import { KPIGrid } from './KPIGrid';
import { InfoCards } from './InfoCards';
import { SubjectsGrid } from './SubjectsGrid';

export const StudentOverviewMain = () => {
  const { data, loading } = useStudentData();

  if (loading) {
    return ( 
       <DashboardLayout>
         <DashboardContent title=" " description=" ">
              <div className="p-10 text-center">Loading...</div>
         </DashboardContent>
       </DashboardLayout>
  
  );}

  return (
    <DashboardLayout>
      <DashboardContent
        title="Student Dashboard"
        description="Comprehensive student analytics overview"
      >
        <div className="space-y-6">

          {/* KPI */}
          <KPIGrid data={data.kpis} />

          {/* INFO */}
          <InfoCards data={data} />

          {/* SUBJECTS */}
          <SubjectsGrid subjects={data.subjects} />

        </div>
      </DashboardContent>
    </DashboardLayout>
  );
};