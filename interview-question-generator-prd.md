# PRD: AI Interview Question Generator

**Version:** 1.0  
**Status:** Ready for Build  
**Stack:** Next.js (App Router) — fullstack, `/api` route as backend

---

## 1. Problem

Hiring managers and interviewers waste time writing role-specific interview questions from scratch. Generic question banks produce generic hires. This tool removes friction by generating 3 targeted, thoughtful interview questions for any job title in seconds.

---

## 2. Goal

Build a single-page web app where a user inputs a job title, submits the form, and receives 3 relevant interview questions — powered by an AI API call made server-side.

**Primary test case:** `Customer Success Manager`

---

## 3. Scope

### In Scope
- Text input + form submission
- Server-side AI API call via Next.js API route
- Display of 3 generated questions
- Loading state during API call
- Basic error handling (API failure, empty input)

### Out of Scope
- User accounts / auth
- Saving or sharing questions
- More than 3 questions per request
- Question editing or regeneration of individual questions
- Any personal data (names, resumes, contact info) — never in prompts or code

---

## 4. User Flow

```
[Landing Page]
     |
     v
[User types job title] → [Clicks "Generate Questions"]
     |
     v
[Loading state shown]
     |
     v
[POST /api/generate-questions]
     |
     v
[AI returns 3 questions]
     |
     v
[Questions rendered on page]
```

Edge cases:
- Empty input → inline validation, no API call
- API error → display user-friendly error message, allow retry

---

## 5. Pages & Components

### `/` — Home Page (`app/page.tsx`)

| Element | Description |
|---|---|
| Page title | "Interview Question Generator" |
| Subtitle | One-line description of what the tool does |
| Text input | Placeholder: `e.g. Customer Success Manager` |
| Submit button | Label: "Generate Questions" |
| Loading state | Spinner or skeleton cards while fetching |
| Results section | 3 questions displayed as numbered cards |
| Error message | Inline, shown only on failure |

No other pages needed.

---

## 6. API

### `POST /api/generate-questions`

**File:** `app/api/generate-questions/route.ts`

**Request body:**
```json
{ "jobTitle": "Customer Success Manager" }
```

**Validation:**
- `jobTitle` must be a non-empty string
- Max length: 100 characters
- Return `400` if invalid

**Behaviour:**
1. Construct a prompt asking the AI for 3 interview questions for the given job title
2. Call the AI provider API (server-side only — API key never exposed to client)
3. Parse the response into an array of 3 strings
4. Return structured JSON

**Response (success):**
```json
{
  "questions": [
    "Question one text",
    "Question two text",
    "Question three text"
  ]
}
```

**Response (error):**
```json
{ "error": "Something went wrong. Please try again." }
```

**HTTP status codes:**
- `200` — success
- `400` — invalid input
- `500` — AI API failure or parse error

---

## 7. AI Integration

### Provider
Use the **Google Gemini API** (`gemini-2.0-flash`) via the `@google/generative-ai` SDK. API key stored in `.env.local` as `GEMINI_API_KEY`, never committed or exposed client-side. Get a free key at [ai.google.dev](https://ai.google.dev) — no credit card required.

**SDK install:**
```bash
npm install @google/generative-ai
```

**SDK usage in the route handler:**
```ts
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
```

### Prompt Design

```
You are an expert interviewer. Return only a JSON array of exactly 3 interview questions for a [JOB_TITLE]. No preamble, no explanation, no markdown — only valid JSON.
```

Gemini uses a single `generateContent` call rather than a system/user split. The prompt enforces JSON-only output. The route handler parses the response text as JSON. If parsing fails, return `500`.

### Security
- API key is server-side only (Next.js API route, never in client bundle)
- No personal data in prompts — only the raw job title string
- Job title is trimmed and length-checked before being interpolated into the prompt

---

## 8. Error Handling

| Scenario | Behaviour |
|---|---|
| Empty input on submit | Inline validation message, no API call |
| Input too long (>100 chars) | Inline validation message |
| API returns non-200 | Show error message: "Failed to generate questions. Please try again." |
| AI response not parseable | Route returns 500; client shows same error message |
| Network failure | Client catches fetch error; same error message shown |

---

## 9. Environment Variables

```
GEMINI_API_KEY=...        # Server-side only
```

Store in `.env.local`. Add `.env.local` to `.gitignore`. Document required variables in `README.md`.

---

## 10. File Structure

```
/
├── app/
│   ├── page.tsx                  # Home page (UI)
│   ├── layout.tsx                # Root layout
│   └── api/
│       └── generate-questions/
│           └── route.ts          # POST handler + AI call
├── components/
│   ├── QuestionForm.tsx           # Input + submit button
│   ├── QuestionList.tsx           # Renders the 3 questions
│   └── LoadingState.tsx           # Loading skeleton or spinner
├── .env.local                     # API keys (gitignored)
├── .gitignore
└── README.md                      # Setup instructions + env variable docs
```

---

## 11. README Requirements

The README must include:
1. What the project does (one paragraph)
2. How to install and run locally
3. Required environment variables and where to get them
4. Example request/response for the API route

---

## 12. Definition of Done

- [ ] User can type a job title and submit
- [ ] Loading state is visible during the API call
- [ ] 3 questions are rendered after a successful response
- [ ] Invalid/empty input is caught before the API call
- [ ] API errors surface a readable message to the user
- [ ] API key is not in the client bundle or committed to git
- [ ] No personal data appears anywhere in the codebase or prompts
- [ ] Code is readable — clear naming, no dead code, comments where non-obvious
- [ ] App runs with `npm run dev` after setting `.env.local`
