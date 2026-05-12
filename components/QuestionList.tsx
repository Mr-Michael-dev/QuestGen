interface QuestionListProps {
  /** Array of interview question strings returned by the API. */
  questions: string[];
}

/**
 * Renders a numbered list of AI-generated interview questions.
 *
 * Questions are rendered as plain text content — never via `dangerouslySetInnerHTML`
 * — to prevent second-order XSS if the model were to return markup or script content.
 */
export function QuestionList({ questions }: QuestionListProps) {
  return (
    <ol aria-label="Generated interview questions" className="flex flex-col gap-3">
      {questions.map((question, index) => (
        <li
          key={index}
          className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-white/20 hover:bg-white/8"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-zinc-900"
          >
            {index + 1}
          </span>
          <p className="text-[15px] leading-7 text-zinc-200">{question}</p>
        </li>
      ))}
    </ol>
  );
}
