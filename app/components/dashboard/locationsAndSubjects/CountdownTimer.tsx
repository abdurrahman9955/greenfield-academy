'use client';
import { Badge } from "./Badge";
import { useCountdown } from "./UseCountDown";
import { useTheme } from "@/app/context/ThemeContext";

export const CountdownTimer = ({ targetDate }: { targetDate: string }) => {
  const { theme } = useTheme();
  const timeLeft = useCountdown(targetDate);

  const isExpired =
    timeLeft.days <= 0 &&
    timeLeft.hours <= 0 &&
    timeLeft.minutes <= 0 &&
    timeLeft.seconds <= 0;

  if (isExpired) return <Badge variant="success">Event Started / Concluded</Badge>;

  return (
    <div className="flex gap-2">
      {[
        { label: 'Days', value: timeLeft.days },
        { label: 'Hrs', value: timeLeft.hours },
        { label: 'Min', value: timeLeft.minutes },
        { label: 'Sec', value: timeLeft.seconds },
      ].map((unit, i) => (
        <div
          key={i}
          className={`flex flex-col items-center rounded-lg p-2 min-w-[50px]
            ${theme === 'dark' ? 'bg-zinc-800' : 'bg-zinc-100'}`}
        >
          <span className={`text-lg font-bold mb-1
            ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>
            {unit.value.toString().padStart(2, '0')}
          </span>
          <span className="text-[10px] uppercase text-zinc-500 font-semibold">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
};

