'use client';
import { useState } from 'react';
import Shell from '@/components/flow/Shell';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Notice from '@/components/ui/Notice';
import { useCart, nt } from '@/lib/cart';

// 流程圖：勾選商品 → 調整數量 → 折價券（已套用則替換）→ 去買單
export default function CartPage() {
  const cart = useCart();
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState(null);

  if (!cart.ready) return null;
  const empty = cart.items.length === 0;

  return (
    <Shell breadcrumb="首頁  /  購物車" title="購物車" subtitle="勾選要購買的商品、調整數量並套用折價券。" step={4}>
      {empty ? (
        <Card className="p-8 text-center">
          <p className="text-h3 font-bold text-ink">購物車是空的</p>
          <div className="mt-6 flex justify-center gap-3"><Button href="/search">查詢零件</Button><Button href="/recommended" variant="outline">官方推薦組合</Button></div>
        </Card>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_384px]">
          <Card className="divide-y divide-line">
            {cart.items.map((i) => (
              <div key={i.id} className="flex flex-wrap items-center gap-3 p-4 sm:gap-5 sm:p-6">
                <input type="checkbox" checked={i.checked} onChange={() => cart.toggle(i.id)} className="size-5 accent-[var(--color-brand-primary)]" aria-label={`選取 ${i.name}`} />
                <div className="min-w-0 flex-1 basis-48">
                  <p className="text-caption font-bold text-brand">{i.type}</p>
                  <p className="text-body font-bold text-ink">{i.name}</p>
                  <p className="text-caption text-ink-muted">{i.spec}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="size-9 rounded-button border border-line-strong" onClick={() => cart.setQty(i.id, i.qty - 1)} aria-label="減少">−</button>
                  <span className="w-8 text-center text-body">{i.qty}</span>
                  <button className="size-9 rounded-button border border-line-strong" onClick={() => cart.setQty(i.id, i.qty + 1)} aria-label="增加">＋</button>
                </div>
                <span className="w-28 text-right text-body font-bold text-ink">{nt(i.price * i.qty)}</span>
                <button className="text-caption text-ink-muted" onClick={() => cart.remove(i.id)}>移除</button>
              </div>
            ))}
          </Card>

          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-h3 font-bold text-ink">折價券</h2>
              <div className="mt-4 flex gap-3">
                <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="COOL500" className="h-12 min-w-0 flex-1 rounded-input border border-line-strong px-4 text-body outline-none focus:border-brand" />
                <Button size="sm" onClick={() => setMsg(cart.applyCoupon(code))}>{cart.coupon ? '替換' : '套用'}</Button>
              </div>
              {msg && <Notice tone={msg.ok ? 'success' : 'warning'} title={msg.msg} className="mt-3" />}
              {cart.coupon && <button className="mt-3 text-caption text-brand" onClick={() => { cart.clearCoupon(); setMsg(null); }}>取消目前折價券（{cart.coupon}）</button>}
              <p className="mt-3 text-caption text-ink-muted">可試用 COOL500（折 500）、NEWUSER200（折 200）。</p>
            </Card>
            <Card className="p-6">
              <div className="flex justify-between text-body"><span>已選 {cart.selected.length} 項小計</span><span>{nt(cart.subtotal)}</span></div>
              <div className="mt-3 flex justify-between text-body text-success-text"><span>折價券</span><span>− {nt(cart.discount)}</span></div>
              <hr className="my-4 border-line" />
              <p className="text-body text-ink-muted">折扣後金額（含稅）</p>
              <p className="mt-1 text-h1 font-bold text-ink">{nt(cart.total)}</p>
              <Button href="/checkout" block className="mt-6" disabled={cart.selected.length === 0}>去買單  →</Button>
            </Card>
          </div>
        </div>
      )}
    </Shell>
  );
}
