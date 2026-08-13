'use client';

import { useState, useEffect, useRef } from 'react';
import { useEmailStore } from '@/store/emailStore';
import { useUIStore } from '@/store/uiStore';
import { useAIStore } from '@/store/aiStore';
import { ThreadMessage } from '@/components/molecules/ThreadMessage';
import { ComposeBar } from '@/components/molecules/ComposeBar';
import { Badge } from '@/components/atoms';
import { summarizeThread, generateSmartReplies } from '@/services/ai-service';
import {
  ArrowLeft, Star, Archive, Trash2, MoreHorizontal,
  Sparkles, Zap, Pin, MailOpen, Mail, Tag,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { labels } from '@/data/mockData';

export function ThreadView() {
  const { selectedThreadId, selectThread, threads, starThread, archiveThread, deleteThread, pinThread, markThreadAsUnread, toggleLabel } = useEmailStore();
  const { addToast, replyingToEmailId, setReplyingToEmailId, setComposeData, setComposeOpen } = useUIStore();
  const { summaries, setSummary, smartReplies, setSmartReplies } = useAIStore();

  const [showActions, setShowActions] = useState(false);
  const [showLabelMenu, setShowLabelMenu] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const thread = threads.find(t => t.id === selectedThreadId);

  // Force Feedback screen shake for critical/high priority
  useEffect(() => {
    if (thread && (thread.priority === 'critical' || thread.priority === 'high')) {
      setIsShaking(true);
      const timer = setTimeout(() => setIsShaking(false), 500);
      return () => clearTimeout(timer);
    }
  }, [selectedThreadId, thread]);

  // Auto-scroll to bottom on thread open
  useEffect(() => {
    if (scrollRef.current && thread) {
      setTimeout(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
      }, 300);
    }
  }, [selectedThreadId, thread]);

  // Generate smart replies on thread open
  useEffect(() => {
    if (thread && !smartReplies[thread.id]) {
      const lastEmail = thread.emails[thread.emails.length - 1];
      if (lastEmail.from.id !== 'currentUser') {
        setSmartReplies(thread.id, { threadId: thread.id, replies: [], loading: true });
        generateSmartReplies(lastEmail.body, thread.subject, lastEmail.from.name)
          .then(replies => {
            setSmartReplies(thread.id, { threadId: thread.id, replies, loading: false });
          })
          .catch(err => {
            setSmartReplies(thread.id, { threadId: thread.id, replies: [], loading: false, error: err.message });
          });
      }
    }
  }, [thread, smartReplies, setSmartReplies]);

  if (!thread) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center px-8">
        <div className="w-24 h-24 border-2 border-border-default bg-surface-2 shadow-[4px_4px_0px_var(--brutalist-shadow-color)] flex items-center justify-center mb-8">
          <svg width="48" height="48" viewBox="0 0 256 256" fill="none">
            <path d="M180 60 H 140 C 110 60 110 110 80 110 H 60" stroke="currentColor" strokeWidth="24" strokeLinecap="round" className="text-text-tertiary"/>
          </svg>
        </div>
        <h2 className="text-xl font-bold text-text-primary mb-2">Select an email</h2>
        <p className="text-base text-text-secondary max-w-sm">
          Choose a thread from the inbox to view the conversation. Use <kbd className="px-2 py-1 bg-surface-3 text-sm font-bold border-2 border-border-default shadow-[2px_2px_0px_var(--brutalist-shadow-color)] mx-1">j</kbd> / <kbd className="px-2 py-1 bg-surface-3 text-sm font-bold border-2 border-border-default shadow-[2px_2px_0px_var(--brutalist-shadow-color)] mx-1">k</kbd> to navigate.
        </p>
      </div>
    );
  }

  const handleSummarize = async () => {
    if (summaries[thread.id]?.summary) return; // Already cached
    
    setSummary(thread.id, { threadId: thread.id, summary: '', loading: true });
    try {
      const bodies = thread.emails.map(e => e.body);
      const summary = await summarizeThread(bodies, thread.subject);
      setSummary(thread.id, { threadId: thread.id, summary, loading: false });
    } catch (err) {
      setSummary(thread.id, {
        threadId: thread.id,
        summary: '',
        loading: false,
        error: err instanceof Error ? err.message : 'Failed to summarize',
      });
      addToast({ type: 'error', title: 'Summarization failed', message: err instanceof Error ? err.message : '' });
    }
  };

  const handleSmartReplySelect = (reply: string) => {
    const lastEmail = thread.emails[thread.emails.length - 1];
    setComposeData({
      to: lastEmail.from.email,
      subject: `Re: ${thread.subject}`,
      body: reply,
      replyToThreadId: thread.id,
    });
    setComposeOpen(true);
  };

  const handleArchive = () => {
    archiveThread(thread.id);
    addToast({
      type: 'success',
      title: 'Thread archived',
      action: {
        label: 'Undo',
        onClick: () => useEmailStore.getState().undoArchive(thread.id),
      },
    });
  };

  const handleDelete = () => {
    deleteThread(thread.id);
    addToast({
      type: 'success',
      title: 'Thread deleted',
      action: {
        label: 'Undo',
        onClick: () => useEmailStore.getState().undoDelete(thread.id),
      },
    });
  };

  const summary = summaries[thread.id];
  const replies = smartReplies[thread.id];

  return (
    <motion.section
      key={thread.id}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`h-full flex flex-col bg-surface-0 ${isShaking ? 'screen-shake' : ''}`}
      aria-label={`Thread: ${thread.subject}`}
    >
      {/* Header */}
      <header className="flex items-center justify-between px-6 h-16 border-b-2 border-border-default flex-shrink-0">
        <div className="flex items-center gap-4 min-w-0">
          <button
            onClick={() => selectThread(null)}
            className="lg:hidden w-10 h-10 flex items-center justify-center border-2 border-transparent hover:border-border-default hover:bg-surface-2 hover:shadow-[2px_2px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[1px] transition-all text-text-primary"
            aria-label="Back to inbox"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h2 className="text-base font-bold text-text-primary truncate">
              {thread.subject}
            </h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              {thread.labels.map(l => (
                <Badge key={l.id} variant="label" label={l.name} color={l.color} />
              ))}
              {(thread.priority === 'critical' || thread.priority === 'high') && (
                <Badge variant="priority" label={thread.priority} />
              )}
              <span className="text-[11px] text-text-tertiary font-mono">
                {thread.emails.length} message{thread.emails.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Summarize */}
          <button
            onClick={handleSummarize}
            disabled={summary?.loading}
            className="btn-brutalist inline-flex items-center gap-2 px-3 h-10 text-sm font-bold text-text-primary bg-surface-2 hover:bg-surface-3 transition-all disabled:opacity-50"
            title="AI Summary"
          >
            {summary?.loading ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                <Sparkles className="w-4 h-4 text-chicane-orange" />
              </motion.div>
            ) : (
              <Sparkles className="w-4 h-4 text-chicane-orange" />
            )}
            <span className="hidden sm:inline">Summarize</span>
          </button>

          <button
            onClick={() => starThread(thread.id)}
            className={`w-10 h-10 flex items-center justify-center border-2 border-transparent hover:border-border-default hover:bg-surface-1 hover:shadow-[2px_2px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[1px] transition-all ${thread.isStarred ? 'text-chicane-orange' : 'text-text-primary'}`}
            aria-label={thread.isStarred ? 'Unstar' : 'Star'}
          >
            <Star className="w-5 h-5" fill={thread.isStarred ? 'currentColor' : 'none'} strokeWidth={thread.isStarred ? 2 : 2.5} />
          </button>
          <button
            onClick={() => pinThread(thread.id)}
            className={`w-10 h-10 flex items-center justify-center border-2 border-transparent hover:border-border-default hover:bg-surface-1 hover:shadow-[2px_2px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[1px] transition-all ${thread.isPinned ? 'text-chicane-orange' : 'text-text-primary'}`}
            aria-label={thread.isPinned ? 'Unpin' : 'Pin'}
          >
            <Pin className="w-5 h-5" />
          </button>

          {/* Label Menu */}
          <div className="relative">
            <button
              onClick={() => setShowLabelMenu(!showLabelMenu)}
              className="w-10 h-10 flex items-center justify-center border-2 border-transparent hover:border-border-default hover:bg-surface-1 hover:shadow-[2px_2px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[1px] transition-all text-text-primary"
              aria-label="Labels"
            >
              <Tag className="w-5 h-5" />
            </button>
            <AnimatePresence>
              {showLabelMenu && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 4 }}
                  className="absolute right-0 top-full mt-1 w-48 bg-surface-1 border-2 border-border-default shadow-[4px_4px_0px_var(--brutalist-shadow-color)] z-50 py-2"
                >
                  <div className="px-3 pb-2 mb-2 border-b-2 border-border-default text-xs font-bold text-text-tertiary">Apply Label</div>
                  {labels.map(label => {
                    const hasLabel = thread.labels.some(l => l.id === label.id);
                    return (
                      <button
                        key={label.id}
                        onClick={() => {
                          toggleLabel(thread.id, label);
                          addToast({ type: 'success', title: 'Labels updated' });
                        }}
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

          <button
            onClick={handleArchive}
            className="w-10 h-10 flex items-center justify-center border-2 border-transparent hover:border-border-default hover:bg-surface-1 hover:shadow-[2px_2px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[1px] transition-all text-text-primary"
            aria-label="Archive"
          >
            <Archive className="w-5 h-5" />
          </button>
          <button
            onClick={handleDelete}
            className="w-10 h-10 flex items-center justify-center border-2 border-transparent hover:border-border-default hover:bg-[#b91c1c] hover:text-white hover:shadow-[2px_2px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[1px] transition-all text-text-primary"
            aria-label="Delete"
          >
            <Trash2 className="w-5 h-5" />
          </button>

          {/* More actions */}
          <div className="relative">
            <button
              onClick={() => setShowActions(!showActions)}
              className="w-10 h-10 flex items-center justify-center border-2 border-transparent hover:border-border-default hover:bg-surface-1 hover:shadow-[2px_2px_0px_var(--brutalist-shadow-color)] hover:-translate-y-[1px] transition-all text-text-primary"
              aria-label="More actions"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
            <AnimatePresence>
              {showActions && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 4 }}
                  className="absolute right-0 top-full mt-1 w-48 glass rounded-xl border border-border-default shadow-xl z-10 overflow-hidden"
                >
                  <button
                    onClick={() => {
                      markThreadAsUnread(thread.id);
                      setShowActions(false);
                      addToast({ type: 'info', title: 'Marked as unread' });
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Mark as Unread
                  </button>
                  <button
                    onClick={() => setShowActions(false)}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors"
                  >
                    <MailOpen className="w-4 h-4" />
                    Mark as Read
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* AI Summary */}
      <AnimatePresence>
        {summary?.summary && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mx-6 mt-4 p-4 bg-chicane-orange-glow border-2 border-chicane-orange shadow-[4px_4px_0px_var(--color-chicane-orange)]"
          >
            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-chicane-orange flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-[11px] font-medium text-chicane-orange uppercase tracking-wider">AI Summary</span>
                <p className="text-sm text-text-secondary mt-1 leading-relaxed">{summary.summary}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
        {thread.emails.map((email, index) => (
          <ThreadMessage
            key={email.id}
            email={email}
            isLast={index === thread.emails.length - 1}
            onReply={() => setReplyingToEmailId(email.id)}
          />
        ))}

        {/* Smart Replies */}
        {replies && !replies.loading && replies.replies.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="pt-2"
          >
            <div className="flex items-center gap-1.5 mb-2">
              <Zap className="w-3.5 h-3.5 text-chicane-orange" />
              <span className="text-[11px] font-medium text-text-tertiary uppercase tracking-wider">Smart Replies</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {replies.replies.map((reply, i) => (
                <button
                  key={i}
                  onClick={() => handleSmartReplySelect(reply)}
                  className="btn-brutalist px-4 py-2.5 text-sm font-medium text-text-primary bg-surface-2 hover:bg-surface-3 transition-all text-left max-w-sm"
                >
                  {reply}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {replies?.loading && (
          <div className="flex items-center gap-2 py-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
            >
              <Zap className="w-3.5 h-3.5 text-chicane-orange" />
            </motion.div>
            <span className="text-xs text-text-tertiary">Generating smart replies...</span>
          </div>
        )}
      </div>

      {/* Compose bar */}
      <AnimatePresence>
        {replyingToEmailId && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <ComposeBar
              replyTo={replyingToEmailId}
              threadSubject={thread.subject}
              onSend={(body) => {
                addToast({ type: 'success', title: 'Reply sent' });
                setReplyingToEmailId(null);
              }}
              onClose={() => setReplyingToEmailId(null)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick reply trigger */}
      {!replyingToEmailId && (
        <div className="px-6 py-5 border-t-2 border-border-default flex-shrink-0 bg-surface-0">
          <button
            onClick={() => setReplyingToEmailId(thread.emails[thread.emails.length - 1].id)}
            className="w-full text-left px-5 py-4 bg-surface-1 border-2 border-border-default hover:bg-surface-2 hover:-translate-y-[1px] shadow-[2px_2px_0px_var(--brutalist-shadow-color)] hover:shadow-[3px_3px_0px_var(--brutalist-shadow-color)] rounded-xl text-base font-bold text-text-tertiary hover:text-text-secondary transition-all cursor-text flex items-center justify-between"
          >
            Reply to this thread... 
            <kbd className="text-xs bg-surface-3 px-2 py-1 border-2 border-border-default font-mono">r</kbd>
          </button>
        </div>
      )}
    </motion.section>
  );
}
