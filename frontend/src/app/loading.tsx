export default function Loading() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-5">
      <div aria-label="Loading" aria-live="polite" className="size-10 animate-spin rounded-full border-2 border-[#292E49] border-t-[#FFD91A]" role="status" />
    </main>
  );
}
