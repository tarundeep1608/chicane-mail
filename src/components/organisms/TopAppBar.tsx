'use client';

import { useState } from 'react';
import { useUIStore } from '@/store/uiStore';
import { useSearch } from '@/hooks/useSearch';
import { Menu, Search, X, Settings, Moon, Sun, HelpCircle, Grid } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function TopAppBar() {
  const { toggleSidebar, themeMode, toggleTheme, setSettingsOpen, addToast } = useUIStore();
  const { query, setQuery, clearSearch } = useSearch();
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  return (
    <header className="h-16 flex items-center justify-between px-4 border-b border-border-subtle bg-surface-0/80 backdrop-blur-md flex-shrink-0 z-30">
      {/* Left Section: Menu & Logo */}
      <div className="flex items-center gap-2 sm:gap-4 md:w-64 flex-shrink-0">
        <button
          onClick={toggleSidebar}
          className="hidden md:flex w-10 h-10 items-center justify-center rounded-full text-text-secondary hover:bg-surface-2 transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 bg-chicane-orange flex items-center justify-center rounded-2xl border border-border-subtle shadow-sm flex-shrink-0">
            <svg width="18" height="18" viewBox="0 0 256 256" fill="none">
              <path d="M180 60 H 140 C 110 60 110 110 80 110 H 60" stroke="white" strokeWidth="24" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="font-bold text-lg text-text-primary tracking-tight hidden sm:block">
            Chicane
          </span>
        </div>
      </div>

      {/* Middle Section: Search */}
      <div className="flex-1 min-w-0 max-w-2xl px-2 sm:px-4">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
            <Search className="h-4 w-4 sm:h-5 sm:w-5 text-text-tertiary" />
          </div>
          <input
            id="global-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search mail"
            className="block w-full pl-12 sm:pl-14 pr-10 sm:pr-12 py-3 bg-surface-1 border border-border-subtle text-text-primary placeholder:text-text-tertiary focus:outline-none focus:bg-surface-2 shadow-sm focus:shadow-md transition-all rounded-full font-medium text-sm sm:text-base"
          />
          {query && (
            <button
              onClick={clearSearch}
              className="absolute inset-y-0 right-0 pr-4 sm:pr-5 flex items-center text-text-tertiary hover:text-text-secondary"
            >
              <X className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Right Section: Actions & Profile */}
      <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0 justify-end md:w-64 pr-1 sm:pr-2">
        <button
          onClick={toggleTheme}
          className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full text-text-secondary hover:bg-surface-2 transition-colors hidden sm:flex"
          title="Toggle Theme"
        >
          {themeMode === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>
        <button
          onClick={() => addToast({ type: 'info', title: 'Help', message: 'Help documentation coming soon!' })}
          className="w-10 h-10 flex items-center justify-center rounded-full text-text-secondary hover:bg-surface-2 transition-colors hidden md:flex"
          title="Help"
        >
          <HelpCircle className="w-5 h-5" />
        </button>
        <button
          onClick={() => setSettingsOpen(true)}
          className="w-10 h-10 flex items-center justify-center rounded-full text-text-secondary hover:bg-surface-2 transition-colors hidden md:flex"
          title="Settings"
        >
          <Settings className="w-5 h-5" />
        </button>
        <button
          onClick={() => addToast({ type: 'info', title: 'Apps', message: 'App launcher coming soon!' })}
          className="w-10 h-10 flex items-center justify-center rounded-full text-text-secondary hover:bg-surface-2 transition-colors hidden md:flex mr-2"
          title="Apps"
        >
          <Grid className="w-5 h-5" />
        </button>
        
        {/* Account Switcher */}
        <div className="relative">
          <button
            onClick={() => setShowAccountMenu(!showAccountMenu)}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-chicane-orange text-white font-bold flex items-center justify-center border border-border-subtle shadow-sm hover:-translate-y-[1px] hover:shadow-md transition-all text-xs sm:text-sm"
          >
            TS
          </button>
          <AnimatePresence>
            {showAccountMenu && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className="absolute right-0 top-full mt-3 w-72 sm:w-80 bg-surface-0/90 backdrop-blur-xl border border-border-subtle shadow-xl z-50 p-4 flex flex-col items-center rounded-3xl"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-chicane-orange text-white text-xl sm:text-2xl font-bold flex items-center justify-center border border-border-subtle shadow-sm mb-3">
                  TS
                </div>
                <div className="text-base font-bold text-text-primary">Tarundeep Singh</div>
                <div className="text-sm text-text-secondary font-mono mb-3">tarundeep@chicanegt.com</div>
                
                {/* Mobile Quick Actions inside Account Dropdown */}
                <div className="flex items-center gap-2 w-full mb-3 sm:hidden border-t border-b border-border-subtle py-2 justify-around">
                  <button
                    onClick={toggleTheme}
                    className="flex items-center gap-1.5 px-2 py-1 text-xs font-bold text-text-secondary hover:text-text-primary"
                  >
                    {themeMode === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                    <span>Theme</span>
                  </button>
                  <button
                    onClick={() => setSettingsOpen(true)}
                    className="flex items-center gap-1.5 px-2 py-1 text-xs font-bold text-text-secondary hover:text-text-primary"
                  >
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                  </button>
                </div>

                <button className="px-6 py-3 bg-surface-2 text-text-primary font-bold w-full rounded-2xl border border-border-subtle shadow-sm hover:shadow-md mb-2 text-sm transition-all truncate">
                  Manage your Account
                </button>
                <div className="w-full border-t border-border-subtle my-3"></div>
                <button className="flex items-center gap-3 w-full px-3 py-2 hover:bg-surface-1 rounded-lg transition-colors text-left text-sm font-bold text-text-primary">
                   <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center border border-border-subtle shadow-sm">
                    DS
                   </div>
                   Dashmeet Singh
                </button>
                <div className="w-full border-t border-border-subtle my-3"></div>
                <button className="px-6 py-3 bg-surface-2 text-text-primary font-bold w-full rounded-2xl border border-border-subtle shadow-sm hover:shadow-md text-sm transition-all truncate">
                  Sign out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
