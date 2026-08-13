'use client';

import { Attachment } from '@/data/types';
import { FileText, Database, File, FileCode } from 'lucide-react';

interface AttachmentChipProps {
  attachment: Attachment;
  onClick?: () => void;
}

const typeConfig: Record<string, { icon: typeof FileText; color: string }> = {
  pdf: { icon: FileText, color: 'text-white bg-[#b91c1c]' },
  csv: { icon: Database, color: 'text-white bg-[#15803d]' },
  bin: { icon: FileCode, color: 'text-white bg-[#ca8a04]' },
  log: { icon: File, color: 'text-white bg-[#0369a1]' },
};

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(0)}KB`;
  return `${(bytes / 1048576).toFixed(1)}MB`;
}

export function AttachmentChip({ attachment, onClick }: AttachmentChipProps) {
  const config = typeConfig[attachment.type] || { icon: File, color: 'text-text-primary bg-surface-2' };
  const Icon = config.icon;

  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs rounded-full border border-border-subtle shadow-sm transition-all duration-150 hover:-translate-y-[1px] hover:shadow-md ${config.color}`}
      title={`${attachment.name} (${formatSize(attachment.size)})`}
    >
      <Icon className="w-4 h-4 flex-shrink-0" />
      <span className="truncate max-w-[140px] font-medium">{attachment.name}</span>
      <span className="text-[10px] opacity-60 flex-shrink-0">{formatSize(attachment.size)}</span>
    </button>
  );
}
