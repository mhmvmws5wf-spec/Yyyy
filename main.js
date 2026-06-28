// ===========================================================
// OBSID — shop logic: products, categories, cart, modal, checkout
// ===========================================================

// ---------- TELEGRAM CONFIG ----------
// Замени ці два значення, щоб замовлення приходили тобі в Telegram.
// 1) Створи бота через @BotFather в Telegram -> отримаєш TELEGRAM_BOT_TOKEN
// 2) Напиши боту /start, потім відкрий https://api.telegram.org/bot<ТВІЙ_ТОКЕН>/getUpdates
//    і знайди "chat":{"id":ЧИСЛО} -- це твій TELEGRAM_CHAT_ID
const TELEGRAM_BOT_TOKEN = "ВСТАВЬ_ТОКЕН_БОТА_СЮДА";
const TELEGRAM_CHAT_ID   = "ВСТАВЬ_СВОЙ_CHAT_ID_СЮДА";

// ---------- CATEGORIES ----------
const CATEGORIES = [
  { key: "all",       label: { uk: "Усі", en: "All" } },
  { key: "hoodies",   label: { uk: "Худі та світшоти", en: "Hoodies & sweatshirts" } },
  { key: "tshirts",   label: { uk: "Футболки", en: "T-shirts" } },
  { key: "outerwear", label: { uk: "Куртки та овершоти", en: "Jackets & overshirts" } },
  { key: "knitwear",  label: { uk: "Трикотаж", en: "Knitwear" } },
  { key: "shorts",    label: { uk: "Шорти", en: "Shorts" } },
  { key: "beachwear", label: { uk: "Пляжне", en: "Beachwear" } },
  { key: "caps",      label: { uk: "Кепки", en: "Caps" } }
];

// ---------- SIZE CHARTS (per category, in cm) ----------
// Стандартні таблиці заміру по типу виробу — використовуються на сторінці
// size-guide.html та підказкою в картці товару.
const SIZE_CHARTS = {
  tshirts: {
    title: { uk: "Футболки", en: "T-Shirts" },
    cols: ["S","M","L","XL"],
    rows: [
      { label: { uk: "Ширина грудей, см", en: "Chest width, cm" }, values: [49,52,55,58] },
      { label: { uk: "Довжина, см", en: "Length, cm" }, values: [68,70,72,74] }
    ]
  },
  hoodies: {
    title: { uk: "Худі та світшоти", en: "Hoodies & Sweatshirts" },
    cols: ["S","M","L","XL"],
    rows: [
      { label: { uk: "Ширина грудей, см", en: "Chest width, cm" }, values: [54,57,60,63] },
      { label: { uk: "Довжина, см", en: "Length, cm" }, values: [70,72,74,76] },
      { label: { uk: "Довжина рукава, см", en: "Sleeve length, cm" }, values: [63,65,67,69] }
    ]
  },
  outerwear: {
    title: { uk: "Куртки та овершоти", en: "Jackets & Overshirts" },
    cols: ["S","M","L","XL"],
    rows: [
      { label: { uk: "Ширина грудей, см", en: "Chest width, cm" }, values: [56,59,62,65] },
      { label: { uk: "Довжина, см", en: "Length, cm" }, values: [72,74,76,78] }
    ]
  },
  knitwear: {
    title: { uk: "Трикотаж", en: "Knitwear" },
    cols: ["S","M","L","XL"],
    rows: [
      { label: { uk: "Ширина грудей, см", en: "Chest width, cm" }, values: [52,55,58,61] },
      { label: { uk: "Довжина, см", en: "Length, cm" }, values: [66,68,70,72] }
    ]
  },
  shorts: {
    title: { uk: "Шорти", en: "Shorts" },
    cols: ["28","29","30","S","M","L"],
    rows: [
      { label: { uk: "Обхват талії, см", en: "Waist, cm" }, values: [72,74,76,80,84,88] },
      { label: { uk: "Довжина, см", en: "Length, cm" }, values: [48,49,50,51,52,53] }
    ]
  },
  beachwear: {
    title: { uk: "Пляжне", en: "Beachwear" },
    cols: ["S","M","L"],
    rows: [
      { label: { uk: "Обхват талії, см", en: "Waist, cm" }, values: [78,84,90] },
      { label: { uk: "Довжина, см", en: "Length, cm" }, values: [44,46,48] }
    ]
  },
  caps: {
    title: { uk: "Кепки", en: "Caps" },
    cols: ["One size"],
    rows: [
      { label: { uk: "Обхват голови, см", en: "Head circumference, cm" }, values: ["54–60 (регулюється)"] }
    ]
  }
};

