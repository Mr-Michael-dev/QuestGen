# QuestGen

A single-page web app that generates 3 tailored interview questions for any job title using Google Gemini AI. No sign-up, no persistence — just enter a job title and get questions instantly.

---

## Tech Stack

| Layer      | Choice                                    |
| ---------- | ----------------------------------------- |
| Framework  | [Next.js 16](https://nextjs.org) (App Router, fullstack) |
| Language   | TypeScript                                |
| AI         | Google Gemini (`gemini-2.5-flash`) via `@google/generative-ai` |
| Styling    | Tailwind CSS v4                           |

---

## Getting Started

### Prerequisites

- Node.js 18+
- A [Google Gemini API key](https://aistudio.google.com/app/apikey)

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env.local` file in the project root:

```bash
GEMINI_API_KEY=your_api_key_here
```

> **Important:** `.env.local` is gitignored. Never commit your API key.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
/
├── app/
│   ├── page.tsx                      # Home page — owns all state, composes UI
│   ├── layout.tsx                    # Root layout and metadata
│   └── api/
│       └── generate-questions/
│           └── route.ts              # POST handler — validates input, calls Gemini
├── components/
│   ├── QuestionForm.tsx              # Controlled input with client-side validation
│   ├── QuestionList.tsx              # Renders the 3 returned question cards
│   └── LoadingState.tsx              # Animated skeleton shown during fetch
├── .env.local                        # Gitignored — holds GEMINI_API_KEY
└── README.md
```

---

## How It Works

1. The user types a job title into `QuestionForm` and submits.
2. `page.tsx` sends a `POST /api/generate-questions` request with `{ jobTitle }`.
3. The API route validates the input, then constructs a structured prompt and calls the Gemini API.
4. Gemini returns a JSON array of 3 questions, which the route validates before responding.
5. The questions are rendered in `QuestionList`. Errors surface inline with a retry option.

### API Reference

**`POST /api/generate-questions`**

Request body:
```json
{ "jobTitle": "Customer Success Manager" }
```

Success response (`200`):
```json
{ "questions": ["Question 1", "Question 2", "Question 3"] }
```

Error response (`400` or `500`):
```json
{ "error": "..." }
```

| Status | Condition |
| ------ | --------- |
| `200`  | Questions generated successfully |
| `400`  | `jobTitle` is missing, empty, over 100 characters, or contains injection patterns |
| `500`  | Gemini API failure or unexpected response structure |

---

## Environment Variables

| Variable         | Required | Description                              |
| ---------------- | -------- | ---------------------------------------- |
| `GEMINI_API_KEY` | Yes      | Google Gemini API key. Server-side only. |

---

## Security

- `GEMINI_API_KEY` is accessed only in the API route — it never reaches the client bundle.
- User input is validated for length and screened against a keyword blocklist before being interpolated into the AI prompt.
- The prompt is structured to clearly separate instructions from user-supplied data.
- The AI response is parsed and structurally validated before being returned to the client.
- Questions are rendered as plain text — never as HTML — to prevent XSS from unexpected model output.

---

## Available Scripts

| Script          | Description                        |
| --------------- | ---------------------------------- |
| `npm run dev`   | Start the development server       |
| `npm run build` | Build for production               |
| `npm run start` | Start the production server        |
| `npm run lint`  | Run ESLint                         |
