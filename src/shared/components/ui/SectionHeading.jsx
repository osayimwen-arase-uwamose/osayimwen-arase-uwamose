export default function SectionHeading({ title, aside, eyebrow, as: Tag = 'h2', className = '' }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-6 gap-y-2 ${className}`}>
      <div>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <Tag className="display-caps text-3xl sm:text-4xl">{title}</Tag>
      </div>
      {aside && <p className="pb-1 text-xs font-bold uppercase tracking-[0.25em] text-aqua">{aside}</p>}
    </div>
  );
}
