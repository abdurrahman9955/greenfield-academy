

export interface Teacher {
  teacherId: string;
  fullName: string;
  image?: string;

  branch: 'Kano' | 'Kaduna' | 'Abuja';
  level: 'Nursery' | 'Primary' | 'Secondary';

  assignedClass: string; // e.g. "Primary 6 A", "SS2 B"

  subject: string;
  qualifications: string[];

  role?:'Assistant Headmaster' | 'Principal' | 'Vice Principal' | 'Senior Master' | 'Head Master' | 'Assistant Head Master' | "Headmaster" | 'Teacher';

  stateOfOrigin: string;
  status: 'Active' | 'Dismissed' | 'Resigned' | 'Retired';

  phone: string;
  email: string;

  gender: 'Male' | 'Female';
  dateOfBirth: string;
}