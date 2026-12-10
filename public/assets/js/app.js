const fallbackProducts = [
  {
    id: 1, slug: 'janome-5600', name: 'چرخ خیاطی ژانومه مدل ۵۶۰۰', model: '5600', brand: 'ژانومه',
    category: 'چرخ خیاطی خانگی', category_slug: 'home', image: '/assets/images/janome-5600.jpg',
    price: 14000000, compare_at_price: null, stock: 4, badge: 'انتخاب محبوب', featured: 1,
    summary: 'یک انتخاب خوش‌ساخت برای شروع و ادامه خیاطی در خانه؛ مشخصات فنی کامل را پیش از خرید با کارشناس بررسی کنید.',
    specs: { 'نوع دستگاه': 'خانگی', 'برند': 'ژانومه', 'مدل': '5600', 'تعداد طرح دوخت': 'ثبت نشده', 'سرعت دوخت': 'ثبت نشده', 'اقلام داخل جعبه': 'برای استعلام' }
  },
  {
    id: 2, slug: 'janome-6000', name: 'چرخ خیاطی ژانومه مدل ۶۰۰۰', model: '6000', brand: 'ژانومه',
    category: 'چرخ خیاطی خانگی', category_slug: 'home', image: '/assets/images/janome-6000.jpg',
    price: 18000000, compare_at_price: null, stock: 3, badge: 'خانگی', featured: 1,
    summary: 'مدل خانگی ژانومه برای استفاده روزمره؛ پیش از سفارش، موجودی و اقلام همراه را استعلام کنید.',
    specs: { 'نوع دستگاه': 'خانگی', 'برند': 'ژانومه', 'مدل': '6000', 'تعداد طرح دوخت': 'ثبت نشده', 'سرعت دوخت': 'ثبت نشده', 'اقلام داخل جعبه': 'برای استعلام' }
  },
  {
    id: 3, slug: 'janome-7000', name: 'چرخ خیاطی ژانومه مدل ۷۰۰۰', model: '7000', brand: 'ژانومه',
    category: 'چرخ خیاطی خانگی', category_slug: 'home', image: '/assets/images/janome-7000.jpg',
    price: 22000000, compare_at_price: null, stock: 2, badge: 'خانگی', featured: 1,
    summary: 'برای مقایسه راحت‌تر، مدل و نیاز کاری خود را با مشخصات تأییدشده فروشگاه تطبیق دهید.',
    specs: { 'نوع دستگاه': 'خانگی', 'برند': 'ژانومه', 'مدل': '7000', 'تعداد طرح دوخت': 'ثبت نشده', 'سرعت دوخت': 'ثبت نشده', 'اقلام داخل جعبه': 'برای استعلام' }
  },
  {
    id: 4, slug: 'janome-625', name: 'چرخ خیاطی ژانومه مدل ۶۲۵', model: '625', brand: 'ژانومه',
    category: 'چرخ خیاطی خانگی', category_slug: 'home', image: '/assets/images/janome-625.jpg',
    price: 13000000, compare_at_price: null, stock: 5, badge: 'خانگی', featured: 1,
    summary: 'مدل خانگی ژانومه؛ برای اطمینان از تناسب دستگاه با پارچه و نوع استفاده، مشاوره بگیرید.',
    specs: { 'نوع دستگاه': 'خانگی', 'برند': 'ژانومه', 'مدل': '625', 'تعداد طرح دوخت': 'ثبت نشده', 'سرعت دوخت': 'ثبت نشده', 'اقلام داخل جعبه': 'برای استعلام' }
  },
  {
    id: 5, slug: 'janome-802', name: 'چرخ خیاطی ژانومه مدل ۸۰۲', model: '802', brand: 'ژانومه',
    category: 'چرخ خیاطی خانگی', category_slug: 'home', image: '/assets/images/janome-802.jpg',
    price: 26000000, compare_at_price: null, stock: 2, badge: 'خانگی', featured: 0,
    summary: 'مدل خانگی ژانومه؛ قیمت و موجودی نمونه هستند و قبل از ثبت سفارش باید تأیید شوند.',
    specs: { 'نوع دستگاه': 'خانگی', 'برند': 'ژانومه', 'مدل': '802', 'تعداد طرح دوخت': 'ثبت نشده', 'سرعت دوخت': 'ثبت نشده', 'اقلام داخل جعبه': 'برای استعلام' }
  },
  {
    id: 6, slug: 'jack-a5e', name: 'چرخ راسته‌دوز جک مدل A5E', model: 'A5E', brand: 'جک',
    category: 'چرخ خیاطی صنعتی', category_slug: 'industrial', image: '/assets/images/jack-a5e.png',
    price: 0, compare_at_price: null, stock: null, badge: 'صنعتی', featured: 1,
    summary: 'چرخ صنعتی راسته‌دوز؛ برای دریافت قیمت روز و تطبیق با حجم تولید، با کارشناس فروش هماهنگ کنید.',
    specs: { 'نوع دستگاه': 'صنعتی / راسته‌دوز', 'برند': 'جک', 'مدل': 'A5E', 'نوع موتور': 'برای استعلام', 'سرعت دوخت': 'برای استعلام', 'اقلام همراه': 'برای استعلام' }
  },
  {
    id: 7, slug: 'jack-c5s', name: 'چرخ سردوز جک مدل C5S', model: 'C5S', brand: 'جک',
    category: 'چرخ سردوز', category_slug: 'overlock', image: '/assets/images/jack-c5s.png',
    price: 0, compare_at_price: null, stock: null, badge: 'سردوز', featured: 0,
    summary: 'برای بررسی نوع سردوز و سازگاری دستگاه با خط تولید یا پارچه مورد استفاده، راهنمایی بگیرید.',
    specs: { 'نوع دستگاه': 'سردوز صنعتی', 'برند': 'جک', 'مدل': 'C5S', 'تعداد نخ': 'برای استعلام', 'نوع موتور': 'برای استعلام', 'اقلام همراه': 'برای استعلام' }
  },
  {
    id: 8, slug: 'maqi-x5s', name: 'چرخ سردوز مگی مدل X5S', model: 'X5S', brand: 'مگی',
    category: 'چرخ سردوز', category_slug: 'overlock', image: '/assets/images/maqi-x5s.jpg',
    price: 0, compare_at_price: null, stock: null, badge: 'سردوز', featured: 0,
    summary: 'مدل سردوز مگی؛ اطلاعات قیمت و موجودی را پیش از خرید از فروشگاه دریافت کنید.',
    specs: { 'نوع دستگاه': 'سردوز', 'برند': 'مگی', 'مدل': 'X5S', 'تعداد نخ': 'برای استعلام', 'نوع موتور': 'برای استعلام', 'اقلام همراه': 'برای استعلام' }
  },
  {
    id: 9, slug: 'organ-needle-14', name: 'سوزن ارگان سایز ۱۴ (بسته ۵ عددی)', model: 'Organ 14', brand: 'ارگان',
    category: 'قطعات و لوازم جانبی', category_slug: 'accessories', image: '/assets/images/needle-organ-14.png',
    price: 140000, compare_at_price: null, stock: 12, badge: 'لوازم جانبی', featured: 1,
    summary: 'قطعه مصرفی؛ پیش از سفارش، سایز سوزن و سازگاری آن با مدل دستگاه خود را تطبیق دهید.',
    specs: { 'دسته‌بندی': 'سوزن چرخ خیاطی', 'برند': 'Organ', 'سایز': '14', 'تعداد در بسته': '5 عدد', 'سازگاری': 'با پشتیبانی بررسی شود' }
  },
  {
    id: 10, slug: 'sewing-machine-oil', name: 'روغن چرخ خیاطی کوشا', model: 'Kousha', brand: 'کوشا',
    category: 'قطعات و لوازم جانبی', category_slug: 'accessories', image: '/assets/images/sewing-oil.png',
    price: 80000, compare_at_price: null, stock: 8, badge: 'نگهداری', featured: 0,
    summary: 'برای انتخاب روغن و روش نگهداری مناسب، دفترچه دستگاه و توصیه سازنده را بررسی کنید.',
    specs: { 'دسته‌بندی': 'روغن نگهداری', 'برند': 'کوشا', 'سازگاری': 'بر اساس دفترچه دستگاه' }
  }
];

const categoryData = [
  { slug: 'home', title: 'چرخ خانگی', note: 'برای خانه و مزون', image: '/assets/images/janome-5600.jpg', count: 'مدل‌های منتخب' },
  { slug: 'industrial', title: 'چرخ صنعتی', note: 'برای کارگاه و تولید', image: '/assets/images/jack-a5e.png', count: 'راسته‌دوز و بیشتر' },
  { slug: 'overlock', title: 'سردوز', note: 'لبه‌دوزی تمیز', image: '/assets/images/jack-c5s.png', count: 'جک و مگی' },
  { slug: 'coverstitch', title: 'میان‌دوز', note: 'برای دوخت تخصصی', icon: 'tools', count: 'مشاوره انتخاب' },
  { slug: 'embroidery', title: 'گلدوزی', note: 'طرح و نقش پارچه', icon: 'sparkles', count: 'راهنمای خرید' },
  { slug: 'accessories', title: 'قطعات و لوازم', note: 'سازگار با دستگاه شما', image: '/assets/images/scissors.jpg', count: 'قطعات مصرفی' }
];

const navLinks = [
  ['خانه', 'home'], ['فروشگاه چرخ خیاطی', 'shop'], ['قطعات و لوازم', 'parts'],
  ['مقایسه محصولات', 'compare'], ['خدمات و تعمیرات', 'service'], ['مجله آموزشی', 'guides'], ['درباره ما', 'about']
];

let products = [...fallbackProducts];
let activeDetailQty = 1;

const readArray = (key) => {
  try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value : []; }
  catch { return []; }
};
const readCart = () => {
  try { const value = JSON.parse(localStorage.getItem('qj_cart') || '{}'); return value && typeof value === 'object' ? value : {}; }
  catch { return {}; }
};
let cart = readCart();
let wishlist = readArray('qj_wishlist');
let compared = readArray('qj_compare');

