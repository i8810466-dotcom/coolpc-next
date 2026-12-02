import BuildCard from '@/components/home/BuildCard';
import SectionHeading from '@/components/home/SectionHeading';
import { builds } from '@/lib/data';

export default function BuildsSection() {
  return (
    <section id="builds" className="mx-auto max-w-page page-x pb-12 pt-[60px]">
      <SectionHeading title="從一套靈感開始" subtitle="選擇接近需求的配置，再把它調整成你的樣子。" />
      <ul className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {builds.map((b) => (
          <li key={b.title}>
            <BuildCard {...b} />
          </li>
        ))}
      </ul>
      <p className="mt-7 text-caption text-ink-muted">示意配置與價格，不代表即時庫存或報價。</p>
    </section>
  );
}
