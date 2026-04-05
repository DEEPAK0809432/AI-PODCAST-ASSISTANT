# 🎙️ Podcast Archive — AI Q&A Assistant

A full-stack RAG (Retrieval-Augmented Generation) web application for querying podcast transcripts using semantic search and AI.

Upload or paste podcast transcripts, then ask natural language questions to get answers grounded in specific episodes — with citations showing which episode and timestamp the answer came from.

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Next.js 14 App                     │
├──────────────────────┬──────────────────────────────┤
│   TranscriptPanel    │        ChatPanel              │
│   ─ Upload/paste     │   ─ "Ask the Archive"         │
│   ─ Episode list     │   ─ Q&A with citations        │
│   ─ Demo loader      │   ─ Loading states            │
├──────────────────────┴──────────────────────────────┤
│                   API Routes                          │
│   /api/ingest  → chunk + embed + store                │
│   /api/query   → embed query → top-K → GPT-4o        │
├───────────────────────────────────────────────────────┤
│                   Core Libraries                      │
│   chunker.ts │ embedder.ts │ vectorStore.ts           │
└───────────────────────────────────────────────────────┘
```

## Tech Stack

| Layer | Choice |
|---|---|
| Frontend | Next.js 14 (App Router) + TypeScript |
| Styling | Tailwind CSS |
| Embeddings | OpenAI `text-embedding-3-small` |
| Vector Store | In-memory (cosine similarity) |
| LLM | OpenAI `gpt-4o` |

## Setup

### Prerequisites
- Node.js 18+
- npm or yarn
- OpenAI API key

### Installation

```bash
# Install dependencies
npm install

# Set your OpenAI API key
# Edit .env.local and replace sk-your-openai-api-key-here with your actual key
```

### Running

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quick Start

1. Click **"+ Load Demo"** to load two sample transcripts
2. Switch to the **Ask** panel
3. Try: *"What did the guests say about memory?"*
4. See the AI answer with citation badges linking to specific episodes

## Features

- **Transcript ingestion** — paste text or upload .txt/.md/.pdf files
- **Semantic chunking** — 400-token chunks with 50-token overlap
- **Vector search** — in-memory cosine similarity over OpenAI embeddings
- **RAG answers** — GPT-4o answers grounded in retrieved transcript excerpts
- **Citation badges** — clickable badges showing episode + estimated timestamp
- **Conversation history** — multi-turn Q&A with context
- **Demo data** — two pre-built episodes for instant testing
- **Responsive** — two-panel desktop layout, tabbed mobile layout
- **Dark theme** — editorial dark design with amber accents