const icon = (name, extra = '') => `<svg class="icon ${extra}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
const esc = (value = '') => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const faNum = (value) => new Intl.NumberFormat('fa-IR').format(Number(value || 0));
const money = (value) => Number(value) > 0 ? `${faNum(value)} <small>تومان</small>` : '<span class="price-ask">استعلام قیمت</span>';
const imageUrl = (product) => {
  const source = String(product?.image || '');
  const cleaned = source.replace(/^\//, '');
  return /^assets\/images\/[a-z0-9._/-]+$/i.test(cleaned) ? `/${cleaned}` : '/assets/images/janome-5600.jpg';
};
const bySlug = (slug) => products.find((product) => String(product.slug) === String(slug) || String(product.id) === String(slug));
const routeUrl = (page, params = {}) => {
  const query = new URLSearchParams({ page, ...Object.fromEntries(Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== '')) });
  return `/?${query.toString()}`;
};

function header() {
  const current = new URLSearchParams(location.search).get('page') || 'home';
  return `
    <div class="notice-bar"><div class="container notice-inner">
      <span class="notice-message">${icon('sparkles')} انتخاب آگاهانه، شروع یک دوخت بهتر</span>
      <span class="notice-side">برای انتخاب مدل مناسب، از راهنمایی تخصصی ما استفاده کنید</span>
    </div></div>
    <header class="site-header">
      <div class="container header-main">
        <button class="icon-action menu-toggle" type="button" data-action="toggle-menu" aria-label="باز کردن منو" aria-expanded="false">${icon('menu')}</button>
        <a class="brand" href="/?page=home" data-link aria-label="صفحه اصلی قصر ژانومه">
          <img class="brand-mark" src="/assets/images/qasre-janome-logo.png" alt="" />
          <span class="brand-name"><strong>قصر ژانومه</strong><small>دنیای دوخت و خلاقیت</small></span>
        </a>
        <form class="search-form header-search-cell" data-search-form role="search">
          ${icon('search')}<input name="q" type="search" value="${esc(new URLSearchParams(location.search).get('q') || '')}" placeholder="نام، برند یا مدل دستگاه را جست‌وجو کنید" aria-label="جست‌وجوی محصولات" />
          <span class="search-key">جست‌وجو</span>
        </form>
        <div class="header-actions">
          <a class="icon-action header-user" href="${routeUrl('account')}" data-link aria-label="حساب کاربری">${icon('user')}</a>
          <a class="icon-action header-wishlist ${current === 'wishlist' ? 'is-active' : ''}" href="${routeUrl('wishlist')}" data-link aria-label="علاقه‌مندی‌ها">${icon('heart')}<span class="action-count wishlist-count">۰</span></a>
          <a class="icon-action header-compare ${current === 'compare' ? 'is-active' : ''}" href="${routeUrl('compare')}" data-link aria-label="مقایسه محصولات">${icon('compare')}<span class="action-count compare-count">۰</span></a>
          <span class="header-divider"></span>
          <a class="icon-action" href="${routeUrl('cart')}" data-link aria-label="سبد خرید">${icon('bag')}<span class="action-count cart-count">۰</span></a>
        </div>
      </div>
      <div class="nav-wrap"><nav class="container main-nav" aria-label="منوی اصلی">${navLinks.map(([label, page]) => `<a class="nav-link ${current === page ? 'is-active' : ''}" href="${routeUrl(page)}" data-link>${esc(label)}</a>`).join('')}</nav></div>
      <div class="mobile-panel" id="mobile-panel">
        <form class="search-form mobile-search" data-search-form role="search">${icon('search')}<input name="q" type="search" value="${esc(new URLSearchParams(location.search).get('q') || '')}" placeholder="جست‌وجو در محصولات" aria-label="جست‌وجوی محصولات" /></form>
        <nav class="mobile-links" aria-label="منوی موبایل">${navLinks.map(([label, page]) => `<a href="${routeUrl(page)}" data-link>${esc(label)}</a>`).join('')}<a href="${routeUrl('account')}" data-link>حساب کاربری</a><a href="${routeUrl('wishlist')}" data-link>علاقه‌مندی‌ها</a></nav>
      </div>
    </header>`;
}

function footer() {
  return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <a class="footer-brand" href="/?page=home" data-link><img src="/assets/images/qasre-janome-logo.png" alt="" /><strong>قصر ژانومه</strong></a>
          <p class="footer-about">فروشگاهی تخصصی برای انتخاب چرخ خیاطی، قطعات و لوازم جانبی؛ همراه با راهنمای خرید و مسیر روشن برای درخواست خدمات.</p>
          <div class="footer-social"><a href="${routeUrl('about')}" data-link aria-label="درباره ما">${icon('instagram')}</a><a href="${routeUrl('service')}" data-link aria-label="پشتیبانی">${icon('phone')}</a></div>
        </div>
        <div class="footer-column"><h3>دسترسی سریع</h3><div class="footer-links"><a href="${routeUrl('shop')}" data-link>فروشگاه چرخ خیاطی</a><a href="${routeUrl('parts')}" data-link>قطعات و لوازم</a><a href="${routeUrl('compare')}" data-link>مقایسه محصولات</a><a href="${routeUrl('guides')}" data-link>مجله و راهنما</a></div></div>
        <div class="footer-column"><h3>خدمات مشتریان</h3><div class="footer-links"><a href="${routeUrl('service')}" data-link>درخواست تعمیر و سرویس</a><a href="${routeUrl('tracking')}" data-link>پیگیری سفارش</a><a href="${routeUrl('account')}" data-link>حساب کاربری</a><a href="${routeUrl('about')}" data-link>درباره و تماس با ما</a><a href="${routeUrl('policies')}" data-link>قوانین و حریم خصوصی</a></div></div>
        <div class="footer-column"><h3>پاسخ‌گوی شما هستیم</h3><div class="footer-contact"><span>${icon('clock')} ساعت پاسخ‌گویی و راه‌های تماس را از صفحه تماس با ما ببینید.</span><a href="${routeUrl('service')}" data-link>${icon('tools')} پیگیری درخواست خدمات</a><span>${icon('pin')} نشانی و محدوده خدمات پس از تأیید فروشگاه درج می‌شود.</span></div></div>
      </div>
      <div class="container footer-bottom"><span>© قصر ژانومه — تمامی حقوق محفوظ است.</span><span class="footer-legal">قیمت‌ها و موجودی این نسخه نمونه‌اند؛ پیش از انتشار، اطلاعات واقعی فروشگاه و شرایط ضمانت و ارسال را جایگزین کنید.</span></div>
    </footer>`;
}

function pageIntro(title, description, crumbs = []) {
  const heading = title || description ? `<div class="page-title-row"><div>${title ? `<h1>${esc(title)}</h1>` : ''}${description ? `<p>${esc(description)}</p>` : ''}</div></div>` : '';
  return `<section class="page-intro"><div class="container"><div class="breadcrumbs"><a href="/?page=home" data-link>خانه</a>${crumbs.map((crumb) => `${icon('chevron-left')}<span>${esc(crumb)}</span>`).join('')}</div>${heading}</div></section>`;
}

function productCard(product) {
  const outOfStock = product.stock != null && Number(product.stock) === 0;
  const wishActive = wishlist.includes(String(product.slug));
  const compareActive = compared.includes(String(product.slug));
  const label = product.badge || product.category || 'محصول منتخب';
  return `<article class="product-card">
    <div class="product-image-wrap">
      ${label ? `<span class="product-label ${product.category_slug === 'accessories' ? 'product-label--sage' : ''}">${esc(label)}</span>` : ''}
      <div class="product-actions">
        <button class="icon-action ${wishActive ? 'is-active' : ''}" type="button" data-action="wishlist" data-id="${esc(product.slug)}" aria-label="افزودن به علاقه‌مندی" aria-pressed="${wishActive}">${icon('heart')}</button>
        <button class="icon-action ${compareActive ? 'is-active' : ''}" type="button" data-action="compare" data-id="${esc(product.slug)}" aria-label="افزودن به مقایسه" aria-pressed="${compareActive}">${icon('compare')}</button>
      </div>
      <a href="${routeUrl('product', { id: product.slug })}" data-link aria-label="مشاهده ${esc(product.name)}"><img src="${imageUrl(product)}" alt="${esc(product.name)}" loading="lazy" /></a>
    </div>
    <div class="product-body">
      <span class="product-brand">${esc(product.brand || 'قصر ژانومه')} <span aria-hidden="true">·</span> ${esc(product.category || '')}</span>
      <a class="product-title" href="${routeUrl('product', { id: product.slug })}" data-link>${esc(product.name)}</a>
      <div class="product-meta"><span>مدل: ${esc(product.model || '—')}</span><span class="stock-note ${outOfStock ? 'is-out' : ''}">${outOfStock ? 'ناموجود' : product.stock == null ? 'استعلام موجودی' : 'موجود'}</span></div>
      <div class="product-bottom"><div class="price-wrap">${Number(product.compare_at_price) > Number(product.price) ? `<span class="price-old">${faNum(product.compare_at_price)} تومان</span>` : '<span class="price-old">&nbsp;</span>'}<span class="price-current">${money(product.price)}</span></div>
        ${outOfStock || Number(product.price) <= 0 ? `<button class="add-mini" type="button" data-action="notify" data-id="${esc(product.slug)}" aria-label="استعلام قیمت یا موجودی">${icon('mail')}</button>` : `<button class="add-mini" type="button" data-action="add-cart" data-id="${esc(product.slug)}" aria-label="افزودن به سبد خرید">${icon('bag')}</button>`}
      </div>
    </div>
  </article>`;
}

function categoryCard(category, index) {
  const visual = category.image ? `<img src="${esc(category.image)}" alt="" loading="lazy" />` : icon(category.icon || 'tools');
  const page = category.slug === 'accessories' ? 'parts' : 'shop';
  return `<a class="category-card" href="${routeUrl(page, { category: category.slug })}" data-link><span class="category-number">۰${faNum(index + 1)}</span><span class="category-art">${visual}</span><strong>${esc(category.title)}</strong><small>${esc(category.note)}</small></a>`;
}

