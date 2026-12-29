import Link from "next/link";
import { nav, site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink-2">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="kicker">Available now</p>
          <h2 className="mt-4 max-w-md font-display text-3xl tracking-tight sm:text-4xl">
            Let’s build work that holds up under pressure.
          </h2>
          <a href={`mailto:${site.email}`} className="btn btn-primary mt-8">
            {site.email}
          </a>
        </div>

        <div>
          <p className="kicker">Navigate</p>
          <ul className="mt-4 space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-bone-dim transition hover:text-bone">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="kicker">Connect</p>
          <ul className="mt-4 space-y-3 text-bone-dim">
            <li>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-bone">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noreferrer" className="transition hover:text-bone">
                GitHub
              </a>
            </li>
            <li>{site.location}</li>
            <li>{site.clearance}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs tracking-[0.16em] text-muted uppercase sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 Tina Lambert</p>
          <p>Full Stack Software Developer</p>
        </div>
      </div>
    </footer>
  );
}
