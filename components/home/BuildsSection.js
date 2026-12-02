import BuildCard from '@/components/home/BuildCard';
import SectionHeading from '@/components/home/SectionHeading';
import { builds } from '@/lib/data';

export default function BuildsSection() {
  return (
    <section id="builds" className="mx-auto max-w-page page-x pb-12 pt-[60px]">
      <SectionHeading title="從一套靈感開始" subtitle="選擇接近需求的配置，再把它調整成你的樣子。" />
      <ul className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-4 px-4 pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:mt-9 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4 lg:gap-6">
        {builds.map((b) => (
          <li key={b.title} className="w-[78%] max-w-[310px] shrink-0 snap-start md:w-auto md:max-w-none">
            <BuildCard {...b} />
          </li>
        ))}
      </ul>
      <p className="mt-7 text-caption text-ink-muted">示意配置與價格，不代表即時庫存或報價。</p>
    </section>
  );
}