function homeView() {
  const featured = products.filter((product) => Number(product.featured) === 1).slice(0, 4);
  const shown = featured.length ? featured : products.slice(0, 4);
  return `
    <section class="hero-wrap"><div class="container"><div class="hero">
      <div class="hero-copy"><span class="hero-kicker">${icon('sparkles')} راهنمای انتخاب متناسب با نیاز شما</span>
        <h1>برای دوختی ماندگار،<br /><em>درست انتخاب کنید.</em></h1>
        <p>از چرخ خانگی تا دستگاه صنعتی؛ مدل‌ها را با خیال راحت بررسی کنید، مشخصات را مقایسه کنید و برای انتخاب نهایی از ما راهنمایی بگیرید.</p>
        <div class="hero-actions"><a class="btn btn-primary" href="${routeUrl('shop')}" data-link>دیدن محصولات ${icon('arrow-left')}</a><a class="btn btn-secondary" href="${routeUrl('service')}" data-link>مشاوره و راهنمایی</a></div>
        <div class="hero-note">${icon('check')} مشخصات نامعلوم را حدس نمی‌زنیم؛ قبل از سفارش استعلام بگیرید.</div>
      </div>
      <div class="hero-visual"><span class="hero-orbit"></span><span class="hero-dot"></span><img class="hero-machine" src="/assets/images/janome-5600.jpg" alt="چرخ خیاطی ژانومه" />
        <span class="hero-sticker hero-sticker--top">${icon('shield')} مشاوره پیش از خرید</span><span class="hero-sticker hero-sticker--bottom">${icon('tools')} مسیر خدمات و تعمیر</span>
      </div>
    </div></div></section>
    <section class="section"><div class="container">
      <div class="section-heading"><div><span class="eyebrow">از کجا شروع کنیم؟</span><h2>دسته‌بندی را بر اساس کارتان انتخاب کنید</h2><p>برای خانه، کارگاه یا نگهداری دستگاه؛ مسیر مناسب را پیدا کنید.</p></div><a class="text-link" href="${routeUrl('shop')}" data-link>مشاهده فروشگاه ${icon('arrow-left')}</a></div>
      <div class="category-grid">${categoryData.map(categoryCard).join('')}</div>
    </div></section>
    <section class="section section--soft"><div class="container">
      <div class="section-heading"><div><span class="eyebrow">محصولات فروشگاه</span><h2>پیشنهادهایی برای شروع بررسی</h2><p>قیمت و موجودی نمونه است؛ اطلاعات نهایی هنگام راه‌اندازی ثبت می‌شود.</p></div><a class="text-link" href="${routeUrl('shop')}" data-link>دیدن همه محصولات ${icon('arrow-left')}</a></div>
      <div class="product-grid">${shown.map(productCard).join('')}</div>
    </div></section>
    <section class="section"><div class="container"><div class="guide-strip"><div class="guide-copy"><span class="eyebrow">انتخاب بدون سردرگمی</span><h2>قبل از انتخاب مدل، از نیاز واقعی‌تان شروع کنید.</h2><p>نوع پارچه، حجم دوخت و فضای کار را مشخص کنید. بعد، دستگاه‌های متناسب را کنار هم بگذارید و تفاوت‌ها را بسنجید.</p><a class="btn btn-primary" href="${routeUrl('guides')}" data-link>راهنمای خرید را بخوانید ${icon('arrow-left')}</a></div><div class="guide-visual"><img src="/assets/images/jack-a5e.png" alt="چرخ خیاطی صنعتی" loading="lazy" /><span class="guide-quote">برای استفاده خانگی یا تولیدی؟<br />پاسخ این سؤال، انتخاب را ساده‌تر می‌کند.</span></div></div></div></section>
    <section class="section section--soft"><div class="container">
      <div class="section-heading"><div><span class="eyebrow">خرید با اطمینان</span><h2>اطلاعات روشن، انتخاب بهتر</h2><p>پیش از سفارش، جزئیات کالا و شرایط واقعی فروشگاه را بررسی کنید.</p></div></div>
      <div class="benefits-grid">
        <div class="benefit"><span class="benefit-icon">${icon('question')}</span><span><strong>راهنمایی انتخاب</strong><small>برای پیدا کردن مدل مناسب کار شما</small></span></div>
        <div class="benefit"><span class="benefit-icon">${icon('shield')}</span><span><strong>شرایط شفاف</strong><small>اطلاعات ضمانت و ارسال کنار هر کالا</small></span></div>
        <div class="benefit"><span class="benefit-icon">${icon('tools')}</span><span><strong>خدمات دستگاه</strong><small>مسیر ثبت درخواست تعمیر و سرویس</small></span></div>
        <div class="benefit"><span class="benefit-icon">${icon('refresh')}</span><span><strong>قطعه سازگار</strong><small>سازگاری را پیش از خرید بررسی کنید</small></span></div>
      </div>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-heading"><div><span class="eyebrow">مجله و راهنما</span><h2>دانسته‌های کوچک، دوخت بهتر</h2><p>چند موضوع کاربردی برای انتخاب و نگهداری دستگاه.</p></div><a class="text-link" href="${routeUrl('guides')}" data-link>رفتن به مجله ${icon('arrow-left')}</a></div>
      <div class="story-grid">${storyCards()}</div>
    </div></section>
    <section class="section section--soft"><div class="container"><div class="section-heading"><div><span class="eyebrow">پاسخ کوتاه</span><h2>پیش از خرید این‌ها را بدانید</h2></div><a class="text-link" href="${routeUrl('about')}" data-link>پرسش‌های بیشتر ${icon('arrow-left')}</a></div><div class="benefits-grid">
      <div class="benefit"><span class="benefit-icon">${icon('book')}</span><span><strong>چطور مدل مناسبم را پیدا کنم؟</strong><small>نوع استفاده و پارچه را مشخص کنید؛ سپس دستگاه‌ها را مقایسه کنید.</small></span></div>
      <div class="benefit"><span class="benefit-icon">${icon('box')}</span><span><strong>قطعه با دستگاه من سازگار است؟</strong><small>مدل دقیق چرخ را برای بررسی به پشتیبانی اعلام کنید.</small></span></div>
      <div class="benefit"><span class="benefit-icon">${icon('tools')}</span><span><strong>چطور درخواست تعمیر بدهم؟</strong><small>فرم خدمات را تکمیل کنید تا درخواست شما بررسی شود.</small></span></div>
      <div class="benefit"><span class="benefit-icon">${icon('phone')}</span><span><strong>قیمت و موجودی چطور تأیید می‌شود؟</strong><small>پیش از پرداخت، قیمت و موجودی نهایی باید بررسی شود.</small></span></div>
    </div></div></section>`;
}

function storyCards() {
  const stories = [
    { title: 'برای خرید اولین چرخ خیاطی از کجا شروع کنیم؟', tag: 'راهنمای خرید', text: 'نوع دوخت، بودجه و فضای کار؛ سه پرسش ساده که انتخاب را روشن‌تر می‌کنند.', image: '/assets/images/janome-6000.jpg', time: '۶ دقیقه مطالعه' },
    { title: 'چرخ خانگی یا صنعتی؛ چه تفاوتی دارند؟', tag: 'انتخاب دستگاه', text: 'کاربرد و حجم دوخت، نقش مهمی در انتخاب کلاس دستگاه دارد.', image: '/assets/images/jack-a5e.png', time: '۵ دقیقه مطالعه' },
    { title: 'سازگاری قطعات را چطور بررسی کنیم؟', tag: 'نگهداری', text: 'نام مدل و کد قطعه را قبل از ثبت سفارش کنار هم قرار دهید.', image: '/assets/images/needle-organ-14.png', time: '۴ دقیقه مطالعه' }
  ];
  return stories.map((story, index) => `<article class="story-card"><div class="story-image"><img src="${story.image}" alt="${esc(story.title)}" loading="lazy" /></div><div class="story-content"><span class="story-tag">${story.tag}</span><h3>${story.title}</h3><p>${story.text}</p><div class="story-meta"><span>${story.time}</span><a class="text-link" href="${routeUrl('guides', { article: index + 1 })}" data-link>مطالعه ${icon('arrow-left')}</a></div></div></article>`).join('');
}

function shopView(partsOnly = false) {
  const query = new URLSearchParams(location.search);
  const selectedCategory = partsOnly ? 'accessories' : (query.get('category') || '');
  const search = query.get('q') || '';
  const title = partsOnly ? 'قطعات و لوازم جانبی' : 'فروشگاه چرخ خیاطی';
  const description = partsOnly ? 'قطعات مصرفی و لوازم را بر اساس مدل دستگاه خود بررسی کنید؛ سازگاری نامشخص را پیش از سفارش استعلام بگیرید.' : 'مدل‌ها را بر اساس دسته و برند بررسی کنید، سپس برای مشخصات دقیق و موجودی روز با فروشگاه هماهنگ شوید.';
  const brands = [...new Set(products.map((product) => product.brand).filter(Boolean))];
  const categoryOptions = categoryData.filter((category) => !partsOnly || category.slug === 'accessories');
  return `${pageIntro(title, description, [title])}<main class="container shop-layout">
    <aside class="filter-panel" id="filter-panel" aria-label="فیلتر محصولات">
      <div class="filter-head"><strong>${icon('filter')} فیلتر محصولات</strong><button class="filter-reset" type="button" data-action="reset-filters">پاک‌کردن همه</button></div>
      <div class="filter-group"><h3>دسته‌بندی</h3>${categoryOptions.map((category) => `<label class="filter-option"><input type="radio" name="filter-category" value="${esc(category.slug)}" ${selectedCategory === category.slug ? 'checked' : ''} />${esc(category.title)}</label>`).join('')}${!partsOnly ? '<label class="filter-option"><input type="radio" name="filter-category" value="" ' + (!selectedCategory ? 'checked' : '') + ' />همه محصولات</label>' : ''}</div>
      <div class="filter-group"><h3>برند</h3>${brands.map((brand) => `<label class="filter-option"><input type="checkbox" name="filter-brand" value="${esc(brand)}" ${query.get('brand') === brand ? 'checked' : ''} />${esc(brand)}</label>`).join('')}</div>
      <div class="filter-group"><h3>بازه قیمت (تومان)</h3><div class="range-inputs"><input type="number" min="0" placeholder="از" id="min-price" value="${esc(query.get('min') || '')}" aria-label="حداقل قیمت" /><input type="number" min="0" placeholder="تا" id="max-price" value="${esc(query.get('max') || '')}" aria-label="حداکثر قیمت" /></div></div>
      <div class="filter-group"><h3>موجودی</h3><label class="filter-option"><input type="checkbox" id="filter-stock" ${query.get('stock') === '1' ? 'checked' : ''} /> فقط کالاهای موجود</label></div>
      <button class="btn btn-primary btn-block btn-small mobile-apply-filter" type="button" data-action="apply-filter">نمایش نتایج</button>
    </aside>
    <section class="shop-results">
      <div class="shop-toolbar"><span class="result-count" id="result-count"></span><div class="shop-toolbar-right"><button class="mobile-filter-trigger" type="button" data-action="open-filter">${icon('filter')} فیلترها</button><select class="sort-select" id="sort-products" aria-label="مرتب‌سازی محصولات"><option value="recommended" ${query.get('sort') !== 'price-asc' && query.get('sort') !== 'price-desc' && query.get('sort') !== 'name' ? 'selected' : ''}>مرتب‌سازی: پیشنهادی</option><option value="price-asc" ${query.get('sort') === 'price-asc' ? 'selected' : ''}>ارزان‌ترین</option><option value="price-desc" ${query.get('sort') === 'price-desc' ? 'selected' : ''}>گران‌ترین</option><option value="name" ${query.get('sort') === 'name' ? 'selected' : ''}>نام محصول</option></select></div></div>
      ${search ? `<div class="notice-card" style="margin:0 0 14px">${icon('search')} نتایج جست‌وجو برای «${esc(search)}»</div>` : ''}
      <div class="product-grid shop-grid" id="shop-grid"></div>
      <div id="shop-empty" hidden></div>
    </section>
  </main><div class="filter-backdrop" id="filter-backdrop" data-action="close-filter"></div>`;
}

