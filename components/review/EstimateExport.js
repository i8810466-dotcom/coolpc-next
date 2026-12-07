import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import AddBuildButton from '@/components/cart/AddBuildButton';

export default function EstimateExport() {
  return (
    <Card className="p-6">
      <h2 className="text-h3 font-bold text-ink">你的配置估價</h2>
      <p className="mt-[19px] text-body text-ink-muted">用途：2K 遊戲 / 日常多工</p>
      <hr className="mt-[27px] border-line" />

      <div className="mt-7 flex justify-between text-body">
        <span className="text-ink">零件小計（8 項）</span>
        <span className="font-bold text-ink">NT$ 49,420</span>
      </div>
      <div className="mt-6 flex justify-between text-body">
        <span className="text-ink">組裝 / 其他服務</span>
        <span className="text-ink-muted">洽門市確認</span>
      </div>

      <p className="mt-[42px] text-body text-ink-muted">總計（含稅）</p>
      <p className="mt-2 text-h1 font-bold text-ink">NT$ 49,420</p>
      <p className="mt-2 text-caption text-ink-muted">不含作業系統、周邊與額外服務費用。</p>

      <div className="mt-[34px] space-y-4">
        <AddBuildButton block />
        <Button variant="outline" block>匯出 PDF 估價單&nbsp;&nbsp;↓</Button>
        <Button variant="outline" block>
          請客服確認配置&nbsp;&nbsp;↗
        </Button>
      </div>
      <p className="mt-[32px] whitespace-pre text-body text-brand">另存 CSV     /     複製配置連結</p>
    </Card>
  );
}
