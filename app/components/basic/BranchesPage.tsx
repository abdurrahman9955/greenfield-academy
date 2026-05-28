import { MapPin } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const SCHOOL_THEME = {
  primary: '#000147', // Oxford Blue
  secondary: '#D4AF37', // Metallic Gold
  accent: '#fdfcf0', // Creamy White
  text: '#000147',
  muted: '#64748b'
};

const BRANCHES = [
  {
    id: 'abuja-main',
    name: 'Abuja International Campus',
    location: 'Maitama, Abuja',
    type: 'Nursery, Primary, Secondary & Tahfiz',
    description: 'Our flagship campus featuring state-of-the-art laboratories and Olympic-standard sports facilities.',
    principal: 'Dr. Chinedu Okoro',
    phone: '+234 800 000 1111'
  },
  {
    id: 'lagos-lekki',
    name: 'Lekki Peninsula Branch',
    location: 'Lekki Phase 1, Lagos',
    type: 'Nursery, Primary, Secondary',
    description: 'A serene learning environment focused on early years development and British-Nigerian curriculum integration.',
    principal: 'Mrs. Amina Yusuf',
    phone: '+234 800 000 2222'
  },
  {
    id: 'kano-tahfiz',
    name: 'Kano Excellence Center',
    location: 'Nassarawa GRA, Kano',
    type: 'Nursery, Primary, Secondary & Tahfiz',
    description: 'Specialized center for academic excellence and advanced Quranic Hifz programs.',
    principal: 'Sheikh Ibrahim Musa',
    phone: '+234 800 000 3333'
  }
];


export const BranchesPage = () => (
  <div className="pt-0 min-h-screen bg-zinc-700">
    <div className="container mx-auto px-6 py-8">
      <SectionHeading subtitle="Locations" title="Our Branches Across Nigeria" centered />
      <div className="space-y-12">
        {BRANCHES.map((branch, i) => (
          <div key={i} className={`flex flex-col lg:flex-row gap-10 items-center p-10 
          rounded-3xl border ${i % 2 === 0 ? 'bg-zinc-600' : 'bg-zinc-600'} shadow-md`}>
            <div className="lg:w-1/3">
              <div className="w-full aspect-video bg-slate-300 rounded-2xl flex items-center justify-center text-slate-400">
                <MapPin size={48} />
              </div>
            </div>
            <div className="lg:w-2/3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <h3 className="text-2xl font-bold text-navy-500">{branch.name}</h3>
                <div className="flex items-center gap-2 text-gold-600 font-bold" style={{ color: SCHOOL_THEME.secondary }}>
                  <MapPin size={18} /> {branch.location}
                </div>
              </div>
              <p className="text-slate-200 mb-6 leading-relaxed">{branch.description}</p>
              <div className="grid sm:grid-cols-3 gap-6">
                <div>
                  <div className="text-[10px] uppercase font-bold text-yellow-500 mb-1">Levels</div>
                  <div className="text-sm font-bold text-navy-100">{branch.type}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-yellow-500 mb-1">Lead Admin</div>
                  <div className="text-sm font-bold text-navy-100">{branch.principal}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-yellow-500 mb-1">Contact</div>
                  <div className="text-sm font-bold text-navy-100">{branch.phone}</div>
                </div>
              </div>
              <div className="mt-8 flex max-sm:flex-col gap-4">

                 <a href='#admissions'><button className="bg-navy-900 text-white px-6 py-2 
                 rounded-lg text-sm font-bold max-sm:w-full" 
                 style={{ backgroundColor: SCHOOL_THEME.primary }}>Apply Here Now</button></a>
                
                 <a href='/dashboard/main' target="_blank" rel="noopener noreferrer">
                 <button className="border border-slate-200 px-6 py-2 rounded-lg text-sm 
                 text-white font-bold">Existing Student? Login</button></a>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);
