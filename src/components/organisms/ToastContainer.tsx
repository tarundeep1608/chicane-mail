'use client';

import { useUIStore } from '@/store/uiStore';
import { X, CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const iconMap = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle,
};

const colorMap = {
  success: 'border-[#15803d] shadow-[4px_4px_0px_#15803d]',
  error: 'border-[#b91c1c] shadow-[4px_4px_0px_#b91c1c]',
  info: 'border-[#0369a1] shadow-[4px_4px_0px_#0369a1]',
  warning: 'border-[#ca8a04] shadow-[4px_4px_0px_#ca8a04]',
};

const iconColorMap = {
  success: 'text-[#15803d]',
  error: 'text-[#b91c1c]',
  info: 'text-[#0369a1]',
  warning: 'text-[#ca8a04]',
};

export function ToastContainer() {
  const { toasts, removeToast } = useUIStore();

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm"
      aria-live="polite"
      aria-label="Notifications"
    >
      <AnimatePresence>
        {toasts.map(toast => {
          const Icon = iconMap[toast.type];
          return (
            <motion.div
              key={toast.id}
              initial={{ x: 100, opacity: 0, scale: 0.95 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: 100, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className={`bg-surface-0 border-2 p-4 flex items-start gap-3 transition-all ${colorMap[toast.type]}`}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${iconColorMap[toast.type]}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-text-primary">{toast.title}</p>
                {toast.message && (
                  <p className="text-xs text-text-secondary mt-0.5">{toast.message}</p>
                )}
                {toast.action && (
                  <button
                    onClick={() => {
                      toast.action!.onClick();
                      removeToast(toast.id);
                    }}
                    className="text-xs font-bold text-chicane-orange hover:text-chicane-orange-light mt-1 transition-colors underline"
                  >
                    {toast.action.label}
                  </button>
                )}
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-text-tertiary hover:text-text-secondary transition-colors flex-shrink-0"
                aria-label="Dismiss"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
