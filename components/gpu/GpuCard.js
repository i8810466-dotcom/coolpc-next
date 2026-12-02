import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';

/**
 * 手機：橫向緊湊卡片（左圖右文、按鈕在下方整列）
 * md 以上：直式卡片（Figma 325×406）
 */
export default function GpuCard({ brand, model, spec, price, note, selected = false, over = false }) {
  return (
    <Card
      className={`grid grid-cols-[96px_1fr] gap-x-3 gap-y-3 overflow-hidden p-3 md:flex md:min-h-[406px] md:flex-col md:gap-y-0 md:p-4 ${
        selected ? 'ring-2 ring-inset ring-brand' : ''
      }`}
    >
      <Photo
        src="/images/parts/gpu-card-photo.png"
        alt={`${brand} ${model}`}
        fit="contain"
        className="size-24 rounded-button md:h-[133px] md:w-full"
      />
      <div className="min-w-0 md:flex-1 md:px-1 md:pt-[15px]">
        <p className="text-caption font-bold text-ink-muted">{brand}</p>
        <h3 className="text-body font-bold leading-snug text-ink md:mt-[2px] md:text-h3">{model}</h3>
        <p className="mt-1 text-caption text-ink-muted md:mt-[10px]">{spec}</p>
        <p className="mt-1 text-caption text-success-text md:mt-2">✓&nbsp;&nbsp;相容目前配置</p>
        <div className="mt-1 flex items-baseline justify-between gap-2 md:mt-2 md:block">
          <p className="text-body font-bold text-ink md:text-h3">{price}</p>
          <p className={`text-caption md:mt-[10px] ${over ? 'text-warning-text' : 'text-ink-muted'}`}>{note}</p>
        </div>
      </div>
      <div className="col-span-2 md:col-span-1">
        {selected ? (
          <div className="flex h-11 items-center justify-center rounded-button bg-brand-subtle text-body font-bold text-brand">
            ✓&nbsp;&nbsp;已加入配置
          </div>
        ) : (
          <Button size="sm" block>
            ＋&nbsp;&nbsp;加入配置
          </Button>
        )}
      </div>
    </Card>
  );
}
