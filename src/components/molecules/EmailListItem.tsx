'use client';

import { Thread } from '@/data/types';
import { Avatar, Badge } from '@/components/atoms';
import { Star, Paperclip, Pin } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';

interface EmailListItemProps {
  thread: Thread;
  isSelected: boolean;
  onSelect: () => void;
  onStar: (e: React.MouseEvent) => void;
}

export function EmailListItem({ thread, isSelected, onSelect, onStar }: EmailListItemProps) {
  const lastEmail = thread.emails[thread.emails.length - 1];
  const sender = lastEmail.from;
  const timeAgo = formatDistanceToNow(new Date(thread.lastActivity), { addSuffix: false });

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100, height: 0 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      onClick={onSelect}
      role="option"
      tabIndex={0}
      aria-label={`Email from ${sender.name}: ${thread.subject}`}
      aria-selected={isSelected}
      className={`group relative flex gap-3 sm:gap-4 px-4 sm:px-5 py-3.5 sm:py-4 cursor-pointer rounded-2xl border border-border-subtle shadow-sm hover:shadow-md transition-all duration-200 ${
        isSelected
          ? 'bg-chicane-orange-glow border-l-4 border-l-chicane-orange'
          : thread.isRead
          ? 'bg-surface-1 hover:bg-surface-hover border-l-4 border-l-transparent'
          : 'bg-surface-0 hover:bg-surface-hover border-l-4 border-l-chicane-orange/60'
      }`}
    >
      {/* Avatar */}
      <div className="flex-shrink-0 pt-0.5">
        <Avatar contact={sender} size="md" showStatus />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 space-y-0.5">
        {/* Top row: sender + time */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className={`text-base truncate ${thread.isRead ? 'text-text-secondary font-normal' : 'text-text-primary font-bold'}`}>
              {sender.name}
            </span>
            {sender.isExternal && <Badge variant="external" />}
            {thread.isPinned && (
              <Pin className="w-4 h-4 text-chicane-orange flex-shrink-0" />
            )}
          </div>
          <span className="text-xs text-text-tertiary flex-shrink-0 tabular-nums font-mono">
            {timeAgo}
          </span>
        </div>

        {/* Subject */}
        <div className="flex items-center gap-2 mt-1">
          {!thread.isRead && (
            <span className="w-3 h-3 bg-chicane-orange rounded-full flex-shrink-0" />
          )}
          <span className={`text-base truncate ${thread.isRead ? 'text-text-secondary' : 'text-text-primary font-medium'}`}>
            {thread.subject}
          </span>
        </div>

        {/* Preview */}
        <p className="text-sm text-text-tertiary truncate leading-relaxed">
          {thread.snippet}
        </p>

        {/* Bottom row: labels + meta */}
        <div className="flex items-center gap-2 pt-2 flex-wrap">
          {(thread.priority === 'critical' || thread.priority === 'high') && (
            <Badge variant="priority" label={thread.priority} />
          )}
          {thread.labels.slice(0, 3).map(label => (
            <Badge key={label.id} variant="label" label={label.name} color={label.color} />
          ))}
          {thread.attachmentCount > 0 && (
            <span className="inline-flex items-center gap-1 text-xs text-text-tertiary font-bold">
              <Paperclip className="w-3.5 h-3.5" />
              {thread.attachmentCount}
            </span>
          )}
          {thread.emails.length > 1 && (
            <span className="text-xs text-text-tertiary font-mono font-bold">
              {thread.emails.length} msgs
            </span>
          )}
        </div>
      </div>

      <button
        onClick={onStar}
        className={`flex-shrink-0 mt-1 p-1 transition-all duration-150 ${
          thread.isStarred
            ? 'text-chicane-orange hover:scale-110'
            : 'text-border-subtle group-hover:text-text-tertiary hover:text-chicane-orange hover:scale-110'
        }`}
        aria-label={thread.isStarred ? 'Unstar' : 'Star'}
      >
        <Star className="w-6 h-6" fill={thread.isStarred ? 'currentColor' : 'none'} strokeWidth={thread.isStarred ? 2 : 2.5} />
      </button>
    </motion.article>
  );
}
