import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-5 py-24 sm:px-8">
      <p className="kicker">404</p>
      <h1 className="mt-4 font-display text-5xl tracking-tight sm:text-7xl">This page is off the grid.</h1>
      <p className="mt-5 max-w-xl text-lg text-bone-dim">
        The route you requested is not part of the site. Return home or open the portfolio.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn btn-primary">
          Home
        </Link>
        <Link href="/portfolio" className="btn btn-ghost">
          Portfolio
        </Link>
      </div>
    </section>
  );
}
