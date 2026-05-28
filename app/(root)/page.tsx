'use client'
import { useState, useEffect } from 'react';
import { GraduationCap, Calendar, MessageSquare } from 'lucide-react';
import { SectionHeading } from '../components/basic/SectionHeading';
import { HomePage } from '../components/basic/HomePage';
import { AboutPage } from '../components/basic/AboutPage';
import { BranchesPage } from '../components/basic/BranchesPage';
import { Navbar } from '../components/basic/Navbar';
import { Footer } from '../components/basic/Footer';


const SCHOOL_THEME = {
  primary: '#002147', 
  secondary: '#D4AF37', 
  accent: '#fdfcf0', 
  text: '#1a1a1a',
  muted: '#64748b'
};

const NEWS = [
  { id: 1, 
    title: 'Annual Inter-House Sports 2024', 
    date: 'Oct 15, 2023', 
    excerpt: 'A celebration of athleticism and teamwork at our Abuja campus.', 
    tag: 'Events',
    image:'/image5.png'
   },

  { id: 2, 
    title: 'Outstanding IGCSE Results', 
    date: 'Sep 28, 2023', 
    excerpt: '98% of our students achieved A*-C grades in the recent exams.', 
    tag: 'Academic',
    image:'/image4.png'
   },

  { id: 3, 
    title: 'New ICT Hub Launch', 
    date: 'Aug 12, 2023', 
    excerpt: 'Integrating AI and Robotics into our primary school curriculum.', 
    tag: 'Innovation',
    image:'/image3.png'
  },
];

