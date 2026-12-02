import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import PageHeader from '@/components/layout/PageHeader';
import Card from '@/components/ui/Card';
import Notice from '@/components/ui/Notice';
import CompatibilityChecks from '@/components/review/CompatibilityChecks';
import EstimateTable from '@/components/review/EstimateTable';
import EstimateExport from '@/components/review/EstimateExport';
import StickyBar from '@/components/ui/StickyBar';

export const metadata = { title: '配置確認｜原價屋 COOLPC' };

export default function ReviewPage() {
  return (
    <>
      <Navigation active="電腦估價" />
      <main>
        <PageHeader
          breadcrumb="首頁  /  電腦估價  /  配置確認"
          title="配置就緒，下一步交給我們。"
          subtitle="確認規格與估價，讓專人替你做最後把關。"
          currentStep={3}
        />
        <section className="mx-auto max-w-page page-x pb-12 pt-4">
          <div className="grid items-start gap-6 lg:grid-cols-[1fr_424px]">
            <div className="space-y-6">
              <div className="rounded-card bg-success-bg p-6 text-success-text">
                <p className="text-h2 font-bold">✓&nbsp;&nbsp;8 項核心零件，已完整配置。</p>
                <p className="mt-4 text-body">基本規格相容，可匯出估價單，再交由專人進一步確認。</p>
              </div>
              <CompatibilityChecks />
              <EstimateTable />
            </div>
            <div className="space-y-6">
              <EstimateExport />
              <Card className="p-6">
                <h2 className="text-h3 font-bold text-ink">最後一步，讓專人再把關。</h2>
                <p className="mt-6 text-body text-ink-muted">
                  BIOS 版本、庫存與線材空間等細節，
                  <br />
                  將由客服或門市依實際品項確認。
                </p>
                <Notice tone="warning" title="尚未送出訂單或客服需求" className="mt-[34px] !p-4">
                  匯出估價單不代表保留庫存或完成購買。
                </Notice>
              </Card>
            </div>
          </div>
          <Notice tone="neutral" title="估價與檢查結果為流程示意，並非即時報價、實測數據或最終相容性保證。" className="mt-6 !px-6 !py-[14px]">
            實際售價、庫存及組裝費用以原價屋門市確認為準。
          </Notice>
        </section>
      </main>
      <Footer />
      <StickyBar label="總計（含稅）" value="NT$ 49,420" actionLabel="匯出 PDF  ↓" actionHref="/review" />
    </>
  );
}
