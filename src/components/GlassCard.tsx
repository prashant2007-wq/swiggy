import React from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  strong?: boolean;
  children: React.ReactNode;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  strong = false,
  className = '',
  children,
  ...rest
}) => {
  return (
    <div
      className={`${
        strong ? 'glass-panel-strong' : 'glass-panel'
      } rounded-[20px] transition-all duration-200 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};
