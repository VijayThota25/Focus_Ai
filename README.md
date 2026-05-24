# FocusAI — AI-Powered Task Manager

> Built by **Vijay Thota** · React · TypeScript · Anthropic Claude API · Tailwind CSS

## What it does

FocusAI is a productivity SaaS app that uses Claude AI to **automatically prioritize your tasks** based on urgency, stakeholder impact, and dependencies — in real time.

Add a task → Claude analyzes it in context of your existing workload → assigns a priority level, a 0–100 score, and a one-line insight.

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18 + TypeScript |
| Styling | Tailwind CSS |
| AI | Anthropic Claude API (`claude-sonnet-4-20250514`) |
| Build | Vite |
| State | React hooks (custom `useTasks`) |

## Project Structure

```
src/
├── components/
│   ├── TaskCard.tsx      # Individual task row with priority badge
│   ├── StatCard.tsx      # Dashboard stat tiles
│   └── AIPanel.tsx       # AI insight panel
├── hooks/
│   └── useTasks.ts       # Core state logic + API orchestration
├── lib/
│   └── anthropic.ts      # Claude API wrapper
├── types/
│   └── index.ts          # TypeScript interfaces
├── App.tsx               # Root component
└── main.tsx              # Entry point
```

## Getting Started

```bash
# 1. Clone / download the project
cd focusai

# 2. Install dependencies
npm install

# 3. Add your Anthropic API key
# The app calls the API from the browser — in production, proxy through a backend.
# For dev, the key is handled by the API (no .env needed if using Claude.ai artifacts).

# 4. Run the dev server
npm run dev
```

## Key Concepts Demonstrated

- **Custom React hook** (`useTasks`) separating business logic from UI
- **TypeScript strict mode** with typed API responses
- **Async state management** with optimistic UI updates
- **Prompt engineering** — structured JSON output from Claude
- **Component decomposition** — small, reusable, typed components

## Deployment

```bash
npm run build
# Deploy the /dist folder to Vercel, Netlify, or any static host
```

---

*Portfolio project — open to mid-level frontend / fullstack roles.*
