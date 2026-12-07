// 所有頁面文案與商品資料集中於此，元件只負責呈現。
// 圖片路徑放在 public/images/…；檔案不存在時 <Photo> 會顯示佔位底色。

export const navLinks = [
  { label: '探索零組件', href: '/builder/gpu' },
  { label: '電腦估價', href: '/builder' },
  { label: '推薦配置', href: '/#builds' },
  { label: '門市與服務', href: '/#services' },
  { label: '購物車', href: '/cart' },
];

export const footerLinks = ['門市資訊', '服務說明', '常見問題', '隱私權政策'];

export const trustItems = ['01  即時估價', '02  相容性檢查', '03  專人協助確認', '04  全台門市組裝'];

// purpose 對應需求表單的「主要用途」，點卡片時自動帶入（流程圖：開啟需求填寫視窗，自動帶入用途）
// blank 代表「自由搭配」：不經需求表單，直接建立空白配置單
export const purposes = [
  { no: '01', title: '遊戲主機', desc: '高幀率，暢玩每一場。', purpose: '2K 遊戲', active: true },
  { no: '02', title: '剪輯 / 創作', desc: '靈感流暢，不等渲染。', purpose: '影音剪輯' },
  { no: '03', title: 'AI / 工作站', desc: '運算效能，突破限制。', purpose: 'AI / 工作站' },
  { no: '04', title: '文書 / 日常', desc: '安靜穩定，輕鬆多工。', purpose: '文書日常' },
  { no: '05', title: '自由搭配', desc: '每一個零件，由你決定。', blank: true },
];

export const partCategories = [
  { tag: 'GPU', title: '顯示卡', desc: '讓每一幀，超越期待。', price: 'NT$ 8,000 – 80,000', image: '/images/parts/gpu.png' },
  { tag: 'CPU', title: '處理器', desc: '強大運算，從核心開始。', price: 'NT$ 3,000 – 25,000', image: '/images/parts/cpu.png' },
  { tag: 'MOTHERBOARD', title: '主機板', desc: '串起你的所有可能。', price: 'NT$ 3,000 – 20,000', image: '/images/parts/motherboard.png' },
  { tag: 'MEMORY', title: '記憶體', desc: '多工順暢，靈感不停。', price: 'NT$ 1,500 – 12,000', image: '/images/parts/memory.png' },
  { tag: 'SSD', title: '固態硬碟', desc: '快一點，進入下一刻。', price: 'NT$ 1,500 – 10,000', image: '/images/parts/ssd.png' },
  { tag: 'CASE', title: '機殼', desc: '把你的效能，完美展現。', price: 'NT$ 1,500 – 12,000', image: '/images/parts/case.png' },
  { tag: 'PSU', title: '電源供應器', desc: '穩定輸出，全力以赴。', price: 'NT$ 2,000 – 10,000', image: '/images/parts/psu.png' },
  { tag: 'COOLER', title: '散熱器', desc: '冷靜，是效能的底氣。', price: 'NT$ 800 – 8,000', image: '/images/parts/cooler.png' },
];

export const services = [
  { tag: '01 / 即時估價', title: '預算掌握在你手上', desc: '一邊挑選，一邊看見完整總價。' },
  { tag: '02 / 相容性與耗電', title: '規格之間，有我們把關', desc: '檢查插槽、尺寸與電源餘裕。' },
  { tag: '03 / 專人確認', title: '疑問不必自己解決', desc: '請客服協助確認每一項細節。' },
  { tag: '04 / 門市組裝', title: '從配置到開機，一站完成', desc: '交由門市協助，安心帶走新電腦。' },
];

export const builds = [
  { tag: '入門遊戲', title: '30K 遊戲配置', spec: 'Ryzen 5 / RTX 5060 / 16GB', price: 'NT$ 29,900', image: '/images/parts/case.png' },
  { tag: '熱門推薦 · 2K 遊戲', title: '50K 效能甜蜜點', spec: 'Ryzen 7 / RTX 5070 / 32GB', price: 'NT$ 49,420', image: '/images/builds/build-50k.png' },
  { tag: '剪輯 / 創作', title: '創作者工作站', spec: 'Core Ultra 7 / RTX 5070 Ti / 64GB', price: 'NT$ 69,900', image: '/images/parts/motherboard.png' },
  { tag: '小而強大', title: '小型 ITX 配置', spec: 'Ryzen 5 / RTX 5060 Ti / 32GB', price: 'NT$ 39,900', image: '/images/parts/case.png' },
];

