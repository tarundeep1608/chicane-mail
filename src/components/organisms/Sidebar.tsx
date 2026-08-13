'use client';

import { useEmailStore } from '@/store/emailStore';
import { useUIStore } from '@/store/uiStore';
import { Badge } from '@/components/atoms';
import { folders, labels } from '@/data/mockData';
import {
  Inbox, Star, Send, FileEdit, Archive, Trash2,
  PenSquare, Tag
} from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap: Record<string, typeof Inbox> = {
  Inbox, Star, Send, FileEdit, Archive, Trash2,
};

export function Sidebar() {
  const { selectedFolder, setFolder, threads } = useEmailStore();
  const {
    sidebarCollapsed,
    setComposeOpen,
    setMobileView,
  } = useUIStore();

  // Calculate real unread counts
  const getCount = (folderId: string): number => {
    switch (folderId) {
      case 'inbox':
        return threads.filter(t => 
          !t.isRead && t.emails.some(e => !e.isArchived && !e.isDeleted && e.from.id !== 'currentUser')
        ).length;
      case 'starred':
        return threads.filter(t => t.isStarred).length;
      case 'drafts':
        return threads.filter(t => t.emails.some(e => e.subject.includes('[DRAFT]'))).length;
      default:
        return 0;
    }
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? 72 : 280 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="h-full flex flex-col bg-surface-0/70 backdrop-blur-md z-20 pt-4 max-md:!w-full md:w-auto"
      aria-label="Mail navigation"
    >
      {/* Mobile back button */}
      <div className="md:hidden flex items-center gap-3 px-5 pb-4 border-b border-border-subtle mb-4">
        <button
          onClick={() => setMobileView('list')}
          className="flex items-center gap-2 text-sm font-bold text-text-secondary hover:text-text-primary transition-colors"
          aria-label="Back to inbox"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Inbox
        </button>
      </div>
      {/* Compose Button */}
      <div className={`px-5 mb-10 ${sidebarCollapsed ? 'flex justify-center' : ''}`}>
        <button
          onClick={() => setComposeOpen(true)}
          className={`${
            sidebarCollapsed
              ? 'w-14 h-14 flex items-center justify-center rounded-2xl'
              : 'w-full flex items-center gap-3 px-6 py-4 rounded-3xl'
          } bg-chicane-orange text-white font-bold transition-all border border-border-subtle shadow-md hover:shadow-lg hover:-translate-y-[1px] truncate`}
          aria-label="Compose new email"
        >
          <PenSquare className="w-6 h-6 flex-shrink-0" />
          {!sidebarCollapsed && <span className="text-lg tracking-wide whitespace-nowrap overflow-hidden">Compose</span>}
        </button>
      </div>

      {/* Folders */}
      <nav className="flex-1 px-4 pt-2 pb-2 space-y-4 overflow-y-auto" aria-label="Email folders">
        {folders.map(folder => {
          const Icon = iconMap[folder.icon] || Inbox;
          const count = getCount(folder.id);
          const isActive = selectedFolder === folder.id;

          return (
            <button
              key={folder.id}
              onClick={() => {
                setFolder(folder.id);
                setMobileView('list');
              }}
              className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center rounded-2xl mx-auto w-14' : 'justify-between rounded-r-3xl pr-4 pl-6'} gap-4 py-3 border transition-all duration-100 ${
                isActive
                  ? 'bg-chicane-orange-glow text-chicane-orange border-chicane-orange font-bold shadow-sm -translate-y-[1px]'
                  : 'text-text-primary border-transparent hover:border-border-subtle hover:bg-surface-1 hover:shadow-sm hover:-translate-y-[1px]'
              }`}
              aria-current={isActive ? 'page' : undefined}
              title={sidebarCollapsed ? folder.name : undefined}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Icon className="w-6 h-6 flex-shrink-0" />
                {!sidebarCollapsed && <span className="text-base whitespace-nowrap overflow-hidden text-ellipsis">{folder.name}</span>}
              </div>
              {!sidebarCollapsed && count > 0 && (
                <Badge count={count} size="sm" />
              )}
              {sidebarCollapsed && count > 0 && (
                <span className="absolute right-1.5 top-0.5 w-2 h-2 rounded-full bg-chicane-orange" />
              )}
            </button>
          );
        })}

        {/* Labels section */}
        {!sidebarCollapsed && (
          <>
            <div className="pt-8 pb-3 px-4">
              <span className="text-xs font-bold text-text-primary uppercase tracking-wider flex items-center gap-2 whitespace-nowrap overflow-hidden">
                <Tag className="w-5 h-5 flex-shrink-0" />
                Labels
              </span>
            </div>
            {labels.map(label => (
              <button
                key={label.id}
                onClick={() => setMobileView('list')}
                className="w-full flex items-center gap-4 pr-4 pl-6 py-3 border border-transparent hover:border-border-subtle text-text-primary hover:bg-surface-1 hover:shadow-sm hover:-translate-y-[1px] transition-all rounded-r-3xl min-w-0"
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-border-subtle flex-shrink-0"
                  style={{ backgroundColor: `var(--color-label-${label.color})` }}
                />
                <span className="text-base whitespace-nowrap overflow-hidden text-ellipsis">{label.name}</span>
              </button>
            ))}
          </>
        )}
      </nav>

    </motion.aside>
  );
}
