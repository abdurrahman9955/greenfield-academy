import { MapPin, Phone, Mail, Globe, Facebook, Twitter, Instagram, Linkedin} from 'lucide-react';

export const Footer = () => (
  <footer className="bg-neutral-950 text-white pt-6 pb-10 overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
          
            <div>
              <span className="text-xl font-bold tracking-tighter block leading-none"> Greenfield </span>
              <span className="text-[10px] tracking-[0.2em] font-medium uppercase text-slate-400"> International Schools </span>
            </div>
          </div>
          <p className="text-slate-100 text-sm leading-relaxed">
            Leading the way in premium education across Nigeria. Our schools are dedicated to academic 
            excellence, leadership development, and character building.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center 
                hover:bg-gold-500 hover:text-white transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-slate-100 text-sm">
            {['Home', 'About Our History', 'Admissions Policy', 'Our Branches', 'Staff Portal', 
            'Student Life'].map((link, i) => (
              <li key={i} className="hover:text-gold-400 cursor-pointer transition-colors">
                {link}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Academics</h4>
          <ul className="space-y-4 text-slate-100 text-sm">
            {['Early Years Foundation', 'Primary Years Program', 'IGCSE & A-Levels', 'Tahfiz Academy', 
             'Extracurriculars', 'Digital Learning'].map((link, i) => (
              <li key={i} className="hover:text-gold-400 cursor-pointer transition-colors">
                {link}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Headquarters</h4>
          <ul className="space-y-4 text-slate-100 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-gold-500 mt-1" />
              <span>Plot 1204, Gana Street, Maitama, Abuja, Nigeria.</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-gold-500" />
              <span>+234 (0) 800 Greenfield</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-gold-500" />
              <span>admissions@greenfieldschools.ng</span>
            </li>
             <li className="flex items-center gap-3">
              <Mail size={18} className="text-gold-500" />
              <span>Privacy Policy</span>
            </li>
             <li className="flex items-center gap-3">
              <Mail size={18} className="text-gold-500" />
              <span>Terms of Service</span>
            </li>
          
          </ul>
        </div>
      </div>

      <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-200 text-xs">
          © {new Date().getFullYear()} Greenfield International Schools. All rights reserved. 
        </p>
        <div className="flex items-center gap-2">
          <Globe size={14} className="text-slate-200" />
          <span className="text-slate-200 text-xs uppercase tracking-widest">Nigeria's Finest Education</span>
        </div>
      </div>
    </div>
  </footer>
);