export const workflowSteps = ['填寫需求', '選擇組合', '確認配置', '購物車', '結帳'];

export const buildRows = [
  { name: '處理器', en: 'CPU', thumb: '/images/thumbs/cpu.png', product: 'AMD Ryzen 7 9700X', spec: '8 核心 / 16 執行緒 · AM5', price: 'NT$ 9,990' },
  { name: '主機板', en: 'Motherboard', thumb: '/images/thumbs/motherboard.png', product: 'MSI B650M GAMING PLUS WIFI', spec: 'AM5 · DDR5 · Micro-ATX', price: 'NT$ 4,990' },
  { name: '記憶體', en: 'Memory', thumb: '/images/thumbs/memory.png', product: 'Kingston FURY Beast 32GB', spec: 'DDR5-6000 · 16GB × 2', price: 'NT$ 2,990' },
  { name: '顯示卡', en: 'Graphics card', thumb: '/images/thumbs/gpu.png', product: 'ASUS PRIME RTX 5070 O12G', spec: '12GB GDDR7 · 顯卡長度 304mm', price: 'NT$ 21,990', highlight: true },
  { name: '固態硬碟', en: 'SSD', thumb: '/images/thumbs/ssd.png', product: 'WD_BLACK SN850X 1TB', spec: 'M.2 2280 · PCIe 4.0 NVMe', price: 'NT$ 2,690' },
  { name: '機殼', en: 'Case', thumb: '/images/thumbs/case.png', product: 'MONTECH AIR 903 MAX', spec: 'ATX 中塔 · 顯卡空間 400mm', price: 'NT$ 2,490' },
  { name: '電源供應器', en: 'Power supply', thumb: '/images/thumbs/psu.png', product: 'MSI MAG A750GL PCIE5', spec: '750W · 80 PLUS Gold · ATX 3.0', price: 'NT$ 2,990' },
  { name: '散熱器', en: 'CPU cooler', thumb: '/images/thumbs/cooler.png', product: 'Thermalright PA120 SE', spec: '雙塔風冷 · 高度 154mm · AM5', price: 'NT$ 1,290' },
];

export const gpuFilters = {
  brands: ['ASUS 華碩 (3)', 'MSI 微星 (2)', 'GIGABYTE 技嘉 (1)'],
  chips: ['GeForce RTX 5070', 'GeForce RTX 5070 Ti', 'GeForce RTX 5080'],
  memory: ['12GB', '16GB'],
};

export const gpuCards = [
  { brand: 'ASUS PRIME', model: 'RTX 5070 O12G', chip: 'GeForce RTX 5070', memory: '12GB', length: 304, psu: 650, spec: '12GB GDDR7 · 304mm · 建議 650W', price: 'NT$ 21,990', note: '目前配置中', selected: true },
  { brand: 'MSI VENTUS 2X', model: 'RTX 5070 OC 12GB', chip: 'GeForce RTX 5070', memory: '12GB', length: 236, psu: 650, spec: '12GB GDDR7 · 236mm · 建議 650W', price: 'NT$ 20,990', note: '比目前節省 NT$ 1,000' },
  { brand: 'GIGABYTE WINDFORCE', model: 'RTX 5070 OC SFF 12G', chip: 'GeForce RTX 5070', memory: '12GB', length: 282, psu: 750, spec: '12GB GDDR7 · 282mm · 建議 750W', price: 'NT$ 21,490', note: '比目前節省 NT$ 500' },
  { brand: 'ASUS TUF GAMING', model: 'RTX 5070 Ti 16GB', chip: 'GeForce RTX 5070 Ti', memory: '16GB', length: 329, psu: 750, spec: '16GB GDDR7 · 329mm · 建議 750W', price: 'NT$ 32,990', note: '超出預算 NT$ 10,420', over: true },
  { brand: 'MSI GAMING TRIO', model: 'RTX 5070 OC 12GB', chip: 'GeForce RTX 5070', memory: '12GB', length: 338, psu: 650, spec: '12GB GDDR7 · 338mm · 建議 650W', price: 'NT$ 23,990', note: '超出預算 NT$ 1,420', over: true },
  { brand: 'ASUS PRIME', model: 'RTX 5070 WHITE O12G', chip: 'GeForce RTX 5070', memory: '12GB', length: 304, psu: 650, spec: '12GB GDDR7 · 304mm · 建議 650W', price: 'NT$ 22,990', note: '超出預算 NT$ 420', over: true },
  // 刻意放一張不相容的卡：長度與電源都超出目前機殼/電源，用來示範「只顯示相容零件」的分支
  { brand: 'ZOTAC AMP Extreme', model: 'RTX 5080 16GB', chip: 'GeForce RTX 5080', memory: '16GB', length: 358, psu: 850, spec: '16GB GDDR7 · 358mm · 建議 850W', price: 'NT$ 41,990', note: '電源與長度超出目前配置', over: true, incompatible: true },
];

