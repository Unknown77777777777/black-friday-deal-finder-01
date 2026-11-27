/* DoorBuster — data deal Black Friday 2026.
   Semua harga dicek 27 November 2026. % diskon dan hemat DIHITUNG
   di app.js dari deal/was, bukan di-hardcode di sini. */
const DEALS = [
  {
    id: "kate-spade-lucy-wristlet",
    name: "Kate Spade Lucy Wristlet",
    store: "Kate Spade Outlet",
    category: "Home",
    deal: 26.10,
    was: 139.00,
    url: "https://www.bradsdeals.com/go/l/bltd2a597426f02a4da",
    source: "Brad's Deals + Kate Spade Outlet",
    signal: "new-low",
    note: "Harga $29 + diskon 10% otomatis di checkout = $26.10; final sale (tidak bisa tukar/kembali)."
  },
  {
    id: "beats-studio-pro",
    name: "Beats Studio Pro Wireless Headphones — Matte White",
    store: "Walmart",
    category: "Audio",
    deal: 99.00,
    was: 299.00,
    url: "https://www.walmart.com/ip/Beats-by-Dr-Dre-Studio-Pro-Wireless-Headphones-Matte-White-Bundle/14280620660?classType=VARIANT&athbdg=L1300",
    source: "Walmart + Slickdeals",
    signal: "new-low",
    note: "Harga $99 hanya warna Matte White dan White and Black."
  },
  {
    id: "ring-battery-doorbell-2k",
    name: "Ring Battery Doorbell 2K",
    store: "Amazon",
    category: "Smart Home",
    deal: 39.99,
    was: 99.99,
    url: "https://www.amazon.com/dp/B0FHJ7TKZM",
    source: "Amazon + Gizmodo",
    signal: "new-low",
    note: "Rekaman video tersimpan butuh langganan Ring Protect."
  },
  {
    id: "sony-wh-1000xm5-blue",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Over-the-Ear Headphones — Blue",
    store: "Best Buy",
    category: "Audio",
    deal: 169.99,
    was: 398.00,
    url: "https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-canceling-over-the-ear-headphones-blue/6538379",
    source: "Best Buy + Slickdeals",
    signal: "new-low",
    note: "Doorbuster, berakhir 28 Nov."
  },
  {
    id: "nba-2k27-ps5",
    name: "NBA 2K27 — PlayStation 5",
    store: "Walmart",
    category: "Gaming",
    deal: 29.97,
    was: 69.99,
    url: "https://www.walmart.com/ip/NBA-2K27-PlayStation-5-Game/20658424522",
    source: "Walmart + Deku Deals",
    signal: "new-low",
    note: "Harga $29.97 untuk PS5 dan Switch 2."
  },
  {
    id: "tcl-65-s4cf",
    name: "TCL 65\" S4CF Series 4K UHD HDR Smart TV with Fire TV (2026)",
    store: "Best Buy",
    category: "TV",
    deal: 229.99,
    was: 469.99,
    url: "https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP/sku/6687112?ref=166_625&loc=SOC_1692337_36902866_459577630",
    source: "Best Buy + Slickdeals",
    signal: "new-low",
    note: "Doorbuster, berakhir 28 Nov."
  },
  {
    id: "jbl-tune-530bt",
    name: "JBL Tune 530BT Bluetooth Wireless On-Ear Headphones (2026) — Black",
    store: "Best Buy",
    category: "Audio",
    deal: 29.95,
    was: 59.95,
    url: "https://www.bestbuy.com/product/jbl-tune-530bt-bluetooth-wireless-on-ear-headphones-2026-black/6670826",
    source: "Best Buy + Android Authority",
    signal: "new-low",
    note: ""
  },
  {
    id: "hp-omnibook-5-14",
    name: "HP OmniBook 5 14\" 2K OLED Touchscreen Laptop — Intel Core 5 Series 3, 8GB, 256GB, Starlit Blue",
    store: "Best Buy",
    category: "Laptop",
    deal: 449.99,
    was: 799.99,
    url: "https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-ssd-starlit-blue/J3KSW748W6/sku/6690110?ref=166_625&loc=SOC_1692337_36902866_459578383",
    source: "Best Buy + Digital Trends",
    signal: "strong",
    note: "Doorbuster; $50 lebih murah dari harga langsung HP."
  },
  {
    id: "irobot-roomba-max-715",
    name: "iRobot Roomba Max 715 Vac Robot + AutoEmpty Dock — Black",
    store: "Best Buy",
    category: "Smart Home",
    deal: 399.99,
    was: 699.99,
    url: "https://www.bestbuy.com//site/irobot-roomba-max-715-vac-ae-blk-black/12901869.p?skuId=12901869",
    source: "Best Buy + iRobot",
    signal: "strong",
    note: "Harga $399.99 sama dengan harga promo awal November; potongan $300 dari harga list yang memang berlaku 28 Okt."
  },
  {
    id: "hisense-65-h5r1",
    name: "Hisense 65\" H5R1 Series 4K UHD HDR Smart Roku TV (2026)",
    store: "Walmart",
    category: "TV",
    deal: 228.00,
    was: 398.00,
    url: "https://www.walmart.com/ip/Hisense-65-Class-H5R1-Series-4K-UHD-HDR-Smart-Roku-TV-65H5R1-2026-Model-Full-Array-LED-Dolby-Vision-AI-4K-Upscaler-Game-Mode-Plus-DTS-Virtual-X-Noise/20206324665",
    source: "Walmart + DealNews",
    signal: "strong",
    note: ""
  },
  {
    id: "apple-airpods-pro-3",
    name: "Apple AirPods Pro 3",
    store: "Walmart",
    category: "Audio",
    deal: 149.00,
    was: 249.00,
    url: "https://www.walmart.com/ip/AirPods-Pro-3/17835006350",
    source: "Walmart + Macworld",
    signal: "new-low",
    note: "Di Amazon sempat habis; harga sama di Walmart."
  },
  {
    id: "apple-watch-series-12",
    name: "Apple Watch Series 12 GPS 42mm — Light Gold Aluminum Case, Sand Sport Band S/M",
    store: "Amazon",
    category: "Wearable",
    deal: 299.00,
    was: 399.00,
    url: "https://www.amazon.com/dp/B0HJ9ZXCSD/",
    source: "Amazon + AppleInsider",
    signal: "new-low",
    note: "Harga $299 hanya untuk konfigurasi Light Gold/Sand S/M (dan Dark Bronze/Olive S/M)."
  },
  {
    id: "apple-macbook-air-m5",
    name: "Apple MacBook Air 13\" M5 — 16GB, 512GB, Midnight",
    store: "Amazon",
    category: "Laptop",
    deal: 999.00,
    was: 1299.00,
    url: "https://www.amazon.com/dp/B0GR1JTFP8/",
    source: "Amazon + MacRumors",
    signal: "new-low",
    note: "Harga $999.00 untuk semua warna per 27 Nov 2026."
  }
];

const VERIFIED_DATE = "27 November 2026";
const VERIFIED_DATE_SHORT = "27 Nov 2026";
