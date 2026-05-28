'use client';
import { motion } from 'framer-motion';
import { useTheme } from "@/app/context/ThemeContext";

export const Card = ({
  children,
  className = '',
  hover = false
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) => {
  const { theme } = useTheme();

  return (
    <motion.div
      whileHover={hover ? { y: -4 } : {}}
      className={`rounded-xl shadow-sm border overflow-hidden 
        ${theme === 'dark'
          ? 'bg-zinc-800 border-zinc-700'
          : 'bg-white border-zinc-200'} 
        ${className}`}
    >
      {children}
    </motion.div>
  );
};

