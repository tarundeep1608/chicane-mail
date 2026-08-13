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
            <div className="w-full max-w-lg bg-surface-0/80 backdrop-blur-xl rounded-3xl border border-border-subtle shadow-xl overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-border-subtle bg-surface-1/80 backdrop-blur-md">
                <h2 className="text-lg font-bold text-text-primary">Keyboard Shortcuts</h2>
                <button
                  onClick={() => setShortcutsModalOpen(false)}
                  className="w-10 h-10 flex items-center justify-center bg-surface-2 hover:bg-surface-3 transition-colors text-text-primary rounded-full border border-border-subtle shadow-sm hover:shadow-md"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="px-6 py-4 max-h-[60vh] overflow-y-auto space-y-6">
                {shortcuts.map(section => (
                  <div key={section.section}>
                    <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider mb-3 pb-1 border-b border-border-subtle inline-block">
                      {section.section}
                    </h3>
                    <div className="space-y-3">
                      {section.items.map((item, i) => (
                        <div key={i} className="flex items-center justify-between py-1">
                          <span className="text-base text-text-secondary">{item.desc}</span>
                          <div className="flex items-center gap-1.5">
                            {item.keys.map((key, j) => (
                              <span key={j}>
                                <kbd className="inline-flex items-center justify-center min-w-[32px] h-8 px-2 bg-surface-2 rounded-lg border border-border-subtle shadow-sm text-sm font-bold font-mono text-text-primary">
                                  {key}
                                </kbd>
                                {j < item.keys.length - 1 && (
                                  <span className="text-text-tertiary mx-2 text-sm font-bold">+</span>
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
