'use client';

import { useUIStore } from '@/store/uiStore';
import { X, Moon, Sun, Monitor, Shield, Bell, Palette } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function SettingsModal() {
  const { settingsOpen, setSettingsOpen, themeMode, toggleTheme } = useUIStore();

  return (
    <AnimatePresence>
      {settingsOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSettingsOpen(false)}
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
            aria-label="Settings"
          >
            <div className="w-full max-w-2xl bg-surface-0/90 backdrop-blur-xl rounded-3xl border border-border-subtle shadow-xl overflow-hidden flex h-[70vh]">
              
              {/* Sidebar */}
              <div className="w-64 border-r border-border-subtle bg-surface-1/50 p-4 flex flex-col gap-2">
                <div className="text-xl font-bold text-text-primary px-4 py-2 mb-2">Settings</div>
                <button className="flex items-center gap-3 px-4 py-3 bg-surface-2 rounded-xl text-chicane-orange font-bold border border-chicane-orange shadow-sm text-left">
                  <Palette className="w-5 h-5" />
                  Appearance
                </button>
                <button className="flex items-center gap-3 px-4 py-3 hover:bg-surface-2 rounded-xl text-text-secondary hover:text-text-primary font-medium transition-colors text-left border border-transparent">
                  <Bell className="w-5 h-5" />
                  Notifications
                </button>
                <button className="flex items-center gap-3 px-4 py-3 hover:bg-surface-2 rounded-xl text-text-secondary hover:text-text-primary font-medium transition-colors text-left border border-transparent">
                  <Shield className="w-5 h-5" />
                  Privacy & Security
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between px-8 py-6 border-b border-border-subtle">
                  <h2 className="text-xl font-bold text-text-primary">Appearance</h2>
                  <button
                    onClick={() => setSettingsOpen(false)}
                    className="w-10 h-10 flex items-center justify-center bg-surface-2 hover:bg-surface-3 transition-colors text-text-primary rounded-full border border-border-subtle shadow-sm hover:shadow-md"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-8 overflow-y-auto">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider mb-4">Theme</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          onClick={() => themeMode === 'dark' && toggleTheme()}
                          className={`flex flex-col items-center gap-3 p-4 rounded-2xl border transition-all ${
                            themeMode === 'light'
                              ? 'border-chicane-orange bg-chicane-orange-glow shadow-sm'
                              : 'border-border-subtle bg-surface-1 hover:bg-surface-2'
                          }`}
                        >
                          <Sun className={`w-8 h-8 ${themeMode === 'light' ? 'text-chicane-orange' : 'text-text-secondary'}`} />
                          <span className={`font-bold ${themeMode === 'light' ? 'text-chicane-orange' : 'text-text-secondary'}`}>Light</span>
                        </button>
                        <button
                          onClick={() => themeMode === 'light' && toggleTheme()}
                          className={`flex flex-col items-center gap-3 p-4 rounded-2xl border transition-all ${
                            themeMode === 'dark'
                              ? 'border-chicane-orange bg-chicane-orange-glow shadow-sm'
                              : 'border-border-subtle bg-surface-1 hover:bg-surface-2'
                          }`}
                        >
                          <Moon className={`w-8 h-8 ${themeMode === 'dark' ? 'text-chicane-orange' : 'text-text-secondary'}`} />
                          <span className={`font-bold ${themeMode === 'dark' ? 'text-chicane-orange' : 'text-text-secondary'}`}>Dark</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
