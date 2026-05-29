import {  CheckCircle2 } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const SCHOOL_THEME = {
  primary: '#002147', // Oxford Blue
  secondary: '#D4AF37', // Metallic Gold
  accent: '#fdfcf0', // Creamy White
  text: '#1a1a1a',
  muted: '#64748b'
};

export const AboutPage = () => (
  <div className="pt-0 h-auto bg-zinc-900">
    <div className="container mx-auto px-6 py-8">
      <div className="max-w-4xl mx-auto">
        <SectionHeading subtitle="About Us" title="A Tradition of Academic Excellence" centered />
        
        <div className="grid md:grid-cols-2 gap-12 mt-12">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-yellow-600">Our Vision</h3>
            <p className="text-slate-100 leading-relaxed">
              To be a global lighthouse of educational excellence, nurturing well-rounded individuals 
              who possess the knowledge, skills, and character to lead and innovate in an ever-changing world.
            </p>
          </div>
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-yellow-600">Our Mission</h3>
            <p className="text-slate-100 leading-relaxed">
              To provide a transformative learning experience that integrates international standard curriculum 
              with strong moral foundations, leveraging technology and elite mentorship.
            </p>
          </div>
        </div>

        <div className="mt-20 p-12 bg-navy-900 rounded-3xl text-white relative overflow-hidden" 
        style={{ backgroundColor: SCHOOL_THEME.primary }}>
          <div className="relative z-10">
            <h3 className="text-xl sm:text-3xl font-bold mb-6">Our Core Values</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {['Integrity', 'Innovation', 'Excellence', 'Character'].map((val, i) => (
                <div key={i} className="text-center">
                  <div className="w-16 h-16 bg-gold-500/20 rounded-full flex items-center 
                  justify-center mx-auto mb-4 border border-gold-500/50">
                    <CheckCircle2 className="text-gold-400" />
                  </div>
                  <div className="font-bold text-gold-400 uppercase tracking-widest text-xs">{val}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl" />
        </div>
      </div>
    </div>
  </div>
);
