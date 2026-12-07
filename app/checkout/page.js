'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Shell from '@/components/flow/Shell';
import Field from '@/components/flow/Field';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Notice from '@/components/ui/Notice';
import { useCart, nt } from '@/lib/cart';

// 流程圖：訂單商品 → 顧客資料（有紀錄則套用，可修改）→ 配送地點 → 發票 → 付款（信用卡）→ 下訂單
export default function CheckoutPage() {
  const cart = useCart();
  const router = useRouter();
  const [c, setC] = useState({ name: '', phone: '', email: '', address: '' });
  const [invoice, setInvoice] = useState('雲端發票（會員載具）');
  const [pay, setPay] = useState('credit');
  const [card, setCard] = useState({ no: '', exp: '', cvc: '' });
  const [err, setErr] = useState({});
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    if (cart.ready && cart.customer) { setC(cart.customer); setApplied(true); }
  }, [cart.ready]); // eslint-disable-line

  if (!cart.ready) return null;
  if (cart.selected.length === 0)
    return (
      <Shell breadcrumb="首頁  /  結帳" title="沒有要結帳的商品" subtitle="請先回購物車勾選商品。">
        <Button href="/cart">回購物車</Button>
      </Shell>
    );

  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (!c.name.trim()) x.name = '請輸入姓名';
    if (!/^09\d{8}$/.test(c.phone)) x.phone = '請輸入 09 開頭的 10 碼手機';
    if (!/^\S+@\S+\.\S+$/.test(c.email)) x.email = '請輸入有效郵箱';
    if (!c.address.trim()) x.address = '請輸入配送地點';
    if (pay === 'credit') {
      if (card.no.replace(/\s/g, '').length < 16) x.cardno = '請輸入 16 碼卡號';
      if (!/^\d{2}\/\d{2}$/.test(card.exp)) x.exp = '格式 MM/YY';
      if (!/^\d{3}$/.test(card.cvc)) x.cvc = '3 碼安全碼';
    }
    setErr(x);
    if (Object.keys(x).length) return;
    cart.saveCustomer(c);
    cart.placeOrder({ customer: c, invoice, pay: pay === 'credit' ? `信用卡 ****${card.no.replace(/\s/g, '').slice(-4)}` : '門市付款 / 貨到付款' });
    router.push('/complete');
  };

  const set = (k) => (e) => setC({ ...c, [k]: e.target.value });
  const radio = (on) => `rounded-button border px-4 py-3 text-body ${on ? 'border-brand bg-brand-subtle font-bold text-brand' : 'border-line-strong'}`;

  return (
    <Shell breadcrumb="首頁  /  購物車  /  結帳" title="結帳" subtitle="確認收件資料、發票與付款方式後送出訂單。" step={5}>
      <form onSubmit={submit} noValidate className="grid items-start gap-6 lg:grid-cols-[1fr_384px]">
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-h3 font-bold text-ink">顧客基本資料與配送</h2>
            {applied && <Notice tone="success" title="已套用上次記錄的資料，可直接修改。" className="mt-4" />}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="姓名" value={c.name} onChange={set('name')} error={err.name} />
              <Field label="手機" value={c.phone} onChange={set('phone')} error={err.phone} inputMode="numeric" />
              <Field label="郵箱" value={c.email} onChange={set('email')} error={err.email} className="sm:col-span-2" />
              <Field label="配送地點" value={c.address} onChange={set('address')} error={err.address} className="sm:col-span-2" />
            </div>
          </Card>
          <Card className="p-6">
            <h2 className="text-h3 font-bold text-ink">發票處理方式</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {['雲端發票（會員載具）', '紙本發票', '三聯式（公司統編）'].map((v) => <button type="button" key={v} className={radio(invoice === v)} onClick={() => setInvoice(v)}>{v}</button>)}
            </div>
          </Card>
          <Card className="p-6">
            <h2 className="text-h3 font-bold text-ink">付款方式</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" className={radio(pay === 'credit')} onClick={() => setPay('credit')}>信用卡</button>
              <button type="button" className={radio(pay === 'store')} onClick={() => setPay('store')}>門市付款 / 貨到付款</button>
            </div>
            {pay === 'credit' && (
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <Field label="卡號" value={card.no} onChange={(e) => setCard({ ...card, no: e.target.value })} error={err.cardno} placeholder="4242 4242 4242 4242" className="sm:col-span-3" inputMode="numeric" />
                <Field label="有效期限" value={card.exp} onChange={(e) => setCard({ ...card, exp: e.target.value })} error={err.exp} placeholder="MM/YY" />
                <Field label="安全碼" value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value })} error={err.cvc} placeholder="123" inputMode="numeric" />
              </div>
            )}
            <p className="mt-3 text-caption text-ink-muted">示範頁面，請勿輸入真實卡號；資料不會送出。</p>
          </Card>
        </div>
        <Card className="p-6">
          <h2 className="text-h3 font-bold text-ink">訂單商品</h2>
          <ul className="mt-4 space-y-2 text-caption text-ink-muted">
            {cart.selected.map((i) => <li key={i.id} className="flex justify-between gap-3"><span className="truncate">{i.name} × {i.qty}</span><span>{nt(i.price * i.qty)}</span></li>)}
          </ul>
          <hr className="my-4 border-line" />
          <div className="flex justify-between text-body"><span>小計</span><span>{nt(cart.subtotal)}</span></div>
          <div className="mt-2 flex justify-between text-body text-success-text"><span>折價券</span><span>− {nt(cart.discount)}</span></div>
          <p className="mt-4 text-body text-ink-muted">應付金額（含稅）</p>
          <p className="mt-1 text-h1 font-bold text-ink">{nt(cart.total)}</p>
          <Button type="submit" block className="mt-6">下訂單</Button>
        </Card>
      </form>
    </Shell>
  );
}
