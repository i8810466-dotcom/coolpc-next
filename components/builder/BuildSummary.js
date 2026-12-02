import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function BuildSummary() {
  return (
    <Card className="p-6">
      <h2 className="text-h3 font-bold text-ink">配置摘要</h2>
      <p className="mt-5 text-body text-ink-muted">已完成 8 / 8 項核心零件</p>
      <div className="mt-[18px] h-1 rounded-input bg-brand" />

      <div className="mt-6 rounded-button bg-success-bg p-4 text-success-text">
        <p className="text-body font-bold">✓&nbsp;&nbsp;基本相容性通過</p>
        <p className="mt-[10px] text-caption">AM5 / DDR5 規格一致，尚待專人確認。</p>
      </div>

      <div className="mt-[27px] flex items-center justify-between">
        <span className="text-body text-ink-muted">預估耗電量</span>
        <span className="text-body font-bold text-ink">415 W / 750 W</span>
      </div>
      <div className="mt-4 h-2 rounded-input bg-line">
        <div className="h-2 w-[55%] rounded-input bg-brand" />
      </div>
      <p className="mt-2 text-caption text-ink-muted">電源餘裕 335 W</p>

      <p className="mt-[26px] text-body text-ink-muted">目前總價</p>
      <p className="mt-1 text-h1 font-bold text-ink">NT$ 49,420</p>
      <p className="mt-1 text-caption text-ink-muted">含稅&nbsp;·&nbsp;不含作業系統及周邊</p>

      <div className="mt-[21px] space-y-3">
        <Button href="/review" block>
          確認我的配置&nbsp;&nbsp;→
        </Button>
        <Button href="/review" variant="outline" block>
          匯出估價單
        </Button>
      </div>
      <p className="mt-[22px] whitespace-pre text-body text-brand">儲存配置     /     分享配置</p>
    </Card>
  );
}
