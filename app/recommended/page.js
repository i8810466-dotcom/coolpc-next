import { Suspense } from 'react';
import RecommendedList from '@/components/flow/RecommendedList';
import Shell from '@/components/flow/Shell';

export const metadata = { title: '官方推薦組合｜原價屋 COOLPC' };

export default function RecommendedPage() {
  return (
    <Shell breadcrumb="首頁  /  官方推薦組合" title="官方推薦組合" subtitle="選一組作為起點，帶入配置後仍可逐項更換零件。" step={2}>
      <Suspense fallback={null}>
        <RecommendedList />
      </Suspense>
    </Shell>
  );
}
