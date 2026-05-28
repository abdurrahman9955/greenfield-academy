
type AcademicLevel = 'Nursery' | 'Primary' | 'Secondary' | 'Tahfiz';
type BranchState = 'Kano' | 'Abuja' | 'Kaduna';
type Status = 'Active' | 'Inactive';

export interface Branch {
  id: string;
  name: string;
  state: BranchState;
}

export interface AcademicUnit {
  id: string;
  name: string;
  type: AcademicLevel;
  branchId: string;
  studentCount: number;
  staffCount: number;
  status: Status;
}

export interface ClassModel {
  id: string;
  name: string;
  academicType: AcademicLevel;
  branchId: string;
  subjects: string[];
  teachers: string[];
  capacity: number;
  enrolled: number;
  description: string;
}

export interface Subject {
  id: string;
  name: string;
  category: 'Science' | 'Language' | 'Islamic' | 'Arts' | 'Mathematics' | 'General' | 'Social Science' | 'Technology' ;
  levels: AcademicLevel[];
  description: string;
  weeklyHours: number;
}

export interface EventNews {
  id: string;
  title: string;
  description: string;
  date: string; // ISO String
  type: 'Event' | 'News';
  status: 'Upcoming' | 'Ongoing' | 'Completed' | 'Published';
}


export const branches: Branch[] = [
  ...Array.from({ length: 12 }, (_, i) => ({ id: `kn-${i + 1}`, name: `Kano Main Campus ${i + 1}`, state: 'Kano' as BranchState })),
  ...Array.from({ length: 4 }, (_, i) => ({ id: `abj-${i + 1}`, name: `Abuja Elite Campus ${i + 1}`, state: 'Abuja' as BranchState })),
  ...Array.from({ length: 4 }, (_, i) => ({ id: `kad-${i + 1}`, name: `Kaduna Central ${i + 1}`, state: 'Kaduna' as BranchState }))
];

export const mockAcademics: AcademicUnit[] = branches.flatMap(branch => [
  { id: `ac-nur-${branch.id}`, name: `${branch.name} - Nursery`, type: 'Nursery', branchId: branch.id, studentCount: Math.floor(Math.random() * 150) + 50, staffCount: Math.floor(Math.random() * 15) + 5, status: 'Active' },
  { id: `ac-pri-${branch.id}`, name: `${branch.name} - Primary`, type: 'Primary', branchId: branch.id, studentCount: Math.floor(Math.random() * 300) + 100, staffCount: Math.floor(Math.random() * 25) + 10, status: 'Active' },
  { id: `ac-sec-${branch.id}`, name: `${branch.name} - Secondary`, type: 'Secondary', branchId: branch.id, studentCount: Math.floor(Math.random() * 400) + 150, staffCount: Math.floor(Math.random() * 35) + 15, status: Math.random() > 0.9 ? 'Inactive' : 'Active' },
  { id: `ac-tah-${branch.id}`, name: `${branch.name} - Tahfiz`, type: 'Tahfiz', branchId: branch.id, studentCount: Math.floor(Math.random() * 100) + 30, staffCount: Math.floor(Math.random() * 10) + 3, status: 'Active' }
]);

export const mockClasses: ClassModel[] = [
  { id: 'cl-1', name: 'Nursery Level', academicType: 'Nursery', branchId: 'kn-1', subjects: ['Basic Literacy', 'Numeracy'], teachers: ['Aisha Bello'], capacity: 25, enrolled: 20, description: 'Introduction to early childhood education focusing on cognitive and social skills.' },
  { id: 'cl-2', name: 'Primary Level', academicType: 'Primary', branchId: 'abj-1', subjects: ['Arts', 'Science'], teachers: ['Musa Danjuma'], capacity: 30, enrolled: 28, description: 'Mid-level primary education with focus on core foundational subjects.' },
  { id: 'cl-3', name: 'JSS 1 - 3 Level', academicType: 'Secondary', branchId: 'kad-1', subjects: ['Arts', 'Science'], teachers: ['Dr. Kabir Iliyasu'], capacity: 35, enrolled: 35, description: 'Junior secondary foundation class preparing students for sciences.' },
  { id: 'cl-4', name: 'Tahfiz Classes', academicType: 'Tahfiz', branchId: 'kn-2', subjects: ['Quran Memorization', 'Tajweed'], teachers: ['Ustaz Umar'], capacity: 15, enrolled: 12, description: 'Intensive Quranic memorization program with strict Tajweed adherence.' },
  { id: 'cl-5', name: 'SS 1- 3 Level', academicType: 'Secondary', branchId: 'abj-2', subjects: ['Arts', 'Science'], teachers: ['Dr. Abubajkar Ishak'], capacity: 25, enrolled: 22, description: 'Final year senior secondary for science-inclined high achievers.' },
];