function productView() {
  const slug = new URLSearchParams(location.search).get('id');
  const product = bySlug(slug) || products[0];
  if (!product) return emptyState('محصول پیدا نشد', 'این محصول در فهرست فعلی وجود ندارد.', 'shop', 'بازگشت به فروشگاه');
  activeDetailQty = 1;
  const specs = product.specs && typeof product.specs === 'object' ? product.specs : { 'نوع دستگاه': product.category || 'ثبت نشده', 'برند': product.brand || 'ثبت نشده', 'مدل': product.model || 'ثبت نشده', 'شناسه کالا': product.sku || 'ثبت نشده' };
  const keys = Object.keys(specs).length ? specs : { 'مشخصات فنی': 'برای این کالا هنوز ثبت نشده است.' };
  const outOfStock = product.stock != null && Number(product.stock) === 0;
  const related = products.filter((item) => item.slug !== product.slug && (item.category_slug === product.category_slug || item.brand === product.brand)).slice(0, 4);
  return `${pageIntro('', '', ['فروشگاه', product.category || 'محصول', product.name])}
    <main class="container">
      <section class="product-detail">
        <div class="detail-gallery"><div class="thumb-list"><button class="thumb-button is-active" data-action="gallery" data-src="${imageUrl(product)}" aria-label="نمایش تصویر محصول"><img src="${imageUrl(product)}" alt="" /></button><button class="thumb-button" data-action="gallery" data-src="${imageUrl(product)}" aria-label="نمایش تصویر جزئیات"><img src="${imageUrl(product)}" alt="" /></button></div><div class="detail-image"><img id="detail-main-image" src="${imageUrl(product)}" alt="${esc(product.name)}" /></div></div>
        <div class="detail-summary"><span class="detail-brand">${esc(product.brand || 'قصر ژانومه')} · ${esc(product.category || '')}</span><h1>${esc(product.name)}</h1><div class="detail-meta"><span>مدل: ${esc(product.model || 'ثبت نشده')}</span><span>کد کالا: ${esc(product.sku || 'برای استعلام')}</span><span class="stock-note ${outOfStock ? 'is-out' : ''}">${outOfStock ? 'ناموجود' : product.stock == null ? 'استعلام موجودی' : 'موجود'}</span></div>
          <div class="detail-rule"></div><p class="detail-description">${esc(product.summary || 'برای دریافت توضیحات و مشخصات تأییدشده این محصول با فروشگاه تماس بگیرید.')}</p>
          <div class="detail-price-box"><div><small>قیمت محصول</small><span class="price-current">${money(product.price)}</span></div><span class="detail-availability">${icon(outOfStock ? 'mail' : 'check')}${outOfStock ? 'برای اطلاع از موجودی پیام بگذارید' : 'موجودی نهایی هنگام سفارش بررسی می‌شود'}</span></div>
          <div class="purchase-row"><div class="quantity-control"><button type="button" data-action="detail-qty" data-step="-1" aria-label="کاهش تعداد">${icon('minus')}</button><span id="detail-qty">۱</span><button type="button" data-action="detail-qty" data-step="1" aria-label="افزایش تعداد">${icon('plus')}</button></div><button class="btn btn-primary" type="button" data-action="${Number(product.price) > 0 ? 'add-detail' : 'notify'}" data-id="${esc(product.slug)}" ${outOfStock && Number(product.price) > 0 ? 'disabled' : ''}>${Number(product.price) > 0 ? `افزودن به سبد خرید ${icon('bag')}` : 'استعلام قیمت'} </button></div>
          <div class="detail-perks"><span class="detail-perk">${icon('shield')} شرایط ضمانت را استعلام کنید</span><span class="detail-perk">${icon('truck')} زمان ارسال پیش از خرید اعلام می‌شود</span><span class="detail-perk">${icon('tools')} پشتیبانی خدمات</span></div>
          <div class="detail-rule"></div><div class="flex gap-2"><button class="btn btn-secondary btn-small" type="button" data-action="wishlist" data-id="${esc(product.slug)}">${icon('heart')} افزودن به علاقه‌مندی</button><button class="btn btn-secondary btn-small" type="button" data-action="compare" data-id="${esc(product.slug)}">${icon('compare')} مقایسه</button></div>
        </div>
      </section>
      <section class="section pt-0"><div class="detail-tabs"><button class="is-active" type="button">مشخصات فنی</button><button type="button" data-action="scroll-description">درباره محصول</button><button type="button" data-action="scroll-related">محصولات مرتبط</button></div><h2 class="text-xl font-bold mb-4">مشخصات ثبت‌شده</h2><table class="spec-table"><tbody>${Object.entries(keys).map(([key, value]) => `<tr><th>${esc(key)}</th><td>${esc(value || 'ثبت نشده')}</td></tr>`).join('')}<tr><th>قیمت و موجودی</th><td>پیش از ثبت سفارش دوباره بررسی می‌شود</td></tr></tbody></table><div id="detail-description" class="notice-card mt-5">${icon('question')} اطلاعات فنی‌ای که در این صفحه «ثبت نشده» است، حدس زده نشده؛ برای دریافت جزئیات تأییدشده از پشتیبانی سؤال کنید.</div></section>
      ${related.length ? `<section class="section pt-0" id="related-products"><div class="section-heading"><div><span class="eyebrow">تکمیل انتخاب</span><h2>محصولات مرتبط</h2></div><a class="text-link" href="${routeUrl('shop')}" data-link>همه محصولات ${icon('arrow-left')}</a></div><div class="product-grid">${related.map(productCard).join('')}</div></section>` : ''}
    </main>`;
}

function emptyState(title, description, page = 'shop', actionLabel = 'بازگشت به فروشگاه') {
  return `<div class="empty-state"><div><span>${icon('bag')}</span><h3>${esc(title)}</h3><p>${esc(description)}</p><a class="btn btn-primary btn-small" href="${routeUrl(page)}" data-link>${esc(actionLabel)}</a></div></div>`;
}

function cartItems() {
  return Object.entries(cart).map(([slug, qty]) => ({ product: bySlug(slug), qty: Math.max(1, Number(qty) || 1) })).filter((entry) => entry.product);
}

function cartView() {
  const entries = cartItems();
  if (!entries.length) return `${pageIntro('سبد خرید', 'هنوز محصولی برای بررسی انتخاب نکرده‌اید.', ['سبد خرید'])}<main class="container" style="padding-block:25px 70px">${emptyState('سبد خرید شما خالی است', 'از فروشگاه دیدن کنید و محصول مناسب خود را به سبد اضافه کنید.')}</main>`;
  const total = entries.reduce((sum, item) => sum + (Number(item.product.price) || 0) * item.qty, 0);
  return `${pageIntro('سبد خرید شما', 'اقلام انتخاب‌شده را بررسی کنید؛ قیمت و موجودی نهایی پیش از ثبت سفارش تأیید می‌شود.', ['سبد خرید'])}<main class="container checkout-layout"><section class="cart-list">${entries.map(({ product, qty }) => `<article class="cart-item"><a class="cart-item-image" href="${routeUrl('product', { id: product.slug })}" data-link><img src="${imageUrl(product)}" alt="${esc(product.name)}" /></a><div><a href="${routeUrl('product', { id: product.slug })}" data-link><h3>${esc(product.name)}</h3></a><p>${esc(product.brand || '')} · مدل ${esc(product.model || '—')}</p><div class="quantity-control"><button type="button" data-action="cart-qty" data-id="${esc(product.slug)}" data-step="-1" aria-label="کاهش تعداد">${icon('minus')}</button><span>${faNum(qty)}</span><button type="button" data-action="cart-qty" data-id="${esc(product.slug)}" data-step="1" aria-label="افزایش تعداد">${icon('plus')}</button></div></div><div class="cart-item-side"><span class="price-current">${money(Number(product.price) * qty)}</span><button class="remove-button" type="button" data-action="remove-cart" data-id="${esc(product.slug)}">${icon('trash')} حذف</button></div></article>`).join('')}<a class="text-link" href="${routeUrl('shop')}" data-link>${icon('arrow-left')} ادامه خرید</a></section>
    <aside class="summary-card"><h2>خلاصه سفارش</h2><div class="summary-line"><span>جمع محصولات (${faNum(entries.reduce((sum, item) => sum + item.qty, 0))} عدد)</span><strong>${faNum(total)} تومان</strong></div><div class="summary-line"><span>هزینه ارسال</span><strong>در مرحله بعد</strong></div><div class="coupon-row"><input id="coupon-code" type="text" placeholder="کد تخفیف" aria-label="کد تخفیف" /><button type="button" data-action="coupon">اعمال</button></div><div class="summary-total"><span>جمع مبلغ کالاها</span><strong>${faNum(total)} تومان</strong></div><p class="summary-note">هزینه ارسال و قیمت نهایی پس از تأیید موجودی و انتخاب روش ارسال در مرحله ثبت سفارش اعلام می‌شود.</p><a class="btn btn-primary btn-block" href="${routeUrl('checkout')}" data-link>ادامه برای ثبت سفارش ${icon('arrow-left')}</a></aside></main>`;
}

