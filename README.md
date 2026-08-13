<div align="center">

# 🏎️ Chicane Mail

**A premium, Superhuman-inspired internal email client for Chicane — a cutting-edge sim racing hardware startup.**

Built with Next.js 16, Tailwind CSS v4, Framer Motion, Zustand, and AI-powered smart features.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?style=flat-square&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.x-E91E63?style=flat-square)

</div>

---

## 📋 Table of Contents

- [Quick Start](#-quick-start)
- [Architecture](#-architecture)
- [Features](#-features)
- [AI Integration](#-ai-integration)
- [Security](#-security)
- [SEO & Accessibility](#-seo--accessibility)
- [Fun Features](#-fun-features)
- [Keyboard Shortcuts](#-keyboard-shortcuts)
- [Tech Stack](#-tech-stack)

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone <repo-url>
cd chicane-mail

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

> **⚠️ Note on `.env.local`:** The `.env.local` file is **intentionally committed** to this repository. It contains a throwaway API token (`sk-230f4deab6d84fbaba37858ecc043b11`) provided specifically for assessment reviewers to evaluate AI features out-of-the-box without additional setup. In a production environment, this file would be in `.gitignore`.

---

## 🏗️ Architecture

### Atomic Design System

The codebase strictly follows **Atomic Design principles** for maximum modularity, reusability, and maintainability:

```
src/
├── app/                          # Next.js App Router
│   ├── api/ai/route.ts           # AI proxy API route
│   ├── globals.css               # Design system & themes
│   ├── layout.tsx                # Root layout with SEO metadata
│   └── page.tsx                  # Entry point
├── components/
│   ├── atoms/                    # Smallest UI primitives
│   │   ├── Avatar.tsx            # Gradient initials avatar with status
│   │   ├── Badge.tsx             # Count, label, external, priority badges
│   │   ├── IconButton.tsx        # Reusable icon button with variants
│   │   ├── Tachometer.tsx        # SVG RPM gauge for typing speed
│   │   └── AttachmentChip.tsx    # File type-specific attachment pills
│   ├── molecules/                # Composed from atoms
│   │   ├── EmailListItem.tsx     # Inbox row with all metadata
│   │   ├── ThreadMessage.tsx     # Single message with DOMPurify + reactions
│   │   └── ComposeBar.tsx        # Reply area with tachometer + tone AI
│   ├── organisms/                # Complex, self-contained sections
│   │   ├── Sidebar.tsx           # Navigation with folders, labels, settings
│   │   ├── InboxList.tsx         # Searchable email list with pinned section
│   │   ├── ThreadView.tsx        # Full thread with AI features
│   │   ├── ComposeModal.tsx      # New email modal with templates
│   │   ├── ToastContainer.tsx    # Notification system
│   │   └── KeyboardShortcutsModal.tsx
│   └── templates/
│       └── EmailClientLayout.tsx # 3-pane responsive layout orchestrator
├── data/
│   ├── types.ts                  # All TypeScript interfaces
│   └── mockData.ts               # 15 realistic Chicane email threads
├── hooks/
│   ├── useKeyboardShortcuts.ts   # Full keyboard navigation system
│   ├── useSearch.ts              # Debounced search (300ms)
│   └── useTypingSpeed.ts         # WPM tracker for tachometer
├── services/
│   └── ai-service.ts             # AI API client (summarize, smart reply, tone)
└── store/
    ├── emailStore.ts             # Email state with optimistic updates
    ├── uiStore.ts                # UI state (theme, modals, toasts)
    └── aiStore.ts                # AI results cache
```

### State Management — Zustand

Three lightweight Zustand stores with zero boilerplate:

| Store | Purpose |
|-------|---------|
| `emailStore` | All email data, folder filtering, search, CRUD with optimistic updates, reactions, undo |
| `uiStore` | Theme mode, sidebar state, modals, compose data, toast queue, mobile view |
| `aiStore` | Cached AI summaries, smart replies, tone optimization results |

**Why Zustand over Redux?** For an internal email client, Zustand's minimal API (~2KB) gives us the same reactivity without reducers, action creators, or middleware boilerplate. All state updates are optimistic — the UI responds instantly before any async confirmation.

---

## ✨ Features

### Core Email Client
- **3-Pane Layout** — Sidebar + Inbox List + Thread View, seamlessly collapsing on mobile
- **Optimistic Updates** — Star, delete, archive, pin, mark read/unread with zero delay
- **Threaded Conversations** — Collapsible messages within threads
- **Debounced Search** — Instant filtering by sender, subject, body, or label (300ms debounce)
- **Pinned Threads** — Pin important conversations to the top of the inbox
- **Email Templates** — Pre-built templates for bug reports, release notes, shipping updates, calibration reports

### Slack-Inspired Features
- **Emoji Reactions** — React to any message with 👍🔥🎯💯🐛🚀😱👀❤️🎉
- **Status Indicators** — Online/Away/Busy/DND/Offline status on avatars
- **Undo Send** — 5-second countdown to cancel a sent message
- **@Mentions** — Visual mention indicators in email threads
- **Contact Autocomplete** — Smart contact search in compose modal

### Additional Features
- **External Domain Tags** — Visual "External" badge on emails from non-@chicanegt.com senders
- **Priority Badges** — Critical/High priority visual indicators with color coding
- **Attachment Chips** — File type-specific icons and colors (.bin firmware, .csv telemetry, .pdf schematics)
- **Read Receipts** — Track who has read each message
- **Empty States** — Custom illustrations for zero-inbox and empty search results
- **Skeleton Loaders** — Shimmer animations during loading states
- **Toast Notifications** — Animated notifications with undo actions

---

## 🤖 AI Integration

All AI features are powered by the provided LLM API (`gpt-4o-mini`) proxied through a Next.js API route to avoid CORS issues.

### Architecture
```
Client → /api/ai (Next.js Route) → https://ai-api.userfacet.com/v1/chat/completions
```

The proxy route (`src/app/api/ai/route.ts`):
- Validates request body (non-empty `messages` array)
- Clamps `max_tokens` to 5000
- Forwards with server-side `Authorization: Bearer` header
- Returns typed error responses for 400/401/429/404

### Features

| Feature | Trigger | Description |
|---------|---------|-------------|
| **Summarize Thread** | ✨ Summarize button in thread header | Generates a 2-sentence summary of multi-message threads, focusing on technical decisions and action items |
| **Smart Reply** | Auto-generated on thread open | 3 contextual reply suggestions generated from the last message in the thread |
| **Tone Optimizer** | 🪄 Tone button in compose bar | Rewrites email text in 4 modes: Engineering-focused, Polite, Concise, or Formal |

### Error Handling
- **429 Rate Limit** → Toast notification: "Rate limit exceeded"
- **401 Auth Error** → Toast notification: "API authentication failed"
- **400 Invalid Request** → Toast with specific error message
- **Network Error** → Graceful fallback with cached results

### Assumptions
- AI responses are cached per thread ID to minimize API calls
- Smart replies fall back to 3 generic options if the API fails
- Tone optimization shows a loading overlay on the textarea during processing
- The `model` field is always set to `gpt-4o-mini` as required

---

## 🔒 Security

### DOMPurify XSS Prevention
All email body HTML is sanitized through **DOMPurify** before rendering with `dangerouslySetInnerHTML`. Configuration:

```typescript
DOMPurify.sanitize(email.body, {
  ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'ul', 'ol', 'li', 'h3', 'h4',
                 'pre', 'code', 'table', 'tr', 'th', 'td', 'a', 'span', 'div'],
  ALLOWED_ATTR: ['style', 'class', 'href', 'target'],
});
```

This strips `<script>`, `<iframe>`, `on*` event handlers, and any other potentially dangerous HTML while preserving email formatting.

### API Security
- AI API token stored in `.env.local` (server-side only via `AI_API_TOKEN`, no `NEXT_PUBLIC_` prefix)
- All AI requests proxied through the Next.js API route — the token never reaches the browser
- Request validation before forwarding to the upstream API

---

## 🔍 SEO & Accessibility

Even as an internal tool, the application demonstrates SEO best practices:

### SEO
- **Next.js Metadata API** with title template: `"%s | Chicane Mail"`
- **Descriptive meta tags** for the application
- **robots: noindex, nofollow** (appropriate for internal tools)
- **Semantic HTML** throughout: `<article>`, `<aside>`, `<nav>`, `<main>`, `<header>`, `<section>`

### Accessibility
- **ARIA labels** on all interactive elements
- **ARIA roles** (`listbox`, `dialog`, `button`, `navigation`)
- **`aria-selected`** on email list items
- **`aria-expanded`** on collapsible thread messages
- **`aria-live="polite"`** on toast notification container
- **Keyboard navigation** — full application is navigable without a mouse
- **Focus management** — visible focus rings with Chicane orange accent
- **Screen reader support** — descriptive labels for all icons and actions

---

## 🎮 Fun Features

### 🏎️ Typing Tachometer
An SVG RPM gauge next to the Send button that tracks your typing speed in real-time:
- **Green zone** (0-60 WPM): Casual typing
- **Yellow zone** (60-100 WPM): Getting faster
- **Red zone** (100-120 WPM): Approaching redline
- **Redline** (120+ WPM): Pulsing red glow animation — you're typing too fast!

### 📳 Force Feedback Screen Shake
When opening a **Critical** or **High Priority** email, the thread view applies a subtle CSS/Framer Motion shake effect simulating force feedback from a racing wheel hitting a curb. The shake runs once (500ms) and includes micro-rotations for realism.

### 💻 Terminal/Telemetry Mode
A toggle in the sidebar that transforms the entire UI into a phosphor-green retro terminal:
- Monospace font (JetBrains Mono) everywhere
- `#00ff41` phosphor green text on `#0a0a0a` black
- CRT scanline overlay via CSS pseudo-element
- Subtle CRT flicker animation
- All border-radius removed for that raw terminal feel
- Feels like reading raw wheel base telemetry data

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `j` / `↓` | Next email |
| `k` / `↑` | Previous email |
| `o` / `Enter` | Open email |
| `Escape` | Close / Go back |
| `s` | Star / Unstar |
| `e` | Archive |
| `#` | Delete |
| `u` | Mark as unread |
| `c` | Compose new email |
| `r` | Reply to thread |
| `/` | Focus search |
| `⌘K` | Command palette |
| `?` | Show shortcuts |
| `⌘Enter` | Send message |

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Next.js** | 16.x | App Router, API routes, SSR |
| **React** | 19.x | Component framework |
| **TypeScript** | 5.x | Type safety |
| **Tailwind CSS** | 4.x | Utility-first styling |
| **Framer Motion** | 12.x | Animations & transitions |
| **Zustand** | 5.x | State management |
| **Lucide React** | Latest | Icon library |
| **DOMPurify** | 3.x | XSS sanitization |
| **date-fns** | 4.x | Date formatting |
| **uuid** | 11.x | Unique ID generation |

---

## 📊 Mock Data

The application includes **15 realistic email threads** with Chicane-specific content:

- **FFB Latency Spike** — Critical ISR priority bug on STM32H7
- **Belt Tension Calibration** — QA variance report with supplier issues
- **PCB Shipment Delay** — Customs hold with external supplier (James Liu)
- **Driver Software Release** — v2.4.1 RC changelog and regression testing
- **Quaternion Drift Bug** — Physics engine numerical instability
- **Wheel Rim Design** — Quick-release mechanism concept review
- **Community Feedback** — SimRacers United quarterly summary (external)
- **Motor Upgrade Proposal** — MiGe 130ST benchmarking
- **Firmware OTA Architecture** — Dual-bank flash proposal
- **Telemetry Dashboard** — Dark mode redesign mockups
- ...and more

**Senders include:** Tarundeep Singh (Firmware Lead), Dashmeet Singh (Hardware Eng), Ananthu (Lead Designer), Sarah Chen (QA), Mike Torres (Logistics), Dev Kapoor (CTO), Lisa Weber (Driver Software), Priya Sharma (Embedded Systems), plus external contacts.

---

<div align="center">

**Built with ⚡ by Chicane Engineering**

*"Zero latency, maximum force feedback — in code and in hardware."*

</div>
