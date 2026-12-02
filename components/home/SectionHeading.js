import Link from 'next/link';

export default function SectionHeading({ title, subtitle, actionLabel, actionHref = '#' }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h2 className="text-h2 font-bold text-ink">{title}</h2>
        {subtitle && <p className="mt-3 text-body text-ink-muted">{subtitle}</p>}
      </div>
      {actionLabel && (
        <Link href={actionHref} className="whitespace-nowrap pt-1 text-body font-bold text-brand">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
