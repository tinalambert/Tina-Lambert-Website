import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import {
  foundationProjects,
  journey,
  recommendations,
  reservedWork,
  site,
  skills,
} from "@/lib/content";

const marqueeItems = [
  "Full-stack development",
  "Front-end design",
  "Business requirements",
  "S&OP implementation",
  "T3 Security Clearance",
  "San Diego",
  "Cross-functional delivery",
  "Secure environments",
];

export default function HomePage() {
  const featuredJourney = journey.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="site-grid absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <p className="kicker reveal">
            {site.location} · {site.clearance}
          </p>
          <h1 className="display reveal mt-8 text-[clamp(3.6rem,14vw,8.6rem)]">
            TINA
            <span className="block text-signal">LAMBERT</span>
          </h1>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="serif reveal max-w-2xl text-2xl italic leading-snug text-bone-dim sm:text-3xl">
                Full stack software developer building precise interfaces and reliable
                systems for teams that work in high-trust environments.
              </p>
              <div className="reveal mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href="/journey" className="btn btn-primary">
                  Career journey
                </Link>
                <Link href="/twin" className="btn btn-ghost">
                  Digital Twin
                </Link>
                <Link href="/portfolio" className="btn btn-ghost">
                  Portfolio
                </Link>
              </div>
            </div>

            <aside className="reveal grid grid-cols-2 gap-px border border-line bg-line">
              {[
                ["Status", "Open to roles"],
                ["Clearance", "T3"],
                ["Base", "San Diego"],
                ["Focus", "Full stack"],
              ].map(([label, value]) => (
                <div key={label} className="bg-ink/80 px-5 py-4">
                  <p className="kicker text-muted">{label}</p>
                  <p className="mt-2 font-display text-lg tracking-tight">{value}</p>
                </div>
              ))}
            </aside>
          </div>
        </div>
      </section>

      <div className="marquee bg-ink-2 py-4">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-6 whitespace-nowrap font-display text-xl tracking-tight text-bone-dim">
              {item}
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          index="01"
          label="About"
          title="A developer shaped by delivery, design, and discretion."
          copy="I spent nearly three years as a Software Developer at Nakupuna Companies, contributing front-end design, business requirements, and software implementation. My T3 clearance reflects the standard I bring to sensitive work: careful, collaborative, and exact."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {Object.entries(skills).map(([group, items]) => (
            <article key={group} className="frame p-6">
              <p className="kicker capitalize">{group}</p>
              <ul className="mt-5 space-y-3 text-bone-dim">
                {items.map((item) => (
                  <li key={item} className="border-b border-line pb-3 last:border-0 last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <Link href="/about" className="btn btn-ghost mt-10">
          Read the full profile
        </Link>
      </section>

      <section className="border-y border-line bg-ink-2">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading
            index="02"
            label="Journey"
            title="From operations and production to software."
            copy="The path runs through client leadership, eleven years in film production, an immersive full-stack bootcamp, and professional development work in San Diego."
          />
          <div className="mt-12 space-y-4">
            {featuredJourney.map((item, index) => (
              <article
                key={item.id}
                className="grid gap-4 border border-line bg-panel/60 p-6 md:grid-cols-[160px_1fr_auto] md:items-center"
              >
                <p className="kicker">{String(index + 1).padStart(2, "0")}</p>
                <div>
                  <h3 className="font-display text-2xl tracking-tight">{item.role}</h3>
                  <p className="mt-1 text-bone-dim">
                    {item.org} · {item.dates}
                  </p>
                </div>
                <p className="text-sm text-muted">{item.location}</p>
              </article>
            ))}
          </div>
          <Link href="/journey" className="btn btn-ghost mt-10">
            View the full journey
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          index="03"
          label="Portfolio"
          title="Selected work is being assembled."
          copy="The portfolio is reserved for forthcoming case studies. Foundation projects from training and recent practice are already on view."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reservedWork.map((item) => (
            <article key={item.index} className="frame min-h-64 p-6">
              <p className="kicker">{item.index}</p>
              <h3 className="mt-16 font-display text-3xl tracking-tight">{item.title}</h3>
              <p className="mt-3 text-bone-dim">{item.note}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {foundationProjects.slice(0, 2).map((project) => (
            <article key={project.name} className="border border-line p-6">
              <p className="kicker">
                {project.year} · {project.type}
              </p>
              <h3 className="mt-4 font-display text-2xl tracking-tight">{project.name}</h3>
              <p className="mt-3 leading-7 text-bone-dim">{project.summary}</p>
            </article>
          ))}
        </div>
        <Link href="/portfolio" className="btn btn-primary mt-10">
          Open the portfolio
        </Link>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading
            index="04"
            label="Digital Twin"
            title="Ask the career in conversation."
            copy="The Digital Twin answers questions about the path through operations, film production, immersive training, and software development. It stays with the published record."
          />
          <Link href="/twin" className="btn btn-primary mt-10">
            Open the Digital Twin
          </Link>
        </div>
      </section>

      <section className="border-t border-line bg-ink-2">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading
            index="05"
            label="Reputation"
            title="What collaborators say."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {recommendations.map((item) => (
              <blockquote key={item.name} className="frame p-8">
                <p className="serif text-2xl italic leading-snug text-bone">“{item.quote}”</p>
                <footer className="mt-8">
                  <p className="font-display text-lg tracking-tight">{item.name}</p>
                  <p className="mt-1 text-sm text-muted">{item.title}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
