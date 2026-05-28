'use client';

import { useState } from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import { Input } from '../../locationsAndSubjects/Input';
import { Select } from '../../locationsAndSubjects/Select';
import { Card } from '../../locationsAndSubjects/Card';
import { Button } from '../../locationsAndSubjects/Button';

import { UserPlus, CheckCircle2 } from 'lucide-react';

const classOptions = {
  Nursery: ['Nursery 1', 'Nursery 2'],
  Primary: [
    'Primary 1 A','Primary 1 B','Primary 1 C',
    'Primary 2 A','Primary 2 B','Primary 2 C',
    'Primary 3 A','Primary 3 B','Primary 3 C',
    'Primary 4 A','Primary 4 B','Primary 4 C',
    'Primary 5 A','Primary 5 B','Primary 5 C',
    'Primary 6 A','Primary 6 B','Primary 6 C',
  ],
  Secondary: [
    'JSS 1 A','JSS 1 B','JSS 1 C',
    'JSS 2 A','JSS 2 B','JSS 2 C',
    'JSS 3 A','JSS 3 B','JSS 3 C',
    'SSS 1 A','SSS 1 B','SSS 1 C',
    'SSS 2 A','SSS 2 B','SSS 2 C',
    'SSS 3 A','SSS 3 B','SSS 3 C',
  ],
};

const fakeAPI = async (data: any) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true, data }), 1500);
  });
};

