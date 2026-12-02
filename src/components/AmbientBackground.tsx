import React from 'react';

export const AmbientBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-grain"
    >
      {/* Top-right warm orange/peach blob */}
      <div
        className="animate-blob-1 absolute -top-28 -right-24 h-[460px] w-[460px] rounded-full opacity-35 dark:opacity-20 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(252,128,25,0.55) 0%, rgba(255,154,61,0.22) 60%, transparent 100%)',
        }}
      />
      {/* Mid-left soft peach blob */}
      <div
        className="animate-blob-2 absolute top-[38%] -left-32 h-[420px] w-[420px] rounded-full opacity-30 dark:opacity-15 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,180,120,0.5) 0%, rgba(252,128,25,0.18) 60%, transparent 100%)',
        }}
      />
      {/* Bottom-right subtle warm glow */}
      <div
        className="animate-blob-1 absolute -bottom-32 right-[15%] h-[380px] w-[380px] rounded-full opacity-25 dark:opacity-15 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,154,61,0.4) 0%, rgba(96,178,70,0.12) 65%, transparent 100%)',
        }}
      />
    </div>
  );
};
