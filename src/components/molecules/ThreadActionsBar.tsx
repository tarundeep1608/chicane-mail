'use client';

import { useState } from 'react';
import { Thread, Label } from '@/data/types';
import { labels } from '@/data/mockData';
import {
  Sparkles, Star, Pin, Tag, Archive, Trash2,
  MoreHorizontal, Clock, Mail, MailOpen, ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ThreadActionsBarProps {
  thread: Thread;
  summaryLoading?: boolean;
  onSummarize: () => void;
  onStar: () => void;
  onPin: () => void;
  onToggleLabel: (label: Label) => void;
  onArchive: () => void;
  onDelete: () => void;
  onMarkUnread: () => void;
}

export function ThreadActionsBar({
  thread,
  summaryLoading,
  onSummarize,
  onStar,
  onPin,
  onToggleLabel,
  onArchive,
  onDelete,
  onMarkUnread,
}: ThreadActionsBarProps) {
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [showLabelMenu, setShowLabelMenu] = useState(false);
  const [showMobileLabelSubmenu, setShowMobileLabelSubmenu] = useState(false);

  return (
    <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
      {/* Summarize AI Button - Always visible */}
      <button
        onClick={onSummarize}
        disabled={summaryLoading}
        className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-4 h-10 sm:h-11 text-sm sm:text-base font-bold text-text-primary bg-surface-2 hover:bg-surface-3 transition-all disabled:opacity-50 rounded-full border border-border-subtle shadow-sm hover:shadow-md"
        title="AI Summary"
      >
        {summaryLoading ? (
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
            <Sparkles className="w-5 h-5 text-chicane-orange" />
          </motion.div>
        ) : (
          <Sparkles className="w-5 h-5 text-chicane-orange" />
        )}
        <span className="hidden xs:inline sm:inline">Summarize</span>
      </button>

      {/* Star Button - Always visible */}
      <button
        onClick={onStar}
        className={`w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full border border-transparent hover:border-border-subtle hover:bg-surface-1 hover:shadow-md hover:-translate-y-[1px] transition-all ${
          thread.isStarred ? 'text-chicane-orange' : 'text-text-primary'
        }`}
        aria-label={thread.isStarred ? 'Unstar' : 'Star'}
      >
        <Star className="w-5 h-5 sm:w-6 sm:h-6" fill={thread.isStarred ? 'currentColor' : 'none'} strokeWidth={thread.isStarred ? 2 : 2.5} />
      </button>

      {/* Desktop-only secondary buttons (lg:flex) */}
      <div className="hidden lg:flex items-center gap-3">
        {/* Pin */}
        <button
          onClick={onPin}
          className={`w-11 h-11 flex items-center justify-center rounded-full border border-transparent hover:border-border-subtle hover:bg-surface-1 hover:shadow-md hover:-translate-y-[1px] transition-all ${
            thread.isPinned ? 'text-chicane-orange' : 'text-text-primary'
          }`}
          aria-label={thread.isPinned ? 'Unpin' : 'Pin'}
        >
          <Pin className="w-6 h-6" />
        </button>

        {/* Label Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowLabelMenu(!showLabelMenu)}
            className="w-11 h-11 flex items-center justify-center rounded-full border border-transparent hover:border-border-subtle hover:bg-surface-1 hover:shadow-md hover:-translate-y-[1px] transition-all text-text-primary"
            aria-label="Labels"
          >
            <Tag className="w-6 h-6" />
          </button>
          <AnimatePresence>
            {showLabelMenu && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 4 }}
                className="absolute right-0 top-full mt-1 w-48 bg-surface-1 rounded-2xl border border-border-subtle shadow-lg z-50 py-2 overflow-hidden"
              >
                <div className="px-3 pb-2 mb-2 border-b border-border-subtle text-xs font-bold text-text-tertiary">Apply Label</div>
                {labels.map(label => {
                  const hasLabel = thread.labels.some(l => l.id === label.id);
                  return (
                    <button
                      key={label.id}
                      onClick={() => onToggleLabel(label)}
                      className="w-full flex items-center justify-between px-4 py-2 hover:bg-surface-hover text-sm font-medium transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full bg-label-${label.color}`} />
                        {label.name}
                      </div>
                      {hasLabel && <span className="text-chicane-orange font-bold text-xs">✓</span>}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Archive */}
        <button
          onClick={onArchive}
          className="w-11 h-11 flex items-center justify-center rounded-full border border-transparent hover:border-border-subtle hover:bg-surface-1 hover:shadow-md hover:-translate-y-[1px] transition-all text-text-primary"
          aria-label="Archive"
        >
          <Archive className="w-6 h-6" />
        </button>

        {/* Delete */}
        <button
          onClick={onDelete}
          className="w-11 h-11 flex items-center justify-center rounded-full border border-transparent hover:border-border-subtle hover:bg-[#b91c1c] hover:text-white hover:shadow-md hover:-translate-y-[1px] transition-all text-text-primary"
          aria-label="Delete"
        >
          <Trash2 className="w-6 h-6" />
        </button>
      </div>

      {/* "More" Menu Button (Always visible, expands secondary options on mobile/tablet) */}
      <div className="relative">
        <button
          onClick={() => setShowMoreMenu(!showMoreMenu)}
          className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full border border-transparent hover:border-border-subtle hover:bg-surface-1 hover:shadow-md hover:-translate-y-[1px] transition-all text-text-primary"
          aria-label="More actions"
        >
          <MoreHorizontal className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <AnimatePresence>
          {showMoreMenu && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 4 }}
              className="absolute right-0 top-full mt-1 w-52 bg-surface-1 rounded-2xl border border-border-subtle shadow-lg z-50 py-1 overflow-hidden"
            >
              {/* Secondary buttons collapsed inside More on < lg screens */}
              <div className="lg:hidden">
                <button
                  onClick={() => {
                    onPin();
                    setShowMoreMenu(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium text-text-primary hover:bg-surface-hover transition-colors text-left"
                >
                  <Pin className="w-4 h-4" />
                  {thread.isPinned ? 'Unpin Thread' : 'Pin Thread'}
                </button>

                <button
                  onClick={() => setShowMobileLabelSubmenu(!showMobileLabelSubmenu)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-medium text-text-primary hover:bg-surface-hover transition-colors text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <Tag className="w-4 h-4" />
                    Apply Label
                  </div>
                  <ChevronRight className="w-4 h-4 text-text-tertiary" />
                </button>

                {showMobileLabelSubmenu && (
                  <div className="bg-surface-2 border-y border-border-subtle py-1">
                    {labels.map(l => (
                      <button
                        key={l.id}
                        onClick={() => {
                          onToggleLabel(l);
                          setShowMoreMenu(false);
                          setShowMobileLabelSubmenu(false);
                        }}
                        className="w-full flex items-center justify-between px-6 py-2 text-xs font-medium text-text-primary hover:bg-surface-3 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <span className={`w-2.5 h-2.5 rounded-full bg-label-${l.color}`} />
                          {l.name}
                        </div>
                        {thread.labels.some(tl => tl.id === l.id) && (
                          <span className="text-chicane-orange font-bold">✓</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}

                <button
                  onClick={() => {
                    onArchive();
                    setShowMoreMenu(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium text-text-primary hover:bg-surface-hover transition-colors text-left"
                >
                  <Archive className="w-4 h-4" />
                  Archive Thread
                </button>

                <button
                  onClick={() => {
                    onDelete();
                    setShowMoreMenu(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium text-red-600 hover:bg-surface-hover transition-colors text-left"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Thread
                </button>
                
                <div className="border-t border-border-subtle my-1" />
              </div>

              {/* General read/unread options */}
              <button
                onClick={() => {
                  onMarkUnread();
                  setShowMoreMenu(false);
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium text-text-primary hover:bg-surface-hover transition-colors text-left"
              >
                <Mail className="w-4 h-4" />
                Mark as Unread
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
