import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 text-center">
      <p className="section-kicker">404</p>
      <h1 className="section-title mt-3">World not found.</h1>
      <Link className="button-primary mt-8" href="/">Return home</Link>
    </main>
  );
}
