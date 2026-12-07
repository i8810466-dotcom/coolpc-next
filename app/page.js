import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import PurposeSection from '@/components/home/PurposeSection';
import PartsSection from '@/components/home/PartsSection';
import ServicesSection from '@/components/home/ServicesSection';
import BuildsSection from '@/components/home/BuildsSection';
import StartBanner from '@/components/home/StartBanner';

export default function HomePage() {
  return (
    <>
      <Navigation theme="dark" active="電腦估價" ctaLabel="登入 / 註冊  ↗" ctaHref="/login" />
      <main>
        <Hero />
        <PurposeSection />
        <PartsSection />
        <ServicesSection />
        <BuildsSection />
        <StartBanner />
      </main>
      <Footer />
    </>
  );
}
