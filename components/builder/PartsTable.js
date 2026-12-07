import Link from 'next/link';
import Card from '@/components/ui/Card';
import Photo from '@/components/ui/Photo';
import { buildRows } from '@/lib/data';

/**
 * 手機：第一行「零件名 + 英文」，第二行「縮圖 | 品名/規格 | 價格＋更換」三欄
 * md 以上：恢復 5 欄表格
 */
function PartRow({ row, blank }) {
  return (
    <li
      className={`relative grid grid-cols-[56px_1fr_auto] items-center gap-x-3 gap-y-2 px-4 py-4 md:h-[88px] md:grid-cols-[118px_74px_1fr_150px_56px] md:gap-x-4 md:gap-y-0 md:px-6 md:py-0 lg:grid-cols-[118px_74px_1fr_180px_68px] ${
        row.highlight && !blank ? 'bg-brand-subtle' : ''
      }`}
    >
      <span className="absolute inset-x-4 top-0 h-px bg-line md:inset-x-6" />
      <div className="col-span-3 flex items-baseline gap-2 md:col-span-1 md:block">
        <p className="text-body font-bold text-ink">{row.name}</p>
        <p className="text-caption text-ink-muted md:mt-1">{row.en}</p>
      </div>
      {blank ? (
        <div className="size-14 rounded-button border border-dashed border-line-strong md:size-[60px]" />
      ) : (
        <Photo src={row.thumb} alt={row.name} fit="contain" className="size-14 rounded-button md:size-[60px]" />
      )}
      <div className="min-w-0">
        <p className={`text-body font-bold leading-snug ${blank ? 'text-ink-muted' : 'text-ink'}`}>{blank ? '尚未選擇' : row.product}</p>
        <p className="mt-[2px] text-caption text-ink-muted">{blank ? '點「選擇」挑一個' + row.name : row.spec}</p>
      </div>
      <div className="flex flex-col items-end gap-1 md:contents">
        <p className="whitespace-nowrap text-body font-bold text-ink">{blank ? '—' : row.price}</p>
        <Link href="/builder/gpu/" className="-my-2 py-2 pl-3 text-body font-bold text-brand md:m-0 md:p-0">
          {blank ? '選擇' : '更換'}
        </Link>
      </div>
    </li>
  );
}

export default function PartsTable({ blank = false }) {
  return (
    <Card className="overflow-hidden pb-3">
      <div className="hidden grid-cols-[192px_1fr_150px_56px] px-6 pb-[11px] pt-[21px] text-body text-ink-muted md:grid lg:grid-cols-[192px_1fr_180px_68px]">
        <span>零組件</span>
        <span>已選擇的產品</span>
        <span>單價 / 數量 1</span>
        <span />
      </div>
      <ul className="pt-1 md:pt-0">
        {buildRows.map((r) => (
          <PartRow key={r.name} row={r} blank={blank} />
        ))}
      </ul>
    </Card>
  );
}