function checkoutView() {
  if (!cartItems().length) return `${pageIntro('ثبت سفارش', 'برای ادامه ابتدا محصولی را به سبد خرید اضافه کنید.', ['ثبت سفارش'])}<main class="container" style="padding-block:25px 70px">${emptyState('سبد خرید خالی است', 'برای ثبت سفارش ابتدا یک محصول انتخاب کنید.')}</main>`;
  const total = cartItems().reduce((sum, item) => sum + (Number(item.product.price) || 0) * item.qty, 0);
  return `${pageIntro('ثبت سفارش', 'اطلاعات تماس و نشانی را وارد کنید؛ پرداخت آنلاین پس از اتصال درگاه فعال می‌شود.', ['سبد خرید', 'ثبت سفارش'])}<main class="container checkout-layout"><form id="checkout-form" class="checkout-form"><section class="form-section"><h2>اطلاعات خریدار</h2><div class="form-grid"><div class="form-field"><label for="buyer-name">نام و نام خانوادگی <span>*</span></label><input class="field" id="buyer-name" name="name" required autocomplete="name" /></div><div class="form-field"><label for="buyer-mobile">شماره موبایل <span>*</span></label><input class="field" id="buyer-mobile" name="mobile" inputmode="tel" pattern="[0-9۰-۹]{11}" placeholder="مثلاً ۰۹۱۲۳۴۵۶۷۸۹" required autocomplete="tel" /></div><div class="form-field form-field--full"><label for="buyer-email">ایمیل (اختیاری)</label><input class="field" id="buyer-email" name="email" type="email" autocomplete="email" /></div></div></section>
    <section class="form-section"><h2>نشانی تحویل</h2><div class="form-grid"><div class="form-field"><label for="province">استان <span>*</span></label><input class="field" id="province" name="province" required /></div><div class="form-field"><label for="city">شهر <span>*</span></label><input class="field" id="city" name="city" required autocomplete="address-level2" /></div><div class="form-field"><label for="postal-code">کد پستی <span>*</span></label><input class="field" id="postal-code" name="postal_code" inputmode="numeric" minlength="10" maxlength="10" required /></div><div class="form-field form-field--full"><label for="address">نشانی کامل <span>*</span></label><textarea class="field" id="address" name="address" required autocomplete="street-address"></textarea></div><div class="form-field form-field--full"><label for="delivery-note">توضیح برای تحویل (اختیاری)</label><input class="field" id="delivery-note" name="delivery_note" /></div></div></section>
    <label class="filter-option" style="align-items:flex-start;margin:12px 0 18px"><input type="checkbox" id="accept-terms" required style="margin-top:5px" />با شرایط خرید و سیاست حریم خصوصی فروشگاه موافقم. هزینه ارسال پیش از پرداخت نمایش داده خواهد شد.</label><button class="btn btn-primary" type="submit">ثبت درخواست سفارش ${icon('arrow-left')}</button><div class="notice-card">${icon('shield')} در این نسخه، اتصال درگاه پرداخت انجام نشده است. سفارش آزمایشی تا زمان اتصال درگاه و تأیید نهایی وجهی دریافت نمی‌کند.</div></form>
    <aside class="summary-card"><h2>مرور سفارش</h2>${cartItems().map(({ product, qty }) => `<div class="summary-line"><span>${esc(product.name)} × ${faNum(qty)}</span><strong>${Number(product.price) ? `${faNum(Number(product.price) * qty)} تومان` : 'استعلام'}</strong></div>`).join('')}<div class="summary-line"><span>هزینه ارسال</span><strong>در مرحله بعد</strong></div><div class="summary-total"><span>جمع نمونه کالاها</span><strong>${faNum(total)} تومان</strong></div><p class="summary-note">موجودی، قیمت نهایی و روش ارسال پیش از پرداخت باید توسط فروشگاه تأیید شوند.</p></aside></main>`;
}

