// components/dashboard/settings/BillingSubscriptionsPage.tsx
'use client';
import React from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import { CreditCardIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

const mockBillingHistory = [
  { id: 'inv1', name:'Abdurrahman Sale', plan:'Basic', type: 'Monthly', date: '2025-08-15', amount: 75000, status: 'Paid', next:'2025-09-15', },
  { id: 'inv2', name:'Abdurrahman Sale', plan:'Pro', type: 'Term', date: '2025-07-15', amount: 150000, status: 'Paid', next:'2025-08-15', },
  { id: 'inv3', name:'Abdurrahman Sale', plan:'Elite', type: 'Session', date: '2025-06-15', amount: 300000, status: 'Paid', next:'2025-07-15', },
];

const BillingPage: React.FC = () => {
  const { theme } = useTheme();

  return (
        <div className={`p-2 sm:p-6 mt-2 sm:mt-6 rounded-xl shadow-md 
        ${theme === 'dark' ? 'bg-zinc-800 border border-zinc-700' : 'bg-white border border-zinc-200'}`}>
     
          <div>
           
           <div className='flex justify-between'>
           <h3 className={` text-md font-semibold mb-4 flex  item s-center 
            ${theme === 'dark' ? 'text-zinc-50' : 'text-zinc-900'}`}>
             <><CreditCardIcon className="h-6 w-6 mr-2 text-brand-primary" /> Billing History</>
           </h3>
        

          <Link href={{pathname:'/'}} target="_blank" rel="noopener noreferrer">
           <h3 className={` bg-zinc-800 text-white  px-2 py-1.5 cursor-pointer rounded 
            text-sm font-semibold mb-4 flex  item s-center ${theme === 'dark' ? 'text-zinc-50' : 'text-zinc-50'}`}>
             <CurrencyDollarIcon className="flex flex-row   h-5 w-5 mr-1 text-brand-primary" /> 
             <span className='pt-0'>Change Plan</span>
           </h3>
          </Link>
          </div>
           
            {mockBillingHistory.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-zinc-700">
                  <thead className={`${theme === 'dark' ? 'bg-zinc-700' : 'bg-zinc-50'}`}>
                    <tr>
                      <th scope="col" className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider 
                        ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      Payer Name
                      </th>
                      <th scope="col" className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider 
                        ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      Plan
                      </th>
                      <th scope="col" className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider
                         ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      Type
                      </th>
                      <th scope="col" className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider 
                        ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      Date
                      </th>
                       <th scope="col" className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider 
                        ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      Amount
                      </th>
                      <th scope="col" className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider 
                        ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      Status
                      </th>
                      <th scope="col" className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider 
                        ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                       Next Billing
                      </th>
                    </tr>
                  </thead>
               
                  <tbody className={`divide-y ${theme === 'dark' ? 'divide-zinc-700 bg-zinc-800' : 'divide-zinc-200 bg-white'}`}>
                    {mockBillingHistory.map((invoice) => (
                      <tr key={invoice.id} className={`${theme === 'dark' ? 'hover:bg-zinc-700' : 'hover:bg-zinc-50'}`}>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium 
                          ${theme === 'dark' ? 'text-zinc-50' : 'text-zinc-900'}`}>
                          {invoice.name}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium 
                          ${theme === 'dark' ? 'text-zinc-50' : 'text-zinc-900'}`}>
                          {invoice.plan}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${theme === 'dark' ? 'text-zinc-300' 
                          : 'text-zinc-500'}`}>
                          {invoice.type}
                        </td>
                         <td className={`px-6 py-4 whitespace-nowrap text-sm 
                          ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                          {invoice.date}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm 
                          ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                          ₦{invoice.amount.toFixed(2)}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm 
                           ${theme === 'dark' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                            ${invoice.status === 'Paid' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100' 
                            :'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100'}`}>
                            {invoice.status}
                          </span>
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium 
                          ${theme === 'dark' ? 'text-zinc-50' : 'text-zinc-900'}`}>
                          {invoice.next}
                        </td>
                        
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className={`text-center py-10 ${theme === 'dark' ? 'text-zinc-400' : 'text-v-600'}`}>
                No billing history available.
              </p>
            )}
          </div>
        </div>
  );
};

export default BillingPage;
