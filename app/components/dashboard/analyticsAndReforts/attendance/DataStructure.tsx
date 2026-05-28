// DataStructure.ts
export const ATTENDANCE_STATUS = ['Present', 'Absent', 'Late'] as const;

export type AttendanceStatus = typeof ATTENDANCE_STATUS[number];

export interface AttendanceRecord {
  studentId: string;
  date: string; 
  status: AttendanceStatus;
}

export interface AttendanceRegister {
  id: string;
  branch: string;
  level: 'Nursery' | 'Primary' | 'Secondary';
  classLevel: string; // e.g. "Primary 1", "JSS 2"
  className: string;  // e.g. "A", "B"
  weekDates: string[]; // Monday → Friday ISO dates
  records: AttendanceRecord[];
}