export const mockEventsNews: EventNews[] = [
  {
    id: 'evt-1',
    title: 'End of Term Examinations',
    description: 'Term 2 final exams across all branches.',
    date: new Date(Date.now() + 5 * 86400000).toISOString(),
    type: 'Event',
    status: 'Upcoming'
  },
  {
    id: 'evt-2',
    title: 'Parent-Teacher Meeting',
    description: 'Discussion on student performance and progress.',
    date: new Date(Date.now() + 2 * 86400000).toISOString(),
    type: 'Event',
    status: 'Upcoming'
  },
  {
    id: 'evt-3',
    title: 'Inter-House Sports',
    description: 'Annual sports competition across all houses.',
    date: new Date(Date.now() + 10 * 86400000).toISOString(),
    type: 'Event',
    status: 'Upcoming'
  },
  {
    id: 'evt-4',
    title: 'Quran Competition',
    description: 'Tahfiz students compete in memorization.',
    date: new Date(Date.now() + 7 * 86400000).toISOString(),
    type: 'Event',
    status: 'Upcoming'
  },
  {
    id: 'evt-5',
    title: 'Science Exhibition',
    description: 'طلاب showcase science projects.',
    date: new Date(Date.now() + 12 * 86400000).toISOString(),
    type: 'Event',
    status: 'Upcoming'
  },
  {
    id: 'evt-6',
    title: 'Graduation Ceremony',
    description: 'Graduation for final year students.',
    date: new Date(Date.now() + 20 * 86400000).toISOString(),
    type: 'Event',
    status: 'Upcoming'
  },
  {
    id: 'nws-1',
    title: 'New Abuja Campus Opens',
    description: 'New ultra-modern campus launched.',
    date: new Date(Date.now() - 5 * 86400000).toISOString(),
    type: 'News',
    status: 'Published'
  },
  {
    id: 'nws-2',
    title: 'Science Olympiad Winners',
    description: 'طلاب won national competition.',
    date: new Date(Date.now() - 10 * 86400000).toISOString(),
    type: 'News',
    status: 'Published'
  },
  {
    id: 'nws-3',
    title: 'New Digital Portal Launch',
    description: 'Parents can now track student performance online.',
    date: new Date(Date.now() - 2 * 86400000).toISOString(),
    type: 'News',
    status: 'Published'
  },
  {
    id: 'nws-4',
    title: 'Top WAEC Results',
    description: 'Record-breaking WAEC performance.',
    date: new Date(Date.now() - 7 * 86400000).toISOString(),
    type: 'News',
    status: 'Published'
  },
  {
    id: 'nws-5',
    title: 'New Staff Recruitment',
    description: 'Highly qualified teachers joined the academy.',
    date: new Date(Date.now() - 3 * 86400000).toISOString(),
    type: 'News',
    status: 'Published'
  },
  {
    id: 'nws-6',
    title: 'Expansion to Kaduna',
    description: 'New branch launched in Kaduna.',
    date: new Date(Date.now() - 12 * 86400000).toISOString(),
    type: 'News',
    status: 'Published'
  }
];


