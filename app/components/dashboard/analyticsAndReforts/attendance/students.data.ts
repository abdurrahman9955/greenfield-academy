const baseNamesPrimary = [
  'Amina Bello','Ibrahim Musa','Zainab Abubakar','Yusuf Ali','Maryam Sani',
  'Abdul Rahman Usman','Fatima Mohammed','Usman Garba','Hauwa Ibrahim',
  'Bashir Sani','Aisha Yusuf','Musa Bello','Halima Abubakar','Kabir Ahmed',
  'Rahma Suleiman','Sadiq Umar','Nafisa Abdullahi','Ismaila Danladi',
  'Safiya Lawal','Ilyas Bello','Khadija Musa','Haruna Ali','Zara Mohammed',
  'Mustapha Ibrahim','Maryam Bello','Abubakar Sani','Aisha Abdullahi',
  'Abdul Malik','Hajara Usman','Salim Musa'
];

const baseNamesSecondary = [
  'Hassan Ibrahim','Fatima Yusuf','Aminu Bello','Zainab Sani','Usman Musa',
  'Maryam Ali','Ibrahim Abdullahi','Aisha Umar','Kabir Mohammed','Hauwa Sadiq',
  'Yusuf Garba','Rahma Bello','Bashir Danladi','Safiya Ibrahim','Ismaila Musa',
  'Khairat Abdullahi','Sadiq Ali','Zara Usman','Mustapha Bello','Halima Sani',
  'Abubakar Yusuf','Nafisa Musa','Haruna Ibrahim','Maryam Lawal','Abdul Rahman',
  'Hajara Bello','Salim Usman','Aisha Mohammed','Ilyas Sani','Khadija Umar'
];

const classLevelsPrimary = [
  'Primary 1','Primary 2','Primary 3',
  'Primary 4','Primary 5','Primary 6'
];

const classLevelsSecondary = [
  'JSS 1','JSS 2','JSS 3',
  'SS 1','SS 2','SS 3'
];

const branches = ['Kano','Kaduna','Abuja'];
const classNames = ['A','B','C'];

export const studentsMockData = [
 
  ...Array.from({ length: 30 }).map((_, i) => ({
    studentId: `P-${i + 1}`,
    fullName: baseNamesPrimary[i],
    academicHistory: [
      {
        branchName: branches[i % branches.length],
        level: 'Primary',
        classLevel: classLevelsPrimary[i % classLevelsPrimary.length],
        className: classNames[i % classNames.length]
      }
    ]
  })),

  ...Array.from({ length: 30 }).map((_, i) => ({
    studentId: `S-${i + 1}`,
    fullName: baseNamesSecondary[i],
    academicHistory: [
      {
        branchName: branches[i % branches.length],
        level: 'Secondary',
        classLevel: classLevelsSecondary[i % classLevelsSecondary.length],
        className: classNames[i % classNames.length]
      }
    ]
  }))
];

