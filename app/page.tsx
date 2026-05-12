"use client";

import { useState } from "react";
import { QuestionForm } from "@/components/QuestionForm";
import { QuestionList } from "@/components/QuestionList";
import { LoadingState } from "@/components/LoadingState";

/**
 * Home page — the single entry point for the app.
 *
 * Owns all shared state (loading, questions, error) and passes callbacks
 * down to QuestionForm. Leaf components (QuestionList, LoadingState) are
 * purely presentational and receive data as props.
 */
export default function Home() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [questions, setQuestions] = useState<string[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  /**
   * Sends the job title to the API route and updates state with the
   * returned questions or a user-facing error message.
   *
   * Resets both `questions` and `error` before each request so stale
   * results from a previous submission are never shown alongside new ones.
   *
   * @param jobTitle - The trimmed, validated job title from QuestionForm
   */
  async function handleGenerate(jobTitle: string): Promise<void> {
    setQuestions(null);
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobTitle }),
      });

      const data: unknown = await res.json();

      if (!res.ok) {
        setError("Failed to generate questions. Please try again.");
        return;
      }

      if (
        typeof data === "object" &&
        data !== null &&
        "questions" in data &&
        Array.isArray((data as { questions: unknown }).questions)
      ) {
        setQuestions((data as { questions: string[] }).questions);
      } else {
        setError("Failed to generate questions. Please try again.");
      }
    } catch {
      setError("Failed to generate questions. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-linear-to-br from-zinc-800 via-zinc-950 to-black px-4 py-16 font-sans">
      <main className="flex w-full max-w-xl flex-col gap-10">
        <header className="flex flex-col gap-3">
          <h1 className="bg-linear-to-b from-white to-zinc-400 bg-clip-text text-5xl font-black tracking-tight text-transparent">
            QuestGen
          </h1>
          <p className="text-base text-zinc-300">
            Get 3 AI-crafted interview questions for any job title instantly.
            No sign-up, no setup, just the results you need.
          </p>
          <p className="text-sm text-zinc-500">
            Enter a job title below to get started.
          </p>
        </header>

        <QuestionForm onSubmit={handleGenerate} isLoading={isLoading} />

        {/* aria-live="polite" announces updates to screen readers without interrupting
            the user mid-interaction — appropriate since results appear after a request. */}
        <div aria-live="polite" className="flex flex-col gap-4">
          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-900/50 bg-red-950/30 px-4 py-3 text-sm text-red-400"
            >
              {error}
            </p>
          )}
          {isLoading && <LoadingState />}
          {questions && !isLoading && (
            <div className="flex flex-col gap-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Generated Questions
              </p>
              <QuestionList questions={questions} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
