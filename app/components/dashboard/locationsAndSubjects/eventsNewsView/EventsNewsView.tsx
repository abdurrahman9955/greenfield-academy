import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Bell, Trash2, AlertCircle, PlusCircle } from 'lucide-react';
import { Modal } from '../Modal';
import { Select } from '../Select';
import { Input } from '../Input';
import { Button } from '../Button';
import { Card } from '../Card';
import { Badge } from '../Badge';
import { CountdownTimer } from '../CountdownTimer';
import { EmptyState } from '../EmptyState';
import { SkeletonCard } from '../SkeletonCard';
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import { useTheme } from "@/app/context/ThemeContext";
import { API, EventNews } from '../Api';

export const EventsNewsView = () => {
  const { theme } = useTheme();

  const [items, setItems] = useState<EventNews[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'Event' | 'News'>('Event');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    type: 'Event',
  });

  useEffect(() => {
    API.getEventsNews().then(data => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  const filteredItems = items
    .filter(i => i.type === activeTab)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      setIsModalOpen(false);
      setFormData({ title: '', description: '', date: '', type: activeTab });
    } finally {
      setSubmitting(false);
    }
  };

  // const handleDelete = async (id: string) => {
  //   await API.deleteEventNews(id);
  //   setItems(prev => prev.filter(i => i.id !== id));
  // };

   const handleOpen = async () => {
     setIsModalOpen(!isModalOpen)
  };

  const title = "Communications Hub";
  const description =
    "Events, and general academy announcements.";

  return (
    <DashboardLayout>
      <DashboardContent title={title} description={description}>

        <div
          className={`flex w-fit mb-6 p-1 rounded-lg
            ${theme === 'dark'
              ? 'bg-zinc-800'
              : 'bg-zinc-100'}`}
        >
          {(['Event', 'News'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all
                ${
                  activeTab === tab
                    ? theme === 'dark'
                      ? 'bg-zinc-900 text-zinc-100 shadow-sm'
                      : 'bg-white text-zinc-900 shadow-sm'
                    : theme === 'dark'
                      ? 'text-zinc-400 hover:text-zinc-200'
                      : 'text-zinc-500 hover:text-zinc-700'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="space-y-4">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : filteredItems.length === 0 ? (
          <EmptyState
            icon={activeTab === 'Event' ? Calendar : Bell}
            title={`No ${activeTab}s`}
            description={`There are currently no ${activeTab.toLowerCase()}s to display.`}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            <AnimatePresence>
              {filteredItems.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <Card className="relative h-full flex flex-col">

                    {item.type === 'Event' && item.status === 'Upcoming' && (
                      <div className="absolute -top-3 -right-3">
                        <span className="relative flex h-6 w-6">
                          <span className="animate-ping absolute h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span
                            className={`relative flex items-center justify-center w-6 h-6 rounded-full
                              ${theme === 'dark'
                                ? 'bg-emerald-600'
                                : 'bg-emerald-500'}
                              text-white`}
                          >
                            <AlertCircle size={14} />
                          </span>
                        </span>
                      </div>
                    )}

                    <div className="p-6 flex flex-col flex-1">

                      <div className="flex justify-between items-start mb-4">
                        <Badge
                          variant={item.type === 'Event' ? 'primary' : 'warning'}
                        >
                          {item.status}
                        </Badge>

                        <button
                          onClick={() => handleOpen()}
                          className={`transition-colors
                            ${theme === 'dark'
                              ? 'text-zinc-400 hover:text-green-400'
                              : 'text-zinc-400 hover:text-green-500'}`}
                        >
                          <PlusCircle size={24} />
                        </button>
                      </div>

                      <h3
                        className={`text-xl font-bold mb-2
                          ${theme === 'dark'
                            ? 'text-zinc-100'
                            : 'text-zinc-900'}`}
                      >
                        {item.title}
                      </h3>

                      <p
                        className={`text-sm mb-6 flex-1
                          ${theme === 'dark'
                            ? 'text-zinc-400'
                            : 'text-zinc-600'}`}
                      >
                        {item.description}
                      </p>

                      <div
                        className={`mt-auto p-4 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-4
                          ${theme === 'dark'
                            ? 'bg-zinc-800 border-zinc-700'
                            : 'bg-zinc-50 border-zinc-200'}`}
                      >
                        <div
                          className={`flex items-center text-sm font-medium
                            ${theme === 'dark'
                              ? 'text-zinc-300'
                              : 'text-zinc-700'}`}
                        >
                          <Calendar className="w-4 h-4 mr-2 text-emerald-600" />
                          {new Date(item.date).toLocaleDateString(undefined, {
                            weekday: 'short',
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </div>

                        {item.type === 'Event' && (
                          <CountdownTimer targetDate={item.date} />
                        )}
                      </div>

                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>

          </div>
        )}

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={`Create New ${activeTab}`}
        >
          <form onSubmit={handleSubmit} className="space-y-4">

            <Select
              value={formData.type}
              onChange={(e: any) =>
                setFormData({ ...formData, type: e.target.value })
              }
              options={[
                { label: 'Event', value: 'Event' },
                { label: 'News Announcement', value: 'News' },
              ]}
            />

            <Input
              placeholder="Title"
              value={formData.title}
              onChange={(e: any) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />

            <textarea
              rows={3}
              className={`w-full rounded-lg border px-3 py-2 text-sm
                ${theme === 'dark'
                  ? 'bg-zinc-900 border-zinc-700 text-zinc-100'
                  : 'bg-white border-zinc-300 text-zinc-900'}`}
              placeholder="Description..."
              value={formData.description}
              onChange={(e: any) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />

            <Input
              type="date"
              value={formData.date}
              onChange={(e: any) =>
                setFormData({ ...formData, date: e.target.value })
              }
            />

            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="ghost"
                type="button"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </Button>

              <Button isLoading={submitting} type="submit">
                Publish {formData.type}
              </Button>
            </div>

          </form>
        </Modal>

      </DashboardContent>
    </DashboardLayout>
  );
};
