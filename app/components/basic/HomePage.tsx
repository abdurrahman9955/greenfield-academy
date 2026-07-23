import { motion } from 'framer-motion';
import { MapPin, BookOpen, Users, Award, CheckCircle2, GraduationCap,  ShieldCheck, Heart, ArrowRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const NEWS = [
  { id: 1, 
    title: 'Annual Inter-House Sports 2024', 
    date: 'Oct 15, 2024', 
    excerpt: 'A celebration of athleticism and teamwork at our flagship campus.', 
    tag: 'Events',
    image:'/image1.png' 
  },
  
    { id: 2, 
    title: 'Outstanding IGCSE Results', 
    date: 'Sep 28, 2024', 
    excerpt: '98% of our students achieved A*-C grades in the recent international exams.', 
    tag: 'Academic',
    image:'/image2.png' 
   },
  
    { id: 3, 
    title: 'New AI & Robotics Lab Launch', 
    date: 'Aug 12, 2024', 
    excerpt: 'Integrating advanced technology into our core primary and secondary curriculum.', 
    tag: 'Innovation',
    image:'/image3.png' 
   },

];
  
export const HomePage = () => {
  return (
    <main className="bg-zinc-950 min-h-screen text-zinc-50 font-sans selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* 1. HERO SECTION (Side by side: Text Left, Image Right) */}
      <section className="relative xl:min-h-screen h-auto flex flex-col lg:flex-row items-center pt-12 overflow-hidden">
        {/* Left Side: Text Content */}
        <div className="w-full lg:w-1/2 px-6  lg:pr-12 pt-16 lg:py-12 relative z-20 flex flex-col justify-center order-1">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-zinc-900/80 border border-zinc-800 
              mb-8 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-300">Enrollment Open 2026</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-medium tracking-tight leading-[1.1] mb-6">
              Shaping <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600 
              font-serif italic">Visionaries</span> <br />
              for Tomorrow.
            </h1>
            
            <p className="text-zinc-400 text-lg md:text-xl mb-10 leading-relaxed max-w-xl font-light">
              Infobeatlive provides a world-class educational ecosystem. We blend advanced digital integration 
              with uncompromising academic excellence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
             
              <a href='#admissions'><button  className="bg-amber-500 max-sm:w-full hover:bg-amber-400 text-zinc-950 px-8 py-4 
              rounded-full font-bold text-sm tracking-wide flex items-center justify-center gap-3 transition-all" >
                Start Application <ArrowRight size={18} />
              </button></a>

              <a href='/dashboard/main' target="_blank" rel="noopener noreferrer"><button  className="bg-zinc-900/50 max-sm:w-full hover:bg-zinc-800 border border-zinc-700 
                text-zinc-50 px-8 py-4 rounded-full font-medium text-sm tracking-wide transition-all backdrop-blur-md">
                 View Portal Demo Now
              </button></a>
            </div>
          </motion.div>
        </div>
        
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative order-2 w-full lg:w-1/2 xl:h-[70vh] py-6 px-6"
          >
            <div className="rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
              <img
                src="/image9.png"
                className="w-full sm:h-[500px]  object-cover"
              />
            </div>
          </motion.div>

      </section>

      {/* 2. STATS SECTION */}
      <section className="relative pb-6 px-6 lg:px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8">
            {[
              { label: 'Global Students', val: '2,500+', icon: Users },
              { label: 'Elite Campuses', val: '08', icon: MapPin },
              { label: 'Academic Success', val: '99%', icon: Award },
              { label: 'Expert Faculty', val: '150+', icon: GraduationCap },
            ].map((stat, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={i} 
                className="bg-zinc-900/60 backdrop-blur-lg border border-zinc-800/50 p-6 lg:p-8 
                rounded-3xl flex flex-col items-start hover:bg-zinc-800/50 transition-colors" >
                <stat.icon size={24} className="text-amber-500 mb-6" />
                <div className="text-3xl lg:text-4xl font-medium text-zinc-50 tracking-tight mb-2">{stat.val}</div>
                <div className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US (Side by side: Text Left, Image Right) */}
      <section className="py-6 bg-zinc-900 border-t border-zinc-900 relative overflow-hidden">
        {/* Aesthetic Background Glow */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px] -translate-y-1/2 z-0" />
        
        <div className="container mx-auto px-6 lg:px-16 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-6">
            
            {/* Left Side: Text */}
            <div className="w-full lg:w-1/2 order-1">
              <SectionHeading subtitle="The Luminary Difference" title="Academic Excellence." />
              <p className="text-zinc-200 text-lg mb-10 leading-relaxed font-light">
                We design an immersive environment where rigorous intellectual pursuit meets cutting-edge 
                innovation. Our methodology prepares students not just to participate in the global economy, but to lead it.
              </p>
              
              <div className="space-y-6 mb-12">
                {[
                  { title: 'Cambridge Accredited', desc: 'Internationally recognized curriculum standards.' },
                  { title: 'Advanced Facilities', desc: 'AI labs, robotics centers, and premium athletic complexes.' },
                  { title: 'Holistic Development', desc: 'Integrating moral intelligence with academic prowess.' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-zinc-900/50 border 
                    border-transparent hover:border-zinc-800 transition-colors">
                    <div className="mt-1 bg-zinc-900 p-2 rounded-lg border border-zinc-800">
                      <CheckCircle2 className="text-amber-500" size={18} />
                    </div>
                    <div>
                      <h4 className="text-zinc-50 font-medium text-lg">{item.title}</h4>
                      <p className="text-zinc-400 text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a href='#about'>
              <button  className="group flex items-center gap-3 text-amber-500 font-medium text-sm 
                tracking-widest uppercase"> View Our Philosophy 
                <span className="w-8 h-[1px] bg-amber-500 group-hover:w-12 transition-all"></span>
              </button></a>
            </div>

            <div className="w-full lg:w-1/2 order-2 relative">
               <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10 rounded-3xl" />
               <div className="relative z-0 rounded-3xl overflow-hidden border border-zinc-800 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                 <motion.img 
                   whileHover={{ scale: 1.05 }}
                   transition={{ duration: 0.7 }}
                   src="/image10.png" 
                   className="w-full aspect-[6/5] object-cover grayscale-[30%] opacity-90"
                   alt="Student Experience"
                 />
               </div>
               
               <div className="absolute -bottom-6 -left-6 bg-zinc-900/80 backdrop-blur-xl p-6 rounded-2xl 
                 border border-zinc-800 shadow-2xl z-20 hidden md:flex items-center gap-4">
                 <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center 
                 text-zinc-950 font-bold">1st</div>
                 <div>
                   <div className="text-zinc-50 font-medium text-sm">Ranked Institution</div>
                   <div className="text-zinc-400 text-xs mt-1">West African Region</div>
                 </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-6  bg-zinc-900/30 border-t border-zinc-900">
        <div className="container mx-auto px-6">
          <SectionHeading subtitle="Curriculum" title="Pathways to Mastery" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Early Years', desc: 'Foundational cognitive development in a hyper-modern setting.', icon: Heart },
              { title: 'Primary', desc: 'Core analytical skills, bilingual proficiency, and digital literacy.', icon: BookOpen },
              { title: 'Secondary', desc: 'Pre-university specialization focusing on global leadership.', icon: GraduationCap },
              { title: 'Tahfiz & Morals', desc: 'Deep character building and specialized religious studies.', icon: ShieldCheck },
            ].map((prog, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="bg-zinc-900/50 backdrop-blur-sm p-8 rounded-3xl border border-zinc-800 
                hover:border-amber-500/30 group transition-all"
              >
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 
                bg-zinc-950 border border-zinc-800 group-hover:bg-amber-500 group-hover:border-amber-500 transition-colors">
                  <prog.icon size={24} className="text-amber-500 group-hover:text-zinc-950" />
                </div>
                <h3 className="text-xl font-medium text-zinc-50 mb-3">{prog.title}</h3>
                <p className="text-zinc-400 mb-8 text-sm leading-relaxed font-light">{prog.desc}</p>

                <a href='#academics'><button  
                className="w-10 h-10 rounded-full bg-zinc-950 border border-zinc-800 flex items-center 
                justify-center text-zinc-400 group-hover:text-amber-500 group-hover:border-amber-500 transition-colors">
                <ArrowRight size={16} />
                </button></a>

              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-6 bg-zinc-900 border-t border-zinc-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <SectionHeading subtitle="Intelligence" title="Campus Briefings" />
           
            <a href='#news'> <button className="text-xs font-bold uppercase tracking-widest text-zinc-400 
              hover:text-amber-500 transition-colors flex items-center gap-2 mb-4">
              View Archive <ArrowRight size={14} />
            </button></a>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {NEWS.map((post) => (
              <div key={post.id} className="group cursor-pointer ">
                <div className="h-64 bg-zinc-900 rounded-3xl mb-6 relative  overflow-hidden border
                   border-zinc-800 group-hover:border-amber-500/30 transition-colors">
                   <div className="absolute top-4 left-4 bg-zinc-950/80 backdrop-blur border 
                   border-zinc-800 px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest text-amber-500 z-10">
                     {post.tag}
                   </div>
                   <div className="w-full h-full flex items-center justify-center opacity-100 
                       group-hover:scale-105 transition-transform duration-700">
                       <img src={post.image} className="w-full h-full object-cover"/>
                   </div>
                </div>
                <div>
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-xs text-zinc-200 font-mono">{post.date}</span>
                    <span className="w-8 h-[1px] bg-zinc-800"></span>
                  </div>
                  <h3 className="text-xl font-medium text-zinc-50 mb-3 group-hover:text-amber-500 
                   transition-colors">{post.title}</h3>
                  <p className="text-zinc-200 text-sm leading-relaxed font-light">{post.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
