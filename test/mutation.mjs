// 變異測試：故意在純邏輯裡植入錯誤，確認性質測試抓得到。
// 一個抓不到任何變異的測試等於沒有測試。
// 其中前四個變異，就是改寫前 lib/cart.js 真正存在的寫法。
//
//   node test/mutation.mjs

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const FILE = new URL('../lib/cartCore.mjs', import.meta.url);
const original = readFileSync(FILE, 'utf8');

const mutants = [
  {
    name: '舊版寫法：addItems 直接改動舊狀態中的物件（React 狀態突變）',
    from: `      const items = state.items.map((i) => ({ ...i }));
      for (const p of action.products) {
        const hit = items.find((i) => i.id === p.id);
        if (hit) hit.qty = clampQty(hit.qty + 1);`,
    to: `      const items = [...state.items];
      for (const p of action.products) {
        const hit = items.find((i) => i.id === p.id);
        if (hit) hit.qty = clampQty(hit.qty + 1);`,
  },
  {
    name: '舊版寫法：訂單編號只用毫秒時間戳（同毫秒下單會撞號）',
    from: `        no: orderNo(now, seq),`,
    to: `        no: 'CP' + String(now).slice(-8),`,
  },
  {
    name: '舊版寫法：未勾選任何商品也能成立訂單（產生金額 0 的空單）',
    from: `      if (selected.length === 0) return state;`,
    to: `      if (false) return state;`,
  },
  {
    name: '舊版寫法：數量只做 Math.max(1, qty)，小數與 NaN 會穿透',
    from: `  const v = Math.floor(Number(n));
  return Number.isFinite(v) && v > 0 ? v : 1;`,
    to: `  return Math.max(1, n);`,
  },
  { name: '折扣未以小計封頂（總額可能為負）', from: `  const discount = Math.min(faceValue, subtotal);`, to: `  const discount = faceValue;` },
  { name: '下單後未清空折價券', from: `        coupon: null,
        items: state.items.filter((i) => !i.checked),`, to: `        items: state.items.filter((i) => !i.checked),` },
  { name: '下單後未移除已購買的項目', from: `        items: state.items.filter((i) => !i.checked),`, to: `        items: state.items,` },
  { name: 'add 未檢查既有 id（同一商品產生重複列）', from: `        const hit = items.find((i) => i.id === p.id);`, to: `        const hit = null && p;` },
  { name: '折價券代碼未驗證（可套用不存在的券）', from: `      if (!couponTable[code]) return state;`, to: `      if (false) return state;` },
  { name: '小計把未勾選的項目也算進去', from: `  const selected = state.items.filter((i) => i.checked);`, to: `  const selected = state.items;` },
];

let caught = 0;
const survived = [];

for (const m of mutants) {
  if (!original.includes(m.from)) {
    console.log(`⚠ 變異無法套用（原始碼已變動）：${m.name}`);
    continue;
  }
  writeFileSync(FILE, original.replace(m.from, m.to));
  let failed = false;
  let detail = '';
  try {
    execFileSync('node', ['test/cart.property.mjs', '400'], { cwd: new URL('..', import.meta.url).pathname, encoding: 'utf8' });
  } catch (e) {
    failed = true;
    detail = (e.stdout || '').split('\n').find((l) => l.startsWith('✗')) || '';
  }
  if (failed) {
    caught++;
    console.log(`✓ 抓到：${m.name}`);
    if (detail) console.log(`    ${detail.trim()}`);
  } else {
    survived.push(m.name);
    console.log(`✗ 漏掉：${m.name}`);
  }
}

writeFileSync(FILE, original);
console.log(`\n${caught}/${mutants.length} 個植入錯誤被抓到。`);
if (survived.length) {
  console.log('以下變異存活，代表不變量還有缺口：');
  survived.forEach((s) => console.log('  - ' + s));
  process.exitCode = 1;
}
