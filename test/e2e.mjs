// 端對端測試：真的在瀏覽器裡把整條購買流程點一遍。
// 先 npm run build，把 out/ 用靜態伺服器跑起來，再執行：
//   node test/e2e.mjs [網址]

import puppeteer from 'puppeteer-core';

const BASE = process.argv[2] || 'http://localhost:3100';
const results = [];
const consoleErrors = [];

const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? '✓' : '✗'} ${name}${detail && !ok ? '  → ' + detail : ''}`);
};

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });

page.on('console', (m) => {
  if (m.type() === 'error') consoleErrors.push(m.text());
});
page.on('pageerror', (e) => consoleErrors.push('pageerror: ' + e.message));

const text = () => page.evaluate(() => document.body.innerText);
const PREFIX = new URL(BASE).pathname.replace(/\/$/, '');
const path = () => new URL(page.url()).pathname.replace(PREFIX, '') || '/';
const clickText = async (sel, needle) => {
  const handle = await page.evaluateHandle(
    (s, n) =>
      [...document.querySelectorAll(s)].find((e) => {
        if (!e.innerText.includes(n)) return false;
        const r = e.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      }),
    sel,
    needle,
  );
  const el = handle.asElement();
  if (!el) throw new Error(`找不到含「${needle}」的 ${sel}`);
  await el.click();
  await new Promise((r) => setTimeout(r, 350));
};
const typeInto = async (labelText, value) => {
  const handle = await page.evaluateHandle((lt) => {
    const lab = [...document.querySelectorAll('label')].find((l) => l.innerText.includes(lt));
    return lab?.querySelector('input');
  }, labelText);
  const el = handle.asElement();
  if (!el) throw new Error(`找不到欄位「${labelText}」`);
  await el.click({ clickCount: 3 });
  await el.type(String(value));
};

try {
  // 1. 登入：先用錯的帳號，確認會擋下來
  await page.goto(`${BASE}/login/`, { waitUntil: 'networkidle2' });
  await typeInto('郵箱 / 帳號', 'wrong@example.com');
  await typeInto('密碼', '1234');
  await clickText('button', '登入');
  check('錯誤帳號會顯示提示', (await text()).includes('不存在的帳號'));

  await typeInto('郵箱 / 帳號', 'demo@coolpc.tw');
  await typeInto('密碼', '1234');
  await clickText('button', '登入');
  check('正確帳號登入後回到首頁', path() === '/', path());

  // 2. 首頁 → 填寫需求
  await clickText('a', '開始配電腦');
  check('首頁可進入填寫需求', path() === '/requirements/', path());

  // 3. 預算驗證：下限大於上限
  await typeInto('預算下限', '90000');
  await typeInto('預算上限', '1000');
  await clickText('button', '查看推薦組合');
  check('不合理的預算區間會被擋下', (await text()).includes('有效的預算區間'));

  // 4. 預算過低
  await typeInto('預算下限', '1000');
  await typeInto('預算上限', '5000');
  await clickText('button', '查看推薦組合');
  check('預算過低會提示調高', (await text()).includes('預算過低'));

  // 5. 正常預算 → 推薦組合
  await typeInto('預算下限', '30000');
  await typeInto('預算上限', '50000');
  await clickText('button', '查看推薦組合');
  check('合理預算可進入推薦組合', path() === '/recommended/', path());
  const recText = await text();
  check('推薦組合依預算過濾（不出現 69,900 的工作站）', !recText.includes('69,900'), recText.slice(0, 120));

  // 6. 加入購物車
  await clickText('button', '直接加入購物車');
  check('可加入購物車並前往購物車頁', path() === '/cart/', path());

  const totalOf = () =>
    page.evaluate(() => {
      const m = document.body.innerText.match(/折扣後金額（含稅）\s*\n?\s*NT\$ ([\d,]+)/);
      return m ? Number(m[1].replace(/,/g, '')) : null;
    });
  const before = await totalOf();
  check('購物車顯示金額', typeof before === 'number' && before > 0, String(before));

  // 7. 折價券
  await page.type('input[placeholder="COOL500"]', 'cool500');
  await clickText('button', '套用');
  await new Promise((r) => setTimeout(r, 300));
  const after = await totalOf();
  check('折價券小寫也能套用且折抵 500', before - after === 500, `${before} → ${after}`);

  const bad = await page.evaluate(() => {
    const i = document.querySelector('input[placeholder="COOL500"]');
    return i ? true : false;
  });
  if (bad) {
    await page.click('input[placeholder="COOL500"]', { clickCount: 3 });
    await page.type('input[placeholder="COOL500"]', 'NOPE');
    await clickText('button', '替換');
    check('無效折價券會被拒絕', (await text()).includes('無效的折價券代碼'));
  }

  // 8. 數量
  await clickText('button', '＋');
  await new Promise((r) => setTimeout(r, 250));
  const afterQty = await totalOf();
  check('增加數量會反映在金額上', afterQty > after, `${after} → ${afterQty}`);

  // 9. 結帳
  await clickText('a', '去買單');
  check('可進入結帳頁', path() === '/checkout/', path());

  await typeInto('姓名', '王小明');
  await typeInto('手機', '12345');
  await typeInto('郵箱', 'not-an-email');
  await typeInto('配送地點', '新竹市東區光復路二段101號');
  await typeInto('卡號', '4242424242424242');
  await typeInto('有效期限', '12/28');
  await typeInto('安全碼', '123');
  await clickText('button', '下訂單');
  const errText = await text();
  check('手機格式錯誤會被擋下', errText.includes('09 開頭'), '');
  check('郵箱格式錯誤會被擋下', errText.includes('有效郵箱'), '');
  check('驗證失敗時留在結帳頁', path() === '/checkout/', path());

  await typeInto('手機', '0912345678');
  await typeInto('郵箱', 'demo@coolpc.tw');
  await clickText('button', '下訂單');
  check('資料正確後可送出訂單', path() === '/complete/', path());

  const done = await text();
  const noMatch = done.match(/訂單編號 (CP[0-9A-Z]+)/);
  check('訂單完成頁顯示訂單編號', !!noMatch, done.slice(0, 160));

  // 10. 訂單查詢
  await clickText('a', '訂單查詢');
  check('可進入訂單查詢', path() === '/orders/', path());
  check('訂單查詢找得到剛才的訂單', noMatch ? (await text()).includes(noMatch[1]) : false);

  // 11. 下單後購物車應清空
  await page.goto(`${BASE}/cart/`, { waitUntil: 'networkidle2' });
  await new Promise((r) => setTimeout(r, 400));
  check('下單後購物車已清空', (await text()).includes('購物車是空的'), (await text()).slice(0, 120));

  // 12. 重新整理後登入狀態與訂單仍在
  await page.goto(`${BASE}/orders/`, { waitUntil: 'networkidle2' });
  await new Promise((r) => setTimeout(r, 400));
  check('重新整理後訂單仍保留', noMatch ? (await text()).includes(noMatch[1]) : false);

  // 13. 首頁用途卡片會自動帶入用途（流程圖：開啟需求填寫視窗，自動帶入用途）
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle2' });
  await clickText('a', '剪輯 / 創作');
  check('用途卡片進入需求表單', path() === '/requirements/', path());
  const prefilled = await page.evaluate(() => {
    const btns = [...document.querySelectorAll('button')].filter((b) => b.innerText.trim() === '影音剪輯');
    return btns.length > 0 && btns[0].className.includes('border-brand');
  });
  check('需求表單自動帶入「影音剪輯」', prefilled);

  // 14. 自由搭配 → 空白配置單 → 未選齊時擋下確認
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle2' });
  await clickText('a', '自由搭配');
  check('自由搭配進入空白配置單', path() === '/builder/' && (await text()).includes('空白配置單'), path());
  const blankText = await text();
  check('空白配置顯示 0 / 8', blankText.includes('已完成 0 / 8'), '');
  check('空白配置零件顯示尚未選擇', blankText.includes('尚未選擇'), '');
  await clickText('button', '確認我的配置');
  check('未選齊時跳出提示並留在本頁', (await text()).includes('尚有零件未選擇') && path() === '/builder/', path());

  // 15. 圖3：只顯示相容零件 / 查無符合條件
  await page.goto(`${BASE}/builder/gpu/`, { waitUntil: 'networkidle2' });
  await new Promise((r) => setTimeout(r, 300));
  const listText = () => page.evaluate(() => [...document.querySelectorAll('ul li')].map((l) => l.innerText).join(' '));
  check('預設只顯示相容零件（不相容的 RTX 5080 不在清單中）', !(await listText()).includes('RTX 5080'), '');
  await clickText('button', '只顯示相容零件');
  await new Promise((r) => setTimeout(r, 400));
  check('關閉相容篩選後清單出現不相容零件', (await listText()).includes('RTX 5080'), '');
  const search = await page.$('input[placeholder="搜尋品牌、型號或規格…"]');
  await search.type('不存在的型號');
  await new Promise((r) => setTimeout(r, 300));
  check('查無結果時顯示提示', (await text()).includes('查無符合條件的零件'), '');
} catch (e) {
  check('流程未跑完：' + e.message, false);
}

check('沒有主控台錯誤', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));

await browser.close();

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} 項通過`);
if (failed.length) process.exitCode = 1;
