'use client';

import { ReactNode, ButtonHTMLAttributes } from 'react';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  label: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'ghost' | 'filled' | 'danger';
  active?: boolean;
  badge?: number;
}

const sizeClasses = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
};

const iconSizeClasses = {
  sm: '[&>svg]:w-4 [&>svg]:h-4',
  md: '[&>svg]:w-5 [&>svg]:h-5',
  lg: '[&>svg]:w-6 [&>svg]:h-6',
};

const variantClasses = {
  ghost: 'text-text-secondary hover:text-text-primary hover:bg-surface-hover border-2 border-transparent hover:border-border-default hover:shadow-[2px_2px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[2px] hover:-translate-x-[2px]',
  filled: 'text-text-primary bg-surface-3 border-2 border-border-default shadow-[2px_2px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[1px] hover:-translate-x-[1px] hover:shadow-[3px_3px_0px_var(--brutalist-shadow-color)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
  danger: 'text-text-secondary hover:text-white hover:bg-[#b91c1c] border-2 border-transparent hover:border-border-default hover:shadow-[2px_2px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[2px] hover:-translate-x-[2px]',
};

export function IconButton({
  icon,
  label,
  size = 'md',
  variant = 'ghost',
  active = false,
  badge,
  className = '',
  ...props
}: IconButtonProps) {
  return (
    <button
      aria-label={label}
      title={label}
      className={`relative inline-flex items-center justify-center transition-all duration-150 ${sizeClasses[size]} ${iconSizeClasses[size]} ${variantClasses[variant]} ${active ? 'text-chicane-orange bg-chicane-orange-glow border-border-default shadow-[2px_2px_0px_var(--brutalist-shadow-color)]' : ''} disabled:opacity-40 disabled:pointer-events-none ${className}`}
      {...props}
    >
      {icon}
      {badge !== undefined && badge > 0 && (
        <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 flex items-center justify-center bg-chicane-orange text-[10px] font-bold text-white px-1 border-2 border-border-default shadow-[2px_2px_0px_var(--brutalist-shadow-color)] z-10">
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </button>
  );
}