export default function App() {
  const [page, setPage] = useState('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  return (
    <div className="font-sans antialiased text-slate-900 selection:bg-gold-500 selection:text-white">
      <Navbar activePage={page} />

         <section id='home'><HomePage /></section>
         <section id='about'><AboutPage /></section>
         <section id='branches'><BranchesPage /></section>

          <div id='academics' className="pt-0 min-h-screen bg-zinc-800">
             <div className="container mx-auto px-6 py-6">
                <SectionHeading subtitle="Our Curriculum" title="Academic Pathways to Success" centered />
                <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                   {[
                     { title: 'Preschool & Nursery', 
                      age: '3 - 5 Years', 
                      focus: 'Introduction to early childhood education focusing on cognitive and social skills.',
                    },

                     { title: 'Primary School', 
                      age: '6 - 11 Years', 
                      focus: 'Mid-level primary education with focus on core foundational subjects.', 
                    },

                    { title: 'Secondary School', 
                      age: '12 - 18 Years', 
                      focus: 'Secondary foundation class preparing students for sciences.',
                    },

                    { title: 'Tahfiz Academy', 
                      age: 'All Ages', 
                      focus: 'Intensive Quranic memorization program with strict Tajweed adherence.',
                    }
                   ].map((prog, i) => (
                     <div key={i} className="bg-zinc-600 p-10 rounded-3xl border shadow-sm flex 
                     flex-col md:flex-row gap-6 hover:shadow-lg transition-all">
                        <div className="w-16 h-16 bg-navy-900 rounded-2xl flex-shrink-0 
                        flex items-center justify-center text-white" style={{ backgroundColor: SCHOOL_THEME.primary }}>
                          <GraduationCap size={32} />
                        </div>
                        <div>
                          <span className="text-gold-600 font-bold text-xs uppercase tracking-widest" 
                          style={{ color: SCHOOL_THEME.secondary }}>{prog.age}</span>
                          <h3 className="text-2xl font-bold text-navy-900 mb-3 mt-1">{prog.title}</h3>
                          <p className="text-slate-100 text-sm leading-relaxed mb-4">{prog.focus}</p>
                          <ul className="grid grid-cols-2 gap-2">
                             {['Literacy', 'Science & Arts', 'Numeracy', 'Quran & Tajweed'].map((s, j) => (
                               <li key={j} className="text-xs text-slate-100 flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-gold-400" 
                                  style={{ backgroundColor: SCHOOL_THEME.secondary }} /> {s}
                               </li>
                             ))}
                          </ul>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>

          <div id='admissions' className="pt-0 min-h-screen bg-zinc-700">
            <div className="container mx-auto px-6 py-6">
               <div className="max-w-4xl mx-auto text-center mb-10">
                  <SectionHeading subtitle="Enroll Today" title="Start Your Child's Journey of Excellence" centered />
                  <p className="text-slate-100">Admission into Greenfield International Schools is competitive 
                  and based on merit. We seek to enroll students who show academic potential and strong character.</p>
               </div>
               
               <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                 {[

                   { step: '01', 
                    title: 'Inquiry', 
                    desc: 'Visit our campus or fill out the online expression of interest form.' },

                   { step: '02', 
                     title: 'Entrance Exam', 
                     desc: 'Students undergo a placement assessment to determine academic standing.' },

                   { step: '03', 
                    title: 'Interview', 
                    desc: 'A meeting between the school leadership, child, and parents.' },

                 ].map((s, i) => (
                   <div key={i} className="text-center border p-8 bg-zinc-600 rounded-2xl relative">
                      <div className="text-6xl font-black text-yellow-500 absolute top-4 left-1/2 
                      -translate-x-1/2 z-0">{s.step}</div>
                      <div className="relative mt-10 z-10">
                        <h4 className="text-xl font-bold text-navy-900 mb-4">{s.title}</h4>
                        <p className="text-sm text-slate-100 leading-relaxed">{s.desc}</p>
                      </div>
                   </div>
                 ))}
               </div>

               <div className="mt-6 max-w-xl mx-auto bg-zinc-600 border shadow-2xl p-10 rounded-3xl">
                  <h3 className="text-2xl font-bold text-center mb-8">Registration Form</h3>
                  <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      
                      <input type="text" placeholder="Student Full Name" 
                      className="w-full p-4 rounded-xl bg-slate-200 border-none text-sm focus:ring-2 focus:ring-gold-500" />
                      
                      <select className="w-full p-4 rounded-xl bg-slate-200 border-none text-sm focus:ring-2 focus:ring-gold-500">
                        <option>Desired Level</option>
                        <option>Nursery</option>
                        <option>Primary</option>
                        <option>Secondary</option>
                        <option>Tahfiz</option>
                      </select>
                    
                    </div>

                    <input type="email" placeholder="Parent Email Address" 
                    className="w-full p-4 rounded-xl bg-slate-200 border-none text-sm focus:ring-2 focus:ring-gold-500" />

                    <input type="tel" placeholder="Parent Phone Number" 
                    className="w-full p-4 rounded-xl bg-slate-200 border-none text-sm focus:ring-2 focus:ring-gold-500" />

                    
                    <textarea placeholder="Write your message" 
                    className="w-full p-4 h-40 rounded-xl bg-slate-200 border-none text-sm focus:ring-2 focus:ring-gold-500" />

                    <button 
                      className="w-full py-4 bg-navy-900 text-white rounded-xl font-bold 
                      hover:bg-slate-800 transition-all shadow-lg"
                      style={{ backgroundColor: SCHOOL_THEME.primary }}
                    >
                      Submit Expression of Interest
                    </button>
                    <p className="text-[10px] text-center text-slate-100 mt-4 uppercase tracking-widest">
                      A member of our admissions team will contact you within 24 hours.</p>
                  </form>
               </div>
            </div>
          </div>

          <div id='news' className="pt-0 h-auto bg-zinc-800">
             <div className="container mx-auto px-6 py-6">
                <SectionHeading subtitle="School News" title="Latest Happenings & Announcements" centered />
                <div className="grid md:grid-cols-3 gap-8">
                  {NEWS.map(post => (
                    <div key={post.id} className="bg-zinc-600 rounded-2xl overflow-hidden 
                    shadow-sm hover:shadow-md border border-slate-800">
                      <div className="h-48 bg-slate-100 flex items-center justify-center">
                        
                          <img src={post.image} className="w-full h-full object-cover"/>

                      </div>
                      <div className="p-8">
                        <div className="text-xs font-bold text-gold-600 uppercase mb-2" 
                        style={{ color: SCHOOL_THEME.secondary }}>{post.tag}</div>
                        <h3 className="text-xl font-bold mb-4">{post.title}</h3>
                        <p className="text-slate-100 text-sm mb-6">{post.excerpt}</p>
                        <button className="font-bold text-navy-900 border-b-2 border-gold-500" 
                        style={{ borderBottomColor: SCHOOL_THEME.secondary }}>Read Article</button>
                      </div>
                    </div>
                  ))}
                </div>
             </div>
          </div>

          <section id='footer'> <Footer /> </section> 

          <button className="fixed bottom-8 right-8 w-14 h-14 bg-green-500 text-white rounded-full flex items-center 
          justify-center shadow-2xl hover:scale-110 transition-transform z-50 group" title="Chat with Us">

            <MessageSquare size={24} />
            <span className="absolute right-16 bg-green-600 text-navy-900 px-4 py-2 rounded-lg text-xs font-bold 
            shadow-lg opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity pointer-events-none">
            Chat With Us On WhatsApp </span>

          </button>
    </div>
  );
}