export const OnboardingView = () => {
  const { theme } = useTheme();

  const [type, setType] = useState<'Student' | 'Teacher' | 'Staff'>('Student');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  /**
   * COMMON FIELDS
   */
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [stateOfOrigin, setStateOfOrigin] = useState('');
  const [qualification, setQualification] = useState('');
  const [branch, setBranch] = useState('Kano');

  /**
   * SCHOOL STRUCTURE
   */
  const [level, setLevel] =
    useState<'Nursery' | 'Primary' | 'Secondary'>('Primary');

  const [classLevel, setClassLevel] = useState('');
  const [className, setClassName] = useState('');

  /**
   * TEACHER FIELDS
   */
  const [subject, setSubject] = useState('');
  const [schoolRole, setSchoolRole] = useState('');

  /**
   * STUDENT PARENT FIELDS
   */
  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [studentRole, setStudentRole] = useState('');

  /**
   * RESET CLASS WHEN LEVEL CHANGES
   */
  const handleLevelChange = (val: any) => {
    setLevel(val);
    setClassLevel('');
    setClassName('');
  };

  /**
   * SUBMIT
   */
  const handleSubmit = async () => {
    setLoading(true);
    setSuccess(false);

    const payload = {
      type,
      fullName,
      email,
      phone,
      age,
      stateOfOrigin,
      qualification,
      branch,
      level,
      classLevel,
      className,
      subject,
      schoolRole,
      parentName,
      parentEmail,
      parentPhone,
      studentRole,
    };

    await fakeAPI(payload);

    setLoading(false);
    setSuccess(true);
  };

  return (
    <DashboardLayout>
      <DashboardContent
        title="School Onboarding System"
        description="Register students, teachers, and staff into the school system"
      >

        <div className="grid grid-cols-1 lg:grid-cols-1 space-y-5">

          {/* ================= LEFT PANEL ================= */}
          <Card className="p-5 space-y-5">

            <h2 className={`font-semibold  ${ theme === 'dark' ? 'text-white' : 'text-zinc-900' }`}>
              Select Type
            </h2>

            <Select
              value={type}
              onChange={(e: any) => setType(e.target.value)}
              options={[
                { label: 'Student', value: 'Student' },
                { label: 'Teacher', value: 'Teacher' },
                { label: 'Non-Teaching Staff', value: 'Staff' },
              ]}
            />

            <Select
              value={branch}
              onChange={(e: any) => setBranch(e.target.value)}
              options={[
                { label: 'Kano', value: 'Kano' },
                { label: 'Kaduna', value: 'Kaduna' },
                { label: 'Abuja', value: 'Abuja' },
              ]}
            />

            <Select
              value={level}
              onChange={(e: any) => handleLevelChange(e.target.value)}
              options={[
                { label: 'Nursery', value: 'Nursery' },
                { label: 'Primary', value: 'Primary' },
                { label: 'Secondary', value: 'Secondary' },
              ]}
            />

            {/* CLASS */}
            <Select
              value={className}
              onChange={(e: any) => setClassName(e.target.value)}
              options={[
                { label: 'Select Class', value: '' },
                ...(classOptions[level] || []).map(c => ({
                  label: c,
                  value: c,
                })),
              ]}
            />

          </Card>

          {/* ================= RIGHT PANEL ================= */}
          <Card className="p-6 lg:col-span-2 space-y-4">

            <div className={`flex items-center gap-2 text-lg font-semibold  ${ theme === 'dark' ? 'text-white' : 'text-zinc-900' }`}>
              <UserPlus className="w-5 h-5 text-emerald-500" />
              Register {type}
            </div>

            {/* COMMON FIELDS */}
            <Input placeholder="Full Name" value={fullName} onChange={(e: any) => setFullName(e.target.value)} />
            <Input placeholder="Email" value={email} onChange={(e: any) => setEmail(e.target.value)} />
            <Input placeholder="Phone Number" value={phone} onChange={(e: any) => setPhone(e.target.value)} />
            <Input placeholder="Age" value={age} onChange={(e: any) => setAge(e.target.value)} />
            <Input placeholder="State of Origin" value={stateOfOrigin} onChange={(e: any) => setStateOfOrigin(e.target.value)} />
            <Input placeholder="Qualification" value={qualification} onChange={(e: any) => setQualification(e.target.value)} />

            {/* ================= TEACHER ================= */}
            {type === 'Teacher' && (
              <>
                <Input placeholder="Subject" value={subject} onChange={(e: any) => setSubject(e.target.value)} />

                <Select
                  value={schoolRole}
                  onChange={(e: any) => setSchoolRole(e.target.value)}
                  options={[
                    { label: 'Teacher', value: 'Teacher' },
                    { label: 'Principal', value: 'Principal' },
                    { label: 'Vice Principal', value: 'Vice Principal' },
                    { label: 'Headmaster', value: 'Headmaster' },
                    { label: 'Senior Master', value: 'Senior Master' },
                  ]}
                />
              </>
            )}

            {/* ================= STAFF ================= */}
            {type === 'Staff' && (
              <Select
                value={schoolRole}
                onChange={(e: any) => setSchoolRole(e.target.value)}
                options={[
                  { label: 'Principal', value: 'Principal' },
                  { label: 'Headmaster', value: 'Headmaster' },
                  { label: 'Administrator', value: 'Administrator' },
                  { label: 'Account Officer', value: 'Account' },
                ]}
              />
            )}

            {/* ================= STUDENT ================= */}
            {type === 'Student' && (
              <>
                <Input placeholder="Parent Name" value={parentName} onChange={(e: any) => setParentName(e.target.value)} />
                <Input placeholder="Parent Email" value={parentEmail} onChange={(e: any) => setParentEmail(e.target.value)} />
                <Input placeholder="Parent Phone" value={parentPhone} onChange={(e: any) => setParentPhone(e.target.value)} />

                <Select
                  value={studentRole}
                  onChange={(e: any) => setStudentRole(e.target.value)}
                  options={[
                    { label: 'Student', value: 'Student' },
                    { label: 'Class Monitor', value: 'Monitor' },
                    { label: 'Assistant', value: 'Assistant' },
                    { label: 'Head Boy/Girl', value: 'Head' },
                  ]}
                />
              </>
            )}

            {/* STATUS */}
            {success && (
              <div className="flex items-center text-emerald-500 text-sm">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Successfully registered {type}
              </div>
            )}

            {/* SUBMIT */}
            <div className="flex justify-end ">
              <Button onClick={handleSubmit} isLoading={loading}>
                Submit Onboarding
              </Button>
            </div>

          </Card>

        </div>

      </DashboardContent>
    </DashboardLayout>
  );
};