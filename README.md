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
