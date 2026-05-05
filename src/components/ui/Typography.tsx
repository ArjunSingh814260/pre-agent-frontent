import React from 'react';

interface TypographyProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export const H1: React.FC<TypographyProps> = ({ children, className = '' }) => (
  <h1 className={`text-h1 text-white ${className}`}>{children}</h1>
);

export const H2: React.FC<TypographyProps> = ({ children, className = '' }) => (
  <h2 className={`text-h2 text-white ${className}`}>{children}</h2>
);

export const H3: React.FC<TypographyProps> = ({ children, className = '' }) => (
  <h3 className={`text-h3 text-white ${className}`}>{children}</h3>
);

export const Body: React.FC<TypographyProps & { size?: 'lg' | 'sm' }> = ({ 
  children, 
  className = '', 
  size = 'lg' 
}) => {
  const sizeClass = size === 'lg' ? 'text-body-lg' : 'text-body-sm';
  return <p className={`${sizeClass} text-on-surface-variant ${className}`}>{children}</p>;
};

export const Label: React.FC<TypographyProps> = ({ children, className = '' }) => (
  <span className={`text-label-caps ${className}`}>{children}</span>
);
