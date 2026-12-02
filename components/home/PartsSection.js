import PartCard from '@/components/home/PartCard';
import SectionHeading from '@/components/home/SectionHeading';
import { partCategories } from '@/lib/data';

export default function PartsSection() {
  return (
    <section className="mx-auto max-w-page page-x pb-12 pt-14">
      <SectionHeading
        title="每個零件，都決定下一步的可能"
        subtitle="從核心效能到最後一個細節，為你的需求找到最佳組合。"
        actionLabel="探索全部零組件  →"
        actionHref="/builder/gpu"
      />
      <ul className="mt-[26px] grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {partCategories.map((p) => (
          <li key={p.title}>
            <PartCard {...p} />
          </li>
        ))}
      </ul>
      <p className="mt-6 text-caption text-ink-muted">價格區間與產品視覺僅供版型示意，實際品項及售價以門市確認為準。</p>
    </section>
  );
}
