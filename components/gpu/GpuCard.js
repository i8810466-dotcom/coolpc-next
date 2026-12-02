import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';

export default function GpuCard({ brand, model, spec, price, note, selected = false, over = false }) {
  return (
    <Card className={`flex min-h-[406px] flex-col overflow-hidden p-4 ${selected ? 'border-2 border-brand !p-[14px]' : ''}`}>
      <Photo src="/images/parts/gpu-card-photo.png" alt={`${brand} ${model}`} fit="contain" className="h-[133px] rounded-button" />
      <div className="flex-1 px-[4px] pt-[15px]">
        <p className="text-caption font-bold text-ink-muted">{brand}</p>
        <h3 className="mt-[2px] text-h3 font-bold text-ink">{model}</h3>
        <p className="mt-[10px] text-caption text-ink-muted">{spec}</p>
        <p className="mt-2 text-caption text-success-text">✓&nbsp;&nbsp;相容目前配置</p>
        <p className="mt-2 text-h3 font-bold text-ink">{price}</p>
        <p className={`mt-[10px] text-caption ${over ? 'text-warning-text' : 'text-ink-muted'}`}>{note}</p>
      </div>
      {selected ? (
        <div className="flex h-11 items-center justify-center rounded-button bg-brand-subtle text-body font-bold text-brand">
          ✓&nbsp;&nbsp;已加入配置
        </div>
      ) : (
        <Button size="sm" block>
          ＋&nbsp;&nbsp;加入配置
        </Button>
      )}
    </Card>
  );
}
