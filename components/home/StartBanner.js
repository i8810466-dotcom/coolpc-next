import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';

export default function StartBanner() {
  return (
    <section className="relative overflow-hidden bg-night-raised">
      <Photo
        src="/images/hero/start-banner.png"
        alt=""
        className="absolute right-0 top-0 hidden h-[300px] w-[680px] !bg-none lg:block"
      />
      <div className="relative mx-auto max-w-page page-x pb-10 pt-12 lg:min-h-[300px] lg:pt-14">
        <h2 className="text-h1 font-bold text-night-text">你的下一台電腦，從這裡開始。</h2>
        <p className="mt-4 text-body text-night-muted md:text-h3 lg:mt-6">從用途、預算到每一個零件，清楚完成你的配置與估價。</p>
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-[34px]">
          <Button href="/builder" className="w-full sm:w-[260px]">
            開始建立你的配置&nbsp;&nbsp;→
          </Button>
          <p className="text-body text-night-muted">完整相容性檢查  /  透明估價  /  客服確認</p>
        </div>
      </div>
    </section>
  );
}
