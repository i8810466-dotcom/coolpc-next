import Card from '@/components/ui/Card';

export default function AssistanceCard() {
  return (
    <Card className="h-[148px] p-6">
      <p className="text-body font-bold text-ink">不確定這樣配適不適合？</p>
      <p className="mt-[14px] text-caption text-ink-muted">讓專人協助確認規格與使用需求。</p>
      <p className="mt-[26px] text-body font-bold text-brand">請客服幫我看看&nbsp;&nbsp;↗</p>
    </Card>
  );
}