function compareView() {
  const list = compared.map(bySlug).filter(Boolean);
  if (list.length < 2) return `${pageIntro('مقایسه محصولات', 'از فروشگاه دو تا چهار مدل را انتخاب کنید تا تفاوت مشخصات ثبت‌شده را کنار هم ببینید.', ['مقایسه'])}<main class="container" style="padding-block:25px 70px"><div class="notice-card" style="margin-bottom:18px">${icon('compare')} برای مقایسه، دست‌کم دو محصول را با دکمه مقایسه انتخاب کنید. حداکثر چهار محصول قابل مقایسه است.</div>${list.length ? `<div class="product-grid">${list.map(productCard).join('')}</div>` : emptyState('هنوز محصولی انتخاب نشده', 'محصولات را به فهرست مقایسه اضافه کنید تا اینجا نمایش داده شوند.')}</main>`;
  const rows = ['brand', 'model', 'category', 'price', 'stock', ...new Set(list.flatMap((item) => Object.keys(item.specs || {})))];
  const labels = { brand: 'برند', model: 'مدل', category: 'دسته‌بندی', price: 'قیمت', stock: 'وضعیت موجودی' };
  return `${pageIntro('مقایسه محصولات', 'ویژگی‌های خالی به‌عنوان «ثبت نشده» نمایش داده می‌شوند؛ برای تصمیم قطعی، اطلاعات روز را استعلام کنید.', ['مقایسه'])}<main class="container" style="padding-block:26px 72px"><div class="compare-wrap"><table class="compare-table"><tbody><tr><th>محصول</th>${list.map((product) => `<td class="compare-product"><a href="${routeUrl('product', { id: product.slug })}" data-link><img src="${imageUrl(product)}" alt="${esc(product.name)}" /><strong>${esc(product.name)}</strong></a><span class="price-current">${money(product.price)}</span><br /><button class="compare-remove" data-action="remove-compare" data-id="${esc(product.slug)}">${icon('trash')} حذف از مقایسه</button></td>`).join('')}</tr>${rows.map((key) => `<tr><th>${esc(labels[key] || key)}</th>${list.map((product) => { const value = key === 'price' ? (Number(product.price) ? `${faNum(product.price)} تومان` : 'استعلام قیمت') : key === 'stock' ? (product.stock != null && Number(product.stock) === 0 ? 'ناموجود' : product.stock == null ? 'استعلام موجودی' : 'موجود') : key in product ? product[key] : (product.specs || {})[key]; return `<td>${esc(value || 'ثبت نشده')}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div><div style="margin-top:20px"><a class="btn btn-secondary btn-small" href="${routeUrl('shop')}" data-link>افزودن محصول دیگر ${icon('plus')}</a></div></main>`;
}

function partsView() { return shopView(true); }

function wishlistView() {
  const saved = wishlist.map(bySlug).filter(Boolean);
  return `${pageIntro('علاقه‌مندی‌های شما', 'مدل‌هایی که ذخیره کرده‌اید برای بررسی بعدی اینجا می‌مانند.', ['علاقه‌مندی‌ها'])}<main class="container" style="padding-block:25px 70px">${saved.length ? `<div class="product-grid">${saved.map(productCard).join('')}</div>` : emptyState('فهرست علاقه‌مندی خالی است', 'با انتخاب آیکون قلب کنار محصولات، آن‌ها را برای بعد ذخیره کنید.')}</main>`;
}

function serviceView() {
  return `${pageIntro('خدمات و تعمیرات', 'درخواست خود را ثبت کنید تا مشخصات دستگاه و شرح مشکل بررسی شود. هزینه تعمیر بعد از عیب‌یابی و با تأیید شما نهایی خواهد شد.', ['خدمات'])}<main class="container" style="padding-block:20px 72px">
    <section class="service-hero"><div><span class="eyebrow">پشتیبانی دستگاه شما</span><h1>برای تعمیر و سرویس، از همین‌جا شروع کنید.</h1><p>نوع دستگاه و مشکل را بنویسید. پس از ثبت، یک کد پیگیری برای درخواست شما ساخته می‌شود. روش تحویل دستگاه را فقط پس از هماهنگی با پشتیبانی انتخاب کنید.</p><a class="btn btn-primary btn-small" href="#service-form">ثبت درخواست ${icon('arrow-left')}</a></div><div class="service-art"><img src="/assets/images/janome-5600.jpg" alt="چرخ خیاطی برای سرویس" /></div></section>
    <div class="service-perks"><div class="benefit"><span class="benefit-icon">${icon('check')}</span><span><strong>بررسی اولیه</strong><small>شرح مشکل و مدل دستگاه ثبت می‌شود</small></span></div><div class="benefit"><span class="benefit-icon">${icon('shield')}</span><span><strong>تأیید هزینه</strong><small>قبل از تعمیر، هزینه به شما اعلام می‌شود</small></span></div><div class="benefit"><span class="benefit-icon">${icon('box')}</span><span><strong>کد پیگیری</strong><small>وضعیت درخواست را بعداً پیگیری کنید</small></span></div></div>
    <form id="service-form" class="form-section"><h2>فرم درخواست خدمات</h2><div class="form-grid"><div class="form-field"><label for="service-name">نام و نام خانوادگی <span>*</span></label><input class="field" id="service-name" name="name" required autocomplete="name" /></div><div class="form-field"><label for="service-mobile">شماره تماس <span>*</span></label><input class="field" id="service-mobile" name="mobile" inputmode="tel" pattern="[0-9۰-۹]{11}" placeholder="۰۹۱۲۳۴۵۶۷۸۹" required autocomplete="tel" /></div><div class="form-field"><label for="service-city">شهر <span>*</span></label><input class="field" id="service-city" name="city" required /></div><div class="form-field"><label for="service-type">نوع دستگاه <span>*</span></label><select class="field" id="service-type" name="machine_type" required><option value="">انتخاب کنید</option><option>چرخ خانگی</option><option>چرخ صنعتی</option><option>سردوز</option><option>میان‌دوز</option><option>دستگاه تخصصی</option><option>سایر</option></select></div><div class="form-field"><label for="service-brand">برند و مدل</label><input class="field" id="service-brand" name="machine_model" placeholder="مثلاً ژانومه ۶۰۰۰" /></div><div class="form-field"><label for="service-contact">روش ترجیحی تماس</label><select class="field" id="service-contact" name="preferred_contact"><option value="phone">تماس تلفنی</option><option value="sms">پیامک</option></select></div><div class="form-field form-field--full"><label for="service-problem">شرح مشکل <span>*</span></label><textarea class="field" id="service-problem" name="problem" required placeholder="نشانه‌ها، زمان شروع و هر نکته‌ای که به بررسی کمک می‌کند"></textarea></div><div class="form-field form-field--full"><label class="filter-option"><input type="checkbox" name="terms" required />با ثبت اطلاعات، با تماس پشتیبانی درباره همین درخواست موافقم.</label></div></div><button class="btn btn-primary" type="submit">ثبت درخواست تعمیر ${icon('arrow-left')}</button><div class="notice-card">${icon('question')} ارسال دستگاه یا پرداخت هزینه را قبل از هماهنگی و دریافت تأیید نهایی انجام ندهید.</div></form>
  </main>`;
}

function trackingView() {
  return `${pageIntro('پیگیری سفارش', 'شماره سفارش و شماره موبایلی را که هنگام ثبت وارد کرده‌اید بنویسید.', ['پیگیری سفارش'])}<main class="container"><section class="tracking-card"><h2 class="text-xl font-bold mb-2">سفارش خود را پیدا کنید</h2><p class="muted text-sm mb-5">اطلاعات سفارش فقط پس از تأیید شماره تماس نمایش داده می‌شود.</p><form id="tracking-form" class="form-grid"><div class="form-field"><label for="tracking-order">شماره سفارش</label><input class="field" id="tracking-order" name="order_no" required placeholder="مثلاً QJ-2026-123456" /></div><div class="form-field"><label for="tracking-mobile">شماره موبایل</label><input class="field" id="tracking-mobile" name="mobile" required inputmode="tel" pattern="[0-9۰-۹]{11}" placeholder="۰۹۱۲۳۴۵۶۷۸۹" /></div><div class="form-field form-field--full"><button class="btn btn-primary" type="submit">پیگیری وضعیت ${icon('arrow-left')}</button></div></form><div id="tracking-result"></div></section></main>`;
}

function guidesView() {
  return `${pageIntro('مجله و راهنمای خرید', 'نکته‌های کاربردی برای انتخاب، نگهداری و پیدا کردن قطعه سازگار.', ['مجله'])}<main class="container" style="padding-block:26px 72px"><div class="story-grid">${storyCards()}</div><section class="section"><div class="guide-strip"><div class="guide-copy"><span class="eyebrow">راهنمای شخصی‌سازی‌شده</span><h2>هنوز بین چند مدل مردد هستید؟</h2><p>مدل‌ها را وارد فهرست مقایسه کنید یا در درخواست مشاوره، نوع استفاده و بودجه خود را توضیح دهید.</p><a class="btn btn-primary" href="${routeUrl('compare')}" data-link>مقایسه محصولات ${icon('arrow-left')}</a></div><div class="guide-visual"><img src="/assets/images/janome-7000.jpg" alt="چرخ خیاطی ژانومه" /><span class="guide-quote">اول نیازتان را تعریف کنید؛<br />بعد سراغ ویژگی‌ها بروید.</span></div></div></section></main>`;
}

function aboutView() {
  return `${pageIntro('درباره قصر ژانومه', 'فروشگاه تخصصی چرخ خیاطی، قطعات و خدمات؛ اطلاعات واقعی مجموعه باید پیش از انتشار در این صفحه تکمیل شود.', ['درباره ما'])}<main class="container" style="padding-block:28px 72px"><div class="guide-strip"><div class="guide-copy"><span class="eyebrow">تخصص در دنیای دوخت</span><h2>انتخاب محصول، فقط دیدن یک عکس و قیمت نیست.</h2><p>هدف این فروشگاه، کمک به انتخاب دستگاه متناسب با نوع کار، دسترسی به قطعات سازگار و پیگیری خدمات پس از فروش است. مشخصات، قیمت و موجودی باید پیش از ثبت سفارش تأیید شوند.</p><a class="btn btn-primary" href="${routeUrl('service')}" data-link>تماس و درخواست راهنمایی ${icon('arrow-left')}</a></div><div class="guide-visual"><img src="/assets/images/jack-a5e.png" alt="چرخ صنعتی" /><span class="guide-quote">اطلاعات شفاف<br />پایه‌ی یک انتخاب مطمئن است.</span></div></div><section class="section"><div class="section-heading"><div><span class="eyebrow">شفافیت فروش</span><h2>پیش از خرید چه چیزهایی را می‌دانید؟</h2></div></div><div class="benefits-grid"><div class="benefit"><span class="benefit-icon">${icon('box')}</span><span><strong>قیمت روز</strong><small>قیمت و موجودی در زمان ثبت سفارش دوباره بررسی می‌شود.</small></span></div><div class="benefit"><span class="benefit-icon">${icon('shield')}</span><span><strong>ضمانت</strong><small>شرایط معتبر هر کالا باید در صفحه محصول درج شود.</small></span></div><div class="benefit"><span class="benefit-icon">${icon('truck')}</span><span><strong>ارسال</strong><small>هزینه و زمان ارسال پیش از پرداخت روشن می‌شود.</small></span></div><div class="benefit"><span class="benefit-icon">${icon('tools')}</span><span><strong>خدمات</strong><small>هزینه تعمیر تنها پس از تأیید مشتری نهایی می‌شود.</small></span></div></div></section><section class="form-section"><h2>پیام به فروشگاه</h2><form id="contact-form" class="form-grid"><div class="form-field"><label for="contact-name">نام</label><input id="contact-name" name="name" class="field" required /></div><div class="form-field"><label for="contact-mobile">شماره تماس</label><input id="contact-mobile" name="mobile" class="field" pattern="[0-9۰-۹]{11}" required /></div><div class="form-field form-field--full"><label for="contact-message">پیام شما</label><textarea id="contact-message" name="message" class="field" required></textarea></div><div class="form-field form-field--full"><button class="btn btn-primary" type="submit">ارسال پیام ${icon('arrow-left')}</button></div></form></section></main>`;
}

function accountView() {
  return `${pageIntro('حساب کاربری', 'برای نسخه عملیاتی، ورود پیامکی یا روش احراز هویت امن باید به سرویس پیامک و سرور متصل شود.', ['حساب کاربری'])}<main class="container"><section class="tracking-card"><span class="benefit-icon">${icon('user')}</span><h2 class="text-xl font-bold mt-4 mb-2">خوش آمدید</h2><p class="muted text-sm mb-5">در حال حاضر می‌توانید سفارش‌ها را از صفحه پیگیری جست‌وجو کنید. ورود امن مشتری در مرحله اتصال سرویس پیامک فعال می‌شود.</p><div class="flex flex-wrap gap-2"><a class="btn btn-primary btn-small" href="${routeUrl('tracking')}" data-link>پیگیری سفارش</a><a class="btn btn-secondary btn-small" href="${routeUrl('service')}" data-link>درخواست خدمات</a></div></section></main>`;
}

function policiesView() {
  const sections = [
    ['قیمت و موجودی', 'قیمت، تخفیف و موجودی هر کالا باید در زمان ثبت سفارش از سمت فروشگاه تأیید شود. تا پیش از تأیید نهایی، سبد خرید به‌معنای رزرو کالا نیست.'],
    ['پرداخت و ارسال', 'روش‌های پرداخت، شرکت حمل، محدوده پوشش، هزینه و زمان ارسال باید پیش از فعال‌سازی فروشگاه توسط مدیر فروشگاه تکمیل و به خریدار اعلام شود.'],
    ['ضمانت و مرجوعی', 'شرایط ضمانت، لغو سفارش، مرجوعی و بازپرداخت باید بر اساس سیاست واقعی فروشگاه و مقررات جاری نوشته شود؛ متن فعلی جایگزین مشاوره حقوقی نیست.'],
    ['حریم خصوصی', 'اطلاعات تماس و نشانی فقط برای پردازش درخواست خرید یا خدمات استفاده می‌شود. در نسخه عملیاتی باید مدت نگهداری، دسترسی کارکنان و سازوکار حذف داده به‌روشنی مشخص شود.'],
    ['خدمات تعمیر', 'هزینه نهایی تعمیر پس از عیب‌یابی و تأیید مشتری اعلام می‌شود. ارسال یا تحویل دستگاه باید فقط پس از هماهنگی با فروشگاه انجام شود.']
  ];
  return `${pageIntro('قوانین و حریم خصوصی', 'این صفحه چارچوب اولیه است؛ متن نهایی باید با رویه واقعی فروشگاه و بازبینی حقوقی تکمیل شود.', ['قوانین'])}<main class="container" style="padding-block:24px 72px"><div class="form-section">${sections.map(([title, body], index) => `<section class="py-4 ${index ? 'border-t border-stone-200' : ''}"><h2 class="mb-2">${title}</h2><p class="m-0 text-sm leading-8 text-slate-600">${body}</p></section>`).join('')}<div class="notice-card">${icon('question')} این متن نمونه است و تا زمانی که شرایط نهایی فروشگاه درج نشده، نباید به‌عنوان تعهد قراردادی منتشر شود.</div></div></main>`;
}

function notFoundView() {
  return `${pageIntro('صفحه پیدا نشد', 'آدرسی که وارد کرده‌اید در نسخه فعلی فروشگاه وجود ندارد.', [])}<main class="container" style="padding-block:25px 70px">${emptyState('صفحه در دسترس نیست', 'از منوی اصلی برای ادامه استفاده کنید.')}</main>`;
}

function viewForRoute() {
  const page = new URLSearchParams(location.search).get('page') || 'home';
  switch (page) {
    case 'home': return homeView();
    case 'shop': return shopView(false);
    case 'parts': return partsView();
    case 'product': return productView();
    case 'cart': return cartView();
    case 'checkout': return checkoutView();
    case 'compare': return compareView();
    case 'wishlist': return wishlistView();
    case 'service': return serviceView();
    case 'tracking': return trackingView();
    case 'guides': return guidesView();
    case 'about': return aboutView();
    case 'policies': return policiesView();
    case 'account': return accountView();
    default: return notFoundView();
  }
}

function renderApp(scrollTop = false) {
  document.getElementById('app').innerHTML = `${header()}<main id="page-content">${viewForRoute()}</main>${footer()}`;
  document.title = titleForRoute();
  updateCounters();
  if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
  if ((new URLSearchParams(location.search).get('page') || 'home') === 'shop' || new URLSearchParams(location.search).get('page') === 'parts') applyShopFilters(false);
}

function titleForRoute() {
  const page = new URLSearchParams(location.search).get('page') || 'home';
  const titles = { home: 'قصر ژانومه | انتخابی مطمئن برای دوختی ماندگار', shop: 'فروشگاه چرخ خیاطی | قصر ژانومه', parts: 'قطعات و لوازم جانبی | قصر ژانومه', product: `${bySlug(new URLSearchParams(location.search).get('id'))?.name || 'محصول'} | قصر ژانومه`, cart: 'سبد خرید | قصر ژانومه', checkout: 'ثبت سفارش | قصر ژانومه', compare: 'مقایسه محصولات | قصر ژانومه', wishlist: 'علاقه‌مندی‌ها | قصر ژانومه', service: 'خدمات و تعمیرات | قصر ژانومه', tracking: 'پیگیری سفارش | قصر ژانومه', guides: 'مجله آموزشی | قصر ژانومه', about: 'درباره ما | قصر ژانومه', policies: 'قوانین و حریم خصوصی | قصر ژانومه', account: 'حساب کاربری | قصر ژانومه' };
  return titles[page] || 'قصر ژانومه';
}

function updateCounters() {
  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + Math.max(0, Number(quantity) || 0), 0);
  document.querySelectorAll('.cart-count').forEach((node) => node.textContent = faNum(cartCount));
  document.querySelectorAll('.wishlist-count').forEach((node) => node.textContent = faNum(wishlist.length));
  document.querySelectorAll('.compare-count').forEach((node) => node.textContent = faNum(compared.length));
  document.querySelectorAll('[data-action="wishlist"]').forEach((button) => {
    const active = wishlist.includes(String(button.dataset.id));
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('[data-action="compare"]').forEach((button) => {
    const active = compared.includes(String(button.dataset.id));
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function showToast(message, isError = false) {
  const region = document.getElementById('toast-region');
  if (!region) return;
  const toast = document.createElement('div');
  toast.className = `toast ${isError ? 'is-error' : ''}`;
  toast.innerHTML = `${icon(isError ? 'question' : 'check')}<span>${esc(message)}</span>`;
  region.appendChild(toast);
  window.setTimeout(() => toast.remove(), 3600);
}

function saveState() {
  localStorage.setItem('qj_cart', JSON.stringify(cart));
  localStorage.setItem('qj_wishlist', JSON.stringify(wishlist));
  localStorage.setItem('qj_compare', JSON.stringify(compared));
}

function addToCart(slug, quantity = 1) {
  const product = bySlug(slug);
  if (!product) return;
  if (Number(product.price) <= 0) { showToast('قیمت این کالا هنوز ثبت نشده است؛ برای استعلام با فروشگاه هماهنگ کنید.', true); return; }
  if (product.stock != null && Number(product.stock) === 0) { showToast('این کالا در حال حاضر ناموجود است.', true); return; }
  const current = Number(cart[slug] || 0);
  cart[slug] = current + Math.max(1, Number(quantity) || 1);
  if (product.stock != null) cart[slug] = Math.min(cart[slug], Number(product.stock));
  saveState(); updateCounters();
  showToast(`${product.name} به سبد خرید اضافه شد.`);
}

function toggleList(key, slug) {
  const list = key === 'wishlist' ? wishlist : compared;
  const index = list.indexOf(String(slug));
  if (index >= 0) {
    list.splice(index, 1);
    showToast(key === 'wishlist' ? 'از علاقه‌مندی‌ها حذف شد.' : 'از فهرست مقایسه حذف شد.');
  } else {
    if (key === 'compare' && list.length >= 4) { showToast('حداکثر چهار محصول را می‌توانید مقایسه کنید.', true); return; }
    list.push(String(slug));
    showToast(key === 'wishlist' ? 'به علاقه‌مندی‌ها اضافه شد.' : 'به فهرست مقایسه اضافه شد.');
  }
  saveState(); updateCounters();
  const page = new URLSearchParams(location.search).get('page');
  if ((key === 'wishlist' && page === 'wishlist') || (key === 'compare' && page === 'compare')) renderApp();
}

function applyShopFilters(updateUrl = true) {
  const grid = document.getElementById('shop-grid');
  if (!grid) return;
  const queryParams = new URLSearchParams(location.search);
  const isParts = queryParams.get('page') === 'parts';
  const search = normalizeText(queryParams.get('q') || '');
  const selectedCategory = document.querySelector('input[name="filter-category"]:checked')?.value || (isParts ? 'accessories' : '');
  const selectedBrands = [...document.querySelectorAll('input[name="filter-brand"]:checked')].map((input) => input.value);
  const min = Number(document.getElementById('min-price')?.value || 0);
  const max = Number(document.getElementById('max-price')?.value || 0);
  const onlyStock = Boolean(document.getElementById('filter-stock')?.checked);
  const sort = document.getElementById('sort-products')?.value || 'recommended';
  let result = products.filter((product) => {
    const haystack = normalizeText(`${product.name} ${product.model || ''} ${product.brand || ''} ${product.category || ''} ${product.sku || ''}`);
    if (search && !haystack.includes(search)) return false;
    if (selectedCategory && product.category_slug !== selectedCategory) return false;
    if (selectedBrands.length && !selectedBrands.includes(product.brand)) return false;
    if (min && Number(product.price) < min) return false;
    if (max && Number(product.price) > max) return false;
    if (onlyStock && !(Number(product.stock) > 0)) return false;
    return true;
  });
  if (sort === 'price-asc') result.sort((a, b) => (Number(a.price) || Number.MAX_SAFE_INTEGER) - (Number(b.price) || Number.MAX_SAFE_INTEGER));
  if (sort === 'price-desc') result.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
  if (sort === 'name') result.sort((a, b) => String(a.name).localeCompare(String(b.name), 'fa'));
  grid.innerHTML = result.map(productCard).join('');
  const count = document.getElementById('result-count');
  if (count) count.textContent = `${faNum(result.length)} محصول`;
  const empty = document.getElementById('shop-empty');
  if (empty) {
    empty.hidden = result.length !== 0;
    empty.innerHTML = result.length ? '' : emptyState('محصولی با این فیلتر پیدا نشد', 'فیلترها را تغییر دهید یا به فهرست همه محصولات برگردید.', isParts ? 'parts' : 'shop', 'پاک‌کردن فیلترها');
  }
  if (updateUrl) {
    const url = new URL(location.href);
    url.searchParams.set('page', isParts ? 'parts' : 'shop');
    ['category', 'brand', 'min', 'max', 'stock', 'sort'].forEach((key) => url.searchParams.delete(key));
    if (selectedCategory && !isParts) url.searchParams.set('category', selectedCategory);
    if (selectedBrands.length === 1) url.searchParams.set('brand', selectedBrands[0]);
    if (min) url.searchParams.set('min', String(min));
    if (max) url.searchParams.set('max', String(max));
    if (onlyStock) url.searchParams.set('stock', '1');
    if (sort !== 'recommended') url.searchParams.set('sort', sort);
    history.replaceState({}, '', url);
  }
  updateCounters();
}

function normalizeText(value) {
  return String(value || '').toLowerCase().replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit))).replace(/[\u064B-\u065F\u0670]/g, '').replace(/ي/g, 'ی').replace(/ك/g, 'ک').trim();
}

function navigate(url) {
  const next = new URL(url, location.origin);
  history.pushState({}, '', `${next.pathname}${next.search}${next.hash}`);
  renderApp(true);
}

async function getCsrfToken() {
  const response = await fetch('/api/csrf.php', { headers: { Accept: 'application/json' } });
  if (!response.ok || !(response.headers.get('content-type') || '').includes('application/json')) {
    throw new Error('ثبت آنلاین در پیش‌نمایش npm فعال نیست؛ برای ارسال واقعی، PHP و پایگاه داده را اجرا کنید.');
  }
  const payload = await response.json();
  if (!payload.token) throw new Error('توکن امنیتی دریافت نشد.');
  return payload.token;
}

async function postJson(path, data) {
  const token = await getCsrfToken();
  const response = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'X-CSRF-Token': token },
    body: JSON.stringify(data)
  });
  const isJson = (response.headers.get('content-type') || '').includes('application/json');
  const payload = isJson ? await response.json().catch(() => ({})) : {};
  if (!response.ok) throw new Error(payload.message || 'ثبت اطلاعات انجام نشد.');
  if (!isJson) throw new Error('پاسخ سرور معتبر نیست؛ مطمئن شوید APIهای PHP روی وب‌سرور فعال‌اند.');
  return payload;
}

function openFilter(open) {
  const panel = document.getElementById('filter-panel');
  const backdrop = document.getElementById('filter-backdrop');
  if (!panel || !backdrop) return;
  panel.classList.toggle('is-open', open);
  backdrop.classList.toggle('is-open', open);
  document.body.classList.toggle('filter-open', open);
}

async function submitOrder(form) {
  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton?.disabled) return;
  if (submitButton) submitButton.disabled = true;
  const data = new FormData(form);
  const body = {
    customer: { name: data.get('name'), mobile: data.get('mobile'), email: data.get('email') || null },
    address: { province: data.get('province'), city: data.get('city'), postal_code: data.get('postal_code'), address: data.get('address'), delivery_note: data.get('delivery_note') || null },
    items: cartItems().map(({ product, qty }) => ({ product_id: Number(product.id), quantity: qty }))
  };
  try {
    const result = await postJson('/api/orders.php', body);
    cart = {}; saveState();
    const orderNo = result.order_no || result.data?.order_no || '';
    sessionStorage.setItem('qj_last_order_mobile', body.customer.mobile);
    navigate(routeUrl('tracking', { order_no: orderNo, submitted: '1' }));
    showToast(`درخواست سفارش ${orderNo ? `با شماره ${orderNo}` : ''} ثبت شد.`);
  } catch (error) {
    showToast(error.message || 'در ثبت سفارش خطایی رخ داد.', true);
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
}

async function submitService(form) {
  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton?.disabled) return;
  if (submitButton) submitButton.disabled = true;
  const data = new FormData(form);
  const body = Object.fromEntries(data.entries());
  delete body.terms;
  try {
    const result = await postJson('/api/service-requests.php', body);
    const requestNo = result.request_no || result.data?.request_no || 'ثبت‌شده';
    form.reset();
    showToast(`درخواست خدمات شما ثبت شد. کد پیگیری: ${requestNo}`);
  } catch (error) {
    showToast(error.message || 'ثبت درخواست انجام نشد.', true);
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
}

async function submitContact(form) {
  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton?.disabled) return;
  if (submitButton) submitButton.disabled = true;
  const data = new FormData(form);
  const body = Object.fromEntries(data.entries());
  try {
    await postJson('/api/contact.php', body);
    form.reset();
    showToast('پیام شما دریافت شد.');
  } catch (error) {
    showToast(error.message || 'ارسال پیام ممکن نشد.', true);
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
}

async function submitTracking(form) {
  const data = new FormData(form);
  const orderNo = String(data.get('order_no') || '').trim();
  const mobile = String(data.get('mobile') || '').trim();
  const output = document.getElementById('tracking-result');
  if (!output) return;
  output.innerHTML = `<div class="notice-card mt-5">${icon('clock')} در حال بررسی سفارش...</div>`;
  try {
    const response = await fetch(`/api/orders.php?order_no=${encodeURIComponent(orderNo)}&mobile=${encodeURIComponent(mobile)}`, { headers: { Accept: 'application/json' } });
    if (!(response.headers.get('content-type') || '').includes('application/json')) throw new Error('پیگیری آنلاین در پیش‌نمایش npm فعال نیست؛ PHP و پایگاه داده را اجرا کنید.');
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'سفارشی با این مشخصات پیدا نشد.');
    const order = result.data || result;
    const orderItems = Array.isArray(order.items) ? order.items : [];
    const itemsMarkup = orderItems.length ? `<div class="summary-card mt-4"><h3 class="font-bold mb-3">اقلام سفارش</h3>${orderItems.map((item) => `<div class="summary-line"><span>${esc(item.name || 'محصول')} × ${faNum(item.quantity)}</span><strong>${faNum(Number(item.unit_price || 0) * Number(item.quantity || 0))} تومان</strong></div>`).join('')}<div class="summary-total"><span>جمع سفارش</span><strong>${faNum(order.grand_total)} تومان</strong></div></div>` : '';
    const trackingMarkup = order.tracking_code ? `<div class="notice-card mt-3">${icon('truck')} کد رهگیری مرسوله: <strong>${esc(order.tracking_code)}</strong></div>` : '';
    output.innerHTML = `<div class="notice-card mt-5">${icon('check')} سفارش <strong>${esc(order.order_no || orderNo)}</strong> — وضعیت سفارش: <strong>${esc(order.status_label || order.status || 'در حال بررسی')}</strong> — پرداخت: <strong>${esc(order.payment_status_label || 'در انتظار بررسی')}</strong></div>${renderTimeline(order.status)}${trackingMarkup}${itemsMarkup}`;
  } catch (error) {
    output.innerHTML = `<div class="notice-card mt-5">${icon('question')} ${esc(error.message || 'پیگیری سفارش در دسترس نیست. پس از اتصال پایگاه داده دوباره تلاش کنید.')}</div>`;
  }
}