// ---------- PRODUCT CATALOG ----------
// Поле `stock` — залишок по кожному розміру. Якщо stock === 1 для розміру —
// на сайті покажеться позначка "Останній розмір".
const PRODUCTS = [
  { id:"cp-zip-hoodie-grey", brand:"C.P. Company", brandKey:"cp", category:"hoodies", sku:"20CMSS081A-002246G", color:"Grey 888", title:{uk:"Zip Hoodie, сіре", en:"Zip Hoodie, grey"}, price:11160, images:["product-1.jpg","product-1-2.jpg"], desc:{uk:"Худі на блискавці із щільного флісу. Прямий крій, кишеня-кенгуру, фірмова лінза на капюшоні.", en:"Zip-up hoodie in heavy fleece. Straight fit, kangaroo pocket, signature lens on the hood."}, stock:{ "M":1 } },
  { id:"cp-sweatshirt-mgreen", brand:"C.P. Company", brandKey:"cp", category:"hoodies", sku:"20CMSS711A-002246G", color:"M.Green 610", title:{uk:"Sweatshirt, оливкове", en:"Sweatshirt, olive"}, price:8990, images:["product-2.jpg","product-2-2.jpg"], desc:{uk:"Базовий світшот щільної бавовни. М'який начіс, прямий крій без зайвого декору.", en:"Basic sweatshirt in heavy cotton. Soft fleece lining, straight cut with no extra detailing."}, stock:{ "S":1,"M":1,"L":1 } },
  { id:"cp-tshirt-black", brand:"C.P. Company", brandKey:"cp", category:"tshirts", sku:"20CMTS084A-005100W", color:"Black 809", title:{uk:"T-Shirt, чорна", en:"T-Shirt, black"}, price:5390, images:["product-3.jpg","product-3-2.jpg"], desc:{uk:"Базова футболка щільної бавовни 220г. Чистий крій без зайвих деталей.", en:"Basic 220g cotton t-shirt. Clean cut, no extra detailing."}, stock:{ "S":1,"M":1 } },
  { id:"cp-tshirt-grey", brand:"C.P. Company", brandKey:"cp", category:"tshirts", sku:"20CMTS120A-110580W", color:"Grey 888", title:{uk:"T-Shirt, сіра", en:"T-Shirt, grey"}, price:6890, images:["product-4.jpg","product-4-2.jpg"], desc:{uk:"Футболка з фірмовою деталізацією. Щільна бавовна, зручна посадка.", en:"T-shirt with signature branding detail. Heavy cotton, comfortable fit."}, stock:{ "S":1 } },
  { id:"cp-tshirt-navy", brand:"C.P. Company", brandKey:"cp", category:"tshirts", sku:"20CMTS723A-005100W", color:"Navy 668", title:{uk:"T-Shirt, синя", en:"T-Shirt, navy"}, price:5500, images:["product-5.jpg","product-5-2.jpg"], desc:{uk:"Футболка темно-синього кольору. Бавовна 100%, базовий крій на щодень.", en:"Navy blue t-shirt. 100% cotton, everyday basic fit."}, stock:{ "S":1,"M":1 } },
  { id:"si-overshirt-black-a23", brand:"Stone Island", brandKey:"si", category:"outerwear", sku:"L1S151200002-S0A23", color:"Black V0029", title:{uk:"Overshirt, чорна", en:"Overshirt, black"}, price:30899, images:["product-6.jpg","product-6-2.jpg"], desc:{uk:"Технічна сорочка-куртка щільного плетіння. Носиться як легка куртка або оверсайз-сорочка.", en:"Technical heavy-weave overshirt. Worn as a light jacket or an oversized shirt."}, stock:{ "M":1 } },
  { id:"si-overshirt-black-298", brand:"Stone Island", brandKey:"si", category:"outerwear", sku:"L1S151200005-S0298", color:"Black V0029", title:{uk:"Overshirt, чорна", en:"Overshirt, black"}, price:25690, images:["product-7.jpg","product-7-2.jpg"], desc:{uk:"Овершот з фірмової технологічної тканини. Прямий крій, кнопки по всій довжині.", en:"Overshirt in signature technical fabric. Straight cut, full button placket."}, stock:{ "M":1,"L":1 } },
  { id:"si-tshirt-white", brand:"Stone Island", brandKey:"si", category:"tshirts", sku:"L1S152100001-S0362", color:"White V0001", title:{uk:"T-Shirt, біла", en:"T-Shirt, white"}, price:11500, images:["product-8.jpg","product-8-2.jpg"], desc:{uk:"Базова футболка з нашивкою-компасом на рукаві. Щільна бавовна, чистий крій.", en:"Basic t-shirt with the compass patch on the sleeve. Heavy cotton, clean cut."}, stock:{ "S":1,"M":1,"L":1 } },
  { id:"si-tshirt-navy", brand:"Stone Island", brandKey:"si", category:"tshirts", sku:"L1S152100001-S0362", color:"Navy V0020", title:{uk:"T-Shirt, синя", en:"T-Shirt, navy"}, price:11500, images:["product-9.jpg","product-9-2.jpg"], desc:{uk:"Базова футболка з нашивкою-компасом на рукаві. Темно-синій колір, щільна бавовна.", en:"Basic t-shirt with the compass patch on the sleeve. Navy colour, heavy cotton."}, stock:{ "S":1,"M":1,"L":1 } },
  { id:"si-tshirt-mgreen", brand:"Stone Island", brandKey:"si", category:"tshirts", sku:"L1S152100001-S0E14", color:"M.Green V002D", title:{uk:"T-Shirt, оливкова", en:"T-Shirt, olive"}, price:11500, images:["product-10.jpg","product-10-2.jpg"], desc:{uk:"Базова футболка з нашивкою-компасом на рукаві. Оливковий колір, щільна бавовна.", en:"Basic t-shirt with the compass patch on the sleeve. Olive colour, heavy cotton."}, stock:{ "S":1,"M":1,"L":1 } },
  { id:"si-knitwear-black", brand:"Stone Island", brandKey:"si", category:"knitwear", sku:"L1S155100074-S00FC", color:"Black V0029", title:{uk:"Knitwear, чорний", en:"Knitwear, black"}, price:17990, images:["product-11.jpg","product-11-2.jpg"], desc:{uk:"Трикотажний светр щільного плетіння. Тепла фактура, лаконічний силует.", en:"Heavy-knit sweater. Warm texture, clean silhouette."}, stock:{ "S":1,"M":1,"L":1 } },
  { id:"si-sweatshirt-navy-410", brand:"Stone Island", brandKey:"si", category:"hoodies", sku:"L1S156100019-S0410", color:"Navy V0020", title:{uk:"Sweatshirt, синій", en:"Sweatshirt, navy"}, price:14890, images:["product-12.jpg","product-12-2.jpg"], desc:{uk:"Світшот фірмового крою. Щільний флис, прихована фурнітура.", en:"Sweatshirt in the brand's signature fit. Heavy fleece, hidden hardware."}, stock:{ "M":1,"L":1 } },
  { id:"si-sweatshirt-black-051", brand:"Stone Island", brandKey:"si", category:"hoodies", sku:"L1S156100060-S0051", color:"Black V0029", title:{uk:"Sweatshirt Ghost, чорний", en:"Sweatshirt Ghost, black"}, price:12890, images:["product-13.jpg","product-13-2.jpg"], desc:{uk:"Світшот із серії Ghost — приглушений колір без фірмового патчу зовні, для тих, хто знає.", en:"Sweatshirt from the Ghost line — muted colour with no visible branding, for those who know."}, stock:{ "S":1,"M":1,"XL":1 } },
  { id:"si-sweatshirt-grey", brand:"Stone Island", brandKey:"si", category:"hoodies", sku:"L1S156100062-S0051", color:"Grey V0024", title:{uk:"Sweatshirt, графіт", en:"Sweatshirt, graphite"}, price:14690, images:["product-14.jpg","product-14-2.jpg"], desc:{uk:"Світшот графітового кольору. Щільний флис, прямий крій.", en:"Graphite-colour sweatshirt. Heavy fleece, straight cut."}, stock:{ "M":1 } },
  { id:"si-sweatshirt-black-2", brand:"Stone Island", brandKey:"si", category:"hoodies", sku:"L1S156100062-S0051", color:"Black V0029", title:{uk:"Sweatshirt, чорний", en:"Sweatshirt, black"}, price:14690, images:["product-15.jpg","product-15-2.jpg"], desc:{uk:"Світшот чорного кольору. Щільний флис, прямий крій.", en:"Black sweatshirt. Heavy fleece, straight cut."}, stock:{ "S":1,"M":1 } },
  { id:"si-sweatshirt-black-f3", brand:"Stone Island", brandKey:"si", category:"hoodies", sku:"L1S156100064-S00F3", color:"Black V0029", title:{uk:"Sweatshirt, чорний", en:"Sweatshirt, black"}, price:21000, images:["product-16.jpg","product-16-2.jpg"], desc:{uk:"Світшот щільного крою з технологічної тканини. Чорний колір.", en:"Heavy-fit sweatshirt in technical fabric. Black colour."}, stock:{ "XL":1 } },
  { id:"si-shorts-black", brand:"Stone Island", brandKey:"si", category:"shorts", sku:"L1S156200011-S0051", color:"Black V0029", title:{uk:"Shorts, чорні", en:"Shorts, black"}, price:12500, images:["product-17.jpg","product-17-2.jpg"], desc:{uk:"Шорти прямого крою з еластичним поясом. Бічні кишені на блискавці.", en:"Straight-fit shorts with an elastic waistband. Zip side pockets."}, stock:{ "S":1,"M":1 } },
  { id:"si-shorts-sage", brand:"Stone Island", brandKey:"si", category:"shorts", sku:"L1S156200011-S0051", color:"Sage Green V005G", title:{uk:"Shorts, хакі", en:"Shorts, khaki"}, price:12500, images:["product-18.jpg","product-18-2.jpg"], desc:{uk:"Шорти прямого крою кольору хакі. Еластичний пояс, бічні кишені на блискавці.", en:"Straight-fit khaki shorts. Elastic waistband, zip side pockets."}, stock:{ "M":1 } },
  { id:"si-cap-black-076", brand:"Stone Island", brandKey:"si", category:"caps", sku:"L1S159100011-S0076", color:"Black V0029", title:{uk:"Baseball Cap, чорна", en:"Baseball Cap, black"}, price:7460, images:["product-19.jpg","product-19-2.jpg"], desc:{uk:"Кепка з фірмовою деталізацією. Регульований розмір, щільна тканина.", en:"Cap with signature branding detail. Adjustable size, heavy fabric."}, stock:{ "uni":2 } },
  { id:"si-cap-black-248", brand:"Stone Island", brandKey:"si", category:"caps", sku:"L1S159100013-S0248", color:"Black V0029", title:{uk:"Baseball Cap Goggle, чорна", en:"Baseball Cap Goggle, black"}, price:7500, images:["product-20.jpg","product-20-2.jpg"], desc:{uk:"Кепка з фірмовою лінзою-гоглом на козирку. Регульований розмір.", en:"Cap with the signature goggle lens on the peak. Adjustable size."}, stock:{ "uni":2 } },
  { id:"si-cap-sand", brand:"Stone Island", brandKey:"si", category:"caps", sku:"L1S159100013-S0248", color:"Sand V0093", title:{uk:"Baseball Cap Goggle, бежева", en:"Baseball Cap Goggle, sand"}, price:7500, images:["product-21.jpg","product-21-2.jpg"], desc:{uk:"Кепка з фірмовою лінзою-гоглом на козирку, бежевий колір. Регульований розмір.", en:"Cap with the signature goggle lens on the peak, sand colour. Adjustable size."}, stock:{ "uni":1 } },
  { id:"si-beachwear-navy", brand:"Stone Island", brandKey:"si", category:"beachwear", sku:"L1S15B100004-S0043", color:"Navy V0020", title:{uk:"Beachwear шорти, сині", en:"Beachwear shorts, navy"}, price:9390, images:["product-22.jpg","product-22-2.jpg"], desc:{uk:"Пляжні шорти швидкого сушіння. Легка тканина, фірмова деталізація.", en:"Quick-dry beach shorts. Lightweight fabric, signature branding detail."}, stock:{ "M":1 } },
  { id:"si-beachwear-black", brand:"Stone Island", brandKey:"si", category:"beachwear", sku:"L1S15B100004-S0043", color:"Black V0029", title:{uk:"Beachwear шорти, чорні", en:"Beachwear shorts, black"}, price:9390, images:["product-23.jpg","product-23-2.jpg"], desc:{uk:"Пляжні шорти швидкого сушіння. Легка тканина, чорний колір.", en:"Quick-dry beach shorts. Lightweight fabric, black colour."}, stock:{ "M":1 } },
  { id:"si-shorts-icegrey", brand:"Stone Island", brandKey:"si", category:"shorts", sku:"L1S15L100019-S00WA", color:"Ice Grey V0129", title:{uk:"Shorts, світло-сірі", en:"Shorts, ice grey"}, price:14990, images:["product-24.jpg","product-24-2.jpg"], desc:{uk:"Шорти прямого крою світло-сірого кольору. Європейські розміри.", en:"Straight-fit shorts in ice grey. European sizing."}, stock:{ "28":1,"29":2,"30":1 } },
  { id:"cp-bermuda-black", brand:"C.P. Company", brandKey:"cp", category:"shorts", sku:"RCCMSB704A-002246G", color:"Black 999", title:{uk:"Jogging Bermuda, чорні", en:"Jogging Bermuda, black"}, price:8800, images:["product-25.jpg","product-25-2.jpg"], desc:{uk:"Спортивні бермуди прямого крою. М'яка тканина, еластичний пояс.", en:"Straight-fit jogging bermudas. Soft fabric, elastic waistband."}, stock:{ "M":1 } },
  { id:"cp-tshirt-grey-2", brand:"C.P. Company", brandKey:"cp", category:"tshirts", sku:"RCCMTS723A-005100W", color:"Grey 888", title:{uk:"T-Shirt, сіра", en:"T-Shirt, grey"}, price:5500, images:["product-26.jpg","product-26-2.jpg"], desc:{uk:"Базова футболка сірого кольору. Бавовна 100%, зручна посадка.", en:"Basic grey t-shirt. 100% cotton, comfortable fit."}, stock:{ "M":1 } }
];

