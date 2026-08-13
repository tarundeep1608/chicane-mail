'use client';

import { create } from 'zustand';
import { Email, Thread, FolderType } from '@/data/types';
import { mockEmails, mockThreads, getThreadsForFolder } from '@/data/mockData';

interface EmailState {
  // Data
  emails: Email[];
  threads: Thread[];
  filteredThreads: Thread[];
  
  // Selection
  selectedThreadId: string | null;
  selectedFolder: FolderType | string;
  searchQuery: string;
  
  // Actions
  selectThread: (id: string | null) => void;
  setFolder: (folder: FolderType | string) => void;
  setSearchQuery: (query: string) => void;
  
  // Email mutations (optimistic)
  starThread: (threadId: string) => void;
  deleteThread: (threadId: string) => void;
  archiveThread: (threadId: string) => void;
  markThreadAsRead: (threadId: string) => void;
  markThreadAsUnread: (threadId: string) => void;
  pinThread: (threadId: string) => void;
  toggleLabel: (threadId: string, label: import('@/data/types').Label) => void;
  
  // Reactions
  addReaction: (emailId: string, emoji: string, userId: string) => void;
  removeReaction: (emailId: string, emoji: string, userId: string) => void;
  
  // Undo support
  undoDelete: (threadId: string) => void;
  undoArchive: (threadId: string) => void;
  
  // Computed
  getUnreadCount: (folder: string) => number;
  getThread: (id: string) => Thread | undefined;
}

