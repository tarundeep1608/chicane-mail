'use client';

import { useUIStore } from '@/store/uiStore';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const shortcuts = [
  { section: 'Navigation', items: [
    { keys: ['j', '↓'], desc: 'Move to next email' },
    { keys: ['k', '↑'], desc: 'Move to previous email' },
    { keys: ['o', '↵'], desc: 'Open selected email' },
    { keys: ['Esc'], desc: 'Close / Go back' },
  ]},
  { section: 'Actions', items: [
    { keys: ['s'], desc: 'Star / Unstar' },
    { keys: ['e'], desc: 'Archive' },
    { keys: ['#'], desc: 'Delete' },
    { keys: ['u'], desc: 'Mark as unread' },
  ]},
  { section: 'Compose', items: [
    { keys: ['c'], desc: 'New email' },
    { keys: ['r'], desc: 'Reply' },
    { keys: ['⌘', '↵'], desc: 'Send message' },
  ]},
  { section: 'Search & Help', items: [
    { keys: ['/'], desc: 'Focus search' },
    { keys: ['⌘', 'K'], desc: 'Command palette' },
    { keys: ['?'], desc: 'Show shortcuts' },
  ]},
];

export function KeyboardShortcutsModal() {
  const { shortcutsModalOpen, setShortcutsModalOpen } = useUIStore();

  return (
    <AnimatePresence>
      {shortcutsModalOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShortcutsModalOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Keyboard shortcuts"
          >
            <div className="w-full max-w-lg bg-surface-0 border-2 border-border-default shadow-[8px_8px_0px_var(--brutalist-shadow-color)] overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b-2 border-border-default bg-surface-1">
                <h2 className="text-base font-bold text-text-primary">Keyboard Shortcuts</h2>
                <button
                  onClick={() => setShortcutsModalOpen(false)}
                  className="btn-brutalist w-8 h-8 flex items-center justify-center bg-surface-2 hover:bg-surface-3 transition-colors text-text-primary"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="px-6 py-4 max-h-[60vh] overflow-y-auto space-y-6">
                {shortcuts.map(section => (
                  <div key={section.section}>
                    <h3 className="text-xs font-bold text-text-primary uppercase tracking-wider mb-3 pb-1 border-b-2 border-border-default inline-block">
                      {section.section}
                    </h3>
                    <div className="space-y-2">
                      {section.items.map((item, i) => (
                        <div key={i} className="flex items-center justify-between py-1">
                          <span className="text-sm text-text-secondary">{item.desc}</span>
                          <div className="flex items-center gap-1">
                            {item.keys.map((key, j) => (
                              <span key={j}>
                                <kbd className="inline-flex items-center justify-center min-w-[28px] h-7 px-2 bg-surface-2 border-2 border-border-default shadow-[2px_2px_0px_var(--brutalist-shadow-color)] text-xs font-bold font-mono text-text-primary">
                                  {key}
                                </kbd>
                                {j < item.keys.length - 1 && (
                                  <span className="text-text-tertiary mx-1.5 text-xs font-bold">+</span>
                                )}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
