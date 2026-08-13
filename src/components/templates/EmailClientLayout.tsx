'use client';

import { TopAppBar } from '@/components/organisms/TopAppBar';
import { Sidebar } from '@/components/organisms/Sidebar';
import { InboxList } from '@/components/organisms/InboxList';
import { ThreadView } from '@/components/organisms/ThreadView';
import { ToastContainer } from '@/components/organisms/ToastContainer';
import { ComposeModal } from '@/components/organisms/ComposeModal';
import { KeyboardShortcutsModal } from '@/components/organisms/KeyboardShortcutsModal';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { useEmailStore } from '@/store/emailStore';
import { useUIStore } from '@/store/uiStore';
import { motion, AnimatePresence } from 'framer-motion';

import { useEffect } from 'react';

export function EmailClientLayout() {
  useKeyboardShortcuts();
  const { selectedThreadId } = useEmailStore();
  const { themeMode } = useUIStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode);
  }, [themeMode]);

  return (
    <div
      className="h-screen flex flex-col overflow-hidden bg-surface-0 transition-colors"
    >
      <TopAppBar />

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - always visible on desktop, hidden on mobile */}
        <div className="hidden md:block h-full">
          <Sidebar />
        </div>

        {/* Main content */}
        <div className="flex-1 flex min-w-0 h-full">
        {/* Inbox List */}
        <div
          className={`h-full ${
            selectedThreadId
              ? 'hidden lg:flex lg:w-[340px] xl:w-[380px] flex-shrink-0'
              : 'flex-1'
          }`}
        >
          <div className="w-full h-full">
            <InboxList />
          </div>
        </div>

        {/* Thread View */}
        <AnimatePresence mode="wait">
          {selectedThreadId ? (
            <motion.div
              key="thread"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex-1 h-full min-w-0"
            >
              <ThreadView />
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="hidden lg:flex flex-1 items-center justify-center h-full"
            >
              <div className="text-center px-8">
                <div className="w-20 h-20 rounded-2xl bg-surface-2 flex items-center justify-center mx-auto mb-6">
                  <svg width="40" height="40" viewBox="0 0 256 256" fill="none" className="opacity-30">
                    <path d="M180 60 H 140 C 110 60 110 110 80 110 H 60" stroke="currentColor" strokeWidth="20" strokeLinecap="round" className="text-text-tertiary"/>
                  </svg>
                </div>
                <h2 className="text-lg font-medium text-text-secondary mb-2">Select an email</h2>
                <p className="text-sm text-text-tertiary max-w-xs mx-auto">
                  Choose a conversation from the list to get started, or press{' '}
                  <kbd className="px-1.5 py-0.5 bg-surface-3 rounded text-[11px] font-mono border border-border-default">c</kbd>{' '}
                  to compose a new message.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>

      {/* Overlays */}
      <ComposeModal />
      <KeyboardShortcutsModal />
      <ToastContainer />
    </div>
  );
}
