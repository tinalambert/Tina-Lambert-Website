"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/content";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[var(--header)] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Tina Lambert home"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-10 w-10 place-items-center border border-line-strong bg-panel font-display text-sm tracking-tight text-bone transition group-hover:border-signal group-hover:text-signal">
            TL
          </span>
          <span className="hidden sm:block">
            <span className="block font-display text-sm tracking-tight">{site.name}</span>
            <span className="kicker mt-1 block text-[0.62rem]">{site.role}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              data-active={pathname === item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={`mailto:${site.email}`} className="btn btn-primary hidden md:inline-flex">
            Contact
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center border border-line-strong md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="flex w-4 flex-col gap-1.5">
              <span className={`h-px bg-bone transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`h-px bg-bone transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-ink px-5 py-8 md:hidden">
          <nav className="flex flex-col gap-5" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-display text-3xl tracking-tight"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`mailto:${site.email}`}
              className="btn btn-primary mt-4 w-full"
              onClick={() => setOpen(false)}
            >
              Contact
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
