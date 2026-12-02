import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import PageHeader from '@/components/layout/PageHeader';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import FilterSidebar from '@/components/gpu/FilterSidebar';
import GpuCard from '@/components/gpu/GpuCard';
import StickyBar from '@/components/ui/StickyBar';
import { gpuCards } from '@/lib/data';

export const metadata = { title: '選擇顯示卡｜原價屋 COOLPC' };

export default function GpuPage() {
  return (
    <>
      <Navigation active="電腦估價" />
      <main>
        <PageHeader
          breadcrumb="首頁  /  電腦估價  /  選擇顯示卡"
          title="選擇顯示卡"
          subtitle="目前配置：50K 效能甜蜜點  /  顯示卡"
          currentStep={2}
        />
        <section className="mx-auto grid max-w-page items-start gap-6 page-x pb-12 pt-4 lg:grid-cols-[264px_1fr]">
          <FilterSidebar />

          <div>
            <div className="grid gap-4 sm:grid-cols-[1fr_240px] md:gap-6 xl:grid-cols-[1fr_325px]">
              <Card className="flex h-12 items-center px-5 text-body text-ink-muted">搜尋品牌、型號或規格…</Card>
              <Card className="flex h-12 items-center justify-between px-4 text-body text-ink">
                <span>排序：推薦優先</span>
                <span>⌄</span>
              </Card>
            </div>

            <div className="mt-[23px] flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-body text-ink-muted">6 項示意商品</p>
              <p className="text-body font-bold text-brand">目前配置顯示卡預算 NT$ 22,570</p>
            </div>

            <ul className="mt-5 grid grid-cols-1 gap-3 md:mt-[26px] md:grid-cols-2 md:gap-6 xl:grid-cols-3">
              {gpuCards.map((c) => (
                <li key={c.model + c.brand}>
                  <GpuCard {...c} />
                </li>
              ))}
            </ul>

            <p className="mt-4 text-caption text-ink-muted">產品照片、型號、價格與相容性為版型示意，非即時庫存或檢測結果。</p>
            <Card className="mt-6 hidden h-[76px] items-center justify-between px-6 lg:flex">
              <p className="text-h3 font-bold text-ink">目前總價&nbsp;&nbsp;NT$ 49,420</p>
              <Button href="/builder" size="sm" className="w-[228px]">
                返回我的配置&nbsp;&nbsp;→
              </Button>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
      <StickyBar label="目前總價" value="NT$ 49,420" actionLabel="返回我的配置  →" actionHref="/builder" />
    </>
  );
}
