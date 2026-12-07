'use client';
import { useSearchParams, useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Notice from '@/components/ui/Notice';
import { recommendedBuilds } from '@/lib/data';
import { useCart, nt } from '@/lib/cart';

export default function RecommendedList() {
  const sp = useSearchParams();
  const router = useRouter();
  const cart = useCart();
  const max = Number(sp.get('max')) || Infinity;
  const min = Number(sp.get('min')) || 0;
  const list = recommendedBuilds.filter((b) => b.price <= max && b.price >= min * 0.6);
  const filtered = sp.get('max');

  if (!list.length)
    return <Notice tone="warning" title="沒有符合預算的組合" >請回到需求表單調高預算。<Button href="/requirements" size="sm" className="mt-3">調整預算</Button></Notice>;

  return (
    <>
      {filtered && <p className="mb-4 text-body text-ink-muted">依預算 {nt(min)} – {nt(max)} 篩選，共 {list.length} 組。</p>}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {list.map((b) => (
          <Card key={b.id} className="flex flex-col p-6">
            <p className="text-caption font-bold text-brand">{b.tag}</p>
            <h2 className="mt-2 text-h3 font-bold text-ink">{b.title}</h2>
            <p className="mt-2 text-body text-ink-muted">{b.spec}</p>
            <p className="mt-6 text-h2 font-bold text-ink">{nt(b.price)}</p>
            <div className="mt-6 space-y-3">
              <Button block onClick={() => router.push('/builder')}>帶入配置  →</Button>
              <Button variant="outline" block onClick={() => { cart.addItems([{ id: b.id, type: '整機組合', name: b.title, spec: b.spec, price: b.price }]); router.push('/cart'); }}>
                直接加入購物車
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
