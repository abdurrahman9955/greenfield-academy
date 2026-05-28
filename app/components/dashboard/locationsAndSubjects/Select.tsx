'use client';
import { ChevronDown } from "lucide-react";
import { useTheme } from "@/app/context/ThemeContext";

export const Select = ({
  icon: Icon,
  options,
  className = '',
  ...props
}: any) => {
  const { theme } = useTheme();

  return (
    <div className="relative">
      
      {Icon && (
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon className="h-5 w-5 text-zinc-400" />
        </div>
      )}

      <select
        className={`block w-full rounded-lg border shadow-sm sm:text-sm px-10 py-2 appearance-none
          ${theme === 'dark'
            ? 'bg-zinc-900 border-zinc-700 text-zinc-100'
            : 'bg-white border-zinc-300 text-zinc-900'}
          focus:border-emerald-500 focus:ring-emerald-500
          ${Icon ? 'pl-10' : ''}
          ${className}`}
        {...props}
      >
        {options.map((opt: any) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
        <ChevronDown className="h-4 w-4 text-zinc-400" />
      </div>

    </div>
  );
};


