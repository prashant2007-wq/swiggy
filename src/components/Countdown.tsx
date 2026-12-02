import React, { useEffect, useState } from 'react';

interface CountdownProps {
  initialSeconds: number;
  size?: number;
  compact?: boolean;
}

export const Countdown: React.FC<CountdownProps> = ({
  initialSeconds,
  size = 42,
  compact = false,
}) => {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    setSeconds(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const totalMax = Math.max(initialSeconds, 900);
  const progress = Math.max(0, Math.min(1, seconds / totalMax));
  const strokeWidth = 3.2;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);
  const isUrgent = seconds < 240;

  return (
    <div className="flex items-center gap-2">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-slate-200 dark:text-slate-700"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={isUrgent ? '#E23744' : '#FC8019'}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-all duration-700 ease-linear"
          />
        </svg>
        <span
          className={`absolute text-[10px] font-bold tabular-nums ${
            isUrgent ? 'text-[#E23744]' : 'text-[#282C3F] dark:text-white'
          }`}
        >
          {mins}m
        </span>
      </div>
      {!compact && (
        <div className="flex flex-col leading-tight">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#686B78] dark:text-slate-400">
            Closes in
          </span>
          <span
            className={`text-xs font-bold tabular-nums ${
              isUrgent ? 'text-[#E23744]' : 'text-[#282C3F] dark:text-white'
            }`}
          >
            {formatted}
          </span>
        </div>
      )}
    </div>
  );
};
