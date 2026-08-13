'use client';

import { create } from 'zustand';
import { AISummary, AISmartReply, AIToneResult, ToneOption } from '@/data/types';

interface AIState {
  // Summaries
  summaries: Record<string, AISummary>;
  setSummary: (threadId: string, summary: AISummary) => void;
  
  // Smart Replies
  smartReplies: Record<string, AISmartReply>;
  setSmartReplies: (threadId: string, replies: AISmartReply) => void;
  
  // Tone Optimization
  toneResult: AIToneResult | null;
  setToneResult: (result: AIToneResult | null) => void;
  
  // Loading states
  isLoading: (feature: 'summary' | 'smartReply' | 'tone', id?: string) => boolean;
}

export const useAIStore = create<AIState>((set, get) => ({
  summaries: {},
  setSummary: (threadId, summary) =>
    set(state => ({
      summaries: { ...state.summaries, [threadId]: summary },
    })),

  smartReplies: {},
  setSmartReplies: (threadId, replies) =>
    set(state => ({
      smartReplies: { ...state.smartReplies, [threadId]: replies },
    })),

  toneResult: null,
  setToneResult: (result) => set({ toneResult: result }),

  isLoading: (feature, id) => {
    const state = get();
    switch (feature) {
      case 'summary':
        return id ? state.summaries[id]?.loading ?? false : false;
      case 'smartReply':
        return id ? state.smartReplies[id]?.loading ?? false : false;
      case 'tone':
        return state.toneResult?.loading ?? false;
      default:
        return false;
    }
  },
}));
