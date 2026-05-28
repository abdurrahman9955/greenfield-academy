import { Student } from './types';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

const names = [
  "Amina Bello","Ibrahim Musa","Zainab Abubakar","Usman Sadiq",
  "Fatima Lawal","Abdullahi Yusuf","Maryam Garba","Suleiman Ahmad",
  "Hafsa Kabir","Aliyu Bashir","Safiya Idris","Musa Abdullahi"
];

const branches = ["Kano", "Kaduna", "Abuja"];

const generateStudents = (): Student[] => {
  return Array.from({ length: 18 }).map((_, i) => {
    const level = i % 3 === 0 ? 'Secondary' : i % 2 === 0 ? 'Primary' : 'Nursery';

    return {
      studentId: `STD-${1000 + i}`,
      parentId: `PR-${2000 + (i % 6)}`,
      fullName: names[i % names.length],
      dateOfBirth: new Date(2010 + (i % 5), 5, 10).toISOString(),
      stateOfOrigin: "Kano",
      currentAddress: "Kano, Nigeria",
      parentDetails: {
        fullName: "Parent " + names[i % names.length],
        email: "parent@email.com",
        phoneNumber: "08012345678"
      },
      academicHistory: [
        {
          level,
          branchName: branches[i % branches.length],
          classLevel: level === 'Secondary' ? 'SS 2' : level === 'Primary' ? 'Primary 5' : 'Nursery 2',
          className: ['A','B','C'][i % 3],
          markGrade: ['A','B','A+'][i % 3],
          classPosition: `${i + 1}th`,
          status: 'Active'
        }
      ]
    };
  });
};

let DB = generateStudents();

export const fetchStudentsData = async () => {
  await delay(800);
  return DB;
};

export const updateStudent = async (id: string, updates: Partial<Student>) => {
  await delay(500);
  DB = DB.map(s => s.studentId === id ? { ...s, ...updates } : s);
  return true;
};