import Card from '@/components/ui/Card';
import { compatChecks } from '@/lib/data';

export default function CompatibilityChecks() {
  return (
    <Card className="p-6">
      <h2 className="text-h3 font-bold text-ink">相容性檢查</h2>
      <ul className="mt-[26px] grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4">
        {compatChecks.map((c) => (
          <li key={c.label}>
            <p className="text-caption font-bold text-success-text">✓&nbsp;&nbsp;{c.label}</p>
            <p className="mt-[10px] text-body font-bold text-ink">{c.value}</p>
            <p className="mt-[14px] text-caption text-ink-muted">{c.note}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
