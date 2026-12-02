import React from 'react';

export const SwiggyLogo: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl swiggy-gradient shadow-md shadow-orange-500/25">
        {/* Original Swiggy Pool pin + ripples SVG */}
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M12 2C8.13 2 5 5.13 5 9C5 13.75 10.6 19.86 11.43 20.73C11.74 21.06 12.26 21.06 12.57 20.73C13.4 19.86 19 13.75 19 9C19 5.13 15.87 2 12 2Z"
            fill="white"
          />
          <circle cx="12" cy="9" r="3" fill="#FC8019" />
          <path
            d="M6.5 21.5C8.1 22.1 10 22.4 12 22.4C14 22.4 15.9 22.1 17.5 21.5"
            stroke="white"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.85"
          />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1.5">
            <span className="text-[19px] font-extrabold tracking-tight text-[#282C3F] dark:text-white">
              Swiggy
            </span>
            <span className="rounded-lg bg-[#FC8019]/15 px-1.5 py-0.5 text-[12px] font-extrabold tracking-tight text-[#FC8019]">
              POOL
            </span>
          </div>
          <span className="text-[10px] font-semibold tracking-wide text-[#686B78] dark:text-slate-400">
            CAMPUS EDITION
          </span>
        </div>
      )}
    </div>
  );
};
