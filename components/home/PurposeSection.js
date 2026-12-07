import Link from 'next/link';
import { purposes } from '@/lib/data';

export default function PurposeSection() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-page page-x pb-12 pt-[46px]">
        <h2 className="text-h2 font-bold text-ink">先選用途，再找你的效能。</h2>
        <p className="mt-3 text-body text-ink-muted">不必先懂規格，從你想做的事開始。</p>
        <ul className="mt-[34px] grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {purposes.map((p) => (
            <li key={p.no} className="last:col-span-2 md:last:col-span-1">
              <Link
                href={p.blank ? '/builder/?blank=1' : `/requirements/?purpose=${encodeURIComponent(p.purpose)}`}
                className={`block h-[112px] rounded-button px-4 pt-3 ${p.active ? 'bg-brand-subtle' : 'bg-page'}`}
              >
                <span className="block text-caption font-bold text-brand">{p.no}</span>
                <span className="mt-2 block text-h3 font-bold text-ink">{p.title}&nbsp;&nbsp;↗</span>
                <span className="mt-3 block text-caption text-ink-muted">{p.desc}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
