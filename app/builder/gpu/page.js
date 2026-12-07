import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import PageHeader from '@/components/layout/PageHeader';
import GpuBrowser from '@/components/gpu/GpuBrowser';
import StickyBar from '@/components/ui/StickyBar';

export const metadata = { title: '選擇顯示卡｜原價屋 COOLPC' };

export default function GpuPage() {
  return (
    <>
      <Navigation active="電腦估價" />
      <main>
        <PageHeader
          breadcrumb="首頁  /  電腦估價  /  選擇顯示卡"
          title="選擇顯示卡"
          subtitle="選擇下一個零件 · 目前配置：50K 效能甜蜜點  /  顯示卡"
          currentStep={2}
        />
        <GpuBrowser />
      </main>
      <Footer />
      <StickyBar label="目前總價" value="NT$ 49,420" actionLabel="返回我的配置  →" actionHref="/builder" />
    </>
  );
}
