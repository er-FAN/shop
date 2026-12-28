import type { DeliveryMethodId, PaymentMethod, ProductCategory } from '../types/shop';

export const DEPARTMENT_FA: Record<
  ProductCategory,
  { name: string; shortLabel: string; tagline: string }
> = {
  'Fashion & Apparel': {
    name: 'مد و پوشاک',
    shortLabel: 'مد و پوشاک',
    tagline: 'مخمل، ابریشم و دوخت سفارشی',
  },
  'Electronics & Audio': {
    name: 'الکترونیک و صوتی',
    shortLabel: 'صوتی و دیجیتال',
    tagline: 'صدای آنالوگ و ابزار دقیق',
  },
  'Beauty & Fragrance': {
    name: 'زیبایی و عطر',
    shortLabel: 'عطر و زیبایی',
    tagline: 'عود، زعفران و روغن‌های گیاهی',
  },
  'Jewelry & Watches': {
    name: 'جواهرات و ساعت',
    shortLabel: 'ساعت و زیورآلات',
    tagline: 'ساعت‌های مکانیکی و طلای ظریف',
  },
  'Gourmet Pantry': {
    name: 'مواد غذایی خاص',
    shortLabel: 'خوراکی خاص',
    tagline: 'قهوه، عسل، ماچا و شکلات تلخ',
  },
  'Home & Decor': {
    name: 'خانه و دکوراسیون',
    shortLabel: 'خانه و دکور',
    tagline: 'روشنایی، سرامیک و منسوجات اصیل',
  },
  'Books & Print': {
    name: 'کتاب و چاپ',
    shortLabel: 'کتاب',
    tagline: 'نسخه‌های نفیس و کلکسیونی',
  },
  'Sports & Travel': {
    name: 'ورزش و سفر',
    shortLabel: 'سفر و ورزش',
    tagline: 'کوله‌پشتی و لوازم همراه سفر',
  },
};

export const DELIVERY_FA: Record<
  DeliveryMethodId,
  { name: string; window: string; description: string }
> = {
  standard: {
    name: 'پیک استاندارد بیمه‌شده',
    window: '۳ تا ۵ روز کاری',
    description: 'ارسال رهگیری‌شده درب منزل با بسته‌بندی بدون پلاستیک.',
  },
  express: {
    name: 'ارسال هوایی اکسپرس',
    window: '۱ تا ۲ روز کاری',
    description: 'ارسال فوری منطقه‌ای با پیامک اطلاع‌رسانی و تحویل با امضا.',
  },
  'same-day': {
    name: 'پیک شهری همان روز',
    window: 'تحویل تا ۴ ساعت امروز',
    description: 'ارسال مستقیم با پیک برقی یا دوچرخه برای محدوده شهری.',
  },
  pickup: {
    name: 'تحویل از فروشگاه و لاکر',
    window: 'آماده در ۲ ساعت',
    description: 'دریافت از شعب منتخب یا کمدهای هوشمند شبانه‌روزی.',
  },
  'white-glove': {
    name: 'تحویل ویژه با زمان‌بندی',
    window: 'انتخاب تاریخ و بازه زمانی',
    description: 'حمل به اتاق دلخواه، جعبه‌گشایی و جمع‌آوری بسته‌بندی.',
  },
};

export const PAYMENT_FA: Record<
  PaymentMethod,
  { name: string; shortLabel: string; description: string }
> = {
  card: {
    name: 'کارت بانکی / اعتباری',
    shortLabel: 'کارت بانکی',
    description: 'پشتیبانی از ویزا، مسترکارت، امریکن اکسپرس و یونیون‌پی.',
  },
  paypal: {
    name: 'پرداخت سریع پی‌پال',
    shortLabel: 'پی‌پال',
    description: 'تسویه فوری متصل به ایمیل حساب پی‌پال شما.',
  },
  'apple-pay': {
    name: 'اپل‌پی / کیف‌پول سریع',
    shortLabel: 'اپل‌پی',
    description: 'تایید بیومتریک بدون نیاز به وارد کردن اطلاعات کارت.',
  },
  bnpl: {
    name: 'پرداخت در ۴ قسط بدون سود',
    shortLabel: '۴ قسطه',
    description: 'تقسیم مبلغ کل به ۴ قسط دوهفته‌ای بدون کارمزد.',
  },
  'bank-transfer': {
    name: 'حواله بانکی مستقیم',
    shortLabel: 'حواله بانکی',
    description: 'رزرو کالا تا ۴۸ ساعت هنگام انجام انتقال بانکی.',
  },
  cod: {
    name: 'پرداخت در محل',
    shortLabel: 'پرداخت در محل',
    description: 'پرداخت نقدی یا با دستگاه کارت‌خوان سیار هنگام تحویل.',
  },
  'gift-card': {
    name: 'کارت هدیه / کد اعتبار',
    shortLabel: 'کارت هدیه',
    description: 'اعمال کد هدیه (برای نمونه GIFT50 با ۵۰ دلار اعتبار).',
  },
};

