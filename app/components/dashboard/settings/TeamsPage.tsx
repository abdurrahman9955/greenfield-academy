// components/dashboard/settings/TeamsPage.tsx
'use client';
import React from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import { UserGroupIcon, PencilIcon, TrashIcon, CubeTransparentIcon, PauseIcon, PlayIcon, } from '@heroicons/react/24/outline';
import BillingPage from './BillingPage';
import { PlusCircleIcon } from 'lucide-react';
import Link from 'next/link';

const mockUsers = [
  { id: '1', name: 'Aliyu Ibrahim', email: 'aliyu@example.com', role: 'Teacher', status: 'Active' },
  { id: '2', name: 'Dauda Sani', email: 'dauda@example.com', role: 'Parent', status: 'Active' },
  { id: '3', name: 'Abubakar Umar', email: 'abubakar@example.com', role: 'Student', status: 'Blocked' },
];

const mockProject = [
  { id: '1', name: 'Class 1 ( Primary )', site: 'example1.com',  plan:'Grade A', country: 'Nigeria', status: 'Completed' },
  { id: '2', name: 'Class 2 ( Primary )', site: 'example2.com',  plan:'Grade B', country: 'Nigeria', status: 'Completed' },
  { id: '3', name: 'Class 3 ( Primary )', site: 'example3.com',  plan:'Grade C', country: 'Nigeria', status: 'Active' },
];