function money(n){ return n.toLocaleString("uk-UA") + " ₴"; }

// ---------- SALE markup ----------
// Позначаємо кілька позицій як розпродаж (стара ціна + знижка),
// решта товарів лишаються full-price.
const SALE_IDS = ["cp-tshirt-grey", "si-sweatshirt-black-f3", "si-cap-sand", "cp-bermuda-black"];
PRODUCTS.forEach(p => {
  if (SALE_IDS.includes(p.id)){
    p.oldPrice = Math.round(p.price * 1.18 / 10) * 10;
    p.onSale = true;
  } else {
    p.onSale = false;
  }
});

// ---------- DEMO REVIEWS ----------
// Стартовий набір відгуків, щоб розділ не був порожнім. Видали чи заміни
// на реальні, коли з'являться справжні відгуки покупців.
const DEMO_REVIEWS = {
  "cp-tshirt-black": [
    { name: "Олексій", rating: 5, text: { uk: "Все співпало з описом, розмір М як по таблиці. Прийшло за 2 дні.", en: "Everything matched the description, size M as per the chart. Arrived in 2 days." } }
  ],
  "si-tshirt-white": [
    { name: "Дмитро", rating: 5, text: { uk: "Перевірив бирки і шви — все ок, компас на місці.", en: "Checked the tags and seams — all good, the compass patch is there." } },
    { name: "Андрій", rating: 4, text: { uk: "Якісна річ, трохи довго чекав відповідь в директ.", en: "Quality piece, had to wait a bit for a reply in DMs." } }
  ],
  "si-overshirt-black-298": [
    { name: "Максим", rating: 5, text: { uk: "Топова куртка, носиться як легка верхня. Рекомендую.", en: "Great jacket, wears like light outerwear. Recommend." } }
  ]
};
function reviewsOf(productId){ return DEMO_REVIEWS[productId] || []; }
function avgRating(productId){
  const rv = reviewsOf(productId);
  if (!rv.length) return null;
  return rv.reduce((s,r)=>s+r.rating,0) / rv.length;
}

function findProduct(id){ return PRODUCTS.find(p => p.id === id); }
function cartKey(productId, size){ return productId + "::" + size; }
function totalStock(product){ return Object.values(product.stock).reduce((a,b)=>a+b,0); }
function sizesOf(product){ return Object.keys(product.stock); }
function stockOf(product, size){ return product.stock[size] || 0; }
function isLastUnit(product, size){ return stockOf(product, size) === 1; }
function categoryLabel(key){
  const c = CATEGORIES.find(c => c.key === key);
  return c ? c.label[currentLang()] : key;
}

