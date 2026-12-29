import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { certifications, education, recommendations, site, skills } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Tina Lambert, a full stack software developer in San Diego with a T3 security clearance and a background in design, requirements, and implementation.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About"
        title="Software with operational range."
        copy="I am a full stack software developer based in San Diego. My work sits at the intersection of front-end design, business requirements, and implementation, with the discipline of cleared environments and years of client-facing operations."
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6 text-lg leading-8 text-bone-dim">
          <p>
            As a Software Developer at Nakupuna Companies, I contributed to projects
            that asked for both technical execution and a clear reading of business
            need. Front-end design, requirements, and implementation were the through
            line of that work.
          </p>
          <p>
            Before and alongside that chapter, I built a long record in production,
            real estate operations, and executive support. Those roles trained the
            same muscles software teams rely on: communication, sequencing, visual
            judgment, and follow-through when the details matter.
          </p>
          <p>
            I trained as a full stack developer through Kingsland University and
            DevLeague, completing more than 800 hours of immersive study. I remain
            focused on useful interfaces, sound implementation, and collaboration
            with cross-functional teams.
          </p>
        </div>

        <aside className="frame h-fit p-7">
          <p className="kicker">Profile</p>
          <dl className="mt-6 space-y-5">
            {[
              ["Name", site.name],
              ["Role", site.role],
              ["Clearance", site.clearance],
              ["Location", site.location],
              ["Status", site.availability],
            ].map(([label, value]) => (
              <div key={label} className="border-b border-line pb-4 last:border-0 last:pb-0">
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="mt-1 font-display text-xl tracking-tight">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="border-y border-line bg-ink-2">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <p className="kicker">Capabilities</p>
          <h2 className="mt-4 font-display text-4xl tracking-tight">What I bring to a team.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {Object.entries(skills).map(([group, items]) => (
              <article key={group} className="border border-line bg-panel/50 p-6">
                <h3 className="font-display text-2xl tracking-tight capitalize">{group}</h3>
                <ul className="mt-5 space-y-3 text-bone-dim">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2">
        <div>
          <p className="kicker">Education</p>
          <div className="mt-6 space-y-6">
            {education.map((item) => (
              <article key={item.school} className="border-b border-line pb-6">
                <p className="text-sm text-muted">{item.years}</p>
                <h3 className="mt-2 font-display text-2xl tracking-tight">{item.school}</h3>
                <p className="mt-2 text-bone-dim">{item.credential}</p>
                <p className="mt-1 text-sm text-muted">
                  {item.detail} · {item.location}
                </p>
              </article>
            ))}
          </div>
        </div>
        <div>
          <p className="kicker">Certifications</p>
          <div className="mt-6 space-y-6">
            {certifications.map((item) => (
              <article key={item.name} className="border-b border-line pb-6">
                <p className="text-sm text-muted">{item.year}</p>
                <h3 className="mt-2 font-display text-2xl tracking-tight">{item.name}</h3>
                <p className="mt-2 text-bone-dim">{item.issuer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-ink-2">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <p className="kicker">Recommendations</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {recommendations.map((item) => (
              <blockquote key={item.name} className="frame p-8">
                <p className="serif text-2xl italic leading-snug">“{item.quote}”</p>
                <footer className="mt-8">
                  <p className="font-display text-lg tracking-tight">{item.name}</p>
                  <p className="mt-1 text-sm text-muted">{item.title}</p>
                </footer>
              </blockquote>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/journey" className="btn btn-primary">
              Career journey
            </Link>
            <Link href="/portfolio" className="btn btn-ghost">
              Portfolio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
