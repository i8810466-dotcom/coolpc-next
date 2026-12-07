'use client';
import { useSearchParams } from 'next/navigation';
import Card from '@/components/ui/Card';
import Notice from '@/components/ui/Notice';
import PartsTable from '@/components/builder/PartsTable';
import BuildSummary from '@/components/builder/BuildSummary';
import AssistanceCard from '@/components/builder/AssistanceCard';
import StickyBar from '@/components/ui/StickyBar';
import PageHeader from '@/components/layout/PageHeader';

export default function BuilderView() {
  const blank = useSearchParams().get('blank') === '1';
  return (
    <>
        <PageHeader
          breadcrumb="首頁  /  電腦估價  /  建立配置"
          title={blank ? '空白配置單' : '打造你的效能配置'}
          subtitle={blank ? '自由搭配：逐項挑選 8 個核心零件。' : '從推薦配置開始，依照你的需求自由調整。'}
          currentStep={2}
        />
        <section className="mx-auto max-w-page page-x pb-12 pt-4">
          <div className="grid items-start gap-6 lg:grid-cols-[1fr_384px]">
            <div className="space-y-4">
              <Card className="flex flex-col items-start justify-center gap-1 px-6 py-4 sm:h-[72px] sm:flex-row sm:items-center sm:gap-0 sm:py-0">
                <span className="text-h3 font-bold text-ink sm:w-[386px]">{blank ? '尚未選擇組合' : '50K 效能甜蜜點'}</span>
                <span className="text-body text-ink-muted">{blank ? '自由搭配&nbsp;·&nbsp;未設定預算' : '遊戲 / 2K  ·  預算 NT$ 50,000'}</span>
              </Card>
              <PartsTable blank={blank} />
            </div>
            <div className="space-y-6">
              <BuildSummary blank={blank} />
              <AssistanceCard />
            </div>
          </div>
          <Notice tone="neutral" className="mt-7 flex flex-col gap-1 sm:flex-row sm:gap-0 !px-6 !py-4">
            <span className="shrink-0 text-body font-bold text-ink sm:w-40">配機小提醒</span>
            <span className="block">
              <span className="block text-body text-ink-muted">
                估價不等於訂單。價格、庫存、尺寸與 BIOS 支援狀態，將由客服或門市做最後確認。
              </span>
              <span className="mt-2 block text-caption text-ink-muted">本畫面為流程示意，非即時報價或實際檢測結果。</span>
            </span>
          </Notice>
        </section>
      <StickyBar
        label="目前總價"
        value={blank ? 'NT$ 0' : 'NT$ 49,420'}
        actionLabel={blank ? '去挑零件  →' : '確認我的配置  →'}
        actionHref={blank ? '/builder/gpu/' : '/review'}
      />
    </>
  );
}
