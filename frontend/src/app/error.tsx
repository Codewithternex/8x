"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 text-center">
      <p className="section-kicker">Something went wrong</p>
      <h1 className="section-title mt-3">We could not load this page.</h1>
      <button className="button-primary mt-8" onClick={reset} type="button">
        Try again
      </button>
    </main>
  );
}
