'use client';

import { useState, useRef, useCallback } from 'react';
import { Tachometer } from '@/components/atoms';
import { useTypingSpeed } from '@/hooks/useTypingSpeed';
import { useUIStore } from '@/store/uiStore';
import { optimizeTone } from '@/services/ai-service';
import { Send, Wand2, Paperclip, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ToneOption } from '@/data/types';

interface ComposeBarProps {
  replyTo?: string;
  threadSubject?: string;
  initialBody?: string;
  onSend: (body: string) => void;
  onClose?: () => void;
}

const toneOptions: { value: ToneOption; label: string; icon: string }[] = [
  { value: 'engineering', label: 'More Engineering-Focused', icon: '⚙️' },
  { value: 'polite', label: 'More Polite', icon: '🤝' },
  { value: 'concise', label: 'More Concise', icon: '✂️' },
  { value: 'formal', label: 'More Formal', icon: '👔' },
];

export function ComposeBar({ replyTo, threadSubject, initialBody, onSend, onClose }: ComposeBarProps) {
  const [body, setBody] = useState(initialBody || '');
  const [showToneMenu, setShowToneMenu] = useState(false);
  const [toneLoading, setToneLoading] = useState(false);
  const [showUndoSend, setShowUndoSend] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const undoTimerRef = useRef<NodeJS.Timeout | null>(null);
  const savedBodyRef = useRef('');
  const { addToast } = useUIStore();

  const { wpm, isRedline, rpmValue, handleKeyPress, reset } = useTypingSpeed();

  const handleSend = useCallback(() => {
    if (!body.trim()) return;

    // Show undo send bar
    setShowUndoSend(true);
    savedBodyRef.current = body;
    setBody('');
    reset();

    undoTimerRef.current = setTimeout(() => {
      setShowUndoSend(false);
      onSend(savedBodyRef.current);
      addToast({ type: 'success', title: 'Message sent', duration: 3000 });
    }, 5000);
  }, [body, onSend, reset, addToast]);

  const handleUndoSend = useCallback(() => {
    if (undoTimerRef.current) {
      clearTimeout(undoTimerRef.current);
    }
    setShowUndoSend(false);
    setBody(savedBodyRef.current);
    addToast({ type: 'info', title: 'Send cancelled' });
  }, [addToast]);

  const handleToneOptimize = async (tone: ToneOption) => {
    if (!body.trim()) {
      addToast({ type: 'warning', title: 'Write something first' });
      setShowToneMenu(false);
      return;
    }

    setToneLoading(true);
    setShowToneMenu(false);

    try {
      const optimized = await optimizeTone(body, tone);
      setBody(optimized);
      addToast({ type: 'success', title: `Tone optimized: ${tone}` });
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Tone optimization failed',
        message: err instanceof Error ? err.message : 'Unknown error',
      });
    } finally {
      setToneLoading(false);
    }
  };

  const handleTextareaInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setBody(e.target.value);
  };

  return (
    <div className="border-t border-border-subtle bg-surface-1">
      {/* Undo Send Bar */}
      <AnimatePresence>
        {showUndoSend && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-4 py-2 bg-surface-3 flex items-center justify-between"
          >
            <span className="text-sm text-text-secondary">Sending message...</span>
            <div className="flex items-center gap-3">
              <div className="w-24 h-1 bg-surface-4 rounded-full overflow-hidden">
                <div className="h-full bg-chicane-orange undo-countdown rounded-full" />
              </div>
              <button
                onClick={handleUndoSend}
                className="text-sm font-medium text-chicane-orange hover:text-chicane-orange-light transition-colors"
              >
                Undo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-3 sm:p-4 space-y-2">
        {/* Reply header */}
        {replyTo && threadSubject && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-tertiary">
              Replying to: <span className="text-text-secondary">{threadSubject}</span>
            </span>
            {onClose && (
              <button
                onClick={onClose}
                className="text-text-tertiary hover:text-text-secondary transition-colors"
                aria-label="Close reply"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {/* Textarea Auto-expanding Container */}
        <div className="relative grid grid-cols-1 mb-2">
          {/* Mirror element for CSS Grid auto-sizing without DOM thrashing */}
          <div
            className="col-start-1 row-start-1 invisible p-4 text-sm font-sans whitespace-pre-wrap break-words min-h-[100px] max-h-[350px] overflow-hidden pointer-events-none"
            aria-hidden="true"
          >
            {body + '\n'}
          </div>
          <textarea
            ref={textareaRef}
            value={body}
            onChange={handleTextareaInput}
            onKeyDown={(e) => {
              handleKeyPress();
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={replyTo ? 'Write your reply...' : 'Write your message...'}
            rows={2}
            className="col-start-1 row-start-1 w-full h-full bg-surface-2 rounded-2xl border border-border-subtle p-4 text-sm text-text-primary placeholder:text-text-tertiary resize-none focus:outline-none shadow-inner focus:shadow-md focus:border-chicane-orange focus:ring-1 focus:ring-chicane-orange transition-all min-h-[100px] max-h-[350px] overflow-y-auto"
          />
          {toneLoading && (
            <div className="absolute inset-0 bg-surface-2/90 flex items-center justify-center rounded-2xl border border-border-subtle shadow-sm z-10">
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                >
                  <Wand2 className="w-4 h-4 text-chicane-orange" />
                </motion.div>
                Optimizing tone...
              </div>
            </div>
          )}
        </div>

        {/* Action bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Attachment */}
            <button className="inline-flex items-center justify-center w-10 h-10 text-text-primary bg-surface-2 hover:bg-surface-3 rounded-full border border-border-subtle shadow-sm hover:shadow-md transition-all">
              <Paperclip className="w-5 h-5" />
            </button>

            {/* Tone Optimizer */}
            <div className="relative">
              <button
                onClick={() => setShowToneMenu(!showToneMenu)}
                className="inline-flex items-center gap-2 px-4 h-10 text-text-primary bg-surface-2 hover:bg-surface-3 text-sm font-medium rounded-full border border-border-subtle shadow-sm hover:shadow-md transition-all"
                aria-label="Tone optimizer"
              >
                <Wand2 className="w-4 h-4" />
                <span className="hidden sm:inline">Tone</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              <AnimatePresence>
                {showToneMenu && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 4 }}
                    className="absolute bottom-full left-0 mb-3 w-64 bg-surface-1 rounded-2xl border border-border-subtle shadow-lg z-50 flex flex-col overflow-hidden"
                  >
                    {toneOptions.map(option => (
                      <button
                        key={option.value}
                        onClick={() => handleToneOptimize(option.value)}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-text-primary hover:bg-surface-hover transition-colors border-b border-border-subtle last:border-b-0 text-left font-medium"
                      >
                        <span>{option.icon}</span>
                        {option.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Tachometer */}
            <Tachometer rpm={rpmValue} isRedline={isRedline} wpm={wpm} size={40} />

            {/* Send button */}
            <button
              onClick={handleSend}
              disabled={!body.trim() || showUndoSend}
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 bg-chicane-orange disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm sm:text-base font-bold rounded-full border border-border-subtle shadow-sm hover:shadow-md transition-all h-10"
            >
              <Send className="w-4 h-4" />
              Send
              <span className="text-[11px] opacity-80 hidden sm:inline font-mono">⌘↵</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
