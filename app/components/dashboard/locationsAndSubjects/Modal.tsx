'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useTheme } from "@/app/context/ThemeContext";

export const Modal = ({ isOpen, onClose, title, children }: any) => {
  const { theme } = useTheme();

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        
        <motion.div
          className="fixed inset-0 bg-black/50"
          onClick={onClose}
        />

        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          className={`rounded-xl shadow-xl border w-full max-w-lg z-10
            ${theme === 'dark'
              ? 'bg-zinc-900 border-zinc-800'
              : 'bg-white border-zinc-200'}`}
        >
          <div className="flex justify-between p-4 border-b border-zinc-200 dark:border-zinc-800">
            <h3 className="text-lg font-semibold">{title}</h3>
            <button onClick={onClose}>
              <X />
            </button>
          </div>

          <div className="p-6">{children}</div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

