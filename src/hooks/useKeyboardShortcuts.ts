'use client';

import { useEffect, useCallback } from 'react';
import { useEmailStore } from '@/store/emailStore';
import { useUIStore } from '@/store/uiStore';

export function useKeyboardShortcuts() {
  const {
    filteredThreads,
    selectedThreadId,
    selectThread,
    starThread,
    deleteThread,
    archiveThread,
    markThreadAsUnread,
  } = useEmailStore();

  const {
    setComposeOpen,
    setShortcutsModalOpen,
    setCommandPaletteOpen,
    setReplyingToEmailId,
    composeOpen,
    shortcutsModalOpen,
    commandPaletteOpen,
    settingsOpen,
  } = useUIStore();

  const isModalOpen = composeOpen || shortcutsModalOpen || commandPaletteOpen || settingsOpen;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Don't handle shortcuts when typing in inputs
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        // But still handle Escape
        if (e.key === 'Escape') {
          (target as HTMLInputElement).blur();
        }
        return;
      }

      // Modal-level shortcuts
      if (e.key === 'Escape') {
        if (commandPaletteOpen) {
          setCommandPaletteOpen(false);
          return;
        }
        if (shortcutsModalOpen) {
          setShortcutsModalOpen(false);
          return;
        }
        if (composeOpen) {
          setComposeOpen(false);
          return;
        }
        if (selectedThreadId) {
          selectThread(null);
          return;
        }
      }

      // Don't process other shortcuts if a modal is open
      if (isModalOpen) return;

      // Command palette
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(true);
        return;
      }

      const currentIndex = filteredThreads.findIndex(t => t.id === selectedThreadId);

      switch (e.key) {
        // Navigation
        case 'j':
        case 'ArrowDown': {
          e.preventDefault();
          const nextIndex = currentIndex < filteredThreads.length - 1 ? currentIndex + 1 : 0;
          selectThread(filteredThreads[nextIndex]?.id || null);
          break;
        }
        case 'k':
        case 'ArrowUp': {
          e.preventDefault();
          const prevIndex = currentIndex > 0 ? currentIndex - 1 : filteredThreads.length - 1;
          selectThread(filteredThreads[prevIndex]?.id || null);
          break;
        }

        // Open thread
        case 'o':
        case 'Enter': {
          if (selectedThreadId) {
            e.preventDefault();
          }
          break;
        }

        // Actions
        case 's': {
          if (selectedThreadId) {
            e.preventDefault();
            starThread(selectedThreadId);
          }
          break;
        }
        case '#': {
          if (selectedThreadId) {
            e.preventDefault();
            deleteThread(selectedThreadId);
          }
          break;
        }
        case 'e': {
          if (selectedThreadId) {
            e.preventDefault();
            archiveThread(selectedThreadId);
          }
          break;
        }
        case 'u': {
          if (selectedThreadId) {
            e.preventDefault();
            markThreadAsUnread(selectedThreadId);
          }
          break;
        }

        // Compose
        case 'c': {
          e.preventDefault();
          setComposeOpen(true);
          break;
        }

        // Reply
        case 'r': {
          if (selectedThreadId) {
            e.preventDefault();
            const thread = filteredThreads.find(t => t.id === selectedThreadId);
            if (thread) {
              const lastEmail = thread.emails[thread.emails.length - 1];
              setReplyingToEmailId(lastEmail.id);
            }
          }
          break;
        }

        // Search
        case '/': {
          e.preventDefault();
          const searchInput = document.getElementById('search-input');
          searchInput?.focus();
          break;
        }

        // Help
        case '?': {
          e.preventDefault();
          setShortcutsModalOpen(true);
          break;
        }
      }
    },
    [
      filteredThreads,
      selectedThreadId,
      selectThread,
      starThread,
      deleteThread,
      archiveThread,
      markThreadAsUnread,
      setComposeOpen,
      setShortcutsModalOpen,
      setCommandPaletteOpen,
      setReplyingToEmailId,
      composeOpen,
      shortcutsModalOpen,
      commandPaletteOpen,
      isModalOpen,
      settingsOpen,
    ]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
