'use client';

import { useState } from 'react';
import { Email } from '@/data/types';
import { Avatar, Badge, AttachmentChip } from '@/components/atoms';
import { useEmailStore } from '@/store/emailStore';
import { ChevronDown, ChevronUp, Reply, Forward, MoreHorizontal, SmilePlus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import DOMPurify from 'dompurify';

interface ThreadMessageProps {
  email: Email;
  isLast: boolean;
  onReply: () => void;
}

const REACTION_EMOJIS = ['👍', '🔥', '🎯', '💯', '🐛', '🚀', '😱', '👀', '❤️', '🎉'];

export function ThreadMessage({ email, isLast, onReply }: ThreadMessageProps) {
  const [isCollapsed, setIsCollapsed] = useState(!isLast);
  const [showReactions, setShowReactions] = useState(false);
  const { addReaction, removeReaction } = useEmailStore();

  const sanitizedBody = DOMPurify.sanitize(email.body, {
    ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'ul', 'ol', 'li', 'h3', 'h4', 'pre', 'code', 'table', 'tr', 'th', 'td', 'a', 'span', 'div', 'blockquote'],
    ALLOWED_ATTR: ['style', 'class', 'href', 'target'],
  });

  const formattedDate = format(new Date(email.date), "MMM d, yyyy 'at' h:mm a");

  const handleReaction = (emoji: string) => {
    const existingReaction = email.reactions.find(r => r.emoji === emoji);
    if (existingReaction?.users.includes('currentUser')) {
      removeReaction(email.id, emoji, 'currentUser');
    } else {
      addReaction(email.id, emoji, 'currentUser');
    }
    setShowReactions(false);
  };

  return (
    <article
      className={`border-2 border-border-default mb-4 shadow-[4px_4px_0px_var(--brutalist-shadow-color)] transition-all duration-200 ${
        isLast ? 'bg-surface-1' : 'bg-surface-0 opacity-80 hover:opacity-100'
      }`}
    >
      {/* Header */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="w-full flex items-center gap-4 px-6 py-4 text-left hover:bg-surface-hover/50 transition-colors border-b-2 border-transparent focus-visible:border-chicane-orange"
        aria-expanded={!isCollapsed}
      >
        <Avatar contact={email.from} size="md" showStatus />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-text-primary truncate">
              {email.from.name}
            </span>
            {email.from.isExternal && <Badge variant="external" />}
            {email.from.role && (
              <span className="text-[11px] text-text-tertiary hidden sm:inline">
                {email.from.role}
              </span>
            )}
          </div>
          {isCollapsed ? (
            <p className="text-xs text-text-tertiary truncate mt-0.5">
              {email.preview}
            </p>
          ) : (
            <div className="text-xs text-text-tertiary mt-0.5">
              to {email.to.map(t => t.name).join(', ')}
              {email.cc && email.cc.length > 0 && (
                <span> · cc: {email.cc.map(c => c.name).join(', ')}</span>
              )}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <time className="text-[11px] text-text-tertiary font-mono">
            {formattedDate}
          </time>
          {isCollapsed ? (
            <ChevronDown className="w-4 h-4 text-text-tertiary" />
          ) : (
            <ChevronUp className="w-4 h-4 text-text-tertiary" />
          )}
        </div>
      </button>

      {/* Body */}
      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Email content */}
            <div
              className="email-body px-6 py-4 border-t-2 border-border-default"
              dangerouslySetInnerHTML={{ __html: sanitizedBody }}
            />

            {/* Attachments */}
            {email.attachments.length > 0 && (
              <div className="px-4 pb-3">
                <div className="flex flex-wrap gap-2">
                  {email.attachments.map(att => (
                    <AttachmentChip key={att.id} attachment={att} />
                  ))}
                </div>
              </div>
            )}

            {/* Reactions */}
            {(email.reactions.length > 0 || showReactions) && (
              <div className="px-6 pb-4 flex items-center gap-2 flex-wrap">
                {email.reactions.map(reaction => (
                  <button
                    key={reaction.emoji}
                    onClick={() => handleReaction(reaction.emoji)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 text-sm border-2 transition-all duration-150 shadow-[2px_2px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_var(--brutalist-shadow-color)] active:translate-y-[1px] active:shadow-none ${
                      reaction.users.includes('currentUser')
                        ? 'bg-chicane-orange text-white border-border-default'
                        : 'bg-surface-2 border-border-default text-text-primary'
                    }`}
                  >
                    <span>{reaction.emoji}</span>
                    <span className="font-mono text-xs font-bold">{reaction.count}</span>
                  </button>
                ))}
                
                {/* Reaction picker toggle */}
                <div className="relative">
                  <button
                    onClick={() => setShowReactions(!showReactions)}
                    className="inline-flex items-center justify-center w-8 h-8 border-2 border-border-default bg-surface-2 text-text-primary shadow-[2px_2px_0px_var(--brutalist-shadow-color)] hover:bg-surface-3 hover:-translate-y-[1px] transition-all"
                    aria-label="Add reaction"
                  >
                    <SmilePlus className="w-4 h-4" />
                  </button>
                  
                  <AnimatePresence>
                    {showReactions && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 4 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 4 }}
                        className="absolute bottom-full left-0 mb-3 p-2 bg-surface-1 border-2 border-border-default shadow-[4px_4px_0px_var(--brutalist-shadow-color)] z-50 flex gap-1"
                      >
                        {REACTION_EMOJIS.map(emoji => (
                          <button
                            key={emoji}
                            onClick={() => handleReaction(emoji)}
                            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-surface-hover transition-colors text-sm"
                          >
                            {emoji}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}

            {/* Action bar */}
            <div className="px-6 pb-6 pt-3 flex items-center gap-3 flex-wrap">
              <button
                onClick={onReply}
                className="btn-brutalist inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-text-primary bg-surface-2 hover:bg-surface-3 rounded-xl shadow-[3px_3px_0px_var(--brutalist-shadow-color)] hover:shadow-[4px_4px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[1px] transition-all"
              >
                <Reply className="w-4 h-4" />
                Reply
              </button>
              <button className="btn-brutalist inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-text-primary bg-surface-2 hover:bg-surface-3 rounded-xl shadow-[3px_3px_0px_var(--brutalist-shadow-color)] hover:shadow-[4px_4px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[1px] transition-all">
                <Forward className="w-4 h-4" />
                Forward
              </button>
              <button
                onClick={() => setShowReactions(!showReactions)}
                className="btn-brutalist inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-text-primary bg-surface-2 hover:bg-surface-3 rounded-xl shadow-[3px_3px_0px_var(--brutalist-shadow-color)] hover:shadow-[4px_4px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[1px] transition-all"
              >
                <SmilePlus className="w-4 h-4" />
                React
              </button>
              <button className="btn-brutalist inline-flex items-center justify-center w-11 h-11 text-text-primary bg-surface-2 hover:bg-surface-3 ml-auto rounded-xl shadow-[3px_3px_0px_var(--brutalist-shadow-color)] hover:shadow-[4px_4px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[1px] transition-all">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
