import Link from 'next/link';
import Card from '@/components/ui/Card';
import Photo from '@/components/ui/Photo';

export default function BuildCard({ tag, title, spec, price, image }) {
  return (
    <Card className="h-[380px] overflow-hidden p-4">
      <Photo src={image} alt={title} className="h-[156px] rounded-button" />
      <div className="px-1 pt-[14px]">
        <p className="text-caption font-bold text-brand">{tag}</p>
        <h3 className="mt-[2px] text-h3 font-bold text-ink">{title}</h3>
        <p className="mt-[10px] text-caption text-ink-muted">{spec}</p>
        <p className="mt-[13px] text-h3 font-bold text-ink">{price}</p>
        <Link href="/builder" className="mt-[10px] block text-body font-bold text-brand">
          帶入配置&nbsp;&nbsp;→
        </Link>
      </div>
    </Card>
  );
}
