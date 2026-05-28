'use client';
import { useTheme } from '@/app/context/ThemeContext';
import { Modal } from '../locationsAndSubjects/Modal';
import { Badge } from '../locationsAndSubjects/Badge';

export const StudentModal = ({ student, isOpen, onClose }: any) => {
  const { theme } = useTheme();

  if (!student) return null;

  const age = new Date().getFullYear() - new Date(student.dateOfBirth).getFullYear();

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Student Profile">

      <div className="space-y-6">

        {/* BASIC INFO */}
        <div>
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-zinc-800'}`}>
            {student.fullName}
          </h3>
          <p className="text-sm text-zinc-500">Age: {age}</p>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="font-semibold mb-2">Parent Details</h4>
          <p>{student.parentDetails.fullName}</p>
          <p>{student.parentDetails.email}</p>
          <p>{student.parentDetails.phoneNumber}</p>
        </div>

        {/* ADDRESS */}
        <div>
          <h4 className="font-semibold mb-2">Location</h4>
          <p>{student.stateOfOrigin}</p>
          <p>{student.currentAddress}</p>
        </div>

        {/* HISTORY TABLE */}
        <div>
          <h4 className="font-semibold mb-3">Academic History</h4>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">

              <thead>
                <tr className={theme === 'dark' ? 'bg-zinc-800' : 'bg-zinc-100'}>
                  <th className="p-2 text-left">Level</th>
                  <th className="p-2 text-left">Class</th>
                  <th className="p-2 text-left">Branch</th>
                  <th className="p-2 text-left">Position</th>
                  <th className="p-2 text-left">Status</th>
                </tr>
              </thead>

              <tbody>
                {student.academicHistory.map((rec: any, i: number) => (
                  <tr key={i} className="border-t border-zinc-200 dark:border-zinc-700">
                    <td className="p-2">{rec.level}</td>
                    <td className="p-2">{rec.classLevel} {rec.className}</td>
                    <td className="p-2">{rec.branchName}</td>
                    <td className="p-2">{rec.classPosition}</td>
                    <td className="p-2">
                      <Badge>{rec.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>

      </div>
    </Modal>
  );
};