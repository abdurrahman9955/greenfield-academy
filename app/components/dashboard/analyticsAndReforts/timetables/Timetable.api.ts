
import { TimetableEntry } from "./Timetable.types";

const teachers = [
  'Ibrahim Musa', 'Amina Bello', 'Zainab Abubakar',
  'Usman Sadiq', 'Fatima Lawal', 'Abdullahi Yusuf'
];

const subjects = {
  Nursery: ['Basic Literacy', 'Basic Numeracy', 'Creative Arts', 'Basic Science', 'Quranic Memorization'],
  Primary: ['English', 'Mathematics', 'Basic Science', 'Social Studies', 'Computer Studies', 'Islamic Studies'],
  Secondary: ['Mathematics', 'English Literature', 'Biology', 'Chemistry', 'Physics', 'Economics', 'Government']
};

const days = ['Monday','Tuesday','Wednesday','Thursday','Friday'] as const;

const generateMock = (): TimetableEntry[] => {
  const data: TimetableEntry[] = [];

  ['Kano','Kaduna','Abuja'].forEach(branch => {
    (['Primary','Secondary'] as const).forEach(level => {
      const classes = level === 'Primary'
        ? ['Primary 1','Primary 2','Primary 3']
        : ['JSS 1','SS 1'];

      classes.forEach(cls => {
        ['A','B'].forEach(name => {
          days.forEach(day => {
            subjects[level].slice(0, 4).forEach((sub, i) => {
              data.push({
                id: Math.random().toString(),
                branch,
                level,
                classLevel: cls,
                className: name,
                subject: sub,
                teacher: teachers[i],
                day,
                startTime: `${8 + i}:00 AM`,
                endTime: `${9 + i}:00 AM`,
                date: new Date().toISOString()
              });
            });
          });
        });
      });
    });
  });

  return data;
};

export const fetchTimetable = async (): Promise<TimetableEntry[]> => {
  return new Promise(resolve => {
    setTimeout(() => resolve(generateMock()), 800);
  });
};

export const createTimetable = async (entry: TimetableEntry) => {
  return new Promise(resolve => {
    setTimeout(() => resolve(entry), 800);
  });
};