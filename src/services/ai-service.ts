import { ToneOption } from '@/data/types';

// ─── AI API Client ───────────────────────────────────────────────────────────
// All requests are proxied through our Next.js API route to avoid CORS issues

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface ChatCompletionResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

interface AIError {
  error: {
    message: string;
    type: string;
    param: string | null;
    code: string | null;
  };
}

async function callAI(messages: ChatMessage[], maxTokens: number = 1000): Promise<string> {
  const response = await fetch('/api/ai', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, max_tokens: maxTokens }),
  });

  if (!response.ok) {
    const error: AIError = await response.json().catch(() => ({
      error: { message: 'Unknown error', type: 'unknown', param: null, code: null },
    }));

    const code = response.status;
    if (code === 429) throw new Error('Rate limit exceeded. Please try again later.');
    if (code === 401) throw new Error('API authentication failed.');
    if (code === 400) throw new Error('Invalid request: ' + error.error.message);
    throw new Error(error.error.message || 'AI service error');
  }

  const data: ChatCompletionResponse = await response.json();
  return data.choices[0]?.message?.content || '';
}

// ─── Feature Functions ───────────────────────────────────────────────────────

export async function summarizeThread(emailBodies: string[], subject: string): Promise<string> {
  // Strip HTML tags for cleaner context
  const cleanBodies = emailBodies.map(body =>
    body.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
  );

  const messages: ChatMessage[] = [
    {
      role: 'system',
      content: `You are an AI assistant for Chicane, a sim racing hardware company. Summarize email threads concisely. Focus on technical decisions, action items, and blockers. Output exactly 2 sentences. Do not use markdown formatting.`,
    },
    {
      role: 'user',
      content: `Summarize this email thread.\n\nSubject: ${subject}\n\n${cleanBodies.map((b, i) => `Email ${i + 1}:\n${b}`).join('\n\n')}`,
    },
  ];

  return callAI(messages, 200);
}

export async function generateSmartReplies(
  emailBody: string,
  subject: string,
  senderName: string
): Promise<string[]> {
  const cleanBody = emailBody.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

  const messages: ChatMessage[] = [
    {
      role: 'system',
      content: `You are an AI assistant for Chicane, a sim racing hardware startup that makes belt-driven force feedback racing wheels. Generate exactly 3 brief, professional reply options for an email. Each reply should be 1-2 sentences. The context is a hardware engineering team working on firmware, telemetry, and manufacturing. Output each reply on a new line, prefixed with a number (1. 2. 3.). Do not use markdown formatting.`,
    },
    {
      role: 'user',
      content: `Generate 3 reply options for this email from ${senderName}.\n\nSubject: ${subject}\n\nEmail:\n${cleanBody}`,
    },
  ];

  const response = await callAI(messages, 300);
  
  // Parse numbered replies
  const replies = response
    .split('\n')
    .filter(line => /^\d+[\.\)]\s/.test(line.trim()))
    .map(line => line.replace(/^\d+[\.\)]\s*/, '').trim())
    .filter(Boolean);

  return replies.length >= 3 ? replies.slice(0, 3) : [
    'Thanks, I\'ll take a look and get back to you.',
    'Good catch! Let me investigate and follow up.',
    'Acknowledged — let\'s discuss in the next standup.',
  ];
}

export async function optimizeTone(text: string, tone: ToneOption): Promise<string> {
  const toneInstructions: Record<ToneOption, string> = {
    engineering: 'Make this sound more technical and engineering-focused. Use precise technical terminology, reference specific components or measurements where appropriate, and maintain a data-driven tone.',
    polite: 'Make this sound more polite, warm, and professional while maintaining the technical accuracy. Add appropriate greetings and sign-offs.',
    concise: 'Make this more concise and direct. Remove unnecessary words, get straight to the point, use bullet points if needed. Keep the core message intact.',
    formal: 'Make this sound more formal and business-appropriate. Use proper grammar, avoid contractions, and maintain a professional but not cold tone.',
  };

  const messages: ChatMessage[] = [
    {
      role: 'system',
      content: `You are a writing assistant for Chicane, a sim racing hardware company. ${toneInstructions[tone]} Output only the rewritten text, no explanations or meta-commentary. Do not use markdown formatting.`,
    },
    {
      role: 'user',
      content: `Rewrite this email text:\n\n${text}`,
    },
  ];

  return callAI(messages, 500);
}
