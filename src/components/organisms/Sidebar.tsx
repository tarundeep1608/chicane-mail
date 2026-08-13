'use client';

import { useEmailStore } from '@/store/emailStore';
import { useUIStore } from '@/store/uiStore';
import { Badge } from '@/components/atoms';
import { folders, labels } from '@/data/mockData';
import {
  Inbox, Star, Send, FileEdit, Archive, Trash2,
  PenSquare, Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const iconMap: Record<string, typeof Inbox> = {
  Inbox, Star, Send, FileEdit, Archive, Trash2,
};

export function Sidebar() {
  const { selectedFolder, setFolder, threads } = useEmailStore();
  const {
    sidebarCollapsed,
    setComposeOpen,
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
      animate={{ width: sidebarCollapsed ? 72 : 260 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="h-full flex flex-col bg-surface-0 border-r-2 border-border-default z-20 pt-4"
      aria-label="Mail navigation"
    >
      {/* Compose Button */}
      <div className={`px-4 mb-8 ${sidebarCollapsed ? 'flex justify-center' : ''}`}>
        <button
          onClick={() => setComposeOpen(true)}
          className={`btn-brutalist ${
            sidebarCollapsed
              ? 'w-14 h-14 flex items-center justify-center rounded-2xl'
              : 'w-full flex items-center gap-3 px-6 py-4 rounded-3xl'
          } bg-chicane-orange text-white font-bold transition-all shadow-[4px_4px_0px_var(--brutalist-shadow-color)] hover:shadow-[6px_6px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[2px]`}
          aria-label="Compose new email"
        >
          <PenSquare className="w-5 h-5" />
          {!sidebarCollapsed && <span className="text-base tracking-wide">Compose</span>}
        </button>
      </div>

      {/* Folders */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto" aria-label="Email folders">
        {folders.map(folder => {
          const Icon = iconMap[folder.icon] || Inbox;
          const count = getCount(folder.id);
          const isActive = selectedFolder === folder.id;

          return (
            <button
              key={folder.id}
              onClick={() => setFolder(folder.id)}
              className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center rounded-2xl mx-auto w-12' : 'justify-between rounded-r-full pr-4 pl-6'} gap-2 py-2.5 border-2 transition-all duration-100 ${
                isActive
                  ? 'bg-chicane-orange-glow text-chicane-orange border-chicane-orange font-bold shadow-[2px_2px_0px_var(--color-chicane-orange)] -translate-y-[1px]'
                  : 'text-text-primary border-transparent hover:border-border-default hover:bg-surface-1 hover:shadow-[2px_2px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[1px]'
              }`}
              aria-current={isActive ? 'page' : undefined}
              title={sidebarCollapsed ? folder.name : undefined}
            >
              <div className="flex items-center gap-3">
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!sidebarCollapsed && <span className="text-[15px]">{folder.name}</span>}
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
            <div className="pt-6 pb-2 px-3">
              <span className="text-xs font-bold text-text-primary uppercase tracking-wider flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Labels
              </span>
            </div>
            {labels.map(label => (
              <button
                key={label.id}
                className="w-full flex items-center gap-3 pr-4 pl-6 py-2 border-2 border-transparent hover:border-border-default text-text-primary hover:bg-surface-1 hover:shadow-[2px_2px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[1px] transition-all rounded-r-full"
              >
                <span
                  className="w-3 h-3 border-2 border-border-default flex-shrink-0"
                  style={{ backgroundColor: `var(--color-label-${label.color})` }}
                />
                <span className="text-[15px]">{label.name}</span>
              </button>
            ))}
          </>
        )}
      </nav>

    </motion.aside>
  );
}
