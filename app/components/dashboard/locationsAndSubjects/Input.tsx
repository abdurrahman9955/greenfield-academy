'use client';
import { useTheme } from "@/app/context/ThemeContext";

export const Input = ({ icon: Icon, className = '', ...props }: any) => {
  const { theme } = useTheme();

  return (
    <div className="relative">
      {Icon && (
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
          <Icon className="h-5 w-5 text-zinc-400" />
        </div>
      )}

      <input
        className={`block w-full rounded-lg border px-3 py-2 text-sm
          ${theme === 'dark'
            ? 'bg-zinc-900 border-zinc-700 text-zinc-100'
            : 'bg-white border-zinc-300 text-zinc-900'}
          ${Icon ? 'pl-10' : ''}
          ${className}`}
        {...props}
      />
    </div>
  );
};

