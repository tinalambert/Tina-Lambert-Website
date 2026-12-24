type PageHeroProps = {
  kicker: string;
  title: string;
  copy: string;
};

export function PageHero({ kicker, title, copy }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="site-grid absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="kicker reveal">{kicker}</p>
        <h1 className="reveal mt-6 max-w-4xl font-display text-5xl tracking-tight sm:text-7xl">
          {title}
        </h1>
        <p className="reveal mt-6 max-w-2xl text-lg leading-8 text-bone-dim">{copy}</p>
      </div>
    </section>
  );
}
