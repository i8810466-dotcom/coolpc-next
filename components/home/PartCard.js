import Link from 'next/link';
import Card from '@/components/ui/Card';
import Photo from '@/components/ui/Photo';

/** 手機：2 欄緊湊卡片（小圖、小字）；md 以上：恢復 Figma 的 310×336 卡片 */
export default function PartCard({ tag, title, desc, price, image }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden p-3 md:relative md:block md:h-[336px] md:p-4">
      <Photo src={image} alt={title} className="h-28 rounded-button md:h-40" />
      <div className="px-1 pt-2 md:pt-[9px]">
        <p className="truncate text-caption font-bold text-ink-muted">{tag}</p>
        <h3 className="text-body font-bold text-ink md:text-h3">{title}</h3>
        <p className="mt-1 text-caption text-ink-muted md:mt-2 md:text-body">{desc}</p>
      </div>
      <div className="mt-auto flex flex-col gap-1 px-1 pt-3 md:absolute md:inset-x-5 md:bottom-5 md:flex-row md:items-center md:justify-between md:p-0">
        <span className="text-caption font-bold text-ink">{price}</span>
        <Link href="/builder/gpu" className="py-1 text-caption font-bold text-brand">
          查看&nbsp;&nbsp;↗
        </Link>
      </div>
    </Card>
  );
}
