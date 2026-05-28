export type AcademicLevel = 'Nursery' | 'Primary' | 'Secondary';

export interface AcademicRecord {
  level: AcademicLevel;
  branchName: string;
  classLevel: string;
  className: string;
  markGrade: string;
  classPosition: string;
  status: 'Active' | 'Completed' | 'Left' | 'Graduated';
}

export interface ParentDetails {
  fullName: string;
  email: string;
  phoneNumber: string;
}

export interface Student {
  studentId: string;
  parentId: string;
  fullName: string;
  dateOfBirth: string;
  stateOfOrigin: string;
  currentAddress: string;
  parentDetails: ParentDetails;
  academicHistory: AcademicRecord[];
}