<div align="center">

#  Chicane Mail

**A premium, modern internal email client.**

Built with Next.js 16, Tailwind CSS v4, Framer Motion, Zustand, and AI-powered smart features.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?style=flat-square&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.x-E91E63?style=flat-square)

[View Repository](https://github.com/tarundeep1608/chicane-mail)

</div>

---

##  Quick Start

```bash
# Clone the repository
git clone https://github.com/tarundeep1608/chicane-mail.git
cd chicane-mail

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

---

##  Features

- **2-Pane Responsive Layout** — Sidebar, Inbox List, and Underlying Thread View seamlessly adapting to mobile and desktop screens.
- **Optimistic State Management** — Blazing fast UI updates for actions like Star, Pin, Archive, and Delete.
- **AI Integration** — Thread summarization, smart contextual replies, and an AI tone optimizer powered by OpenAI's `gpt-4o-mini` model.
- **Advanced Rich Interactions** — Emoji reactions, typing speed tachometer, unread status indicators, and undo-send functionality.
- **Robust Security** — Sanitized HTML rendering using DOMPurify to prevent XSS attacks.
- **Keyboard Navigation** — Full suite of keyboard shortcuts for power-users (e.g., `j`/`k` to navigate, `o` to open, `c` to compose).

---

##  Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript 5.x
- **Styling:** Tailwind CSS 4.x
- **Animations:** Framer Motion 12.x
- **State Management:** Zustand 5.x
- **Icons:** Lucide React
- **Sanitization:** DOMPurify

---

##  Assumptions & Pending Functionalities

As part of the assignment and time limitations, certain functionalities and architectural decisions have been implemented as placeholders or stubs:

### Assumptions & Placeholders
- **Mock Data**: All emails, contacts, labels, and threads are powered by static mock data (`src/data/mockData.ts`). 
- **AI Proxy Route**: AI features assume the presence of a valid API token in the environment. Responses are cached locally in the Zustand `aiStore` to limit API usage.
- **Optimistic State**: State mutations (archiving, deleting, reacting) assume immediate success and are handled purely on the client-side via Zustand without backend persistence.

### Pending Functionalities
- **Backend Integration**: Real IMAP/SMTP server connection for sending, receiving, and synchronizing emails.
- **Authentication**: User login, session management, and JWT validation.
- **Account Management**: The "Manage Account", "Account Switcher", and "Sign Out" options in the top navigation are currently UI stubs.
- **Settings & Help Menus**: The settings panel and app launcher are partially functional in the UI but lack underlying configuration logic and integrations.
- **Draft Persistence**: Auto-saving composed drafts to a database.
- **Real-Time Updates**: Implementing WebSockets for live incoming email notifications.

---

<div align="center">

**Built by Tarundeep Singh**

</div>
