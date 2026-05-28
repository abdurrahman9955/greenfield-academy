'use client';
import { Card } from "./Card";
import { useTheme } from "@/app/context/ThemeContext";

export const SkeletonCard = () => {
  const { theme } = useTheme();

  return (
    <Card className="p-6 animate-pulse">

      <div
        className={`h-4 rounded w-1/3 mb-4
        ${theme === 'dark' ? 'bg-zinc-700' : 'bg-zinc-200'}`}
      />

      <div
        className={`h-8 rounded w-2/3 mb-6
        ${theme === 'dark' ? 'bg-zinc-700' : 'bg-zinc-200'}`}
      />

      <div className="space-y-3">
        <div
          className={`h-3 rounded w-full
          ${theme === 'dark' ? 'bg-zinc-700' : 'bg-zinc-200'}`}
        />
        <div
          className={`h-3 rounded w-5/6
          ${theme === 'dark' ? 'bg-zinc-700' : 'bg-zinc-200'}`}
        />
      </div>

    </Card>
  );
};

