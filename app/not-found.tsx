import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center bg-paper px-5 py-16 text-ink">
      <div className="max-w-xl text-center">
        <p className="eyebrow justify-center"><span /> 404</p>
        <h1 className="mt-6 font-display text-5xl leading-tight sm:text-6xl">
          This room is not on the plan.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-ink/65 sm:text-base">
          The page you were looking for may have moved or no longer exists.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-12 items-center rounded-full bg-ink px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
