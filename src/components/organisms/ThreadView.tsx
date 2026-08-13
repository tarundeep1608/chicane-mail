'use client';

import { useState, useEffect, useRef } from 'react';
import { useEmailStore } from '@/store/emailStore';
import { useUIStore } from '@/store/uiStore';
import { useAIStore } from '@/store/aiStore';
import { ThreadMessage } from '@/components/molecules/ThreadMessage';
import { ComposeBar } from '@/components/molecules/ComposeBar';
import { ThreadActionsBar } from '@/components/molecules/ThreadActionsBar';
import { Badge } from '@/components/atoms';
import { summarizeThread, generateSmartReplies } from '@/services/ai-service';
import { ArrowLeft, Sparkles, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function ThreadView() {
  const { selectedThreadId, selectThread, threads, starThread, archiveThread, deleteThread, pinThread, markThreadAsUnread, toggleLabel } = useEmailStore();
  const { addToast, replyingToEmailId, setReplyingToEmailId, setComposeData, setComposeOpen, setMobileView } = useUIStore();
  const { summaries, setSummary, smartReplies, setSmartReplies } = useAIStore();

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
        <div className="w-24 h-24 rounded-3xl border border-border-subtle bg-surface-2 shadow-md flex items-center justify-center mb-8">
          <svg width="48" height="48" viewBox="0 0 256 256" fill="none">
            <path d="M180 60 H 140 C 110 60 110 110 80 110 H 60" stroke="currentColor" strokeWidth="24" strokeLinecap="round" className="text-text-tertiary"/>
          </svg>
        </div>
        <h2 className="text-xl font-bold text-text-primary mb-2">Select an email</h2>
        <p className="text-base text-text-secondary max-w-sm">
          Choose a thread from the inbox to view the conversation. Use <kbd className="px-2 py-1 bg-surface-3 text-sm font-bold rounded-md border border-border-subtle shadow-sm mx-1">j</kbd> / <kbd className="px-2 py-1 bg-surface-3 text-sm font-bold rounded-md border border-border-subtle shadow-sm mx-1">k</kbd> to navigate.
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
      <header className="flex items-center justify-between px-8 h-20 border-b border-border-subtle flex-shrink-0">
        <div className="flex items-center gap-4 min-w-0">
          <button
            onClick={() => {
              selectThread(null);
              setMobileView('list');
            }}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-transparent hover:border-border-subtle hover:bg-surface-2 hover:shadow-md hover:-translate-y-[1px] transition-all text-text-primary"
            aria-label="Back to inbox"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-bold text-text-primary truncate">
              {thread.subject}
            </h2>
            <div className="flex items-center gap-2 mt-1">
              {thread.labels.map(l => (
                <Badge key={l.id} variant="label" label={l.name} color={l.color} />
              ))}
              {(thread.priority === 'critical' || thread.priority === 'high') && (
                <Badge variant="priority" label={thread.priority} />
              )}
              <span className="text-xs sm:text-sm text-text-tertiary font-mono font-bold">
                {thread.emails.length} message{thread.emails.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        </div>

        <ThreadActionsBar
          thread={thread}
          summaryLoading={summary?.loading}
          onSummarize={handleSummarize}
          onStar={() => starThread(thread.id)}
          onPin={() => pinThread(thread.id)}
          onToggleLabel={(label) => {
            toggleLabel(thread.id, label);
            addToast({ type: 'success', title: 'Labels updated' });
          }}
          onArchive={handleArchive}
          onDelete={handleDelete}
          onMarkUnread={() => {
            markThreadAsUnread(thread.id);
            addToast({ type: 'info', title: 'Marked as unread' });
          }}
        />
      </header>

      {/* AI Summary */}
      <AnimatePresence>
        {summary?.summary && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mx-8 mt-6 p-5 rounded-3xl bg-chicane-orange-glow border border-chicane-orange shadow-md"
          >
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-chicane-orange flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-chicane-orange uppercase tracking-wider">AI Summary</span>
                <p className="text-base text-text-secondary mt-1 leading-relaxed">{summary.summary}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 sm:px-8 py-8 pb-12">
        <div className="w-full space-y-12">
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
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-4 h-4 text-chicane-orange" />
                <span className="text-xs font-bold text-text-tertiary uppercase tracking-wider">Smart Replies</span>
              </div>
              <div className="flex flex-wrap gap-4">
                {replies.replies.map((reply, i) => (
                  <button
                    key={i}
                    onClick={() => handleSmartReplySelect(reply)}
                    className="px-5 py-3 text-base font-bold text-text-primary bg-surface-2 hover:bg-surface-3 transition-all text-left rounded-2xl border border-border-subtle shadow-sm hover:shadow-md"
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
        <div className="px-8 py-6 border-t border-border-subtle flex-shrink-0 bg-surface-0">
          <button
            onClick={() => setReplyingToEmailId(thread.emails[thread.emails.length - 1].id)}
            className="w-full text-left px-6 py-5 bg-surface-1 rounded-full border border-border-subtle hover:bg-surface-2 hover:-translate-y-[1px] shadow-sm hover:shadow-md text-lg font-bold text-text-tertiary hover:text-text-secondary transition-all cursor-text flex items-center justify-between"
          >
            Reply to this thread... 
            <kbd className="text-sm bg-surface-3 px-3 py-1.5 rounded-md border border-border-subtle shadow-sm font-mono">r</kbd>
          </button>
        </div>
      )}
    </motion.section>
  );
}