export const PICKUP_LOCATIONS_FA: Record<string, string> = {
  'Grand Bazaar Flagship — 118 Mercer Arcade': 'شعبه مرکزی بازار بزرگ — پاساژ مرسر، پلاک ۱۱۸',
  'Harbor Gallery Smart Locker — Pier 4 West': 'لاکر هوشمند گالری بندر — اسکله ۴ غربی',
  'West End Atelier — 402 Kensington Walk': 'آتلیه وست اند — گذر کنزینگتون، پلاک ۴۰۲',
};

export const TIME_SLOTS_FA: Record<string, string> = {
  '09:00 – 12:00 (Morning)': '۰۹:۰۰ تا ۱۲:۰۰ (صبح)',
  '12:00 – 15:00 (Midday)': '۱۲:۰۰ تا ۱۵:۰۰ (ظهر)',
  '15:00 – 18:00 (Afternoon)': '۱۵:۰۰ تا ۱۸:۰۰ (عصر)',
  '18:00 – 21:00 (Evening)': '۱۸:۰۰ تا ۲۱:۰۰ (شب)',
};

export const PROMO_LABEL_FA: Record<string, string> = {
  WELCOME10: '۱۰٪ تخفیف روی سفارش شما',
  GRAND20: '۲۰٪ تخفیف برای سفارش بالای ۳۰۰ دلار',
  STUDIO15: '۱۵٪ تخفیف برای سفارش بالای ۲۵۰ دلار',
};

export const ORDER_STATUS_FA: Record<string, string> = {
  Confirmed: 'تایید شده',
  Processing: 'در حال پردازش',
  Shipped: 'ارسال شده',
  Delivered: 'تحویل شده',
  'Ready for Pickup': 'آماده تحویل',
  'Awaiting Wire': 'در انتظار حواله',
};

export const TAG_FA: Record<string, string> = {
  'Signature Piece': 'انتخاب ویژه',
  'Audiophile Grade': 'کیفیت استودیویی',
  Bestseller: 'پرفروش',
  'Numbered Edition': 'نسخه شماره‌دار',
  'Gift Ready': 'مناسب هدیه',
  Signature: 'طراحی شاخص',
  'First Edition': 'چاپ اول',
  'Carry-On Ready': 'مناسب کابین',
  'Limited Run': 'تولید محدود',
  New: 'جدید',
  'New Arrival': 'تازه‌ها',
  StaffPick: 'پیشنهاد تیم',
  'Top Rated': 'امتیاز بالا',
  'Collector Item': 'کلکسیونی',
  Essential: 'ضروری',
  'Save Big': 'تخفیف ویژه',
  'Deal Pick': 'انتخاب تخفیف‌دار',
  'Boxed Set': 'پک کلکسیونی',
  'Top Pick': 'انتخاب برتر',
};

