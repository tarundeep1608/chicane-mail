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
      role="button"
      tabIndex={0}
      aria-label={`Email from ${sender.name}: ${thread.subject}`}
      aria-selected={isSelected}
      className={`group relative flex gap-4 px-6 py-5 cursor-pointer border-b-2 border-border-default transition-colors duration-150 ${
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
            <span className={`text-sm truncate ${thread.isRead ? 'text-text-secondary font-normal' : 'text-text-primary font-semibold'}`}>
              {sender.name}
            </span>
            {sender.isExternal && <Badge variant="external" />}
            {thread.isPinned && (
              <Pin className="w-3 h-3 text-chicane-orange flex-shrink-0" />
            )}
          </div>
          <span className="text-[11px] text-text-tertiary flex-shrink-0 tabular-nums font-mono">
            {timeAgo}
          </span>
        </div>

        {/* Subject */}
        <div className="flex items-center gap-2 mt-1">
          {!thread.isRead && (
            <span className="w-2.5 h-2.5 bg-chicane-orange border-2 border-border-default flex-shrink-0" />
          )}
          <span className={`text-sm truncate ${thread.isRead ? 'text-text-secondary' : 'text-text-primary font-medium'}`}>
            {thread.subject}
          </span>
        </div>

        {/* Preview */}
        <p className="text-xs text-text-tertiary truncate leading-relaxed">
          {thread.snippet}
        </p>

        {/* Bottom row: labels + meta */}
        <div className="flex items-center gap-2 pt-1.5 flex-wrap">
          {(thread.priority === 'critical' || thread.priority === 'high') && (
            <Badge variant="priority" label={thread.priority} />
          )}
          {thread.labels.slice(0, 3).map(label => (
            <Badge key={label.id} variant="label" label={label.name} color={label.color} />
          ))}
          {thread.attachmentCount > 0 && (
            <span className="inline-flex items-center gap-0.5 text-[11px] text-text-tertiary">
              <Paperclip className="w-3 h-3" />
              {thread.attachmentCount}
            </span>
          )}
          {thread.emails.length > 1 && (
            <span className="text-[11px] text-text-tertiary font-mono">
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
        <Star className="w-5 h-5" fill={thread.isStarred ? 'currentColor' : 'none'} strokeWidth={thread.isStarred ? 2 : 2.5} />
      </button>
    </motion.article>
  );
}
