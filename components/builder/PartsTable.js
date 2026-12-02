import Card from '@/components/ui/Card';
import Photo from '@/components/ui/Photo';
import { buildRows } from '@/lib/data';

/**
 * 小螢幕：縮圖 + 品名/規格 + 價格堆疊成卡片列
 * md 以上：恢復 5 欄表格
 */
function PartRow({ row }) {
  return (
    <li
      className={`relative grid grid-cols-[60px_1fr] items-center gap-x-4 gap-y-2 px-4 py-4 md:h-[88px] md:grid-cols-[118px_74px_1fr_150px_56px] md:gap-y-0 md:px-6 md:py-0 lg:grid-cols-[118px_74px_1fr_180px_68px] ${
        row.highlight ? 'bg-brand-subtle' : ''
      }`}
    >
      <span className="absolute inset-x-4 top-0 h-px bg-line md:inset-x-6" />
      <div className="col-span-2 flex items-baseline gap-2 md:col-span-1 md:block">
        <p className="text-body font-bold text-ink">{row.name}</p>
        <p className="text-caption text-ink-muted md:mt-1">{row.en}</p>
      </div>
      <Photo src={row.thumb} alt={row.name} fit="contain" className="size-[60px] rounded-button" />
      <div className="min-w-0">
        <p className="text-body font-bold text-ink">{row.product}</p>
        <p className="mt-[2px] text-caption text-ink-muted">{row.spec}</p>
      </div>
      <div className="col-span-2 flex items-center justify-between md:contents">
        <p className="text-body font-bold text-ink">{row.price}</p>
        <span className="text-body font-bold text-brand">更換</span>
      </div>
    </li>
  );
}

export default function PartsTable() {
  return (
    <Card className="overflow-hidden pb-3">
      <div className="hidden grid-cols-[192px_1fr_150px_56px] px-6 pb-[11px] pt-[21px] text-body text-ink-muted md:grid lg:grid-cols-[192px_1fr_180px_68px]">
        <span>零組件</span>
        <span>已選擇的產品</span>
        <span>單價 / 數量 1</span>
        <span />
      </div>
      <ul className="pt-2 md:pt-0">
        {buildRows.map((r) => (
          <PartRow key={r.name} row={r} />
        ))}
      </ul>
    </Card>
  );
}
