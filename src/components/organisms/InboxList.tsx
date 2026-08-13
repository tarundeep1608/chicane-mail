'use client';

import { useEmailStore } from '@/store/emailStore';
import { EmailListItem } from '@/components/molecules/EmailListItem';
import { Inbox as InboxIcon, ArrowDown, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function InboxList() {
  const { filteredThreads, selectedThreadId, selectThread, starThread, selectedFolder, searchQuery } = useEmailStore();

  // Separate pinned and unpinned
  const pinnedThreads = filteredThreads.filter(t => t.isPinned);
  const unpinnedThreads = filteredThreads.filter(t => !t.isPinned);

  const folderLabel = selectedFolder.charAt(0).toUpperCase() + selectedFolder.slice(1);

  return (
    <section
      className="h-full flex flex-col bg-surface-0 border-r-2 border-border-default"
      aria-label="Email list"
    >
      {/* Header */}
      <header className="flex items-center justify-between px-6 h-16 border-b-2 border-border-default flex-shrink-0 bg-surface-1">
        <h1 className="text-xl font-bold text-text-primary">{folderLabel}</h1>
        <div className="flex items-center gap-1 text-xs font-bold text-text-tertiary font-mono">
          <ArrowUp className="w-4 h-4" /><ArrowDown className="w-4 h-4" />
          <span className="ml-1">navigate</span>
        </div>
      </header>

      {/* Email list */}
      <div className="flex-1 overflow-y-auto pt-2">
        {filteredThreads.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center h-full px-8 text-center"
          >
            <div className="w-16 h-16 border-2 border-border-default bg-surface-2 flex items-center justify-center mb-4 shadow-[4px_4px_0px_var(--brutalist-shadow-color)]">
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
          <div role="listbox" aria-label="Email threads">
            {/* Pinned threads */}
            {pinnedThreads.length > 0 && (
              <>
                <div className="px-5 py-2 text-[11px] font-bold text-text-primary uppercase tracking-wider bg-surface-1 border-b-2 border-border-default flex items-center gap-2">
                  📌 Pinned
                </div>
                <AnimatePresence mode="popLayout">
                  {pinnedThreads.map(thread => (
                    <EmailListItem
                      key={thread.id}
                      thread={thread}
                      isSelected={selectedThreadId === thread.id}
                      onSelect={() => selectThread(thread.id)}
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
              <div className="px-5 py-2 text-[11px] font-bold text-text-primary uppercase tracking-wider bg-surface-1 border-b-2 border-border-default">
                Everything Else
              </div>
            )}
            <AnimatePresence mode="popLayout">
              {unpinnedThreads.map(thread => (
                <EmailListItem
                  key={thread.id}
                  thread={thread}
                  isSelected={selectedThreadId === thread.id}
                  onSelect={() => selectThread(thread.id)}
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
      <div className="px-6 py-4 border-t-2 border-border-default text-xs text-text-tertiary font-mono flex-shrink-0 font-bold bg-surface-1">
        {filteredThreads.length} thread{filteredThreads.length !== 1 ? 's' : ''}
        {searchQuery && ` · filtered by "${searchQuery}"`}
      </div>
    </section>
  );
}
