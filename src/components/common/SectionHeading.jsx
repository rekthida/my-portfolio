export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      {eyebrow && <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--primary)' }}>{eyebrow}</p>}
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl" style={{ color: 'var(--text)' }}>{title}</h2>
      {description && <p className="mt-4 leading-7 text-muted">{description}</p>}
    </div>
  )
}
