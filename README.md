# 原價屋 COOLPC — Next.js（JavaScript + Tailwind CSS）

由 Figma「UI/UX 第四組 Final Project」的 4 個頁面轉成的 Next.js App Router 專案。

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## 路由
| 路徑 | Figma 頁面 |
| --- | --- |
| `/` | 01 首頁 |
| `/builder` | 02 Builder｜建立配置 |
| `/builder/gpu` | 03 選擇顯示卡 |
| `/review` | 04 配置完成｜確認與估價 |

## 結構
- `lib/data.js`：所有文案與商品資料
- `components/ui`：Button、Card、Notice、Photo
- `components/layout`：Navigation、Footer、PageHeader、Stepper
- `components/{home,builder,gpu,review}`：各頁區塊
- `tailwind.config.js` + `app/globals.css`：Figma 變數 → CSS 變數 → Tailwind tokens
  （Dark 模式值已定義在 `.dark`）

## 圖片
圖片請放進 `public/images/`，缺檔時會顯示灰色佔位底色，不會破圖：

- `hero/hero-pc.png`、`hero/start-banner.png`
- `parts/{gpu,cpu,motherboard,memory,ssd,case,psu,cooler}.png`、`parts/gpu-card-photo.png`
- `builds/build-50k.png`
- `thumbs/{cpu,motherboard,memory,gpu,ssd,case,psu,cooler}.png`

## 響應式
Tailwind 預設斷點（`sm 640 / md 768 / lg 1024 / xl 1280`）。手機以下為單欄、導覽列改為漢堡選單（`<details>`，不需 JS）；
`md` 以下標題字級 token（`--font-size-h1/h2`）自動縮小。

## 部署到 GitHub Pages
1. 在 GitHub 建立 repo 並推上 `main`（`.github/workflows/deploy.yml` 會自動建置並部署）。
2. Repo → Settings → Pages → Source 選 **GitHub Actions**。
3. 網址為 `https://<帳號>.github.io/<repo 名稱>/`。workflow 會自動把 `NEXT_PUBLIC_BASE_PATH` 設為 `/<repo 名稱>`；
   若改用自訂網域或 `<帳號>.github.io` 專用 repo，把 workflow 裡該變數改成空字串。

本機模擬線上路徑：`NEXT_PUBLIC_BASE_PATH=/coolpc-next npm run build`，輸出在 `out/`。

---

# 流程圖對應與交接說明

本原型對應 FigJam 流程圖
`https://www.figma.com/board/Zruun6cVXqotgDNNKOgjl5/final_flowchart`。
以下列出每個流程節點目前落在哪個頁面，以及哪些是真的、哪些是假的。

## 頁面與流程圖對照

| 流程圖節點 | 路由 | 狀態 |
| --- | --- | --- |
| 登入介面 / 註冊介面 / 驗證碼 / 忘記密碼 / 訪客 / 第三方 | `/login` | 前端邏輯完整，後端為假資料 |
| 顯示不存在的帳號、該郵箱已註冊過、重新傳送驗證碼 | `/login` | 已實作 |
| 填寫需求表單（使用者類型、用途、預算上下限、細部偏好） | `/requirements` | 已實作 |
| 預算格式正確？→ 紅字提示 | `/requirements` | 已實作 |
| 是否有符合預算的組合？→ 提示預算過低 | `/requirements` → `/recommended` | 已實作 |
| 開啟需求填寫視窗（自動帶入用途） | 首頁用途卡片 → `/requirements?purpose=…` | 已實作 |
| 點擊自由搭配 → 建立空白配置單 | 首頁 → `/builder?blank=1` | 已實作 |
| 顯示官方推薦組合 → 選擇並帶入配置 | `/recommended` | 已實作 |
| 顯示查詢介面 → 搜索資料庫 → 表單式成列 | `/search` | 前端過濾，非真實資料庫 |
| 圖2 配置總覽：完成度 X/8、相容性、功耗、總價 | `/builder` | 數值為靜態示意 |
| 8 項核心零件皆已選擇？→ 尚有零件未選擇，請先補齊 | `/builder?blank=1` | 已實作 |
| 圖3 單一零件挑選：只顯示相容零件（預設開啟）、篩選、排序 | `/builder/gpu` | 已實作，資料為示意 |
| 查無符合條件的零件 | `/builder/gpu` | 已實作 |
| 圖4 配置確認：深度相容性報告、唯讀明細、估價總計 | `/review` | 報告內容為靜態 |
| 購物車：勾選、調整數量、折價券（含替換） | `/cart` | 已實作 |
| 去買單 → 計算折扣後金額 | `/cart` → `/checkout` | 已實作 |
| 顧客基本資料（有紀錄則套用、可修改）、配送地點 | `/checkout` | 已實作，存 localStorage |
| 選擇發票處理方式 → 選擇付款方式 → 信用卡資訊 | `/checkout` | 已實作，不送出任何資料 |
| 下訂單 → 結束 | `/complete` | 已實作 |
| 訂單查詢系統 | `/orders` | 已實作 |

## 流程圖上有、但本原型沒有做的

組員接手做網頁時，這幾塊需要後端或額外實作：

1. **AI 推薦的權重演算法**。流程圖中「依銷售量計算權重 → 依權重隨機挑選各模組 →
   是否未達用戶最低需求 → 是否填滿所有零件空格 → 計算系統合理性 → 電力需求是否超出電源
   → 是否超出使用者預算 → 輸出組合項目」整段迴圈是後端邏輯，原型沒有模擬，
   `/recommended` 目前只用預算做簡單過濾。
2. **真實的相容性與功耗計算**。`/builder` 與 `/review` 上的 X/8、耗電量、
   插槽與長度檢查都是寫死的示意值，只有 `/builder/gpu` 的長度與電源篩選是真的在算。
3. **匯出 PDF 估價單**。按鈕存在，沒有產生檔案。
4. **儲存配置 / 分享配置 / 客服對話視窗**。流程圖的「開啟對應功能」目前只有文字。
5. **真實的註冊、驗證碼寄送與第三方登入**。原型用固定的示範帳密，沒有任何後端。
6. **訂單狀態流轉**。流程圖到「訂單查詢系統」為止，訂單狀態一律顯示「處理中」。

## 示範資料

- 帳號 `demo@coolpc.tw`，密碼 `1234`，驗證碼 `123456`
- 折價券 `COOL500`（折 500）、`NEWUSER200`（折 200）
- 購物車、訂單與顧客資料存在瀏覽器 localStorage，清除瀏覽器資料就會消失

## 測試

```bash
npm test            # 購物車純邏輯的性質測試（14 條不變量 × 12 萬個狀態）
npm run test:mutation   # 變異測試，確認上面的測試抓得到錯誤
npm run build && npx serve out    # 先把站台跑起來
npm run test:e2e        # 瀏覽器實際走完整條流程（32 項檢查）
```

`lib/cartCore.mjs` 是購物車的純邏輯，沒有 React 也沒有 localStorage，
所有金額與狀態轉換都在那裡。要改購物車行為請改那個檔案，並確認 `npm test` 仍然通過。

## 圖片

`public/images/` 裡目前是程式產生的佔位圖，只為了讓版面完整、避免 404。
**正式上線前請換成真實產品照**，檔名與尺寸維持不變即可。
