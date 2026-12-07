import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import { trustItems } from '@/lib/data';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-night-base">
      <Photo
        src="/images/hero/hero-pc.png"
        alt="青綠燈效的電腦主機"
        className="absolute right-0 top-0 hidden h-[600px] w-[760px] !bg-none lg:block"
      />
      <div className="relative mx-auto max-w-page page-x pb-8 lg:min-h-[680px]">
        <p className="pt-10 text-body font-bold text-brand lg:pt-[62px]">BUILD YOUR NEXT.</p>
        <h1 className="mt-6 max-w-[630px] text-h1 font-bold text-night-text">
          自組你的下一台電腦
          <br />
          每一分效能，都為你而配
        </h1>
        <p className="mt-6 max-w-[590px] text-body text-night-muted md:text-h3 lg:mt-9">
          從 CPU、顯卡到機殼與散熱，
          <br className="hidden md:block" />
          一站完成配機與估價，找到真正適合你的效能。
        </p>
        <div className="mt-8 flex flex-wrap gap-4 lg:mt-[52px]">
          <Button href="/requirements" className="w-full sm:w-[204px]">
            開始配電腦&nbsp;&nbsp;→
          </Button>
          <Button href="/recommended" variant="outlineDark" className="w-full text-night-strong sm:w-[220px]">
            查看官方推薦組合
          </Button>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 rounded-button bg-night-panel p-5 text-body text-night-strong lg:absolute lg:bottom-7 lg:left-16 lg:right-16 lg:mt-0 lg:h-16 lg:grid-cols-4 lg:items-center lg:gap-y-0 lg:px-6 lg:py-0">
          {trustItems.map((t) => (
            <li key={t} className="whitespace-pre">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
