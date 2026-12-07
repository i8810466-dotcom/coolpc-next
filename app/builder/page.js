import { Suspense } from 'react';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import BuilderView from '@/components/builder/BuilderView';

export const metadata = { title: '建立配置｜原價屋 COOLPC' };

export default function BuilderPage() {
  return (
    <>
      <Navigation active="電腦估價" />
      <main>
        <Suspense fallback={null}>
          <BuilderView />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
