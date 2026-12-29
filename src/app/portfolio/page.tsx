import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { foundationProjects, reservedWork, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Portfolio of Tina Lambert. Selected case studies are forthcoming, with foundation projects available now.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        kicker="Portfolio"
        title="A gallery reserved for the next body of work."
        copy="Selected case studies will live here. Until those releases are ready, this page holds the structure of the portfolio and the foundation projects that established the practice."
      />

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <p className="kicker">Forthcoming</p>
        <h2 className="mt-4 font-display text-4xl tracking-tight">Selected work</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {reservedWork.map((item) => (
            <article key={item.index} className="frame min-h-80 p-7">
              <div className="flex items-center justify-between">
                <p className="kicker">{item.index}</p>
                <span className="border border-line px-2 py-1 font-mono text-[0.65rem] tracking-[0.18em] text-muted uppercase">
                  Coming soon
                </span>
              </div>
              <h3 className="mt-24 font-display text-3xl tracking-tight">{item.title}</h3>
              <p className="mt-3 text-bone-dim">{item.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-ink-2">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <p className="kicker">Foundation</p>
          <h2 className="mt-4 font-display text-4xl tracking-tight">Early and recent builds.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {foundationProjects.map((project) => (
              <article key={project.name} className="border border-line bg-panel/40 p-7">
                <p className="kicker">
                  {project.year} · {project.type}
                </p>
                <h3 className="mt-4 font-display text-3xl tracking-tight">{project.name}</h3>
                <p className="mt-4 leading-7 text-bone-dim">{project.summary}</p>
                {project.href.startsWith("http") ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost mt-6"
                  >
                    {project.hrefLabel}
                  </a>
                ) : (
                  <p className="mt-6 font-mono text-xs tracking-[0.16em] text-muted uppercase">
                    {project.hrefLabel}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="frame p-8 sm:p-12">
          <p className="kicker">Stay close</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl tracking-tight">
            New case studies will land here first.
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-bone-dim">
            For résumés, recommendations, or a conversation about a role, write
            directly.
          </p>
          <a href={`mailto:${site.email}`} className="btn btn-primary mt-8">
            {site.email}
          </a>
        </div>
      </section>
    </>
  );
}
