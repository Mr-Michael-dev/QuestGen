"use client";

import { useState } from "react";

interface QuestionFormProps {
  /** Called with the trimmed job title when the form passes validation. */
  onSubmit: (jobTitle: string) => void;
  /** Disables the input and button while a request is in flight. */
  isLoading: boolean;
}

/**
 * Controlled form for collecting a job title.
 *
 * Handles its own input state and client-side validation. On a valid
 * submission it delegates to `onSubmit` and lets the parent manage
 * the loading / result / error lifecycle.
 */
export function QuestionForm({ onSubmit, isLoading }: QuestionFormProps) {
  const [value, setValue] = useState<string>("");
  const [inputError, setInputError] = useState<string | null>(null);

  /**
   * Returns a user-facing error message if the input is invalid, otherwise null.
   * Mirrors the server-side validation rules so feedback is instant.
   */
  function validate(raw: string): string | null {
    const trimmed = raw.trim();
    if (trimmed.length === 0) return "Please enter a job title.";
    if (trimmed.length > 100) return "Job title must be 100 characters or fewer.";
    return null;
  }

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationMessage = validate(value);
    if (validationMessage) {
      setInputError(validationMessage);
      return;
    }
    setInputError(null);
    onSubmit(value.trim());
  }

  const charCount = value.length;

  return (
    // noValidate disables the browser's built-in constraint validation UI so our
    // custom inline errors are the single source of feedback.
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label
          htmlFor="job-title"
          className="text-xs font-semibold uppercase tracking-widest text-zinc-500"
        >
          Job Title
        </label>
        <input
          id="job-title"
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            // Clear the error as soon as the user starts correcting their input
            // so they get instant feedback that the problem is resolved.
            if (inputError) setInputError(null);
          }}
          maxLength={100}
          disabled={isLoading}
          aria-invalid={!!inputError}
          aria-describedby={inputError ? "job-title-error" : undefined}
          placeholder="e.g. Customer Success Manager"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 transition-colors focus:border-white/30 focus:bg-white/10 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
        />
        <div className="flex items-start justify-between gap-2">
          <div>
            {inputError && (
              <p id="job-title-error" role="alert" className="text-xs text-red-400">
                {inputError}
              </p>
            )}
          </div>
          {/* Turns amber at 90 chars to warn the user before they hit the 100-char limit. */}
          {charCount > 0 && (
            <span
              aria-hidden="true"
              className={`shrink-0 text-xs tabular-nums ${
                charCount >= 90 ? "text-amber-400" : "text-zinc-600"
              }`}
            >
              {charCount}/100
            </span>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? (
          <>
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-900/30 border-t-zinc-900"
            />
            Generating…
          </>
        ) : (
          <>
            Generate Questions
            <span aria-hidden="true">→</span>
          </>
        )}
      </button>
    </form>
  );
}
