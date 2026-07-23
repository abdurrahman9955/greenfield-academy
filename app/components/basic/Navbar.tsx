import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {  ArrowRight, Menu, X } from 'lucide-react';

type NavbarProps = {activePage: string;};

export const Navbar = ({ activePage }: NavbarProps) => {

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Academics', id: 'academics' },
    { name: 'Admissions', id: 'admissions' },
    { name: 'Branches', id: 'branches' },
    { name: 'News', id: 'news' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 border-b 
    ${scrolled ? 'bg-zinc-950/80 backdrop-blur-xl border-zinc-800/50 py-3' : 'bg-transparent border-transparent py-6'}`}>
      <div className="container mx-auto px-6 lg:px-6 flex justify-between items-center">
        {/* Logo */}
      <a href='#home'>
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center font-bold text-xl 
          text-zinc-950 shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-transform group-hover:scale-105">
            I
          </div>
          <div>
            <span className="text-xl font-medium tracking-tight block leading-none text-zinc-50">INFOBEATLIVE</span>
            <span className="text-[9px] tracking-[0.3em] font-medium uppercase text-zinc-400">SCHOOL PLATFORMS</span>
          </div>
        </div>
      </a>

        <div className="hidden lg:flex items-center gap-8 bg-zinc-900/50 backdrop-blur-md px-6 py-2.5 
        rounded-full border border-zinc-800/50">
          {navLinks.map(link => (
            <button key={link.id}
                className={`text-xs font-medium uppercase tracking-widest transition-all hover:text-amber-400 
                ${activePage === link.id ? 'text-zinc-400' : 'text-zinc-400'}`} >
               <a href={`#${link.id}`}> {link.name} </a>
            </button>
          ))}
        </div>

        <div className="hidden lg:block">
          <button className="bg-zinc-50 text-zinc-950 px-6 py-2.5 rounded-full text-sm font-bold transition-all 
              hover:bg-amber-500 hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] active:scale-95" >
              <a href='#admissions'>Apply Now</a>
          </button>
        </div>

        <button className="lg:hidden p-2 text-zinc-400 hover:text-zinc-50" 
          onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 w-full bg-zinc-950/95 backdrop-blur-xl border-b 
            border-zinc-800/50"
          >
            <div className="flex flex-col p-6 gap-2">
              {navLinks.map(link => (
                <button key={link.id} 
                  onClick={() => setIsOpen(false)}
                  className="text-left text-lg font-medium text-zinc-300 py-3 border-b border-zinc-800/50 
                  hover:text-amber-500 hover:pl-2 transition-all">
                  <a href={`#${link.id}`}> {link.name} </a>
                </button>
              ))}
              <button  onClick={() => setIsOpen(false)}
                className=" w-full bg-amber-500 text-zinc-950 py-4 rounded-xl mt-4 font-bold text-sm
                 tracking-widest uppercase">
                <a href='/dashboard/main' target="_blank" rel="noopener noreferrer"> <span>View Portal Demo Now</span></a>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

