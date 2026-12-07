'use client';
import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { coupons } from '@/lib/data';

const KEY = 'coolpc-state-v1';
const initial = { items: [], coupon: null, user: null, customer: null, orders: [], lastOrder: null };
const Ctx = createContext(null);

export function CartProvider({ children }) {
  const [state, setState] = useState(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...initial, ...JSON.parse(raw) });
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  }, [state, ready]);

  const update = useCallback((fn) => setState((s) => ({ ...s, ...fn(s) })), []);

  const api = useMemo(() => {
    const items = state.items;
    const selected = items.filter((i) => i.checked);
    const subtotal = selected.reduce((t, i) => t + i.price * i.qty, 0);
    const discount = state.coupon ? Math.min(coupons[state.coupon] || 0, subtotal) : 0;
    return {
      ready, ...state, selected, subtotal, discount, total: subtotal - discount,
      count: items.reduce((t, i) => t + i.qty, 0),
      addItems: (list) => update((s) => {
        const next = [...s.items];
        list.forEach((p) => {
          const hit = next.find((i) => i.id === p.id);
          if (hit) hit.qty += 1; else next.push({ ...p, qty: 1, checked: true });
        });
        return { items: next.map((i) => ({ ...i })) };
      }),
      toggle: (id) => update((s) => ({ items: s.items.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i)) })),
      setQty: (id, qty) => update((s) => ({ items: s.items.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)) })),
      remove: (id) => update((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      // 折價券：已套用時「替換回原有的折價券」＝取消目前這張；否則套用
      applyCoupon: (code) => {
        const c = code.trim().toUpperCase();
        if (!coupons[c]) return { ok: false, msg: '無效的折價券代碼' };
        update(() => ({ coupon: c }));
        return { ok: true, msg: `已套用 ${c}，折抵 NT$ ${coupons[c]}` };
      },
      clearCoupon: () => update(() => ({ coupon: null })),
      login: (user) => update(() => ({ user })),
      logout: () => update(() => ({ user: null })),
      saveCustomer: (customer) => update(() => ({ customer })),
      placeOrder: (info) => {
        const order = {
          no: 'CP' + Date.now().toString().slice(-8),
          date: new Date().toLocaleString('zh-TW', { hour12: false }),
          items: selected.map(({ id, name, price, qty, type }) => ({ id, name, price, qty, type })),
          subtotal, discount, total: subtotal - discount, coupon: state.coupon, ...info,
        };
        update((s) => ({
          orders: [order, ...s.orders], lastOrder: order, coupon: null,
          items: s.items.filter((i) => !i.checked),
        }));
        return order;
      },
    };
  }, [state, ready, update]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export const useCart = () => useContext(Ctx);
export const nt = (n) => 'NT$ ' + Number(n).toLocaleString('en-US');
