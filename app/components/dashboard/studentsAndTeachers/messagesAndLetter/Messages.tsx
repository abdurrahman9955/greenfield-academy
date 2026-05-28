'use client';

import { useState, useMemo } from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import { Input } from '../../locationsAndSubjects/Input';
import { Select } from '../../locationsAndSubjects/Select';
import { Button } from '../../locationsAndSubjects/Button';
import { Card } from '../../locationsAndSubjects/Card';
import { Send, CheckCircle2, XCircle } from 'lucide-react';
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';

const sendMessageAPI = async (payload: any) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = Math.random() > 0.2;
      if (success) resolve({ status: 'success' });
      else reject({ status: 'failed' });
    }, 1500);
  });
};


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
  ]
};

export const MessagesView = () => {
  const { theme } = useTheme();

  const [targetType, setTargetType] =
    useState<'Parents' | 'Teachers' | 'Individual'>('Parents');

  const [branch, setBranch] = useState('All');
  const [level, setLevel] = useState('All');
  const [classLevel, setClassLevel] = useState('All');

  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [status, setStatus] =
    useState<'idle' | 'success' | 'error'>('idle');

  /**
   * Reset class when level changes
   */
  const handleLevelChange = (val: string) => {
    setLevel(val);
    setClassLevel('All');
  };

  /**
   * SEND MESSAGE
   */
  const handleSend = async () => {
    setLoading(true);
    setStatus('idle');

    try {
      await sendMessageAPI({
        targetType,
        branch,
        level,
        classLevel,
        email: targetType === 'Individual' ? email : null,
        subject,
        title,
        message,
      });

      setStatus('success');

      setSubject('');
      setTitle('');
      setMessage('');
      setEmail('');
    } catch (err) {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <DashboardContent
        title="Communication Center"
        description="Send messages to parents, teachers, classes, or individuals across the school system."
      >

        <div className="grid grid-cols-1 lg:grid-cols-1 space-y-5">

          {/* ================= LEFT PANEL ================= */}
          <Card className="p-5 space-y-5">

            <h2 className={`font-semibold ${
              theme === 'dark' ? 'text-white' : 'text-zinc-900'
            }`}>
              Message Target
            </h2>

            {/* TARGET TYPE */}
            <Select
              value={targetType}
              onChange={(e: any) => setTargetType(e.target.value)}
              options={[
                { label: 'Parents (Group)', value: 'Parents' },
                { label: 'Teachers (Group)', value: 'Teachers' },
                { label: 'Individual', value: 'Individual' },
              ]}
            />

            {/* GROUP FILTERS */}
            {targetType !== 'Individual' && (
              <>
                <Select
                  value={branch}
                  onChange={(e: any) => setBranch(e.target.value)}
                  options={[
                    { label: 'All Branches', value: 'All' },
                    { label: 'Kano', value: 'Kano' },
                    { label: 'Kaduna', value: 'Kaduna' },
                    { label: 'Abuja', value: 'Abuja' },
                  ]}
                />

                <Select
                  value={level}
                  onChange={(e: any) => handleLevelChange(e.target.value)}
                  options={[
                    { label: 'All Levels', value: 'All' },
                    { label: 'Nursery', value: 'Nursery' },
                    { label: 'Primary', value: 'Primary' },
                    { label: 'Secondary', value: 'Secondary' },
                  ]}
                />

                {/* DYNAMIC CLASS DROPDOWN */}
                <Select
                  value={classLevel}
                  onChange={(e: any) => setClassLevel(e.target.value)}
                  options={[
                    { label: 'All Classes', value: 'All' },
                    ...(classOptions[level as keyof typeof classOptions] || []
                    ).map(c => ({
                      label: c,
                      value: c
                    }))
                  ]}
                />
              </>
            )}

            {/* INDIVIDUAL EMAIL */}
            {targetType === 'Individual' && (
              <Input
                placeholder="Recipient Email"
                value={email}
                onChange={(e: any) => setEmail(e.target.value)}
              />
            )}

          </Card>

          {/* ================= RIGHT PANEL ================= */}
          <Card className="p-6 lg:col-span-2 space-y-4">

            <h2 className={`font-semibold ${
              theme === 'dark' ? 'text-white' : 'text-zinc-900'
            }`}>
              Compose Message
            </h2>

            <Input
              placeholder="Subject"
              value={subject}
              onChange={(e: any) => setSubject(e.target.value)}
            />

            <Input
              placeholder="Title"
              value={title}
              onChange={(e: any) => setTitle(e.target.value)}
            />

            <textarea
              rows={10}
              placeholder="Write your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={`w-full p-3 rounded-lg border text-sm ${
                theme === 'dark'
                  ? 'bg-zinc-900 border-zinc-700 text-white'
                  : 'bg-white border-zinc-200 text-zinc-900'
              }`}
            />

            {/* STATUS */}
            {status === 'success' && (
              <div className="flex items-center text-emerald-500 text-sm">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Message sent successfully
              </div>
            )}

            {status === 'error' && (
              <div className="flex items-center text-red-500 text-sm">
                <XCircle className="w-4 h-4 mr-2" />
                Failed to send message
              </div>
            )}

            {/* ACTION */}
            <div className="flex justify-end">
              <Button
                onClick={handleSend}
                isLoading={loading}
                icon={<Send className="w-4 h-4" />}
              >
                Send Message
              </Button>
            </div>

          </Card>

        </div>
      </DashboardContent>
    </DashboardLayout>
  );
};
