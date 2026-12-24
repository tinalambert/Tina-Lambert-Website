type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  copy?: string;
};

export function SectionHeading({ index, label, title, copy }: SectionHeadingProps) {
  return (
    <div className="grid gap-6 md:grid-cols-[140px_1fr] md:gap-10">
      <p className="kicker pt-2">
        {index} / {label}
      </p>
      <div>
        <h2 className="max-w-3xl font-display text-4xl tracking-tight sm:text-5xl">{title}</h2>
        {copy ? <p className="mt-5 max-w-2xl text-lg leading-8 text-bone-dim">{copy}</p> : null}
      </div>
    </div>
  );
}
