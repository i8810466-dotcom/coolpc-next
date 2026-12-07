# 給組員的上手說明

這個專案已經是一個可以跑的網站，不是設計稿。你不需要重寫，改就好。

## 一、先把它跑起來

需要 Node.js 20 以上（到 nodejs.org 裝 LTS 版就好）。

```bash
git clone https://github.com/i8810466-dotcom/coolpc-next.git
cd coolpc-next
npm install
npm run dev
```

然後打開 http://localhost:3000 。改任何檔案存檔後，瀏覽器會自動更新。

## 二、哪個檔案改什麼

**想改文字、價格、商品資料** → `lib/data.js`

幾乎所有看得到的文字都集中在這裡：導覽列連結、首頁用途卡片、零件分類、
推薦組合、顯示卡清單、折價券代碼。改這一個檔案就會反映到所有頁面，
不用去翻元件。

**想改某一頁的版面** → `app/<路由>/page.js`

| 網址 | 檔案 |
| --- | --- |
| `/` 首頁 | `app/page.js` |
| `/login` 登入註冊 | `app/login/page.js` |
| `/requirements` 填寫需求 | `components/flow/RequirementsForm.js` |
| `/recommended` 官方推薦 | `components/flow/RecommendedList.js` |
| `/builder` 配置總覽 | `components/builder/BuilderView.js` |
| `/builder/gpu` 選顯示卡 | `components/gpu/GpuBrowser.js` |
| `/review` 配置確認 | `app/review/page.js` |
| `/cart` 購物車 | `app/cart/page.js` |
| `/checkout` 結帳 | `app/checkout/page.js` |
| `/complete` 訂單完成 | `app/complete/page.js` |
| `/orders` 訂單查詢 | `app/orders/page.js` |

**想改共用元件** → `components/ui/`（按鈕、卡片、提示框、圖片槽）

**想改購物車行為**（金額、折扣、數量規則）→ `lib/cartCore.mjs`

這個檔案是純邏輯，沒有畫面。改完一定要跑 `npm test`（見第五節）。

## 三、顏色和字級怎麼來的

全部對應 Figma 的變數，定義在 `app/globals.css` 的 `:root`，
再由 `tailwind.config.js` 對應成 Tailwind 的類別名稱。

所以在 JSX 裡寫 `text-ink`、`bg-brand`、`rounded-card`，
就等於套用 Figma 裡的「主要文字」「品牌主色」「圓角/卡片」。

**不要寫死色碼**（像 `#43c6ac` 或 `text-[#182e3d]`）。
要改配色就改 `globals.css` 裡的變數，全站會一起變。

## 四、加一個新頁面

在 `app/` 底下開一個資料夾，裡面放 `page.js`：

```
app/about/page.js   →   網址 /about
```

內容可以直接複製 `app/orders/page.js` 來改，它是最單純的一頁。
如果頁面需要用到 `useState` 或點擊事件，檔案第一行要寫 `'use client';`。

## 五、測試

改完記得跑一下，特別是動到購物車邏輯的時候：

```bash
npm test                # 購物車邏輯的性質測試，約 10 秒
npm run build           # 確認整包能建置
```

跑完整的瀏覽器測試（會真的開一個無頭瀏覽器走完購買流程）：

```bash
npm run build
npx serve out -p 3100   # 另開一個終端機視窗
npm run test:e2e
```

`npm test` 失敗的話，它會印出可重現的操作序列，照著那串操作就能重現問題。

## 六、部署

推到 `main` 分支就會自動部署，不用做別的事。

GitHub Actions 會跑 `npm run build`，把產出的 `out/` 資料夾發布到 GitHub Pages。
部署狀況可以在 repo 的 Actions 分頁看，大概兩三分鐘。

網址：https://i8810466-dotcom.github.io/coolpc-next/

## 七、幾個容易踩的坑

**圖片路徑一定要用 `withBase()`。**
因為網站是放在 `/coolpc-next/` 這個子路徑下，直接寫 `/images/x.png` 在正式站會 404。
用 `components/ui/Photo.js` 這個元件就會自動處理好。

**不要在 `app/` 的 `page.js` 裡同時寫 `'use client'` 和 `export const metadata`。**
兩者不能共存。需要設定頁面標題又需要互動的話，就像 `/cart` 那樣，
把 `metadata` 放在同資料夾的 `layout.js`。

**這是靜態網站，沒有後端。**
不能用 API routes、不能用伺服器端渲染。所有資料都存在瀏覽器的 localStorage，
清掉瀏覽器資料就會消失。如果之後要接真的資料庫，就得改成部署到 Vercel 之類的平台。

**動到 `lib/cartCore.mjs` 一定要跑 `npm test`。**
那裡面有金額計算，算錯不會有錯誤訊息，只會默默算出錯的價格。

## 八、還沒做完的

`README.md` 最後面有完整清單，對照流程圖列出哪些是真的、哪些是假的。
最需要補的是：真實產品圖、推薦演算法、相容性計算、匯出 PDF、真實登入。
