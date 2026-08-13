'use client';

import { useEmailStore } from '@/store/emailStore';
import { useUIStore } from '@/store/uiStore';
import { EmailListItem } from '@/components/molecules/EmailListItem';
import { Inbox as InboxIcon, ArrowDown, ArrowUp, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function InboxList() {
  const { filteredThreads, selectedThreadId, selectThread, starThread, selectedFolder, searchQuery } = useEmailStore();
  const { setMobileView } = useUIStore();

  // Separate pinned and unpinned
  const pinnedThreads = filteredThreads.filter(t => t.isPinned);
  const unpinnedThreads = filteredThreads.filter(t => !t.isPinned);

  const folderLabel = selectedFolder.charAt(0).toUpperCase() + selectedFolder.slice(1);

  const handleSelectThread = (id: string) => {
    selectThread(id);
    setMobileView('thread');
  };

  return (
    <section
      className="h-full flex flex-col bg-surface-0"
      aria-label="Email list"
    >
      {/* Header */}
      <header className="flex items-center justify-between px-4 sm:px-6 h-16 border-b border-border-subtle flex-shrink-0 bg-surface-1">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileView('sidebar')}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full border border-border-subtle bg-surface-2 hover:bg-surface-3 transition-colors shadow-sm hover:shadow-md"
            aria-label="Open sidebar"
          >
            <Menu className="w-4 h-4 text-text-primary" />
          </button>
          <h1 className="text-lg sm:text-xl font-bold text-text-primary">{folderLabel}</h1>
        </div>
        <div className="flex items-center gap-1 text-xs font-bold text-text-tertiary font-mono">
          <ArrowUp className="w-4 h-4" /><ArrowDown className="w-4 h-4" />
          <span className="ml-1 hidden sm:inline">navigate</span>
        </div>
      </header>

      {/* Email list */}
      <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-3 sm:py-4 pb-20 space-y-2 sm:space-y-3">
        {filteredThreads.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center h-full px-8 text-center"
          >
            <div className="w-16 h-16 rounded-3xl border border-border-subtle bg-surface-2 flex items-center justify-center mb-4 shadow-md">
              <InboxIcon className="w-8 h-8 text-text-secondary" />
            </div>
            <h3 className="text-base font-bold text-text-secondary mb-2">
              {searchQuery ? 'No results found' : 'All caught up!'}
            </h3>
            <p className="text-sm text-text-tertiary">
              {searchQuery
                ? `No emails matching "${searchQuery}"`
                : `Your ${selectedFolder} is empty. Take a victory lap! 🏁`}
            </p>
          </motion.div>
        ) : (
          <div role="listbox" aria-label="Email threads" className="w-full">
            {/* Pinned threads */}
            {pinnedThreads.length > 0 && (
              <>
                <div className="px-6 py-3 text-xs sm:text-sm font-bold text-text-primary uppercase tracking-wider bg-surface-1 border-b border-border-subtle flex items-center gap-2">
                  📌 Pinned
                </div>
                <AnimatePresence mode="popLayout">
                  {pinnedThreads.map(thread => (
                    <EmailListItem
                      key={thread.id}
                      thread={thread}
                      isSelected={selectedThreadId === thread.id}
                      onSelect={() => handleSelectThread(thread.id)}
                      onStar={(e) => {
                        e.stopPropagation();
                        starThread(thread.id);
                      }}
                    />
                  ))}
                </AnimatePresence>
              </>
            )}

            {/* Regular threads */}
            {unpinnedThreads.length > 0 && pinnedThreads.length > 0 && (
              <div className="px-6 py-3 text-xs sm:text-sm font-bold text-text-primary uppercase tracking-wider bg-surface-1 border-b border-border-subtle">
                Everything Else
              </div>
            )}
            <AnimatePresence mode="popLayout">
              {unpinnedThreads.map(thread => (
                <EmailListItem
                  key={thread.id}
                  thread={thread}
                  isSelected={selectedThreadId === thread.id}
                  onSelect={() => handleSelectThread(thread.id)}
                  onStar={(e) => {
                    e.stopPropagation();
                    starThread(thread.id);
                  }}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Footer status */}
      <div className="px-6 py-4 border-t border-border-subtle text-xs text-text-tertiary font-mono flex-shrink-0 font-bold bg-surface-1">
        {filteredThreads.length} thread{filteredThreads.length !== 1 ? 's' : ''}
        {searchQuery && ` · filtered by "${searchQuery}"`}
      </div>
    </section>
  );
}
