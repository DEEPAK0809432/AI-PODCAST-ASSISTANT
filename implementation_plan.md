# Replace OpenAI with Google Gemini

Since you want to avoid OpenAI API costs and limits, we can replace it with the Google Gemini API using `@google/generative-ai`. Gemini has a very generous free tier that doesn't require billing details, making it perfect for this RAG application.

## User Review Required

> [!IMPORTANT]
> You will need to generate a free Gemini API key to use this. Is this acceptable, or would you strictly prefer a local model (which requires downloading gigabytes of data and installing Ollama to run locally)?

## Proposed Changes

### Dependencies

#### [MODIFY] package.json
- Remove `openai` dependency.
- Add `@google/generative-ai` dependency.

### Embeddings Generation

#### [MODIFY] lib/embedder.ts
- Replace the `OpenAI` client with `GoogleGenerativeAI`.
- Change `embedTexts` to use Gemini's `text-embedding-004` model. Since Gemini doesn't automatically batch arrays of text like OpenAI, we will implement parallel embedding with concurrency limits.

### LLM Generation

#### [MODIFY] app/api/query/route.ts
- Replace OpenAI chat completion logic with Gemini's `gemini-1.5-flash` model inside `generateContent`.
- Format the system instructions and user history to align with Gemini's API style.

## Verification Plan

### Manual Verification
1. Run `npm install` to get the new `@google/generative-ai` package.
2. Put the new `GEMINI_API_KEY` in `.env.local`.
3. Run `npm run dev`.
4. Upload a transcript (which verifies embeddings) and ask a question (which verifies text generation).
