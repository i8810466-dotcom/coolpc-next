import Link from 'next/link';
import Card from '@/components/ui/Card';
import { estimateItems } from '@/lib/data';

export default function EstimateTable() {
  return (
    <Card className="p-6 pb-10">
      <div className="flex items-center justify-between">
        <h2 className="text-h3 font-bold text-ink">50K 效能甜蜜點</h2>
        <Link href="/builder" className="text-body text-brand">
          返回修改配置&nbsp;&nbsp;↗
        </Link>
      </div>

      <div className="mt-[30px] grid grid-cols-[72px_1fr_32px_64px] gap-x-2 sm:grid-cols-[134px_1fr_92px_94px] sm:gap-x-0 text-caption text-ink-muted">
        <span>零組件 / 商品</span>
        <span />
        <span>數量</span>
        <span>小計</span>
      </div>
      <ul className="mt-[7px]">
        {estimateItems.map((it) => (
          <li key={it.type} className="grid min-h-[52px] py-3 sm:py-0 grid-cols-[72px_1fr_32px_64px] gap-x-2 sm:grid-cols-[134px_1fr_92px_94px] sm:gap-x-0 items-center border-t border-line text-body">
            <span className="text-ink-muted">{it.type}</span>
            <span className="font-bold text-ink">{it.name}</span>
            <span className="sm:pl-4 text-ink">{it.qty}</span>
            <span className="font-bold text-ink">{it.subtotal}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