// ---------- LANGUAGE (uk / en) ----------
const LANG_STORAGE_KEY = "obsid_lang_v1";
const UI_TEXT = {
  // nav
  nav_home:        { uk: "Головна", en: "Home" },
  nav_catalog:     { uk: "Каталог", en: "Catalog" },
  nav_about:       { uk: "Про нас", en: "About" },
  nav_contacts:    { uk: "Контакти", en: "Contacts" },
  nav_sale:        { uk: "Розпродаж", en: "Sale" },
  nav_write:       { uk: "Написати", en: "Message us" },

  // catalog toolbar
  search_placeholder: { uk: "Пошук товару…", en: "Search products…" },
  sort_label:      { uk: "Сортувати:", en: "Sort:" },
  sort_default:    { uk: "За замовчуванням", en: "Default" },
  sort_price_asc:  { uk: "Дешевші спочатку", en: "Price: low to high" },
  sort_price_desc: { uk: "Дорожчі спочатку", en: "Price: high to low" },
  sort_new:        { uk: "Новинки спочатку", en: "Newest first" },
  filter_all_brands: { uk: "Усі бренди", en: "All brands" },

  // product card / modal
  details_link:    { uk: "Деталі →", en: "Details →" },
  add_to_cart:     { uk: "Додати в кошик", en: "Add to cart" },
  out_of_stock:    { uk: "Немає в наявності", en: "Out of stock" },
  last_size:       { uk: "Останній розмір", en: "Last one left" },
  size_label:      { uk: "Розмір", en: "Size" },
  modal_note:      { uk: "Доставка Новою Поштою. Оплата при отриманні або на картку.", en: "Delivery by Nova Poshta. Pay on delivery or by card." },

  // wishlist
  wishlist_empty:  { uk: "Список бажань порожній.", en: "Your wishlist is empty." },

  // reviews
  reviews_title:   { uk: "Відгуки", en: "Reviews" },
  no_reviews:      { uk: "Поки немає відгуків.", en: "No reviews yet." },

  // cart drawer
  cart_title:      { uk: "Кошик", en: "Cart" },
  cart_empty:      { uk: "Кошик порожній.", en: "Your cart is empty." },
  cart_empty_sub:  { uk: "Додай щось з каталогу.", en: "Add something from the catalog." },
  cart_subtotal:   { uk: "Підсумок", en: "Subtotal" },
  cart_total:      { uk: "Разом", en: "Total" },
  cart_checkout:   { uk: "Оформити замовлення", en: "Checkout" },

  // hero (index)
  hero_eyebrow:    { uk: "ITALIAN BRANDS · AUTHENTIC · UKRAINE", en: "ITALIAN BRANDS · AUTHENTIC · UKRAINE" },
  hero_lead:       { uk: "Ми відбираємо автентичний одяг італійських брендів, у якому поєднуються інженерний підхід, бездоганна якість та сучасна естетика.", en: "We curate authentic Italian-brand clothing where engineering, impeccable quality, and modern aesthetics meet." },
  hero_cta_catalog:{ uk: "Відкрити каталог", en: "Open catalog" },
  hero_cta_about:  { uk: "Як ми перевіряємо автентичність", en: "How we verify authenticity" },
  countdown_label: { uk: "Наступний дроп через:", en: "Next drop in:" },
  cd_days:         { uk: "днів", en: "days" },
  cd_hours:        { uk: "год", en: "hrs" },
  cd_mins:         { uk: "хв", en: "min" },
  cd_secs:         { uk: "сек", en: "sec" },

  brandstrip_si:   { uk: "Stone Island", en: "Stone Island" },
  brandstrip_si_sub: { uk: "Інноваційні матеріали. Військова естетика. Італійська майстерність.", en: "Innovative materials. Military aesthetics. Italian craftsmanship." },
  brandstrip_cp:   { uk: "C.P. Company", en: "C.P. Company" },
  brandstrip_cp_sub: { uk: "Архівний дизайн. Функціональність. Легендарні Goggles.", en: "Archive design. Functionality. The legendary Goggles." },

  catalog_kicker:  { uk: "Каталог", en: "Catalog" },
  catalog_h2:      { uk: "Останні надходження", en: "Latest arrivals" },
  catalog_sub:     { uk: "Клікни на товар, щоб обрати розмір і додати в кошик.", en: "Click a product to pick a size and add it to cart." },
  catalog_all_link:{ uk: "Весь каталог", en: "View full catalog" },

  proof_kicker:    { uk: "Чому OBSID", en: "Why OBSID" },
  proof_h2:        { uk: "Перевірка — не маркетинг, а процедура", en: "Verification isn't marketing — it's a process" },
  proof_1_h: { uk: "Документи на кожну партію", en: "Documents for every batch" },
  proof_1_p: { uk: "Інвойс від офіційного дистрибʼютора, підтвердження походження товару.", en: "Invoice from the official distributor, proof of the item's origin." },
  proof_2_h: { uk: "Деталі під увагою", en: "Details under the spotlight" },
  proof_2_p: { uk: "Патч-компас, лінза, шви, склад тканини — знімаємо великим планом до відправки.", en: "Compass patch, lens, stitching, fabric composition — shot close-up before shipping." },
  proof_3_h: { uk: "Відео при потребі", en: "Video on request" },
  proof_3_p: { uk: "На запит знімаємо речі на камеру перед відправкою — без фільтрів і ретуші.", en: "On request we film the item before shipping — no filters, no retouching." },
  proof_corner: { uk: "Деталь / фактура", en: "Detail / texture" },

  cta_know_h: { uk: "Знаєш, що шукаєш?", en: "Know what you're looking for?" },
  cta_know_p: { uk: "Додай товар у кошик прямо тут, на сайті — оформимо замовлення за кілька кліків.", en: "Add the item to your cart right here — checkout takes just a few clicks." },
  cta_to_catalog: { uk: "До каталогу", en: "Go to catalog" },

  // catalog page
  catalog_page_kicker: { uk: "Каталог", en: "Catalog" },
  catalog_page_h1: { uk: "Поточні надходження", en: "Current arrivals" },
  catalog_page_p: { uk: "Клікни на товар, щоб обрати розмір і додати в кошик. Або натисни на іконку кошика на фото для швидкого додавання.", en: "Click a product to pick a size and add to cart. Or tap the cart icon on the photo to add it instantly." },
  catalog_cta_h: { uk: "Не знайшли свій розмір?", en: "Couldn't find your size?" },
  catalog_cta_p: { uk: "Нові партії приходять регулярно. Напиши нам — повідомимо, коли зʼявиться потрібна річ.", en: "New batches arrive regularly. Message us — we'll let you know when your item is back." },
  write_to_obsid: { uk: "Написати в OBSID", en: "Message OBSID" },

  // sale page
  sale_kicker: { uk: "Розпродаж", en: "Sale" },
  sale_h1: { uk: "Обмежена кількість, обмежений час", en: "Limited stock, limited time" },
  sale_p: { uk: "Останні розміри з минулих партій зі знижкою. Коли закінчиться — позиція зникає з розпродажу назавжди.", en: "The last sizes from past batches, discounted. Once it's gone, it's gone for good." },

  // wishlist page
  wishlist_kicker: { uk: "Обране", en: "Wishlist" },
  wishlist_h1: { uk: "Список бажань", en: "Your wishlist" },
  wishlist_p: { uk: "Товари, які ти зберіг(ла) на потім. Натисни на сердечко на картці товару, щоб додати чи прибрати з цього списку.", en: "Items you saved for later. Tap the heart on a product card to add or remove it from this list." },

  // about page
  about_kicker: { uk: "Про нас", en: "About" },
  about_h1: { uk: "Почалось із власної шафи", en: "It started with our own closet" },
  about_p: { uk: "OBSID — не масштабний бутик, а магазин однієї людини, яка добре розуміється на CP Company та Stone Island і хоче, щоб такі речі легко знаходили своїх.", en: "OBSID isn't a big-box boutique — it's a one-person shop run by someone who knows CP Company and Stone Island well and wants these pieces to find their people." },
  about_why_h: { uk: "Чому саме ці бренди", en: "Why these brands" },
  about_why_p1: { uk: "CP Company та Stone Island — це не про статус заради статусу. Це про деталь, яку помітить лише той, хто знає: компас на рукаві, лінза на капюшоні, тканина, яка змінює колір під вологістю.", en: "CP Company and Stone Island aren't about status for its own sake. It's about the detail only someone who knows will notice: the compass on the sleeve, the lens on the hood, fabric that shifts colour with moisture." },
  about_why_p2: { uk: "OBSID існує для тих, хто вже розуміється на цих речах — або тільки починає занурюватись у цю культуру і хоче купити перший оригінал без ризику.", en: "OBSID exists for people who already know these pieces — or who are just discovering this culture and want their first original without the risk." },
  about_how_h: { uk: "Як ми працюємо", en: "How we work" },
  about_how_p1: { uk: "Закуповуємо невеликі партії напряму у байєра з підтвердженим походженням товару. Кожну річ перевіряємо особисто: фурнітура, шви, бирки, відповідність офіційним колекціям бренду.", en: "We buy small batches directly from a buyer with verified provenance. Every item is checked personally: hardware, stitching, tags, and match against the brand's official collections." },
  about_how_p2: { uk: "Немає свого складу на тисячі позицій — натомість є особиста відповідальність за кожну відправлену річ.", en: "There's no warehouse with thousands of SKUs — instead, there's personal responsibility for every single item shipped." },
  about_media_tag: { uk: "OBSID / процес", en: "OBSID / process" },
  about_v1_h: { uk: "Оригінал або нічого", en: "Original or nothing" },
  about_v1_p: { uk: "Якщо немає документального підтвердження походження партії — товар не потрапляє в каталог.", en: "If there's no documented proof of a batch's origin, it doesn't make it into the catalog." },
  about_v2_h: { uk: "Чесний розмір", en: "Honest sizing" },
  about_v2_p: { uk: "Заміри в сантиметрах на кожну позицію — посадка CP та SI відрізняється від звичного.", en: "Measurements in cm for every item — CP and SI fit differently from what you're used to." },
  about_v3_h: { uk: "Прямий контакт", en: "Direct contact" },
  about_v3_p: { uk: "Пишеш — відповідаю особисто. Без ботів і шаблонних відповідей.", en: "You message — I reply personally. No bots, no canned answers." },
  stat_1_label: { uk: "бренди в каталозі", en: "brands in the catalog" },
  stat_2_label: { uk: "перевірка кожної речі", en: "of every item checked" },
  stat_3_label: { uk: "дні доставки", en: "days delivery" },
  stat_4_label: { uk: "посередників між тобою і нами", en: "middlemen between you and us" },
  about_cta_h: { uk: "Маєш питання про конкретну річ?", en: "Have a question about a specific item?" },
  about_cta_p: { uk: "Напиши в Instagram або Telegram — розкажу про наявність, розмір і покажу деталі на фото.", en: "Message us on Instagram or Telegram — we'll check availability, size, and share detail photos." },

  // contacts page
  contacts_kicker: { uk: "Контакти", en: "Contacts" },
  contacts_h1: { uk: "Напиши нам напряму", en: "Message us directly" },
  contacts_p: { uk: "Заповни форму нижче — повідомлення прийде нам одразу, відповімо протягом години у робочий час.", en: "Fill out the form below — your message reaches us instantly, we usually reply within an hour during business hours." },
  form_name: { uk: "Ім'я", en: "Name" },
  form_name_ph: { uk: "Як до тебе звертатись?", en: "What should we call you?" },
  form_contact: { uk: "Telegram або номер телефону", en: "Telegram or phone number" },
  form_contact_ph: { uk: "@username або +380 ХХ ХХХ ХХ ХХ", en: "@username or +380 XX XXX XX XX" },
  form_message: { uk: "Повідомлення", en: "Message" },
  form_message_ph: { uk: "Питання про товар, розмір, наявність…", en: "Question about an item, size, availability…" },
  form_send: { uk: "Надіслати повідомлення", en: "Send message" },
  faq_1_h: { uk: "Як я можу перевірити оригінальність до оплати?", en: "How can I verify authenticity before paying?" },
  faq_1_p: { uk: "Надсилаю детальні фото та відео потрібної речі: бирки, фурнітуру, патч-компас або лінзу.", en: "We send detailed photos and video of the item: tags, hardware, the compass patch or lens." },
  faq_2_h: { uk: "Чи можна повернути річ, якщо не підійшов розмір?", en: "Can I return an item if the size doesn't fit?" },
  faq_2_p: { uk: "Так, за умови що бирки та упаковка збережені.", en: "Yes, as long as the tags and packaging are intact." },
  faq_3_h: { uk: "Звідки походить товар?", en: "Where do the items come from?" },
  faq_3_p: { uk: "Закуповуємо невеликі партії у байєра з підтвердженим походженням.", en: "We buy small batches from a buyer with verified provenance." },

  // size guide page
  sizes_kicker: { uk: "Розміри", en: "Sizes" },
  sizes_h1: { uk: "Таблиця розмірів", en: "Size guide" },
  sizes_p: { uk: "Заміри в сантиметрах для кожного типу виробу. Посадка CP Company та Stone Island відрізняється від звичної — рекомендуємо звіряти зі своїми мірками перед замовленням.", en: "Measurements in cm for each item type. CP Company and Stone Island fit differently than usual — we recommend checking against your own measurements before ordering." },
  sizes_help: { uk: "Не впевнений(а) з розміром? Напиши нам — підкажемо за міркою конкретної речі.", en: "Not sure about sizing? Message us — we'll help with measurements for a specific item." },

  // checkout page
  checkout_kicker: { uk: "Оформлення", en: "Checkout" },
  checkout_h1: { uk: "Останній крок", en: "Last step" },
  checkout_p: { uk: "Заповни дані для доставки — і ми звʼяжемось для підтвердження замовлення.", en: "Fill in your delivery details — we'll reach out to confirm the order." },
  field_fullname: { uk: "Ім'я та прізвище *", en: "Full name *" },
  field_fullname_ph: { uk: "Олександр Коваленко", en: "John Smith" },
  field_phone: { uk: "Телефон *", en: "Phone *" },
  field_city: { uk: "Місто *", en: "City *" },
  field_city_ph: { uk: "Київ", en: "Kyiv" },
  field_delivery: { uk: "Спосіб доставки *", en: "Delivery method *" },
  delivery_np: { uk: "Нова Пошта (відділення/поштомат)", en: "Nova Poshta (branch/parcel locker)" },
  delivery_up: { uk: "Укрпошта", en: "Ukrposhta" },
  delivery_pickup: { uk: "Самовивіз по місту", en: "Local pickup" },
  field_address: { uk: "Відділення / адреса доставки *", en: "Branch / delivery address *" },
  field_address_ph: { uk: "№ 25, вул. Хрещатик 1", en: "Branch #25, 1 Khreshchatyk St." },
  field_comment: { uk: "Комент до замовлення", en: "Order notes" },
  field_comment_ph: { uk: "Розмір, колір, додаткові уточнення", en: "Size, colour, any extra notes" },
  checkout_submit: { uk: "Підтвердити замовлення", en: "Confirm order" },
  order_summary_title: { uk: "Ваше замовлення", en: "Your order" },

  // legal pages
  legal_kicker: { uk: "Юридична інформація", en: "Legal" },
  offer_h1: { uk: "Публічна оферта", en: "Public Offer" },
  privacy_h1: { uk: "Політика конфіденційності", en: "Privacy Policy" },

  // footer
  footer_brand_desc: { uk: "Оригінальний чоловічий одяг CP Company та Stone Island. Україна.", en: "Original men's CP Company and Stone Island clothing. Ukraine." },
  footer_nav: { uk: "Навігація", en: "Navigation" },
  footer_info: { uk: "Інформація", en: "Information" },
  footer_size_guide: { uk: "Таблиця розмірів", en: "Size guide" },
  footer_offer: { uk: "Публічна оферта", en: "Public offer" },
  footer_privacy: { uk: "Конфіденційність", en: "Privacy policy" },
  footer_payment_h: { uk: "Оплата та доставка", en: "Payment & delivery" },
  footer_payment_p1: { uk: "Нова Пошта, Укрпошта, самовивіз", en: "Nova Poshta, Ukrposhta, local pickup" },
  footer_payment_p2: { uk: "Оплата на картку / при отриманні", en: "Pay by card / on delivery" },

  // cookie banner
  cookie_text: { uk: "Цей сайт використовує файли cookie для коректної роботи кошика та збереження твоїх вподобань.", en: "This site uses cookies to keep your cart working and remember your preferences." },
  cookie_decline: { uk: "Відхилити", en: "Decline" },
  cookie_accept: { uk: "Прийняти", en: "Accept" },

  // form status messages
  msg_sending:        { uk: "Надсилаємо…", en: "Sending…" },
  msg_send_message:   { uk: "Надіслати повідомлення", en: "Send message" },
  msg_cart_empty_err: { uk: "Кошик порожній — додай товари перед оформленням.", en: "Your cart is empty — add items before checking out." },
  msg_fill_required:  { uk: "Заповни всі обовʼязкові поля.", en: "Please fill in all required fields." },
  msg_phone_invalid:  { uk: "Перевір номер телефону — формат +380 ХХ ХХХ ХХ ХХ.", en: "Check your phone number — format +380 XX XXX XX XX." },
  msg_order_sent:     { uk: "Замовлення надіслано! Ми звʼяжемось з тобою найближчим часом.", en: "Order sent! We'll reach out to you shortly." },
  msg_telegram_not_set: { uk: "Telegram ще не підключено. Власник магазину: додай TELEGRAM_BOT_TOKEN і TELEGRAM_CHAT_ID у файл main.js.", en: "Telegram isn't connected yet. Shop owner: add TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in main.js." },
  msg_order_failed:   { uk: "Не вдалося надіслати замовлення. Спробуй ще раз або напиши нам напряму в Instagram.", en: "Couldn't send the order. Try again or message us directly on Instagram." },
  msg_confirm_order:  { uk: "Підтвердити замовлення", en: "Confirm order" },
  msg_fields_required:{ uk: "Заповни всі поля.", en: "Please fill in all fields." },
  msg_sent_ok:        { uk: "Повідомлення надіслано! Відповімо найближчим часом.", en: "Message sent! We'll reply shortly." },
  msg_sent_failed:    { uk: "Не вдалося надіслати. Напиши нам напряму в Instagram або Telegram.", en: "Couldn't send. Message us directly on Instagram or Telegram." }
};