export const mockSubjects: Subject[] = [
  {
    id: 'sub-1',
    name: 'Basic Literacy',
    category: 'Language',
    levels: ['Nursery'],
    description: 'Early reading, alphabet recognition, phonics and storytelling.',
    weeklyHours: 3,
  },
  {
    id: 'sub-2',
    name: 'Basic Numeracy',
    category: 'Mathematics',
    levels: ['Nursery'],
    description: 'Counting, number recognition, shapes and simple arithmetic.',
    weeklyHours: 3,
  },
  {
    id: 'sub-3',
    name: 'Creative Arts',
    category: 'Arts',
    levels: ['Nursery'],
    description: 'Drawing, coloring, craft work and creative expression.',
    weeklyHours: 2,
  },
  {
    id: 'sub-4',
    name: 'Basic Science Awareness',
    category: 'Science',
    levels: ['Nursery'],
    description: 'Introduction to environment, nature, animals and body parts.',
    weeklyHours: 2,
  },
  {
    id: 'sub-5',
    name: 'English Language',
    category: 'Language',
    levels: ['Primary'],
    description: 'Grammar, comprehension, writing and oral communication.',
    weeklyHours: 5,
  },
  {
    id: 'sub-6',
    name: 'Mathematics',
    category: 'Mathematics',
    levels: ['Primary'],
    description: 'Basic arithmetic, fractions, geometry and word problems.',
    weeklyHours: 5,
  },
  {
    id: 'sub-7',
    name: 'Basic Science',
    category: 'Science',
    levels: ['Primary'],
    description: 'Human body, environment, plants, and simple experiments.',
    weeklyHours: 4,
  },
  {
    id: 'sub-8',
    name: 'Social Studies',
    category: 'Social Science',
    levels: ['Primary'],
    description: 'Culture, citizenship, geography and community studies.',
    weeklyHours: 3,
  },
  {
    id: 'sub-9',
    name: 'Computer Studies',
    category: 'Technology',
    levels: ['Primary'],
    description: 'Basic computer literacy, typing, and digital awareness.',
    weeklyHours: 2,
  },
  {
    id: 'sub-10',
    name: 'Civic Education',
    category: 'Social Science',
    levels: ['Primary'],
    description: 'Citizenship, rights, responsibilities and national values.',
    weeklyHours: 2,
  },
  {
    id: 'sub-11',
    name: 'Advanced Mathematics',
    category: 'Mathematics',
    levels: ['Secondary'],
    description: 'Algebra, geometry, trigonometry and introductory calculus.',
    weeklyHours: 6,
  },
  {
    id: 'sub-12',
    name: 'English Language & Literature',
    category: 'Language',
    levels: ['Secondary'],
    description: 'Advanced grammar, essay writing and literature analysis.',
    weeklyHours: 5,
  },
  {
    id: 'sub-13',
    name: 'Biology',
    category: 'Science',
    levels: ['Secondary'],
    description: 'Living organisms, human biology and ecosystems.',
    weeklyHours: 4,
  },
  {
    id: 'sub-14',
    name: 'Chemistry',
    category: 'Science',
    levels: ['Secondary'],
    description: 'Chemical reactions, periodic table and lab experiments.',
    weeklyHours: 4,
  },
  {
    id: 'sub-15',
    name: 'Physics',
    category: 'Science',
    levels: ['Secondary'],
    description: 'Energy, forces, motion and electricity fundamentals.',
    weeklyHours: 4,
  },
  {
    id: 'sub-16',
    name: 'Computer Science',
    category: 'Technology',
    levels: ['Secondary'],
    description: 'Programming basics, algorithms and computer systems.',
    weeklyHours: 3,
  },
  {
    id: 'sub-17',
    name: 'Economics',
    category: 'Social Science',
    levels: ['Secondary'],
    description: 'Basic economic principles, demand and supply, markets.',
    weeklyHours: 3,
  },
  {
    id: 'sub-18',
    name: 'Government',
    category: 'Social Science',
    levels: ['Secondary'],
    description: 'Political systems, governance and civic structures.',
    weeklyHours: 3,
  },
  {
    id: 'sub-19',
    name: 'Quranic Memorization',
    category: 'Islamic',
    levels: ['Nursery', 'Primary', 'Secondary', 'Tahfiz'],
    description: 'Structured memorization and revision of the Holy Quran.',
    weeklyHours: 4,
  },
  {
    id: 'sub-20',
    name: 'Tajweed',
    category: 'Islamic',
    levels: ['Primary', 'Secondary', 'Tahfiz'],
    description: 'Rules of Quranic recitation with proper pronunciation.',
    weeklyHours: 5,
  },
  {
    id: 'sub-21',
    name: 'Islamic Studies',
    category: 'Islamic',
    levels: ['Primary', 'Secondary'],
    description: 'Aqeedah, Fiqh, Seerah and moral teachings of Islam.',
    weeklyHours: 4,
  },
];


export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const API = {
  getAcademics: async (): Promise<AcademicUnit[]> => { await delay(600); return [...mockAcademics]; },
  getBranches: async (): Promise<Branch[]> => { await delay(300); return [...branches]; },
  getClasses: async (): Promise<ClassModel[]> => { await delay(700); return [...mockClasses]; },
  getSubjects: async (): Promise<Subject[]> => { await delay(500); return [...mockSubjects]; },
  getEventsNews: async (): Promise<EventNews[]> => { await delay(600); return [...mockEventsNews]; },
  
  createEventNews: async (data: Partial<EventNews>): Promise<EventNews> => {
    await delay(800);
    const newItem = { ...data, id: `en-${Date.now()}` } as EventNews;
    mockEventsNews.push(newItem);
    return newItem;
  },
  deleteEventNews: async (id: string): Promise<boolean> => {
    await delay(600);
    const index = mockEventsNews.findIndex(e => e.id === id);
    if (index > -1) mockEventsNews.splice(index, 1);
    return true;
  }
};
