
export type SchoolLevel = 'Nursery' | 'Primary' | 'Secondary';

export interface TimetableEntry {
  id: string;
  branch: string;
  level: SchoolLevel;
  classLevel: string;
  className: string;

  subject: string;
  teacher: string;

  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';

  startTime: string; // "08:00"
  endTime: string;   // "09:00"

  date: string; // ISO
}