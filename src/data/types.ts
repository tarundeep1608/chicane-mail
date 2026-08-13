// ─── Core Types ──────────────────────────────────────────────────────────────

export type Priority = 'low' | 'normal' | 'high' | 'critical';
export type FolderType = 'inbox' | 'sent' | 'drafts' | 'archive' | 'trash' | 'starred';
export type LabelColor = 'orange' | 'blue' | 'green' | 'red' | 'purple' | 'yellow' | 'cyan';
export type UserStatus = 'online' | 'away' | 'busy' | 'dnd' | 'offline';
export type ToneOption = 'engineering' | 'polite' | 'concise' | 'formal';

export interface Contact {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role?: string;
  department?: string;
  status: UserStatus;
  isExternal: boolean; // true if not @chicanegt.com
}

export interface Attachment {
  id: string;
  name: string;
  type: string; // extension: bin, csv, pdf, etc.
  size: number; // bytes
  url?: string;
}

export interface Label {
  id: string;
  name: string;
  color: LabelColor;
}

export interface Reaction {
  emoji: string;
  users: string[]; // contact IDs
  count: number;
}

export interface Email {
  id: string;
  threadId: string;
  from: Contact;
  to: Contact[];
  cc?: Contact[];
  subject: string;
  body: string; // HTML content
  preview: string;
  date: string; // ISO string
  isRead: boolean;
  isStarred: boolean;
  isArchived: boolean;
  isDeleted: boolean;
  isPinned: boolean;
  isSnoozed: boolean;
  snoozeUntil?: string; // ISO string
  scheduledAt?: string; // ISO string for send-later
  labels: Label[];
  priority: Priority;
  attachments: Attachment[];
  reactions: Reaction[];
  replyTo?: string;
  readReceipt?: {
    readBy: string[];
    readAt: { [contactId: string]: string };
  };
  mentions?: string[]; // contact IDs mentioned with @
}

export interface Thread {
  id: string;
  subject: string;
  emails: Email[];
  participants: Contact[];
  lastActivity: string;
  isRead: boolean;
  isStarred: boolean;
  isPinned: boolean;
  labels: Label[];
  priority: Priority;
  snippet: string;
  attachmentCount: number;
}

export interface Folder {
  id: FolderType | string;
  name: string;
  icon: string; // lucide icon name
  count: number;
  isCustom?: boolean;
}

// ─── AI Types ────────────────────────────────────────────────────────────────

export interface AISummary {
  threadId: string;
  summary: string;
  loading: boolean;
  error?: string;
}

export interface AISmartReply {
  threadId: string;
  replies: string[];
  loading: boolean;
  error?: string;
}

export interface AIToneResult {
  original: string;
  optimized: string;
  tone: ToneOption;
  loading: boolean;
  error?: string;
}

// ─── UI Types ────────────────────────────────────────────────────────────────

export type ThemeMode = 'dark' | 'terminal';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export interface UndoAction {
  id: string;
  type: 'delete' | 'archive' | 'send';
  emailId: string;
  previousState: Partial<Email>;
  expiresAt: number;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  category: string;
}
