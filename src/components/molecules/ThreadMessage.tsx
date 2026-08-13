'use client';

import { useState } from 'react';
import { Email } from '@/data/types';
import { Avatar, Badge, AttachmentChip } from '@/components/atoms';
import { useEmailStore } from '@/store/emailStore';
import { useUIStore } from '@/store/uiStore';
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
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const { addReaction, removeReaction } = useEmailStore();
  const { setComposeData, setComposeOpen, addToast } = useUIStore();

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

  const handleForward = () => {
    setComposeData({
      to: '',
      subject: `Fwd: ${email.subject}`,
      body: `\n\n---------- Forwarded message ---------\nFrom: ${email.from.name} <${email.from.email}>\nDate: ${formattedDate}\nSubject: ${email.subject}\nTo: ${email.to.map(t => t.email).join(', ')}\n\n${email.body}`,
    });
    setComposeOpen(true);
  };

  return (
    <article
      className={`rounded-3xl border border-border-subtle mb-6 shadow-md transition-all duration-200 overflow-hidden ${
        isLast ? 'bg-surface-1' : 'bg-surface-0 opacity-80 hover:opacity-100'
      }`}
    >
      {/* Header */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="w-full flex items-center gap-3 sm:gap-5 px-4 sm:px-6 py-4 sm:py-5 text-left hover:bg-surface-hover/50 transition-colors focus-visible:outline focus-visible:outline-chicane-orange"
        aria-expanded={!isCollapsed}
      >
        <Avatar contact={email.from} size="lg" showStatus />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-base font-bold text-text-primary truncate">
              {email.from.name}
            </span>
            {email.from.isExternal && <Badge variant="external" />}
            {email.from.role && (
              <span className="text-xs text-text-tertiary hidden sm:inline">
                {email.from.role}
              </span>
            )}
          </div>
          {isCollapsed ? (
            <p className="text-sm text-text-tertiary truncate mt-0.5">
              {email.preview}
            </p>
          ) : (
            <div className="text-base text-text-tertiary mt-0.5">
              to {email.to.map(t => t.name).join(', ')}
              {email.cc && email.cc.length > 0 && (
                <span> · cc: {email.cc.map(c => c.name).join(', ')}</span>
              )}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0 ml-2">
          <time className="text-xs text-text-tertiary font-mono hidden sm:block">
            {formattedDate}
          </time>
          {isCollapsed ? (
            <ChevronDown className="w-5 h-5 text-text-tertiary" />
          ) : (
            <ChevronUp className="w-5 h-5 text-text-tertiary" />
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
              className="email-body px-4 sm:px-6 py-4 sm:py-6 border-t border-border-subtle"
              dangerouslySetInnerHTML={{ __html: sanitizedBody }}
            />

            {/* Attachments */}
            {email.attachments.length > 0 && (
              <div className="px-4 sm:px-6 pb-4">
                <div className="flex flex-wrap gap-2">
                  {email.attachments.map(att => (
                    <AttachmentChip key={att.id} attachment={att} />
                  ))}
                </div>
              </div>
            )}

            {/* Reactions */}
            {(email.reactions.length > 0 || showReactions) && (
              <div className="px-4 sm:px-6 pb-4 flex items-center gap-2 sm:gap-3 flex-wrap">
                {email.reactions.map(reaction => (
                  <button
                    key={reaction.emoji}
                    onClick={() => handleReaction(reaction.emoji)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 text-sm rounded-full border transition-all duration-150 shadow-sm hover:-translate-y-[1px] hover:shadow-md active:translate-y-[1px] active:shadow-none ${
                      reaction.users.includes('currentUser')
                        ? 'bg-chicane-orange text-white border-chicane-orange'
                        : 'bg-surface-2 border-border-subtle text-text-primary'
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
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-border-subtle bg-surface-2 text-text-primary shadow-sm hover:bg-surface-3 hover:-translate-y-[1px] transition-all hover:shadow-md"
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
                        className="absolute bottom-full left-0 mb-3 p-2 bg-surface-1 rounded-2xl border border-border-subtle shadow-lg z-50 flex gap-1"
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
            <div className="px-4 sm:px-6 pb-6 pt-3 flex items-center gap-2 sm:gap-3 flex-wrap">
              <button
                onClick={onReply}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-sm sm:text-base font-bold text-text-primary bg-surface-2 hover:bg-surface-3 rounded-2xl border border-border-subtle shadow-sm hover:shadow-md hover:-translate-y-[1px] transition-all"
              >
                <Reply className="w-5 h-5" />
                Reply
              </button>
              <button 
                onClick={handleForward}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-sm sm:text-base font-bold text-text-primary bg-surface-2 hover:bg-surface-3 rounded-2xl border border-border-subtle shadow-sm hover:shadow-md hover:-translate-y-[1px] transition-all"
              >
                <Forward className="w-5 h-5" />
                Forward
              </button>
              <button
                onClick={() => setShowReactions(!showReactions)}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-sm sm:text-base font-bold text-text-primary bg-surface-2 hover:bg-surface-3 rounded-2xl border border-border-subtle shadow-sm hover:shadow-md hover:-translate-y-[1px] transition-all"
              >
                <SmilePlus className="w-5 h-5" />
                React
              </button>
              <div className="relative ml-auto">
                <button 
                  onClick={() => setShowMoreMenu(!showMoreMenu)}
                  className="inline-flex items-center justify-center w-10 h-10 text-text-primary bg-surface-2 hover:bg-surface-3 rounded-full border border-border-subtle shadow-sm hover:shadow-md hover:-translate-y-[1px] transition-all"
                >
                  <MoreHorizontal className="w-5 h-5" />
                </button>
                <AnimatePresence>
                  {showMoreMenu && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 4 }}
                      className="absolute bottom-full right-0 mb-2 w-48 bg-surface-1 rounded-xl border border-border-subtle shadow-lg z-50 py-1 overflow-hidden"
                    >
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(email.body);
                          addToast({ type: 'success', title: 'Message copied to clipboard' });
                          setShowMoreMenu(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-text-primary hover:bg-surface-hover transition-colors font-medium"
                      >
                        Copy message body
                      </button>
                      <button
                        onClick={() => {
                          window.print();
                          setShowMoreMenu(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-text-primary hover:bg-surface-hover transition-colors font-medium"
                      >
                        Print message
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
