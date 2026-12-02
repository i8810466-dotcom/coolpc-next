// GitHub Pages 會把網站放在 /<repo-name>/ 底下；一般 <img src> 不會自動加 basePath，
// 所以圖片路徑統一經過這裡。basePath 由建置時的環境變數決定（本機開發為空字串）。
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const withBase = (path) => (path && path.startsWith('/') ? `${basePath}${path}` : path);