export const useEmailStore = create<EmailState>((set, get) => ({
  emails: [...mockEmails],
  threads: [...mockThreads],
  filteredThreads: getThreadsForFolder('inbox'),
  selectedThreadId: null,
  selectedFolder: 'inbox',
  searchQuery: '',

  selectThread: (id) => {
    set({ selectedThreadId: id });
    if (id) {
      get().markThreadAsRead(id);
    }
  },

  setFolder: (folder) => {
    const state = get();
    
    // Apply folder filter using current email state
    const filteredThreads = state.threads.filter(t => {
      switch (folder) {
        case 'inbox':
          return t.emails.some(e => !e.isArchived && !e.isDeleted && e.from.id !== 'currentUser');
        case 'sent':
          return t.emails.some(e => e.from.id === 'currentUser' && !e.isDeleted);
        case 'drafts':
          return t.emails.some(e => e.subject.includes('[DRAFT]'));
        case 'starred':
          return t.isStarred;
        case 'archive':
          return t.emails.some(e => e.isArchived);
        case 'trash':
          return t.emails.some(e => e.isDeleted);
        default:
          return true;
      }
    });

    set({
      selectedFolder: folder,
      filteredThreads,
      selectedThreadId: null,
      searchQuery: '',
    });
  },

  setSearchQuery: (query) => {
    if (!query.trim()) {
      set({
        searchQuery: query,
        filteredThreads: getThreadsForFolder(get().selectedFolder),
      });
      return;
    }

    const q = query.toLowerCase();
    const state = get();
    const folderThreads = getThreadsForFolder(state.selectedFolder);
    const filtered = folderThreads.filter(t =>
      t.subject.toLowerCase().includes(q) ||
      t.snippet.toLowerCase().includes(q) ||
      t.participants.some(p =>
        p.name.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q)
      ) ||
      t.labels.some(l => l.name.toLowerCase().includes(q)) ||
      t.emails.some(e => e.body.toLowerCase().includes(q))
    );

    set({ searchQuery: query, filteredThreads: filtered });
  },

  starThread: (threadId) => {
    set(state => {
      const threads = state.threads.map(t => {
        if (t.id === threadId) {
          return { ...t, isStarred: !t.isStarred };
        }
        return t;
      });
      const emails = state.emails.map(e => {
        if (e.threadId === threadId) {
          return { ...e, isStarred: !e.isStarred };
        }
        return e;
      });
      return {
        threads,
        emails,
        filteredThreads: threads.filter(t => {
          switch (state.selectedFolder) {
            case 'inbox':
              return t.emails.some(e => !e.isArchived && !e.isDeleted && e.from.id !== 'currentUser');
            case 'starred':
              return t.isStarred;
            default:
              return true;
          }
        }),
      };
    });
  },

  deleteThread: (threadId) => {
    set(state => {
      const emails = state.emails.map(e => {
        if (e.threadId === threadId) {
          return { ...e, isDeleted: true };
        }
        return e;
      });
      const threads = state.threads.map(t => {
        if (t.id === threadId) {
          return { ...t, emails: t.emails.map(e => ({ ...e, isDeleted: true })) };
        }
        return t;
      });
      return {
        emails,
        threads,
        filteredThreads: threads.filter(t => {
          switch (state.selectedFolder) {
            case 'inbox':
              return t.emails.some(e => !e.isArchived && !e.isDeleted && e.from.id !== 'currentUser');
            case 'trash':
              return t.emails.some(e => e.isDeleted);
            default:
              return true;
          }
        }),
        selectedThreadId: state.selectedThreadId === threadId ? null : state.selectedThreadId,
      };
    });
  },

  archiveThread: (threadId) => {
    set(state => {
      const emails = state.emails.map(e => {
        if (e.threadId === threadId) {
          return { ...e, isArchived: true };
        }
        return e;
      });
      const threads = state.threads.map(t => {
        if (t.id === threadId) {
          return { ...t, emails: t.emails.map(e => ({ ...e, isArchived: true })) };
        }
        return t;
      });
      return {
        emails,
        threads,
        filteredThreads: threads.filter(t => {
          switch (state.selectedFolder) {
            case 'inbox':
              return t.emails.some(e => !e.isArchived && !e.isDeleted && e.from.id !== 'currentUser');
            case 'archive':
              return t.emails.some(e => e.isArchived);
            default:
              return true;
          }
        }),
        selectedThreadId: state.selectedThreadId === threadId ? null : state.selectedThreadId,
      };
    });
  },

  markThreadAsRead: (threadId) => {
    set(state => {
      const emails = state.emails.map(e => {
        if (e.threadId === threadId) {
          return { ...e, isRead: true };
        }
        return e;
      });
      const threads = state.threads.map(t => {
        if (t.id === threadId) {
          return { ...t, isRead: true, emails: t.emails.map(e => ({ ...e, isRead: true })) };
        }
        return t;
      });
      return { emails, threads };
    });
  },

  markThreadAsUnread: (threadId) => {
    set(state => {
      const emails = state.emails.map(e => {
        if (e.threadId === threadId) {
          return { ...e, isRead: false };
        }
        return e;
      });
      const threads = state.threads.map(t => {
        if (t.id === threadId) {
          return { ...t, isRead: false, emails: t.emails.map(e => ({ ...e, isRead: false })) };
        }
        return t;
      });
      return {
        emails,
        threads,
        filteredThreads: threads.filter(t => {
          switch (state.selectedFolder) {
            case 'inbox':
              return t.emails.some(e => !e.isArchived && !e.isDeleted && e.from.id !== 'currentUser');
            case 'starred':
              return t.isStarred;
            case 'archive':
              return t.emails.some(e => e.isArchived);
            case 'trash':
              return t.emails.some(e => e.isDeleted);
            case 'sent':
              return t.emails.some(e => e.from.id === 'currentUser' && !e.isDeleted);
            case 'drafts':
              return t.emails.some(e => e.subject.includes('[DRAFT]'));
            default:
              return true;
          }
        }),
      };
    });
  },

  pinThread: (threadId) => {
    set(state => {
      const threads = state.threads.map(t => {
        if (t.id === threadId) {
          return { ...t, isPinned: !t.isPinned };
        }
        return t;
      });
      return { threads };
    });
  },

  toggleLabel: (threadId, label) => {
    set(state => {
      const threads = state.threads.map(t => {
        if (t.id === threadId) {
          const hasLabel = t.labels.some(l => l.id === label.id);
          return {
            ...t,
            labels: hasLabel
              ? t.labels.filter(l => l.id !== label.id)
              : [...t.labels, label]
          };
        }
        return t;
      });
      return {
        threads,
        filteredThreads: threads.filter(t => {
          switch (state.selectedFolder) {
            case 'inbox':
              return t.emails.some(e => !e.isArchived && !e.isDeleted && e.from.id !== 'currentUser');
            case 'starred':
              return t.isStarred;
            case 'archive':
              return t.emails.some(e => e.isArchived);
            case 'trash':
              return t.emails.some(e => e.isDeleted);
            default:
              return true;
          }
        }),
      };
    });
  },

  addReaction: (emailId, emoji, userId) => {
    set(state => {
      const emails = state.emails.map(e => {
        if (e.id === emailId) {
          const existingReaction = e.reactions.find(r => r.emoji === emoji);
          if (existingReaction) {
            if (existingReaction.users.includes(userId)) return e;
            return {
              ...e,
              reactions: e.reactions.map(r =>
                r.emoji === emoji
                  ? { ...r, users: [...r.users, userId], count: r.count + 1 }
                  : r
              ),
            };
          }
          return {
            ...e,
            reactions: [...e.reactions, { emoji, users: [userId], count: 1 }],
          };
        }
        return e;
      });
      
      const threads = state.threads.map(t => ({
        ...t,
        emails: t.emails.map(e => emails.find(em => em.id === e.id) || e),
      }));

      return { emails, threads };
    });
  },

  removeReaction: (emailId, emoji, userId) => {
    set(state => {
      const emails = state.emails.map(e => {
        if (e.id === emailId) {
          return {
            ...e,
            reactions: e.reactions
              .map(r =>
                r.emoji === emoji
                  ? { ...r, users: r.users.filter(u => u !== userId), count: r.count - 1 }
                  : r
              )
              .filter(r => r.count > 0),
          };
        }
        return e;
      });

      const threads = state.threads.map(t => ({
        ...t,
        emails: t.emails.map(e => emails.find(em => em.id === e.id) || e),
      }));

      return { emails, threads };
    });
  },

  undoDelete: (threadId) => {
    set(state => {
      const emails = state.emails.map(e => {
        if (e.threadId === threadId) {
          return { ...e, isDeleted: false };
        }
        return e;
      });
      const threads = state.threads.map(t => {
        if (t.id === threadId) {
          return { ...t, emails: t.emails.map(e => ({ ...e, isDeleted: false })) };
        }
        return t;
      });
      return {
        emails,
        threads,
        filteredThreads: threads.filter(t => {
          switch (state.selectedFolder) {
            case 'inbox':
              return t.emails.some(e => !e.isArchived && !e.isDeleted && e.from.id !== 'currentUser');
            case 'trash':
              return t.emails.some(e => e.isDeleted);
            default:
              return true;
          }
        }),
      };
    });
  },

  undoArchive: (threadId) => {
    set(state => {
      const emails = state.emails.map(e => {
        if (e.threadId === threadId) {
          return { ...e, isArchived: false };
        }
        return e;
      });
      const threads = state.threads.map(t => {
        if (t.id === threadId) {
          return { ...t, emails: t.emails.map(e => ({ ...e, isArchived: false })) };
        }
        return t;
      });
      return {
        emails,
        threads,
        filteredThreads: threads.filter(t => {
          switch (state.selectedFolder) {
            case 'inbox':
              return t.emails.some(e => !e.isArchived && !e.isDeleted && e.from.id !== 'currentUser');
            case 'archive':
              return t.emails.some(e => e.isArchived);
            default:
              return true;
          }
        }),
      };
    });
  },

  getUnreadCount: (folder) => {
    const threads = getThreadsForFolder(folder);
    return threads.filter(t => !t.isRead).length;
  },

  getThread: (id) => {
    return get().threads.find(t => t.id === id);
  },
}));