export const PRODUCT_NAME_FA: Record<string, string> = {
  'empress-velvet-blazer': 'کت بامبر کتان‌تویل تراکوتا',
  'marlowe-turntable': 'کیت هدفون استودیویی و صفحه گرامافون مارلو',
  'saffron-oud-extrait': 'عطر اکستریت زعفران و عود دودی',
  'aurelia-chronograph': 'ساعت کرونوگراف زمردی اورلیا',
  'imperial-pantry-chest': 'صندوقچه ادویه، عسل و کاکائو سلطنتی',
  'oslo-arc-lamp': 'چراغ رومیزی قوسی اسلو',
  'grand-tour-monograph': 'مجموعه گالینگور شعر و جستار مدرن',
  'navigator-weekender': 'کوله‌پشتی برزنتی سفر نویگیتور (۴۲ لیتر)',
  'vesper-sconce': 'چراغ آویز سقفی گنبدی مات وسپر',
  'koto-pitcher': 'سرویس غذاخوری سرامیکی دست‌لعابت کوتو',
  'milled-catchall': 'صندلی راحتی مخملی اسلو',
  'loom-linen-throw': 'بالش ارگانیک پرکال با الیاف جایگزین پر',
  'camel-wool-trench': 'پالتو ترنچ پشم و کشمیر دوطرفه',
  'merino-crew-sweater': 'تیشرت پنبه‌ای سنگین‌وزن گرافیکی ژاپنی',
  'heritage-running-sneaker': 'کفش دویدن سبک بافت ولوسیتی',
  'acetate-polarized-sunglasses': 'عینک آفتابی پلاریزه استات کلاسیک (UV400)',
  'studio-anc-headphones': 'هدفون بی‌سیم حذف نویز استودیو پرو',
  'tactile-mech-keyboard': 'کیبورد مکانیکی ۷۵٪ هات‌سواپ لمسی',
  'hi-fi-bookshelf-speaker': 'جفت اسپیکر مانیتور قفسه‌ای های‌فای اکتیو',
  'mirrorless-pro-camera': 'دوربین بدون آینه ۲۶ مگاپیکسل 4K با لنز ۲۸-۷۰',
  'ultrabook-pro-14': 'لپ‌تاپ سازندگان ۱۴ اینچ OLED اپکس (16GB / 1TB)',
  'botanical-vitamin-serum': 'سرم روشن‌کننده صورت ویتامین C و فرولیک (۳۰ میل)',
  'cedar-amber-candle': 'شمع سویا سدر دودی و کهربای گرم (۲۸۰ گرم)',
  'hydrating-skincare-trio': 'ست سه‌تکه مراقبت و آبرسانی روزانه پوست',
  'minimal-steel-watch': 'ساعت مچی مینیمال استیل سولستیس (۳۸ میل)',
  'solitaire-gold-ring': 'انگشتر تک‌نگین طلای ۱۸ عیار ورمیل',
  'heirloom-gold-necklace': 'گردنبند آویز طلایی تراش‌خورده با زنجیر جعبه‌ای',
  'ceremonial-matcha-set': 'قوطی چای ماچا درجه‌یک اوجی و همزن بامبو (۶۰ گرم)',
  'estate-olive-oil': 'روغن زیتون فرابکر برداشت اول باغی (۷۵۰ میل)',
  'artisan-dark-chocolate': 'جعبه مزه شکلات تلخ تک‌خاستگاه ۷۲ تا ۸۵ درصد',
  'pour-over-espresso-kit': 'ست کتری گردن‌غازی استیل دقیق و قهوه‌ساز دستی',
  'modern-design-folio': 'کتاب فرم و نور: طراحی محصول قرن بیستم',
  'seasonal-table-cookbook': 'کتاب آشپزی سفره فصلی: ۱۴۰ دستور غذا',
  'architectural-anthology-set': 'مجموعه سه‌جلدی معماری جهان با قاب پارچه‌ای',
  'atelier-leather-tote': 'کیف دوشی کراس‌بادی چرم طبیعی دوزی‌شده',
  'insulated-steel-flask': 'فلاسک استیل سه‌جداره عایق (۹۵۰ میلی‌لیتر)',
};

export const SPEC_LABEL_FA: Record<string, string> = {
  Brand: 'برند',
  Material: 'جنس / متریال',
  Dimensions: 'ابعاد',
  Weight: 'وزن',
  Origin: 'کشور سازنده',
  Warranty: 'گارانتی',
  'Care Instructions': 'راهنمای نگهداری',
  Fit: 'فرم تن‌خور',
  Lining: 'آستر',
  Closure: 'بست / زیپ',
  Battery: 'باتری',
  Connectivity: 'اتصال',
  Driver: 'درایور صوتی',
  Frequency: 'بازه فرکانس',
  Notes: 'نت‌های بویایی',
  Concentration: 'غلظت',
  Volume: 'حجم',
  Movement: 'موتور ساعت',
  Case: 'قاب',
  'Water Resistance': 'مقاومت در برابر آب',
  Crystal: 'شیشه',
  Pages: 'تعداد صفحات',
  Binding: 'صحافی',
  Capacity: 'ظرفیت',
  Finish: 'روکش / فینیش',
  Bulb: 'منبع نور',
  Pieces: 'تعداد تکه‌ها',
  Resolution: 'رزولوشن',
  Sensor: 'حسگر',
  Display: 'صفحه‌نمایش',
  Processor: 'پردازنده',
  Memory: 'حافظه رم',
  Storage: 'حافظه ذخیره‌سازی',
  Switch: 'سوئیچ',
  Layout: 'چیدمان',
  Output: 'توان خروجی',
};

export const CITY_FA: Record<string, string> = {
  'New York': 'نیویورک',
  'San Francisco': 'سان‌فرانسیسکو',
  London: 'لندن',
  Tokyo: 'توکیو',
  Tehran: 'تهران',
  Shiraz: 'شیراز',
  Isfahan: 'اصفهان',
};
