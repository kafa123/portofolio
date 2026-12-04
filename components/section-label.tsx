type Props = {
  children: React.ReactNode;
  number: string;
  id?: string;
  as?: "h2" | "p";
};

export default function SectionLabel({
  children,
  number,
  id,
  as = "h2",
}: Props) {
  const Tag = as;

  return (
    <div
      data-section-label
      className="group relative flex items-baseline justify-between gap-4 border-b border-rule pb-3"
    >
      <Tag
        id={id}
        className="font-mono text-meta font-normal uppercase tracking-[0.06em] text-ink-2"
      >
        {children}
      </Tag>
      <span
        data-section-number
        className="font-mono text-meta tracking-[0.06em] text-ink-2 transition-colors duration-300 group-data-[active=true]:text-accent motion-reduce:transition-none"
      >
        {number}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-data-[active=true]:scale-x-100 motion-reduce:transition-none"
      />
    </div>
  );
}