const TeamsPage: React.FC = () => {
  const { theme } = useTheme();

  const handleEditProject = (projectId: string) => {
    alert(`Edit Project ${projectId} functionality!`);
  };

  const handleDeleteProject = (projectId: string) => {
    if (confirm(`Are you sure you want to delete this project ${projectId}?`)) {
      alert(`Delete Project ${projectId} functionality!`);
    }
  };

 const handleToggleStatus = (projectId: string, currentStatus: string) => {
    alert(`${currentStatus === 'Active' ? 'Pause' : 'Activate'} Project ${projectId}!`);
  };
  
  const handleEditUser = (userId: string) => {
    alert(`Edit user ${userId} functionality!`);
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm(`Are you sure you want to delete user ${userId}?`)) {
      alert(`Delete user ${userId} functionality!`);
    }
  };

  const handleToggleUserStatus = (userId: string, currentStatus: string) => {
    alert(`${currentStatus === 'Active' ? 'Block' : 'Activate'} User ${userId}!`);
  };

  return (
        <div>
        <div className={`p-2 sm:p-6  rounded-xl shadow-md ${theme === 'dark' ? 'bg-zinc-800 border border-zinc-700' 
          : 'bg-white border border-zinc-200'}`}>

           <div className='flex justify-between'>
           <h3 className={` text-md font-semibold mb-4 flex  item s-center 
            ${theme === 'dark' ? 'text-zinc-50' : 'text-zinc-900'}`}>
             <><CubeTransparentIcon className="flex flex-row   h-6 w-6 mr-2 text-brand-primary" />Classes Enrolled</>
           </h3>
          
          <Link href={{pathname:'/dashboard/subjects'}}>
           <h3 className={` bg-zinc-800  text-white  px-2 py-1.5 cursor-pointer rounded text-sm font-semibold 
            mb-4 flex  item s-center ${theme === 'dark' ? 'text-zinc-50' : 'text-zinc-50'}`}>
             <PlusCircleIcon className="flex flex-row   h-5 w-5 mr-1 text-brand-primary" /> 
             <span className='pt-0'> Subjects Lists </span>
           </h3>
          </Link>
           </div>


          {mockProject.length > 0 ? (
            <div className="overflow-x-auto   ">
              <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-700">
                <thead className={`${theme === 'dark' ? 'bg-zinc-700' : 'bg-zinc-50'}`}>
                  <tr>
                    <th scope="col" className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider 
                      ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      Name
                    </th>
                  
                    <th scope="col" className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider 
                      ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      Positions
                    </th>
                    <th scope="col" className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider 
                      ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      Country
                    </th>
                    <th scope="col" className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider 
                      ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      Status
                    </th>
                    <th scope="col" className={`px-6 py-3 text-right text-xs font-medium uppercase tracking-wider 
                      ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      Actions
                    </th>
                  </tr>
                </thead>
               
                <tbody className={`divide-y ${theme === 'dark' ? 'divide-zinc-700 bg-zinc-800' : 'divide-zinc-200 bg-white'}`}>
                  {mockProject.map((project) => (
                    <tr key={project.id} className={`${theme === 'dark' ? 'hover:bg-zinc-700' : 'hover:bg-zinc-50'}`}>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium 
                        ${theme === 'dark' ? 'text-zinc-50' : 'text-zinc-900'}`}>
                        {project.name}
                      </td>
                     
                      <td className={`px-6 py-4 whitespace-nowrap text-sm ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                          ${project.plan === 'Grade A' ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-800 dark:text-indigo-100' :
                             project.plan === 'Grade B' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100' :
                             'bg-zinc-100 text-zinc-800 dark:bg-zinc-600 dark:text-zinc-100'}`}>
                          {project.plan}
                          
                        </span>
                      </td>
                       <td className={`px-6 py-4 whitespace-nowrap text-sm 
                        ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                        {project.country}
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                          ${project.status === 'Completed' ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-800 dark:text-indigo-100' :
                             'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100'}`}>
                          {project.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => handleToggleStatus(project.id, project.status)}
                          className={`p-1 rounded-md ${theme === 'dark' ? 'text-gray-300 hover:bg-zinc-600' 
                            : 'text-zinc-600 hover:bg-zinc-200'} mr-2`}
                          title={project.status === 'Active' ? 'Pause Report' : 'Activate Report'}
                        >
                          {project.status === 'Active' ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="h-5 w-5" />}
                        </button>
                        <button
                          onClick={() => handleEditProject(project.id)}
                          className={`text-brand-primary hover:text-brand-primary-dark mr-2 
                            ${theme === 'dark' ? 'text-brand-primary-light hover:text-brand-primary' : ''}`}
                          title="Edit Report"
                        >
                          <PencilIcon className="h-5 w-5 inline-block" />
                        </button>
                        <button
                          onClick={() => handleDeleteProject(project.id)}
                          className={`text-red-600 hover:text-red-800 
                            ${theme === 'dark' ? 'text-red-400 hover:text-red-300' : ''}`}
                          title="Delete Report"
                        >
                          <TrashIcon className="h-5 w-5 inline-block" />
                        </button>
                      </td>
                      
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className={`text-center py-10 ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}`}>
              No project found.
            </p>
          )}
        </div>

        <div className={`p-2 sm:p-6 mt-2 sm:mt-6 rounded-xl shadow-md 
          ${theme === 'dark' ? 'bg-zinc-800 border border-zinc-700' : 'bg-white border border-zinc-200'}`}>

           <div className='flex justify-between'>
           <h3 className={` text-md font-semibold mb-4 flex  item s-center 
            ${theme === 'dark' ? 'text-zinc-50' : 'text-zinc-900'}`}>
             <><UserGroupIcon className="h-6 w-6 mr-2 text-brand-primary" /> Team Members</>
           </h3>
          
          
          <Link href={{pathname:'/dashboard/roles'}}>
           <h3 className={` bg-zinc-800  text-white  px-2 py-1.5 cursor-pointer rounded text-sm 
            font-semibold mb-4 flex  item s-center ${theme === 'dark' ? 'text-zinc-50' : 'text-zinc-50'}`}>
             <PlusCircleIcon className="flex flex-row   h-5 w-5 mr-1 text-brand-primary" /> 
             <span className='pt-0'>Add Member </span>
           </h3>
          </Link>

           </div>


          {mockUsers.length > 0 ? (
            <div className="overflow-x-auto   ">
              <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-700">
                <thead className={`${theme === 'dark' ? 'bg-zinc-700' : 'bg-zinc-50'}`}>
                  <tr>
                    <th scope="col" className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider 
                      ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      Name
                    </th>
                    <th scope="col" className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider 
                      ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      Email
                    </th>
                    <th scope="col" className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider 
                      ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      Role
                    </th>
                    <th scope="col" className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider 
                      ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      Status
                    </th>
                    <th scope="col" className={`px-6 py-3 text-right text-xs font-medium uppercase tracking-wider 
                      ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${theme === 'dark' ? 'divide-zinc-700 bg-zinc-800' : 'divide-zinc-200 bg-white'}`}>
                  {mockUsers.map((user) => (
                    <tr key={user.id} className={`${theme === 'dark' ? 'hover:bg-zinc-700' : 'hover:bg-zinc-50'}`}>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium 
                        ${theme === 'dark' ? 'text-zinc-50' : 'text-zinc-900'}`}>
                        {user.name}
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm 
                        ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                        {user.email}
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm 
                        ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                          ${user.role === 'Admin' ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-800 dark:text-indigo-100' :
                             user.role === 'Editor' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100' :
                             'bg-zinc-100 text-zinc-800 dark:bg-zinc-600 dark:text-zinc-100'}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm 
                        ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                          ${user.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100' :
                             'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100'}`}>
                          {user.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => handleToggleUserStatus(user.id, user.status)}
                          className={`p-1 rounded-md ${theme === 'dark' ? 'text-zinc-300 hover:bg-zinc-600' 
                            : 'text-zinc-600 hover:bg-zinc-200'} mr-2`}
                          title={user.status === 'Active' ? 'Pause Report' : 'Activate Report'}
                        >
                          {user.status === 'Active' ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="h-5 w-5" />}
                        </button>
                        <button
                          onClick={() => handleEditUser(user.id)}
                          className={`text-brand-primary hover:text-brand-primary-dark mr-2 
                            ${theme === 'dark' ? 'text-brand-primary-light hover:text-brand-primary' : ''}`}
                          title="Edit Report"
                        >
                          <PencilIcon className="h-5 w-5 inline-block" />
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className={`text-red-600 hover:text-red-800 
                          ${theme === 'dark' ? 'text-red-400 hover:text-red-300' : ''}`}
                          title="Delete Report"
                        >
                          <TrashIcon className="h-5 w-5 inline-block" />
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className={`text-center py-10 ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}`}>
              No members found.
            </p>
          )}
        </div>
        <BillingPage />
      </div>
     
  );
};

export default TeamsPage;
