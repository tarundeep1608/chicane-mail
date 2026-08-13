'use client';

import { Contact } from '@/data/types';

interface AvatarProps {
  contact: Contact;
  size?: 'sm' | 'md' | 'lg';
  showStatus?: boolean;
}

const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
};

const statusSizeClasses = {
  sm: 'w-2.5 h-2.5',
  md: 'w-3 h-3',
  lg: 'w-3.5 h-3.5',
};

const statusColors: Record<string, string> = {
  online: 'bg-status-online',
  away: 'bg-status-away',
  busy: 'bg-status-busy',
  dnd: 'bg-status-busy',
  offline: 'bg-status-offline',
};

// Generate a deterministic solid color from name
function getColor(name: string): string {
  const colors = [
    'bg-[#E43D12]',
    'bg-[#EFB11D]',
    'bg-[#2B5B84]',
    'bg-[#15803d]',
    'bg-[#7e22ce]',
    'bg-[#b91c1c]',
    'bg-[#0369a1]',
  ];
  const index = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
  return colors[index];
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function Avatar({ contact, size = 'md', showStatus = false }: AvatarProps) {
  const colorClass = getColor(contact.name);
  const initials = getInitials(contact.name);

  return (
    <div className="relative inline-flex flex-shrink-0">
      <div
        className={`${sizeClasses[size]} ${colorClass} flex items-center justify-center font-bold text-white border-2 border-border-default shadow-[2px_2px_0px_var(--brutalist-shadow-color)]`}
        aria-label={contact.name}
      >
        {initials}
      </div>
      {showStatus && (
        <span
          className={`absolute -bottom-1 -right-1 ${statusSizeClasses[size]} ${statusColors[contact.status]} rounded-none border-2 border-border-default shadow-[1px_1px_0px_var(--brutalist-shadow-color)] z-10`}
          aria-label={`Status: ${contact.status}`}
        />
      )}
    </div>
  );
}
