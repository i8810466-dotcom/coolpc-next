import Card from '@/components/ui/Card';
import { gpuFilters } from '@/lib/data';

function Group({ title, children }) {
  return (
    <div className="mt-8 lg:mt-10">
      <h3 className="text-body font-bold text-ink">{title}</h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Check({ label }) {
  return (
    <label className="flex items-center gap-2 py-2 text-body text-ink">
      <input type="checkbox" className="size-4 accent-[var(--color-brand-primary)]" />
      {label}
    </label>
  );
}

export default function FilterSidebar() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-h3 font-bold text-ink">篩選條件</h2>
        <button type="button" className="text-caption text-brand">
          重設
        </button>
      </div>

      <div className="-mx-2 mt-[26px] rounded-button bg-brand-subtle p-3">
        <p className="text-body font-bold text-brand">✓&nbsp;&nbsp;只顯示相容零件</p>
        <p className="mt-[10px] text-caption text-ink-muted">依目前主機板、機殼與電源篩選</p>
      </div>

      <div className="md:grid md:grid-cols-2 md:gap-x-10 lg:block">
      <Group title="價格區間">
        <div className="rounded-input bg-page px-3 py-[10px] text-body text-ink">NT$ 8,000&nbsp;&nbsp;–&nbsp;&nbsp;50,000</div>
      </Group>
      <Group title="品牌">
        {gpuFilters.brands.map((b) => (
          <Check key={b} label={b} />
        ))}
      </Group>
      <Group title="顯示晶片">
        {gpuFilters.chips.map((c) => (
          <Check key={c} label={c} />
        ))}
      </Group>
      <Group title="顯示記憶體">
        <div className="flex gap-6">
          {gpuFilters.memory.map((m) => (
            <Check key={m} label={m} />
          ))}
        </div>
      </Group>
      <Group title="機殼可用空間">
        <p className="text-body text-ink-muted">顯卡長度 ≤ 400mm</p>
        <p className="mt-6 text-caption text-ink-muted">尺寸仍須由專人進一步確認。</p>
      </Group>
      </div>
    </Card>
  );
}