function currentLang(){
  return localStorage.getItem(LANG_STORAGE_KEY) || "uk";
}
function setLang(lang){
  localStorage.setItem(LANG_STORAGE_KEY, lang);
  location.reload();
}
function t(key){
  const entry = UI_TEXT[key];
  if (!entry) return key;
  return entry[currentLang()] || entry.uk;
}
// helper: read a {uk,en} field from a product/category object in the active language
function tr(field){
  if (field && typeof field === 'object'){
    return field[currentLang()] || field.uk;
  }
  return field;
}

// apply translations to every [data-i18n] / [data-i18n-placeholder] element on the page
function applyTranslations(){
  document.documentElement.lang = currentLang();
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const text = t(key);
    if (text !== key) el.textContent = text;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    const text = t(key);
    if (text !== key) el.setAttribute('placeholder', text);
  });
  // cookie banner text contains an inline link, handled separately
  const cookieText = document.querySelector('.cookie-banner p');
  if (cookieText){
    const linkLabel = currentLang() === 'en' ? 'privacy policy' : 'політиці конфіденційності';
    cookieText.innerHTML = `${t('cookie_text')} <a href="privacy.html">${linkLabel}</a>.`;
  }

  // hero animated headline (index page) — rebuild word-by-word per language
  const heroH1 = document.querySelector('.hero h1[data-hero-headline]');
  if (heroH1){
    const phrasesUk = [["СТВОРЕНО","В","ІТАЛІЇ."],["ВІДІБРАНО","OBSID."]];
    const phrasesEn = [["MADE","IN","ITALY."],["SELECTED","BY","OBSID."]];
    const phrases = currentLang() === 'en' ? phrasesEn : phrasesUk;
    let delay = 0.05;
    const lineHTML = (words) => words.map(w => {
      const span = `<span class="word" style="--wd:${delay.toFixed(2)}s">${w}</span>`;
      delay += 0.08;
      return span;
    }).join(" ");
    heroH1.innerHTML =
      lineHTML(phrases[0]) + "<br>" +
      `<em>${lineHTML(phrases[1])}</em>`;
  }
}

// ---------- CART STATE (persisted in localStorage) ----------
const CART_STORAGE_KEY = "obsid_cart_v1";

function loadCart(){
  try{
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // keep only lines whose product still exists (defends against catalog changes)
    return parsed.filter(l => findProduct(l.productId));
  } catch(e){
    return [];
  }
}

function saveCart(){
  try{
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(CART));
  } catch(e){
    // storage unavailable (private mode, quota) — fail silently, cart still works in-memory
  }
}

let CART = loadCart();

// ---------- WISHLIST (persisted in localStorage) ----------
const WISHLIST_STORAGE_KEY = "obsid_wishlist_v1";

function loadWishlist(){
  try{
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(id => findProduct(id)) : [];
  } catch(e){ return []; }
}
function saveWishlist(){
  try{ localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(WISHLIST)); }
  catch(e){ /* private mode or quota — fail silently */ }
}
let WISHLIST = loadWishlist();

function isWishlisted(productId){ return WISHLIST.includes(productId); }
function toggleWishlist(productId){
  if (isWishlisted(productId)){
    WISHLIST = WISHLIST.filter(id => id !== productId);
  } else {
    WISHLIST.push(productId);
  }
  saveWishlist();
  renderWishlistCount();
  document.querySelectorAll(`[data-wish-btn][data-product-id="${productId}"]`).forEach(btn => {
    btn.classList.toggle('active', isWishlisted(productId));
  });
}
function renderWishlistCount(){
  const el = document.querySelector(".wishlist-count");
  if (!el) return;
  el.textContent = WISHLIST.length;
  el.style.display = WISHLIST.length > 0 ? "flex" : "none";
}

function addToCart(productId, size){
  const product = findProduct(productId);
  if (!product) return;
  const available = stockOf(product, size);
  const key = cartKey(productId, size);
  const existing = CART.find(l => l.key === key);
  const currentQty = existing ? existing.qty : 0;

  if (currentQty + 1 > available){
    showToast("Більше немає в наявності цього розміру");
    return;
  }
  if (existing){ existing.qty += 1; }
  else { CART.push({ key, productId, size, qty: 1 }); }
  saveCart();
  renderCartCount();
  renderCartDrawer();
  const sizeLabel = size === "uni" ? "" : ", " + size;
  showToast(`${currentLang()==="en"?"Added":"Додано"}: ${tr(product.title)}${sizeLabel}`);
}

function removeFromCart(key){
  CART = CART.filter(l => l.key !== key);
  saveCart();
  renderCartCount();
  renderCartDrawer();
}

function changeQty(key, delta){
  const line = CART.find(l => l.key === key);
  if (!line) return;
  if (delta > 0){
    const product = findProduct(line.productId);
    const available = stockOf(product, line.size);
    if (line.qty + 1 > available){
      showToast("Більше немає в наявності цього розміру");
      return;
    }
  }
  line.qty += delta;
  if (line.qty <= 0){ removeFromCart(key); return; }
  saveCart();
  renderCartCount();
  renderCartDrawer();
}

function cartTotal(){
  return CART.reduce((sum, l) => { const p = findProduct(l.productId); return sum + (p ? p.price * l.qty : 0); }, 0);
}
function cartCountTotal(){ return CART.reduce((sum, l) => sum + l.qty, 0); }

function renderCartCount(){
  const el = document.querySelector(".cart-count");
  if (!el) return;
  const count = cartCountTotal();
  el.textContent = count;
  el.style.display = count > 0 ? "flex" : "none";
}