function renderTimeline(status = 'pending_payment') {
  const steps = [
    ['pending_payment', 'ثبت سفارش'], ['paid', 'تأیید پرداخت'], ['preparing', 'آماده‌سازی'], ['shipped', 'ارسال'], ['delivered', 'تحویل']
  ];
  const current = Math.max(0, steps.findIndex(([key]) => key === status));
  return `<div class="timeline">${steps.map(([key, label], index) => `<div class="timeline-step ${index <= current ? 'is-complete' : ''}"><span class="timeline-dot">${index <= current ? icon('check') : ''}</span><span>${label}</span></div>`).join('')}</div>`;
}

// Shared interactions

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-link]');
  if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && event.button === 0) {
    event.preventDefault();
    navigate(link.href);
    return;
  }
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  if (action === 'toggle-menu') {
    const panel = document.getElementById('mobile-panel');
    const open = !panel?.classList.contains('is-open');
    panel?.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
  }
  if (action === 'add-cart') addToCart(id, 1);
  if (action === 'add-detail') addToCart(id, activeDetailQty);
  if (action === 'wishlist') toggleList('wishlist', id);
  if (action === 'compare') toggleList('compare', id);
  if (action === 'notify') {
    const product = bySlug(id);
    showToast(Number(product?.price) > 0 ? 'برای اطلاع از موجودی، درخواست خود را در صفحه تماس ثبت کنید.' : 'قیمت این کالا هنوز ثبت نشده است؛ برای استعلام با فروشگاه هماهنگ کنید.', true);
  }
  if (action === 'cart-qty') {
    const product = bySlug(id);
    const next = Math.max(1, (Number(cart[id]) || 1) + Number(button.dataset.step || 0));
    cart[id] = product?.stock == null ? next : Math.min(next, Number(product.stock));
    saveState(); renderApp();
  }
  if (action === 'remove-cart') { delete cart[id]; saveState(); renderApp(); showToast('محصول از سبد حذف شد.'); }
  if (action === 'remove-compare') { compared = compared.filter((slug) => slug !== String(id)); saveState(); renderApp(); }
  if (action === 'detail-qty') {
    activeDetailQty = Math.max(1, Math.min(10, activeDetailQty + Number(button.dataset.step || 0)));
    const node = document.getElementById('detail-qty'); if (node) node.textContent = faNum(activeDetailQty);
  }
  if (action === 'gallery') {
    document.querySelectorAll('.thumb-button').forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');
    const image = document.getElementById('detail-main-image'); if (image) image.src = button.dataset.src;
  }
  if (action === 'open-filter') openFilter(true);
  if (action === 'close-filter') openFilter(false);
  if (action === 'apply-filter') openFilter(false);
  if (action === 'reset-filters') {
    document.querySelectorAll('input[name="filter-category"]').forEach((input) => input.checked = input.value === '');
    document.querySelectorAll('input[name="filter-brand"]').forEach((input) => input.checked = false);
    const min = document.getElementById('min-price'); if (min) min.value = '';
    const max = document.getElementById('max-price'); if (max) max.value = '';
    const stock = document.getElementById('filter-stock'); if (stock) stock.checked = false;
    const sort = document.getElementById('sort-products'); if (sort) sort.value = 'recommended';
    applyShopFilters();
  }
  if (action === 'coupon') showToast('کدهای تخفیف پس از اتصال بخش فروش فعال می‌شوند.', true);
  if (action === 'scroll-description') document.getElementById('detail-description')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  if (action === 'scroll-related') document.getElementById('related-products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.addEventListener('submit', async (event) => {
  const form = event.target;
  if (form.matches('[data-search-form]')) {
    event.preventDefault();
    const query = new FormData(form).get('q')?.toString().trim() || '';
    navigate(routeUrl('shop', { q: query }));
  }
  if (form.id === 'checkout-form') { event.preventDefault(); if (form.reportValidity()) await submitOrder(form); }
  if (form.id === 'service-form') { event.preventDefault(); if (form.reportValidity()) await submitService(form); }
  if (form.id === 'contact-form') { event.preventDefault(); if (form.reportValidity()) await submitContact(form); }
  if (form.id === 'tracking-form') { event.preventDefault(); if (form.reportValidity()) await submitTracking(form); }
});

