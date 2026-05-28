'use client';
import { useTheme } from "@/app/context/ThemeContext";

export const Badge = ({
  children,
  variant = 'default',
  className = ''
}: {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'primary' | 'outline';
  className?: string;
}) => {
  const { theme } = useTheme();

  const variants = {
    default: theme === 'dark'
      ? 'bg-zinc-700 text-zinc-300'
      : 'bg-zinc-100 text-zinc-800',

    success: theme === 'dark'
      ? 'bg-emerald-900/30 text-emerald-400 border border-emerald-800'
      : 'bg-emerald-100 text-emerald-800 border border-emerald-200',

    warning: theme === 'dark'
      ? 'bg-amber-900/30 text-amber-400 border border-amber-800'
      : 'bg-amber-100 text-amber-800 border border-amber-200',

    danger: theme === 'dark'
      ? 'bg-red-900/30 text-red-400 border border-red-800'
      : 'bg-red-100 text-red-800 border border-red-200',

    primary: theme === 'dark'
      ? 'bg-indigo-900/30 text-indigo-400 border border-indigo-800'
      : 'bg-indigo-100 text-indigo-800 border border-indigo-200',

    outline: theme === 'dark'
      ? 'border border-zinc-700 text-zinc-300'
      : 'border border-zinc-300 text-zinc-700',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
