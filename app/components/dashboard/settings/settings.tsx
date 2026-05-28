// components/dashboard/settings/TeamsPage.tsx
'use client';
import React from 'react';
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import TeamsPage from './TeamsPage';

const Settings: React.FC = () => {
 
  const title = "Account Settings ";
  const description = "Manage your account, subscriptions, team members, classes, and billing history.";

  return (
    <DashboardLayout>
      <DashboardContent title={title} description={description}>
        <div>
          <TeamsPage />
        </div>
      </DashboardContent>
    </DashboardLayout>
  );
};

export default Settings;