document.addEventListener('change', (event) => {
  if (event.target.matches('input[name="filter-category"], input[name="filter-brand"], #filter-stock, #sort-products')) applyShopFilters();
});
document.addEventListener('input', (event) => {
  if (event.target.matches('#min-price, #max-price')) applyShopFilters();
});
window.addEventListener('popstate', () => renderApp());

async function loadProducts() {
  try {
    const response = await fetch('/api/products.php?limit=100', { headers: { Accept: 'application/json' } });
    if (!response.ok) return;
    const payload = await response.json();
    const rows = Array.isArray(payload) ? payload : (payload.data || payload.products || []);
    if (rows.length) products = rows.map((row) => ({ ...row, specs: typeof row.specs === 'string' ? JSON.parse(row.specs || '{}') : (row.specs || {}) }));
  } catch {
    // The static preview uses the bundled sample catalogue when PHP/MySQL is not running.
  }
}

(async function boot() {
  await loadProducts();
  renderApp();
  const params = new URLSearchParams(location.search);
  const page = params.get('page');
  if (page === 'tracking' && params.get('submitted') === '1' && params.get('order_no')) {
    const orderInput = document.getElementById('tracking-order');
    const mobileInput = document.getElementById('tracking-mobile');
    if (orderInput) orderInput.value = params.get('order_no');
    const recentMobile = sessionStorage.getItem('qj_last_order_mobile') || '';
    if (mobileInput && recentMobile) {
      mobileInput.value = recentMobile;
      sessionStorage.removeItem('qj_last_order_mobile');
      const form = document.getElementById('tracking-form');
      if (form) await submitTracking(form);
    }
    showToast(`درخواست سفارش ${params.get('order_no')} ثبت شد.`);
  }
})();
