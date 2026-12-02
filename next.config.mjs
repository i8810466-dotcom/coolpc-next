// GitHub Pages 專案網站網址為 https://<user>.github.io/<repo>/，需要 basePath。
// CI 會設定 NEXT_PUBLIC_BASE_PATH=/<repo>；本機開發留空即可。
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // 靜態輸出到 out/
  trailingSlash: true, // /builder/ → builder/index.html，GitHub Pages 才找得到
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
