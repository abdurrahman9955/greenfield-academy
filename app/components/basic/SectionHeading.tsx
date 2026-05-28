import { motion } from 'framer-motion';

const SCHOOL_THEME = {
  primary: '#002147', // Oxford Blue
  secondary: '#f4AF37', // Metallic Gold
  accent: '#fdfcf0', // Creamy White
  text: '#1a1a1a',
  muted: '#64748b'
};

type SectionHeadingProps = {
  title: string;
  subtitle: string;
  centered?: boolean; 
};

export const SectionHeading = ({ title, subtitle, centered = false }: SectionHeadingProps) => (

  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="inline-block px-4 py-1 mb-4 text-xs font-bold tracking-widest text-gold-600 
      uppercase bg-gold-50 rounded-full"
      style={{ color: SCHOOL_THEME.secondary, backgroundColor: `${SCHOOL_THEME.secondary}15` }}
    >
      {subtitle}
    </motion.div>
    <h2 className="text-2xl md:text-4xl font-bold text-slate-100 leading-tight">
      {title}
    </h2>
    <div className={`h-1 w-20 mt-4 bg-gold-600 ${centered ? 'mx-auto' : ''}`} 
    style={{ backgroundColor: SCHOOL_THEME.secondary }} 
    />
  </div>
);