import { useEffect, useState } from "react";

export const Countdown = ({ time }: { time: string }) => {
  const [remaining, setRemaining] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const target = new Date(time);
      const diff = target.getTime() - now.getTime();

      if (diff <= 0) {
        setRemaining('Started');
      } else {
        const mins = Math.floor(diff / 60000);
        setRemaining(`${mins} mins`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [time]);

  return <span className="text-xs text-emerald-500">{remaining}</span>;
};