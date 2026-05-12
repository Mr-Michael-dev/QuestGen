/**
 * Animated skeleton placeholder shown while interview questions are being generated.
 *
 * The structure intentionally mirrors QuestionList so the layout stays stable
 * and doesn't shift when real content arrives.
 */
export function LoadingState() {
  return (
    <div aria-label="Loading questions" aria-busy="true" className="flex flex-col gap-3">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="flex animate-pulse items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-5"
        >
          <div className="h-7 w-7 shrink-0 rounded-full bg-white/10" />
          <div className="flex flex-1 flex-col gap-2.5 py-0.5">
            <div className="h-3.5 w-4/5 rounded-full bg-white/10" />
            <div className="h-3.5 w-3/5 rounded-full bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  );
}
