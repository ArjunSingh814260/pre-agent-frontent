import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  icon,
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-bold transition-all active:opacity-80 active:scale-95 disabled:opacity-50 disabled:pointer-events-none';
  
  const variants = {
    primary: 'bg-primary text-on-primary-container hover:opacity-90',
    secondary: 'bg-secondary text-on-secondary hover:bg-opacity-90',
    ghost: 'text-on-surface hover:bg-surface-container-low',
    outline: 'border border-outline-variant text-on-surface hover:bg-surface-container-low',
  };

  const sizes = {
    sm: 'px-3 py-1.5 rounded-sm text-xs',
    md: 'px-4 py-2 rounded-default text-sm',
    lg: 'px-8 py-4 rounded-lg text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {icon && <span className="material-symbols-outlined text-[1.25em]">{icon}</span>}
      {children}
    </button>
  );
};