function renderCartDrawer(){
  const itemsEl = document.querySelector(".cart-items");
  const subtotalEl = document.querySelector(".cart-subtotal span:last-child");
  const totalEl = document.querySelector(".cart-total span:last-child");
  const checkoutBtn = document.querySelector(".cart-checkout-btn");
  if (!itemsEl) return;

  if (CART.length === 0){
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6L4 3H2"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
        Кошик порожній.<br>Додай щось з каталогу.
      </div>`;
  } else {
    itemsEl.innerHTML = CART.map(line => {
      const p = findProduct(line.productId);
      if (!p) return "";
      return `
        <div class="cart-line" data-key="${line.key}">
          <img src="${p.images[0]}" alt="${tr(p.title)}">
          <div class="cart-line-body">
            <div class="cart-line-top">
              <div>
                <div class="cart-line-title">${tr(p.title)}</div>
                <div class="cart-line-meta">${p.brand}${line.size && line.size !== "uni" ? " · " + line.size : ""}</div>
              </div>
              <div class="cart-line-price">${money(p.price * line.qty)}</div>
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; margin-top:10px;">
              <div class="qty-stepper">
                <button data-action="dec" aria-label="Менше">−</button>
                <span>${line.qty}</span>
                <button data-action="inc" aria-label="Більше">+</button>
              </div>
              <button class="cart-line-remove" data-action="remove">Видалити</button>
            </div>
          </div>
        </div>`;
    }).join("");
  }

  if (subtotalEl) subtotalEl.textContent = money(cartTotal());
  if (totalEl) totalEl.textContent = money(cartTotal());
  if (checkoutBtn) checkoutBtn.disabled = CART.length === 0;
}

function showToast(msg){
  let toast = document.querySelector(".toast");
  if (!toast){
    toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg><span></span>`;
    document.body.appendChild(toast);
  }
  toast.querySelector("span").textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// ---------- MODAL (quick view) ----------
let modalSelectedSize = null;

// ---------- modal image gallery (swipe + dots) ----------
let galleryIndex = 0;
let galleryImages = [];

function renderModalGallery(product){
  galleryImages = product.images && product.images.length ? product.images : [product.img];
  galleryIndex = 0;

  const backdrop = document.querySelector(".modal-backdrop");
  const media = backdrop.querySelector(".modal-media");
  const img = media.querySelector("img");
  img.src = galleryImages[0];
  img.alt = tr(product.title);

  let dotsWrap = media.querySelector(".gallery-dots");
  if (!dotsWrap){
    dotsWrap = document.createElement("div");
    dotsWrap.className = "gallery-dots";
    media.appendChild(dotsWrap);
  }
  if (galleryImages.length > 1){
    dotsWrap.innerHTML = galleryImages.map((_, i) =>
      `<span class="gdot ${i === 0 ? "active" : ""}" data-gdot="${i}"></span>`
    ).join("");
    dotsWrap.style.display = "flex";
  } else {
    dotsWrap.innerHTML = "";
    dotsWrap.style.display = "none";
  }

  let arrows = media.querySelector(".gallery-arrows");
  if (!arrows){
    arrows = document.createElement("div");
    arrows.className = "gallery-arrows";
    arrows.innerHTML = `
      <button class="gallery-prev" aria-label="Попереднє фото"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg></button>
      <button class="gallery-next" aria-label="Наступне фото"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></button>`;
    media.appendChild(arrows);
  }
  arrows.style.display = galleryImages.length > 1 ? "flex" : "none";
}

function setGalleryIndex(i){
  if (!galleryImages.length) return;
  galleryIndex = (i + galleryImages.length) % galleryImages.length;
  const media = document.querySelector(".modal-media");
  media.querySelector("img").src = galleryImages[galleryIndex];
  media.querySelectorAll(".gdot").forEach((d, idx) => d.classList.toggle("active", idx === galleryIndex));
}

function openModal(productId){
  const product = findProduct(productId);
  if (!product) return;
  const sizes = sizesOf(product);
  modalSelectedSize = sizes[0];

  const backdrop = document.querySelector(".modal-backdrop");
  if (!backdrop) return;

  renderModalGallery(product);
  backdrop.querySelector(".modal-brand").textContent = `${product.brand} · ${product.color || ""}`;
  backdrop.querySelector(".modal-title").textContent = tr(product.title);
  backdrop.querySelector(".modal-price").textContent = money(product.price);
  backdrop.querySelector(".modal-desc").textContent = tr(product.desc);
  const skuEl = backdrop.querySelector(".modal-sku");
  if (skuEl) skuEl.textContent = `${currentLang() === 'en' ? 'Article' : 'Артикул'}: ${product.sku}`;

  const sizeRow = backdrop.querySelector(".size-row");
  sizeRow.innerHTML = sizes.map((s, i) => {
    const label = s === "uni" ? "ONE SIZE" : s;
    const last = isLastUnit(product, s);
    return `<button data-size="${s}" class="${i === 0 ? "active" : ""}">${label}${last ? ' <span class="last-dot" title="Останній розмір"></span>' : ""}</button>`;
  }).join("");

  updateModalStockNote(product, modalSelectedSize);
  backdrop.querySelector(".modal-add-btn").dataset.productId = product.id;

  const reviewsEl = backdrop.querySelector(".review-list");
  if (reviewsEl){
    const reviews = reviewsOf(product.id);
    if (reviews.length === 0){
      reviewsEl.innerHTML = `<p style="color:var(--paper-dim); font-size:13px;">${t('no_reviews')}</p>`;
    } else {
      reviewsEl.innerHTML = reviews.map(r => `
        <div class="review-item">
          <div class="review-head">
            <strong>${r.name}</strong>
            <span class="stars">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</span>
          </div>
          <p>${r.text[currentLang()] || r.text.uk}</p>
        </div>
      `).join("");
    }
  }

  backdrop.classList.add("open");
  document.body.classList.add("lock");
}

function updateModalStockNote(product, size){
  const noteEl = document.querySelector(".modal-stock-note");
  const addBtn = document.querySelector(".modal-add-btn");
  if (!noteEl) return;
  const qty = stockOf(product, size);
  if (qty <= 0){
    noteEl.textContent = "Немає в наявності";
    noteEl.className = "modal-stock-note out";
    if (addBtn) addBtn.disabled = true;
  } else if (qty === 1){
    noteEl.textContent = "Залишився останній розмір";
    noteEl.className = "modal-stock-note last";
    if (addBtn) addBtn.disabled = false;
  } else {
    noteEl.textContent = `В наявності: ${qty} шт.`;
    noteEl.className = "modal-stock-note ok";
    if (addBtn) addBtn.disabled = false;
  }
}

function closeModal(){
  document.querySelector(".modal-backdrop")?.classList.remove("open");
  document.body.classList.remove("lock");
}

function openCart(){
  document.querySelector(".cart-backdrop")?.classList.add("open");
  document.querySelector(".cart-drawer")?.classList.add("open");
  document.body.classList.add("lock");
}
function closeCart(){
  document.querySelector(".cart-backdrop")?.classList.remove("open");
  document.querySelector(".cart-drawer")?.classList.remove("open");
  document.body.classList.remove("lock");
}

// ---------- card markup builder (shared by grid + slider) ----------
function productCardHTML(p, i){
  const total = totalStock(p);
  const sizes = sizesOf(p);
  const onlyOneSizeLeft = sizes.length === 1 && stockOf(p, sizes[0]) === 1;
  const badge = total === 0
    ? `<span class="tag tag-out">${t('out_of_stock')}</span>`
    : p.onSale
      ? `<span class="tag tag-sale">${currentLang() === 'en' ? 'Sale' : 'Розпродаж'}</span>`
      : onlyOneSizeLeft
        ? `<span class="tag tag-last">${t('last_size')}</span>`
        : "";

  const priceHTML = p.onSale
    ? `<span class="card-price sale"><span class="old">${money(p.oldPrice)}</span> ${money(p.price)}</span>`
    : `<span class="card-price">${money(p.price)}</span>`;

  const rating = avgRating(p.id);
  const ratingHTML = rating
    ? `<span class="card-rating">★ ${rating.toFixed(1)}</span>`
    : "";

  return `
    <div class="card reveal" data-brand="${p.brandKey}" data-category="${p.category}" data-product-id="${p.id}" data-price="${p.price}" style="--i:${i % 6}">
      <div class="card-media">
        <img src="${p.images[0]}" alt="${tr(p.title)}" loading="lazy">
        ${badge}
        <button class="wish-btn ${isWishlisted(p.id) ? 'active' : ''}" data-wish-btn data-product-id="${p.id}" aria-label="Додати в обране">
          <svg viewBox="0 0 24 24" fill="${isWishlisted(p.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
        </button>
        <button class="quickadd" data-action="quickadd" data-product-id="${p.id}" aria-label="Швидко додати в кошик">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6L4 3H2"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
        </button>
      </div>
      <div class="card-body">
        <span class="card-brand">${p.brand} · ${p.color || ""}</span>
        <span class="card-title">${tr(p.title)}</span>
        ${ratingHTML}
        <div class="card-meta">
          ${priceHTML}
          <span class="card-cta">${t('details_link')}</span>
        </div>
      </div>
    </div>`;
}

// ---------- RENDER: static grid (catalog / sale / wishlist pages) ----------
function renderProductGrid(){
  const grid = document.querySelector(".grid[data-products]");
  if (!grid) return;
  const mode = grid.dataset.mode || "all"; // all | sale | wishlist
  let list = PRODUCTS;
  if (mode === "sale") list = PRODUCTS.filter(p => p.onSale);
  if (mode === "wishlist") list = PRODUCTS.filter(p => isWishlisted(p.id));

  const limit = grid.dataset.limit ? parseInt(grid.dataset.limit, 10) : list.length;
  list = list.slice(0, limit);

  if (mode === "wishlist" && list.length === 0){
    grid.innerHTML = `<p style="color:var(--paper-dim); padding:40px 0;">${t('wishlist_empty')}</p>`;
    grid.style.display = "block";
    return;
  }
  grid.innerHTML = list.map((p, i) => productCardHTML(p, i)).join("");
}

// ---------- RENDER: horizontal slider (home page) ----------
function renderProductSlider(){
  const track = document.querySelector(".slider-track[data-products-slider]");
  if (!track) return;
  track.innerHTML = PRODUCTS.map((p, i) => productCardHTML(p, i)).join("");
}

// ---------- RENDER: size charts page ----------
// ---------- simple SVG silhouette icons per category ----------
const CATEGORY_ICONS = {
  tshirts: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M16 6 L24 10 L32 6 L42 14 L36 22 L32 18 L32 42 L16 42 L16 18 L12 22 L6 14 Z"/></svg>`,
  hoodies: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M16 8c0-3 3-5 8-5s8 2 8 5 M14 9 L6 16 L11 23 L15 19 L15 42 L33 42 L33 19 L37 23 L42 16 L34 9 C32 12 28 14 24 14 C20 14 16 12 14 9Z"/></svg>`,
  outerwear: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M18 7 L24 11 L30 7 L40 15 L35 23 L31 19 L31 42 L17 42 L17 19 L13 23 L8 15 Z M24 11 L24 42"/></svg>`,
  knitwear: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M17 7 L24 11 L31 7 L40 14 L35 21 L31 18 L31 42 L17 42 L17 18 L13 21 L8 14 Z" stroke-dasharray="2 2"/></svg>`,
  shorts: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 8 H38 V20 L34 40 L26 40 L24 22 L22 40 L14 40 L10 20 Z"/></svg>`,
  beachwear: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 12 H39 V22 L35 38 L27 38 L24 24 L21 38 L13 38 L9 22 Z M9 12 Q24 18 39 12"/></svg>`,
  caps: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 28 C8 16 16 9 24 9 C32 9 40 16 40 28 H8Z M4 28 H44 M24 9 V4"/></svg>`
};

function renderSizeCharts(){
  const container = document.querySelector("#size-charts-container");
  if (!container) return;
  const lang = currentLang();
  container.innerHTML = Object.entries(SIZE_CHARTS).map(([key, chart]) => `
    <div class="size-chart-card reveal">
      <div class="size-chart-head">
        <span class="size-chart-icon">${CATEGORY_ICONS[key] || ""}</span>
        <h3>${chart.title[lang]}</h3>
      </div>
      <table class="size-chart-table">
        <thead>
          <tr><th></th>${chart.cols.map(c => `<th>${c}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${chart.rows.map(row => `
            <tr><td>${row.label[lang]}</td>${row.values.map(v => `<td>${v}</td>`).join("")}</tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `).join("");
}
// ---------- RENDER: category pills ----------
function renderCategoryPills(container){
  if (!container) return;
  container.innerHTML = CATEGORIES.map((c, i) =>
    `<button class="${i === 0 ? "active" : ""}" data-filter-cat="${c.key}">${c.label[currentLang()]}</button>`
  ).join("");
}

// ---------- CHECKOUT ----------
function buildOrderMessage(form){
  const lines = CART.map(l => {
    const p = findProduct(l.productId);
    return `• ${tr(p.title)} (${p.brand}) — розмір ${l.size}, ${l.qty} шт. — ${money(p.price * l.qty)}`;
  }).join("\n");

  return (
    `🆕 Нове замовлення OBSID\n\n` +
    `Ім'я: ${form.name}\n` +
    `Телефон: ${form.phone}\n` +
    `Місто: ${form.city}\n` +
    `Спосіб доставки: ${form.delivery}\n` +
    `Відділення/адреса: ${form.np}\n` +
    (form.comment ? `Комент: ${form.comment}\n` : "") +
    `\nТовари:\n${lines}\n\n` +
    `Разом: ${money(cartTotal())}`
  );
}

async function sendOrderToTelegram(message){
  if (TELEGRAM_BOT_TOKEN.includes("ВСТАВЬ") || TELEGRAM_CHAT_ID.includes("ВСТАВЬ")){
    console.warn("Telegram не налаштований — заповни TELEGRAM_BOT_TOKEN і TELEGRAM_CHAT_ID у файлі main.js");
    return { ok: false, reason: "not_configured" };
  }
  try{
    const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: message })
    });
    const data = await res.json();
    return { ok: data.ok === true };
  } catch(e){
    return { ok: false, reason: "network" };
  }
}

