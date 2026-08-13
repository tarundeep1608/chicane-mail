'use client';

import { TopAppBar } from '@/components/organisms/TopAppBar';
import { Sidebar } from '@/components/organisms/Sidebar';
import { InboxList } from '@/components/organisms/InboxList';
import { ThreadView } from '@/components/organisms/ThreadView';
import { ToastContainer } from '@/components/organisms/ToastContainer';
import { ComposeModal } from '@/components/organisms/ComposeModal';
import { KeyboardShortcutsModal } from '@/components/organisms/KeyboardShortcutsModal';
import { SettingsModal } from '@/components/organisms/SettingsModal';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { useEmailStore } from '@/store/emailStore';
import { useUIStore } from '@/store/uiStore';
import { motion, AnimatePresence } from 'framer-motion';

import { useEffect } from 'react';

export function EmailClientLayout() {
  useKeyboardShortcuts();
  const { selectedThreadId } = useEmailStore();
  const { themeMode, mobileView } = useUIStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode);
  }, [themeMode]);

  return (
    <div
      className="h-[100dvh] flex flex-col overflow-hidden bg-surface-0 transition-colors"
    >
      <TopAppBar />

      <div className="flex-1 flex overflow-hidden bg-surface-2/30">
        {/* Sidebar */}
        <div
          className={`h-full border-r border-border-subtle ${
            mobileView === 'sidebar' ? 'w-full md:w-auto flex' : 'hidden md:flex'
          }`}
        >
          <Sidebar />
        </div>

        {/* Main content area — hidden on mobile when sidebar is open */}
        <div className={`flex-1 flex min-w-0 h-full relative ${
          mobileView === 'sidebar' ? 'hidden md:flex' : 'flex'
        }`}>
          <AnimatePresence mode="wait">
            {!selectedThreadId ? (
              <motion.div
                key="inbox"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="w-full h-full flex flex-col"
              >
                <InboxList />
              </motion.div>
            ) : (
              <motion.div
                key="thread"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                className="w-full h-full flex flex-col"
              >
                <ThreadView />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Overlays */}
      <ComposeModal />
      <KeyboardShortcutsModal />
      <SettingsModal />
      <ToastContainer />
    </div>
  );
}
