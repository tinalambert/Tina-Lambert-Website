"use client";

import { useMemo, useState } from "react";
import { journey, type JourneyChapter } from "@/lib/content";

const filters: { id: "all" | JourneyChapter; label: string }[] = [
  { id: "all", label: "All chapters" },
  { id: "software", label: "Software" },
  { id: "production", label: "Production" },
  { id: "operations", label: "Operations" },
];

export function JourneyTimeline() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");

  const items = useMemo(
    () => (filter === "all" ? journey : journey.filter((item) => item.chapter === filter)),
    [filter],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={`btn ${filter === item.id ? "btn-primary" : "btn-ghost"}`}
            aria-pressed={filter === item.id}
          >
            {item.label}
          </button>
        ))}
      </div>

      <ol className="relative mt-12 space-y-6 before:absolute before:bottom-0 before:left-[11px] before:top-0 before:w-px before:bg-line md:before:left-[19px]">
        {items.map((item) => (
          <li key={item.id} className="relative grid gap-4 pl-10 md:grid-cols-[180px_1fr] md:pl-14">
            <span className="absolute left-0 top-2 h-6 w-6 rounded-full border border-signal bg-ink md:left-2" />
            <div>
              <p className="kicker">{item.dates}</p>
              <p className="mt-2 text-sm text-muted">{item.duration}</p>
            </div>
            <article className="frame p-6 sm:p-8">
              <p className="kicker">{item.chapter}</p>
              <h2 className="mt-3 font-display text-3xl tracking-tight">{item.role}</h2>
              <p className="mt-2 text-bone-dim">
                {item.org} · {item.location}
              </p>
              <p className="mt-5 leading-7 text-bone-dim">{item.summary}</p>
              <ul className="mt-5 grid gap-2 text-sm text-bone">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
