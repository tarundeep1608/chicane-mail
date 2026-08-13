'use client';

import { LabelColor } from '@/data/types';

interface BadgeProps {
  count?: number;
  label?: string;
  color?: LabelColor | 'default';
  variant?: 'count' | 'label' | 'external' | 'priority';
  size?: 'sm' | 'md';
}

const colorMap: Record<string, string> = {
  orange: 'bg-label-orange/15 text-label-orange border-label-orange/20',
  blue: 'bg-label-blue/15 text-label-blue border-label-blue/20',
  green: 'bg-label-green/15 text-label-green border-label-green/20',
  red: 'bg-label-red/15 text-label-red border-label-red/20',
  purple: 'bg-label-purple/15 text-label-purple border-label-purple/20',
  yellow: 'bg-label-yellow/15 text-label-yellow border-label-yellow/20',
  cyan: 'bg-label-cyan/15 text-label-cyan border-label-cyan/20',
  default: 'bg-surface-3 text-text-secondary border-border-default',
};

export function Badge({ count, label, color = 'default', variant = 'count', size = 'sm' }: BadgeProps) {
  if (variant === 'count' && count !== undefined) {
    if (count === 0) return null;
    return (
      <span
        className={`inline-flex items-center justify-center ${size === 'sm' ? 'min-w-[20px] h-[20px] text-[10px] px-1' : 'min-w-[24px] h-[24px] text-xs px-1.5'} font-bold bg-chicane-orange text-white border-2 border-border-default shadow-[2px_2px_0px_var(--brutalist-shadow-color)]`}
        aria-label={`${count} items`}
      >
        {count > 99 ? '99+' : count}
      </span>
    );
  }

  if (variant === 'external') {
    return (
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider border-2 border-border-default bg-[#ca8a04] text-white shadow-[2px_2px_0px_var(--brutalist-shadow-color)]">
        <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
        </svg>
        EXT
      </span>
    );
  }

  if (variant === 'priority') {
    const priorityColors: Record<string, string> = {
      critical: 'bg-priority-critical text-white border-border-default',
      high: 'bg-priority-high text-white border-border-default',
      normal: 'bg-priority-normal text-white border-border-default',
      low: 'bg-priority-low text-white border-border-default',
    };
    return (
      <span className={`inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider border-2 shadow-[2px_2px_0px_var(--brutalist-shadow-color)] ${priorityColors[label || 'normal']}`}>
        {label}
      </span>
    );
  }

  if (variant === 'label' && label) {
    return (
      <span className={`inline-flex items-center px-2 py-0.5 text-[11px] font-bold border-2 border-border-default shadow-[2px_2px_0px_var(--brutalist-shadow-color)] ${colorMap[color]}`}>
        {label}
      </span>
    );
  }

  return null;
}
