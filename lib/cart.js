'use client';
import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { coupons } from '@/lib/data';
import { emptyState, reduce, derive } from '@/lib/cartCore.mjs';

const KEY = 'coolpc-state-v1';
const ctx = { couponTable: coupons };
const Ctx = createContext(null);

// 所有狀態轉換都交給 cartCore 的純函數（已有性質測試），
// 這裡只負責接上 React 與 localStorage。
const reducer = (state, action) => (action.type === 'hydrate' ? action.state : reduce(state, action, ctx));

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, emptyState);
  // ready 必須是狀態而非 ref：沒有舊資料時也要觸發一次重繪，
  // 否則等待 ready 的頁面會永遠停在空白。
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) dispatch({ type: 'hydrate', state: { ...emptyState, ...JSON.parse(raw) } });
    } catch {
      // 壞掉的 JSON 就當作沒有舊資料
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // 無痕模式或容量滿時忽略
    }
  }, [state, ready]);

  const api = useMemo(
    () => ({
      ready,
      ...state,
      ...derive(state, coupons),
      addItems: (products) => dispatch({ type: 'add', products }),
      toggle: (id) => dispatch({ type: 'toggle', id }),
      setQty: (id, qty) => dispatch({ type: 'setQty', id, qty }),
      remove: (id) => dispatch({ type: 'remove', id }),
      applyCoupon: (code) => {
        const c = String(code || '').trim().toUpperCase();
        if (!coupons[c]) return { ok: false, msg: '無效的折價券代碼' };
        dispatch({ type: 'applyCoupon', code: c });
        return { ok: true, msg: `已套用 ${c}，折抵 NT$ ${coupons[c]}` };
      },
      clearCoupon: () => dispatch({ type: 'clearCoupon' }),
      login: (user) => dispatch({ type: 'login', user }),
      logout: () => dispatch({ type: 'logout' }),
      saveCustomer: (customer) => dispatch({ type: 'saveCustomer', customer }),
      placeOrder: (info) =>
        dispatch({
          type: 'placeOrder',
          now: Date.now(),
          date: new Date().toLocaleString('zh-TW', { hour12: false }),
          info,
        }),
    }),
    [state, ready],
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export const useCart = () => useContext(Ctx);
export const nt = (n) => 'NT$ ' + Number(n).toLocaleString('en-US');