// 目前配置的機殼與電源限制（流程圖「相容性限制條件」）
export const buildLimits = { maxGpuLength: 400, psuWatt: 750 };
export const isCompatible = (c) => c.length <= buildLimits.maxGpuLength && c.psu <= buildLimits.psuWatt;

export const compatChecks = [
  { label: '插槽 / 記憶體', value: 'AM5 / DDR5', note: '規格一致' },
  { label: '顯卡長度', value: '304 / 400 mm', note: '空間餘裕 96 mm' },
  { label: '散熱器高度', value: '154 / 180 mm', note: '空間餘裕 26 mm' },
  { label: '預估功耗', value: '415 / 750 W', note: '電源餘裕 335 W' },
];

export const estimateItems = [
  { type: '處理器', name: 'AMD Ryzen 7 9700X', qty: 1, subtotal: '9,990' },
  { type: '主機板', name: 'MSI B650M GAMING PLUS WIFI', qty: 1, subtotal: '4,990' },
  { type: '記憶體', name: 'Kingston FURY Beast DDR5 32GB', qty: 1, subtotal: '2,990' },
  { type: '顯示卡', name: 'ASUS PRIME RTX 5070 O12G', qty: 1, subtotal: '21,990' },
  { type: '固態硬碟', name: 'WD_BLACK SN850X 1TB', qty: 1, subtotal: '2,690' },
  { type: '機殼', name: 'MONTECH AIR 903 MAX', qty: 1, subtotal: '2,490' },
  { type: '電源', name: 'MSI MAG A750GL PCIE5 750W', qty: 1, subtotal: '2,990' },
  { type: '散熱器', name: 'Thermalright PA120 SE', qty: 1, subtotal: '1,290' },
];

// ---- 流程圖新增頁面使用的資料 ----
export const num = (s) => Number(String(s).replace(/[^\d]/g, ''));

export const demoAccount = { email: 'demo@coolpc.tw', password: '1234', verifyCode: '123456' };
export const coupons = { COOL500: 500, NEWUSER200: 200 };

export const userTypes = ['遊戲玩家', '創作者', 'AI / 工程', '文書學生'];
export const usePurposes = ['2K 遊戲', '4K 遊戲', '影音剪輯', 'AI / 工作站', '文書日常'];

export const recommendedBuilds = [
  { id: 'b30', title: '30K 遊戲配置', tag: '入門遊戲', spec: 'Ryzen 5 / RTX 5060 / 16GB', price: 29900, purpose: '2K 遊戲' },
  { id: 'b50', title: '50K 效能甜蜜點', tag: '熱門推薦 · 2K 遊戲', spec: 'Ryzen 7 / RTX 5070 / 32GB', price: 49420, purpose: '2K 遊戲' },
  { id: 'b70', title: '創作者工作站', tag: '剪輯 / 創作', spec: 'Core Ultra 7 / RTX 5070 Ti / 64GB', price: 69900, purpose: '影音剪輯' },
  { id: 'b40', title: '小型 ITX 配置', tag: '小而強大', spec: 'Ryzen 5 / RTX 5060 Ti / 32GB', price: 39900, purpose: '文書日常' },
];

// 查詢頁 / 加入購物車使用的零件目錄（由既有資料轉成數字價格）
export const catalog = [
  ...buildRows.map((r, i) => ({ id: 'p' + i, type: r.name, name: r.product, spec: r.spec, price: num(r.price) })),
  ...gpuCards.filter((g) => !g.selected).map((g, i) => ({ id: 'g' + i, type: '顯示卡', name: `${g.brand} ${g.model}`, spec: g.spec, price: num(g.price) })),
];
