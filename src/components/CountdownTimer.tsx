'use client';

import { useState, useEffect } from 'react';

interface CountdownTimerProps {
  targetDate: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const calculateTimeLeft = () => {
      const difference = new Date(targetDate).getTime() - new Date().getTime();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!mounted) {
    return (
      <div className="flex justify-center gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 min-w-[80px]">
            <div className="text-3xl font-bold text-accent-500">--</div>
            <div className="text-xs text-neutral-500 uppercase tracking-wider">---</div>
          </div>
        ))}
      </div>
    );
  }

  const timeBlocks = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Minutes' },
    { value: timeLeft.seconds, label: 'Seconds' },
  ];

  return (
    <div className="flex justify-center gap-3 sm:gap-4">
      {timeBlocks.map((block) => (
        <div
          key={block.label}
          className="bg-neutral-900 border border-neutral-800 rounded-lg p-3 sm:p-4 min-w-[70px] sm:min-w-[80px]"
        >
          <div className="text-2xl sm:text-3xl font-bold text-accent-500 countdown-pulse">
            {String(block.value).padStart(2, '0')}
          </div>
          <div className="text-xs text-neutral-500 uppercase tracking-wider">{block.label}</div>
        </div>
      ))}
    </div>
  );
}
