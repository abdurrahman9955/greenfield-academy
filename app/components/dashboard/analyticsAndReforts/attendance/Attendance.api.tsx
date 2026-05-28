import { studentsMockData } from './students.data';

export const fetchStudents = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(studentsMockData);
    }, 500);
  });
};

export const createAttendanceRegister = async (payload: any) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(payload), 800);
  });
};