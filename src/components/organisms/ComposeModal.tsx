'use client';

import { useState } from 'react';
import { useUIStore } from '@/store/uiStore';
import { ComposeBar } from '@/components/molecules/ComposeBar';
import { contacts, emailTemplates } from '@/data/mockData';
import { X, FileText, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function ComposeModal() {
  const { composeOpen, setComposeOpen, composeData, setComposeData, resetCompose, addToast } = useUIStore();
  const [showTemplates, setShowTemplates] = useState(false);
  const [toSearch, setToSearch] = useState('');

  const filteredContacts = contacts
    .filter(c => c.id !== 'currentUser')
    .filter(c =>
      c.name.toLowerCase().includes(toSearch.toLowerCase()) ||
      c.email.toLowerCase().includes(toSearch.toLowerCase())
    );

  const handleClose = () => {
    setComposeOpen(false);
    resetCompose();
    setShowTemplates(false);
    setToSearch('');
  };

  const handleTemplateSelect = (template: typeof emailTemplates[0]) => {
    setComposeData({
      subject: template.subject,
      body: template.body.replace(/<[^>]+>/g, ''),
    });
    setShowTemplates(false);
  };

  const handleSend = (body: string) => {
    addToast({ type: 'success', title: 'Email sent!' });
    handleClose();
  };

  return (
    <AnimatePresence>
      {composeOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 bottom-4 top-auto sm:inset-auto sm:right-8 sm:bottom-8 sm:w-[600px] z-50 bg-surface-0/80 backdrop-blur-xl rounded-3xl border border-border-subtle shadow-xl flex flex-col max-h-[85vh] overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Compose email"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border-subtle bg-surface-1/80 backdrop-blur-md">
              <h2 className="text-lg font-bold text-text-primary">New Message</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowTemplates(!showTemplates)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-text-primary bg-surface-2 hover:bg-surface-3 transition-colors rounded-full border border-border-subtle shadow-sm hover:shadow-md"
                  title="Email templates"
                >
                  <FileText className="w-4 h-4" />
                  Templates
                </button>
                <button
                  onClick={handleClose}
                  className="w-10 h-10 flex items-center justify-center text-text-primary bg-surface-2 hover:bg-surface-3 transition-colors rounded-full border border-border-subtle shadow-sm hover:shadow-md"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Template dropdown */}
            <AnimatePresence>
              {showTemplates && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-b border-border-subtle bg-surface-1/80 backdrop-blur-md overflow-hidden shadow-inner"
                >
                  <div className="p-3 space-y-2">
                    {emailTemplates.map(t => (
                      <button
                        key={t.id}
                        onClick={() => handleTemplateSelect(t)}
                        className="w-full text-left px-4 py-3 rounded-xl border border-border-subtle bg-surface-2 hover:bg-surface-3 shadow-sm hover:shadow-md hover:-translate-y-[1px] transition-all"
                      >
                        <div className="text-sm font-bold text-text-primary">{t.name}</div>
                        <div className="text-xs text-text-tertiary font-mono mt-1">{t.category}</div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* To field */}
            <div className="px-6 py-3 border-b border-border-subtle">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-text-tertiary w-10">To:</span>
                <input
                  type="text"
                  value={composeData.to || toSearch}
                  onChange={(e) => {
                    setToSearch(e.target.value);
                    setComposeData({ to: e.target.value });
                  }}
                  placeholder="Search contacts or type email..."
                  className="flex-1 bg-transparent text-base text-text-primary placeholder:text-text-tertiary focus:outline-none"
                  aria-label="To"
                />
              </div>
              {/* Contact suggestions */}
              {toSearch && !composeData.to?.includes('@') && (
                <div className="mt-3 max-h-40 overflow-y-auto space-y-2">
                  {filteredContacts.slice(0, 5).map(c => (
                    <button
                      key={c.id}
                      onClick={() => {
                        setComposeData({ to: c.email });
                        setToSearch('');
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2 bg-surface-2 rounded-xl border border-border-subtle shadow-sm hover:-translate-y-[1px] hover:shadow-md transition-all text-left"
                    >
                      <Users className="w-4 h-4 text-text-primary" />
                      <span className="text-sm font-bold text-text-primary">{c.name}</span>
                      <span className="text-xs text-text-secondary font-mono">{c.email}</span>
                      {c.isExternal && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 bg-[#ca8a04] text-white rounded-full border shadow-sm">EXT</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Subject */}
            <div className="px-6 py-3 border-b border-border-subtle">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-text-tertiary w-10">Subj:</span>
                <input
                  type="text"
                  value={composeData.subject}
                  onChange={(e) => setComposeData({ subject: e.target.value })}
                  placeholder="Subject"
                  className="flex-1 bg-transparent text-base text-text-primary placeholder:text-text-tertiary focus:outline-none font-medium"
                  aria-label="Subject"
                />
              </div>
            </div>

            {/* Body + Send */}
            <div className="flex-1">
              <ComposeBar onSend={handleSend} initialBody={composeData.body} />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