function renderOrderSummary(){
  const el = document.querySelector(".order-summary-lines");
  if (!el) return;
  if (CART.length === 0){
    el.innerHTML = `<p style="color:var(--paper-dim); font-size:14px;">Кошик порожній.</p>`;
    return;
  }
  el.innerHTML = CART.map(l => {
    const p = findProduct(l.productId);
    return `<div class="order-line"><span>${tr(p.title)} · ${l.size} × ${l.qty}</span><strong>${money(p.price * l.qty)}</strong></div>`;
  }).join("") + `<div class="order-line" style="border-bottom:none; padding-top:14px;"><span>Разом</span><strong style="font-family:var(--display); font-size:16px;">${money(cartTotal())}</strong></div>`;
}

// ===========================================================
// INIT
// ===========================================================
document.addEventListener('DOMContentLoaded', () => {

  renderProductGrid();
  renderProductSlider();
  renderCategoryPills(document.querySelector(".filterbar[data-categories]"));
  renderSizeCharts();
  renderCartCount();
  renderCartDrawer();
  renderOrderSummary();
  renderWishlistCount();

  // language switcher
  applyTranslations();
  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    if (btn.dataset.langBtn === currentLang()) btn.classList.add('active');
    btn.addEventListener('click', () => setLang(btn.dataset.langBtn));
  });

  // cookie consent banner
  const COOKIE_CONSENT_KEY = "obsid_cookie_consent_v1";
  const cookieBanner = document.querySelector(".cookie-banner");
  if (cookieBanner && !localStorage.getItem(COOKIE_CONSENT_KEY)){
    setTimeout(() => cookieBanner.classList.add('show'), 600);
  }
  document.querySelector(".cookie-accept")?.addEventListener('click', () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "accepted");
    cookieBanner?.classList.remove('show');
  });
  document.querySelector(".cookie-decline")?.addEventListener('click', () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "declined");
    cookieBanner?.classList.remove('show');
  });

  // drop countdown timer
  const countdownEl = document.querySelector(".countdown-timer");
  if (countdownEl){
    // Дата наступного дропу — зміни на потрібну тобі дату.
    const target = new Date(countdownEl.dataset.target || "2026-07-15T00:00:00");
    function tick(){
      const now = new Date();
      let diff = Math.max(0, target - now);
      const d = Math.floor(diff / 86400000); diff -= d*86400000;
      const h = Math.floor(diff / 3600000); diff -= h*3600000;
      const m = Math.floor(diff / 60000); diff -= m*60000;
      const s = Math.floor(diff / 1000);
      const set = (cls, val) => { const el = countdownEl.querySelector(cls); if (el) el.textContent = String(val).padStart(2,'0'); };
      set('.cd-days', d); set('.cd-hours', h); set('.cd-mins', m); set('.cd-secs', s);
    }
    tick();
    setInterval(tick, 1000);
  }

  // mobile nav
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  if (burger && nav){
    burger.addEventListener('click', () => {
      nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', nav.classList.contains('open'));
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // catalog filters: brand + category + search + sort, combined
  let activeBrand = "all";
  let activeCat = "all";
  let searchQuery = "";
  let sortMode = "default";

  function applyFilters(){
    const grid = document.querySelector('.grid[data-products]');
    document.querySelectorAll('.card[data-product-id]').forEach(card => {
      const matchBrand = activeBrand === "all" || card.dataset.brand === activeBrand;
      const matchCat = activeCat === "all" || card.dataset.category === activeCat;
      const haystack = (card.querySelector('.card-title')?.textContent + " " +
                         card.querySelector('.card-brand')?.textContent).toLowerCase();
      const matchSearch = searchQuery === "" || haystack.includes(searchQuery);
      card.style.display = (matchBrand && matchCat && matchSearch) ? "" : "none";
    });
    applySort(grid);
  }

  function applySort(grid){
    if (!grid || sortMode === "default") return;
    const cards = Array.from(grid.querySelectorAll('.card[data-product-id]'));
    cards.sort((a, b) => {
      if (sortMode === "price-asc") return parseInt(a.dataset.price) - parseInt(b.dataset.price);
      if (sortMode === "price-desc") return parseInt(b.dataset.price) - parseInt(a.dataset.price);
      if (sortMode === "new") return 0; // PRODUCTS order already newest-aware; placeholder for future date field
      return 0;
    });
    cards.forEach(c => grid.appendChild(c));
  }

  document.querySelectorAll('.filterbar[data-brands] button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filterbar[data-brands] button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeBrand = btn.dataset.filter;
      applyFilters();
    });
  });

  document.body.addEventListener('click', (e) => {
    const catBtn = e.target.closest('[data-filter-cat]');
    if (catBtn){
      document.querySelectorAll('[data-filter-cat]').forEach(b => b.classList.remove('active'));
      catBtn.classList.add('active');
      activeCat = catBtn.dataset.filterCat;
      applyFilters();
    }
  });

  // search input
  const searchInput = document.querySelector('.search-input');
  if (searchInput){
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value.trim().toLowerCase();
      applyFilters();
    });
  }

  // sort select
  const sortSelect = document.querySelector('.sort-select');
  if (sortSelect){
    sortSelect.addEventListener('change', () => {
      sortMode = sortSelect.value;
      applyFilters();
    });
  }

  // single delegated click handler for all card interactions:
  // wishlist heart -> quick-add to cart -> open modal (in priority order, each stops here)
  document.body.addEventListener('click', (e) => {
    const wishBtn = e.target.closest('[data-wish-btn]');
    if (wishBtn){
      e.stopPropagation();
      toggleWishlist(wishBtn.dataset.productId);
      if (document.querySelector('.grid[data-products]')?.dataset.mode === 'wishlist'){
        renderProductGrid();
      }
      return;
    }

    const quickadd = e.target.closest('[data-action="quickadd"]');
    if (quickadd){
      e.stopPropagation();
      const product = findProduct(quickadd.dataset.productId);
      if (!product || totalStock(product) === 0){
        showToast("Цього товару немає в наявності");
        return;
      }
      addToCart(quickadd.dataset.productId, sizesOf(product)[0]);
      return;
    }

    const card = e.target.closest('.card[data-product-id]');
    if (card){
      openModal(card.dataset.productId);
      return;
    }
  });

  // modal close
  document.querySelector('.modal-close')?.addEventListener('click', closeModal);
  document.querySelector('.modal-backdrop')?.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-backdrop')) closeModal();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape'){ closeModal(); closeCart(); } });

  // gallery: dots + arrows (delegated, since they're created dynamically)
  document.querySelector('.modal-media')?.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-gdot]');
    if (dot){ setGalleryIndex(parseInt(dot.dataset.gdot, 10)); return; }
    if (e.target.closest('.gallery-next')){ setGalleryIndex(galleryIndex + 1); return; }
    if (e.target.closest('.gallery-prev')){ setGalleryIndex(galleryIndex - 1); return; }
  });

  // gallery: touch swipe
  (function(){
    const media = document.querySelector('.modal-media');
    if (!media) return;
    let startX = 0, startY = 0, dragging = false;
    media.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX; startY = e.touches[0].clientY; dragging = true;
    }, { passive: true });
    media.addEventListener('touchend', (e) => {
      if (!dragging) return;
      dragging = false;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)){
        setGalleryIndex(galleryIndex + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });
  })();

  // modal size select
  document.querySelector('.size-row')?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-size]');
    if (!btn) return;
    document.querySelectorAll('.size-row button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    modalSelectedSize = btn.dataset.size;
    const productId = document.querySelector('.modal-add-btn').dataset.productId;
    const product = findProduct(productId);
    if (product) updateModalStockNote(product, modalSelectedSize);
  });

  // modal add to cart
  document.querySelector('.modal-add-btn')?.addEventListener('click', (e) => {
    addToCart(e.target.dataset.productId, modalSelectedSize);
    closeModal();
    openCart();
  });

  // cart open/close
  document.querySelector('.cart-trigger')?.addEventListener('click', openCart);
  document.querySelector('.cart-close')?.addEventListener('click', closeCart);
  document.querySelector('.cart-backdrop')?.addEventListener('click', closeCart);

  // cart line actions
  document.querySelector('.cart-items')?.addEventListener('click', (e) => {
    const line = e.target.closest('.cart-line');
    if (!line) return;
    const key = line.dataset.key;
    if (e.target.closest('[data-action="inc"]')) changeQty(key, 1);
    if (e.target.closest('[data-action="dec"]')) changeQty(key, -1);
    if (e.target.closest('[data-action="remove"]')) removeFromCart(key);
  });

  // slider arrows
  document.querySelectorAll('.slider-arrow').forEach(btn => {
    btn.addEventListener('click', () => {
      const track = document.querySelector('.slider-track');
      if (!track) return;
      const card = track.querySelector('.card');
      const step = card ? card.getBoundingClientRect().width + 16 : 300;
      track.scrollBy({ left: btn.classList.contains('next') ? step : -step, behavior: 'smooth' });
    });
  });

  // checkout form
  // contact message form (contacts page)
  const messageForm = document.querySelector('.message-form');
  if (messageForm){
    messageForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = messageForm.querySelector('[name="name"]').value.trim();
      const contact = messageForm.querySelector('[name="contact"]').value.trim();
      const msg = messageForm.querySelector('[name="message"]').value.trim();
      const statusEl = messageForm.querySelector('.message-status');
      if (!name || !contact || !msg){
        statusEl.textContent = t('msg_fields_required');
        statusEl.className = 'checkout-status message-status err show';
        return;
      }
      const submitBtn = messageForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = t('msg_sending');

      const text = `✉️ Нове повідомлення з сайту OBSID\n\nІм'я: ${name}\nКонтакт: ${contact}\n\n${msg}`;
      const result = await sendOrderToTelegram(text);

      if (result.ok){
        statusEl.textContent = t('msg_sent_ok');
        statusEl.className = 'checkout-status message-status ok show';
        messageForm.reset();
      } else {
        statusEl.textContent = t('msg_sent_failed');
        statusEl.className = 'checkout-status message-status err show';
      }
      submitBtn.disabled = false;
      submitBtn.textContent = t('msg_send_message');
    });
  }

  const checkoutForm = document.querySelector('.checkout-form');
  if (checkoutForm){
    checkoutForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (CART.length === 0){
        showStatus('err', t('msg_cart_empty_err'));
        return;
      }
      const deliveryEl = checkoutForm.querySelector('[name="delivery"]:checked');
      const form = {
        name: checkoutForm.querySelector('[name="name"]').value.trim(),
        phone: checkoutForm.querySelector('[name="phone"]').value.trim(),
        city: checkoutForm.querySelector('[name="city"]').value.trim(),
        np: checkoutForm.querySelector('[name="np"]').value.trim(),
        delivery: deliveryEl ? deliveryEl.value : "Нова Пошта",
        comment: checkoutForm.querySelector('[name="comment"]').value.trim()
      };
      if (!form.name || !form.phone || !form.city || !form.np){
        showStatus('err', t('msg_fill_required'));
        return;
      }
      const phoneDigits = form.phone.replace(/[^\d+]/g, "");
      const phoneOk = /^(\+?380\d{9}|0\d{9})$/.test(phoneDigits);
      if (!phoneOk){
        showStatus('err', t('msg_phone_invalid'));
        return;
      }
      const submitBtn = checkoutForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = t('msg_sending');

      const message = buildOrderMessage(form);
      const result = await sendOrderToTelegram(message);

      if (result.ok){
        showStatus('ok', t('msg_order_sent'));
        CART = [];
        saveCart();
        renderCartCount(); renderCartDrawer(); renderOrderSummary();
        checkoutForm.reset();
      } else if (result.reason === 'not_configured'){
        showStatus('err', t('msg_telegram_not_set'));
      } else {
        showStatus('err', t('msg_order_failed'));
      }
      submitBtn.disabled = false;
      submitBtn.textContent = t('msg_confirm_order');
    });
  }

  function showStatus(type, msg){
    const el = document.querySelector('.checkout-status');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('ok', 'err');
    el.classList.add(type, 'show');
  }

  // scroll reveal + hero parallax
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el, i) => { el.style.setProperty('--i', i % 6); io.observe(el); });
    setTimeout(() => { document.querySelectorAll('.grid .reveal, .slider-track .reveal').forEach(el => io.observe(el)); }, 50);

    const heroMedia = document.querySelector('.hero-media img');
    if (heroMedia){
      window.addEventListener('scroll', () => {
        const y = Math.min(window.scrollY * 0.06, 30);
        heroMedia.style.transform = `translateY(${y}px) scale(1.04)`;
      }, { passive: true });
    }
    const heroBlock = document.querySelector('.hero-media');
    if (heroBlock){
      heroBlock.addEventListener('mousemove', (e) => {
        const r = heroBlock.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        heroBlock.style.transform = `rotate3d(${-py*1.2}, ${px*1.2}, 0, 4deg)`;
      });
      heroBlock.addEventListener('mouseleave', () => { heroBlock.style.transform = ''; });
    }
  }
});
