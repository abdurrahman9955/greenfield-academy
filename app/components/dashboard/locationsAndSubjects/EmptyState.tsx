'use client';
import { useTheme } from "@/app/context/ThemeContext";

export const EmptyState = ({ icon: Icon, title, description, action }: any) => {
  const { theme } = useTheme();

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className={`h-16 w-16 rounded-full flex items-center justify-center mb-4
        ${theme === 'dark' ? 'bg-zinc-800' : 'bg-zinc-100'}`}>
        <Icon className="h-8 w-8 text-zinc-400" />
      </div>

      <h3 className={`${theme === 'dark' ? 'text-zinc-100' : 'text-zinc-900'} text-lg font-medium mb-1`}>
        {title}
      </h3>

      <p className="text-sm text-zinc-500 max-w-sm mb-6">
        {description}
      </p>

      {action && action}
    </div>
  );
};

