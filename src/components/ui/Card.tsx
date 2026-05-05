import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  level?: 1 | 2 | 3;
}

export const Card: React.FC<CardProps> = ({ children, className = '', level = 2 }) => {
  const levels = {
    1: 'bg-surface-container-low',
    2: 'bg-surface-container',
    3: 'bg-surface-container-high',
  };

  return (
    <div className={`${levels[level]} border border-outline-variant rounded-xl ${className}`}>
      {children}
    </div>
  );
};
