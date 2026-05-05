import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'error';
}

export const Badge: React.FC<BadgeProps> = ({ children, className = '', variant = 'primary' }) => {
  const variants = {
    primary: 'bg-primary/10 text-primary border-primary/20',
    secondary: 'bg-secondary/10 text-secondary border-secondary/20',
    error: 'bg-error/10 text-error border-error/20',
  };

  return (
    <span className={`inline-flex items-center px-4 py-1.5 rounded-full font-label-caps text-[10px] tracking-[0.1em] border ${variants[variant]} ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-2 animate-pulse"></span>
      {children}
    </span>
  );
};
