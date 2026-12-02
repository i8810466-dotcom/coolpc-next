import Link from 'next/link';
import Card from '@/components/ui/Card';
import Photo from '@/components/ui/Photo';

export default function PartCard({ tag, title, desc, price, image }) {
  return (
    <Card className="relative h-[336px] overflow-hidden p-4">
      <Photo src={image} alt={title} className="h-40 rounded-button" />
      <div className="px-1 pt-[9px]">
        <p className="text-caption font-bold text-ink-muted">{tag}</p>
        <h3 className="text-h3 font-bold text-ink">{title}</h3>
        <p className="mt-2 text-body text-ink-muted">{desc}</p>
      </div>
      <div className="absolute inset-x-5 bottom-5 flex items-center justify-between">
        <span className="text-caption font-bold text-ink">{price}</span>
        <Link href="/builder/gpu" className="text-caption font-bold text-brand">
          查看&nbsp;&nbsp;↗
        </Link>
      </div>
    </Card>
  );
}
