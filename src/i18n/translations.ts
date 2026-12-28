import type { Language } from '../utils/i18n';

export interface Translations {
  brandName: string;
  brandTagline: string;
  deliverTo: string;
  searchDepartment: string;
  all: string;
  searchPlaceholder: string;
  searchButton: string;
  savedLists: string;
  wishlist: string;
  returns: string;
  orders: string;
  ordersShort: string;
  cart: string;
  todaysDeals: string;
  deliveryAndPayment: string;
  languageSwitchLabel: string;
  languageSwitchTitle: string;
  departmentsAndLinks: string;

  // Hero slides
  slides: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    action: 'deals' | 'audio' | 'services';
  }[];
  browseAllItems: string;
  featuredDeal: string;
  shopByTopDept: string;
  seeAllDepts: string;
  refreshHomePantry: string;
  exploreHomeDecor: string;
  dealsOnFlagship: string;
  savePct: string;
  limitedTimeDeal: string;
  shopAllDeals: string;
  fastDeliveryTitle: string;
  fiveDeliveryTitle: string;
  fiveDeliveryBody: string;
  sevenPayTitle: string;
  sevenPayBody: string;
  promoCodesTitle: string;
  promoCodesBody: string;
  compareOptions: string;
  prevBanner: string;
  nextBanner: string;

  // Deals strip & Catalog bar
  seeAllDeals: string;
  dealBadge: string;
  offSuffix: string;
  resultsCount: string;
  inCategory: string;
  searchFor: string;
  dealsLabel: string;
  filters: string;
  sortBy: string;
  sortFeatured: string;
  sortPriceAsc: string;
  sortPriceDesc: string;
  sortRatingDesc: string;
  sortNameAsc: string;
  noProductsTitle: string;
  noProductsDesc: string;
  clearAllFilters: string;
  showResults: string;

  // Filter Sidebar
  department: string;
  allDepartments: string;
  dealsAndFulfillment: string;
  todaysDealsFilter: string;
  expressEligible: string;
  savedWishlist: string;
  price: string;
  anyPrice: string;
  under100: string;
  between100And300: string;
  over300: string;
  customerReviews: string;
  allRatings: string;
  andUp: string;
  starsLabel: string;

  // Product Card
  options: string;
  listPrice: string;
  expressPlus: string;
  freeDelivery: string;
  freePickupPrefix: string;
  onlyLeftPrefix: string;
  onlyLeftSuffix: string;
  inStock: string;
  addToCart: string;
  viewDetailsFor: string;

  // Product Detail Modal
  closeProductDetails: string;
  visitStorePrefix: string;
  visitStoreSuffix: string;
  verifiedRatings: string;
  payIn4Prefix: string;
  payIn4Suffix: string;
  selectedOption: string;
  aboutThisItem: string;
  whatsInTheBox: string;
  expressReturns: string;
  freeStdDeliveryNote: string;
  onlyLeftOrderSoonPrefix: string;
  onlyLeftOrderSoonSuffix: string;
  qty: string;
  buyNow: string;
  shipsFrom: string;
  soldBy: string;
  returnsPolicy: string;
  paymentLabel: string;
  sevenSecureMethods: string;
  savedToWishlist: string;
  addToList: string;
  techSpecs: string;
  fiveDeliveryAvailable: string;
  sevenPaymentAvailable: string;
  thirtyDayReturns: string;
  outOfFive: string;
  globalVerifiedRatings: string;
  starSingular: string;
  topVerifiedReviews: string;
  reviewedOn: string;
  verifiedPurchase: string;
  free: string;

  // All Menu Drawer
  browseBrand: string;
  closeMenu: string;
  trending: string;
  shopByDepartment: string;
  yourAccountServices: string;
  yourOrders: string;
  fiveDeliverySevenPay: string;

  // Location Modal
  chooseLocation: string;
  closeLocation: string;
  locationDesc: string;
  cityLabel: string;
  postalLabel: string;
  applyLocation: string;

  // Cart Drawer
  shoppingCart: string;
  itemSingular: string;
  itemPlural: string;
  closeCart: string;
  cartEmptyTitle: string;
  cartEmptyDesc: string;
  continueShopping: string;
  freeShippingQualified: string;
  addMorePrefix: string;
  addMoreSuffix: string;
  deleteItem: string;
  deliveryPreview: string;
  promoPlaceholder: string;
  giftPlaceholder: string;
  apply: string;
  redeem: string;
  remove: string;
  subtotal: string;
  promoSavings: string;
  giftCredit: string;
  estimatedTotal: string;
  proceedToCheckout: string;

  // Checkout View
  returnToMarketplace: string;
  checkoutTitle: string;
  stepContact: string;
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
  stepDelivery: string;
  pickupLocationLabel: string;
  preferredDate: string;
  timeWindow: string;
  streetAddress: string;
  stepPayment: string;
  demoPaymentNotice: string;
  cardHolderName: string;
  last4Digits: string;
  paypalEmail: string;
  applePayNotice: string;
  bnplNoticePrefix: string;
  bnplWeeks: string[];
  bankIbanNote: string;
  bankRefLabel: string;
  codNote: string;
  giftCardLabel: string;
  placeOrder: string;
  demoCheckoutNote: string;
  orderSummary: string;
  itemsLabel: string;
  orderTotal: string;
  payingWith: string;
  feeSuffix: string;

  // Order Confirmation
  orderPlacedTitle: string;
  orderNumberPrefix: string;
  confirmationSavedFor: string;
  deliveryMethodLabel: string;
  destinationLabel: string;
  totalCharged: string;
  itemsSubtotal: string;
  shippingHandling: string;
  codFee: string;
  viewYourOrders: string;

  // Order History Drawer
  noOrdersYet: string;
  noOrdersDesc: string;
  orderLabel: string;
  estPrefix: string;
  buyAgain: string;
  closeOrders: string;

  // Craft / Services Section
  servicesHeading: string;
  servicesSubtitle: string;
  fiveDeliveryHeading: string;
  sevenPaymentHeading: string;
  noFee: string;

  // Footer
  backToTop: string;
  footerBlurb: string;
  shopDepartments: string;
  deliveryAndOrders: string;
  yourOrdersHistory: string;
  compareDeliveryPayment: string;
  todaysFlagshipDeals: string;
  promoAndGiftTitle: string;
  footerNote: string;

  // Validation & Toasts
  toastAddedPrefix: string;
  toastAddedSuffix: string;
  toastRemovedWish: string;
  toastSavedWish: string;
  errRequired: string;
  errEmail: string;
  errPromoInvalid: string;
  errGiftInvalid: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brandName: 'kanso',
    brandTagline: 'Global Market',
    deliverTo: 'Deliver to',
    searchDepartment: 'Search department',
    all: 'All',
    searchPlaceholder: 'Search products, brands, electronics, fashion, coffee...',
    searchButton: 'Search',
    savedLists: 'Saved',
    wishlist: 'Wishlist',
    returns: 'Returns',
    orders: '& Orders',
    ordersShort: 'Orders',
    cart: 'Bag',
    todaysDeals: "Today's Deals",
    deliveryAndPayment: 'Shipping & Pay',
    languageSwitchLabel: 'فارسی',
    languageSwitchTitle: 'Switch language to Persian (RTL)',
    departmentsAndLinks: 'Departments and quick links',

    slides: [
      {
        eyebrow: 'NEW SEASON · 8 DEPARTMENTS',
        title: 'Thoughtful goods, shipped your way.',
        subtitle:
          'Browse 36 curated products with full specifications, verified reviews, 5 delivery speeds, and 7 payment options.',
        cta: "Shop Today's Deals",
        action: 'deals',
      },
      {
        eyebrow: 'AUDIO & PRECISION TIMEPIECES',
        title: 'Studio sound, OLED laptops & watches.',
        subtitle:
          'From noise-canceling headphones and turntables to Swiss automatic chronographs with Express Air shipping.',
        cta: 'Explore Audio & Tech',
        action: 'audio',
      },
      {
        eyebrow: '5 DELIVERY TIERS · 7 PAYMENT RAILS',
        title: 'Use WELCOME10 or GIFT50 at checkout.',
        subtitle:
          'Pay by Card, PayPal, Apple Pay, Pay in 4 installments, Bank Wire, Cash on Delivery, or Gift Cards.',
        cta: 'View Shipping & Pay',
        action: 'services',
      },
    ],
    browseAllItems: 'Browse all',
    featuredDeal: 'Spotlight',
    shopByTopDept: 'Top Departments',
    seeAllDepts: 'See all 8 departments',
    refreshHomePantry: 'Home & Gourmet',
    exploreHomeDecor: 'Explore Home & Decor',
    dealsOnFlagship: 'Featured Deal',
    savePct: 'Save',
    limitedTimeDeal: 'Limited-time offer',
    shopAllDeals: 'Shop all deals',
    fastDeliveryTitle: 'Flexible Delivery & Pay',
    fiveDeliveryTitle: '5 Delivery Options:',
    fiveDeliveryBody: 'Standard, Express Air, Same-Day, Free Pickup & White-Glove.',
    sevenPayTitle: '7 Payment Rails:',
    sevenPayBody: 'Card, PayPal, Apple Pay, Pay in 4, Wire, COD & Gift Cards.',
    promoCodesTitle: 'Active Codes:',
    promoCodesBody: 'WELCOME10, GRAND20, GIFT50 & EMP100 ready at checkout.',
    compareOptions: 'Compare all options',
    prevBanner: 'Previous banner',
    nextBanner: 'Next banner',

    seeAllDeals: 'See all deals',
    dealBadge: 'Deal',
    offSuffix: 'off',
    resultsCount: 'results',
    inCategory: 'in',
    searchFor: 'for',
    dealsLabel: 'Deals',
    filters: 'Filters',
    sortBy: 'Sort by',
    sortFeatured: 'Sort: Featured',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    sortRatingDesc: 'Highest Rated',
    sortNameAsc: 'Name: A to Z',
    noProductsTitle: 'No products matched your selected filters',
    noProductsDesc: 'Try broadening your search, removing price filters, or browsing all departments.',
    clearAllFilters: 'Clear all filters',
    showResults: 'Show results',

    department: 'Department',
    allDepartments: 'All Departments',
    dealsAndFulfillment: 'Deals & Shipping',
    todaysDealsFilter: "Today's Deals",
    expressEligible: 'Express+ Free Ship',
    savedWishlist: 'Saved Wishlist',
    price: 'Price',
    anyPrice: 'Any Price',
    under100: 'Under $100',
    between100And300: '$100 to $300',
    over300: '$300 & Above',
    customerReviews: 'Customer Reviews',
    allRatings: 'All Ratings',
    andUp: '& Up',
    starsLabel: 'stars',

    options: 'options',
    listPrice: 'List:',
    expressPlus: 'Express+',
    freeDelivery: 'FREE delivery',
    freePickupPrefix: 'Free pickup · Standard',
    onlyLeftPrefix: 'Only',
    onlyLeftSuffix: 'left',
    inStock: 'In stock',
    addToCart: 'Add to bag',
    viewDetailsFor: 'View details for',

    closeProductDetails: 'Close product details',
    visitStorePrefix: 'By',
    visitStoreSuffix: '',
    verifiedRatings: 'verified ratings',
    payIn4Prefix: 'Or 4 interest-free payments of',
    payIn4Suffix: 'at checkout',
    selectedOption: 'Selected:',
    aboutThisItem: 'About this item',
    whatsInTheBox: "What's in the box",
    expressReturns: 'Express+ Free Returns',
    freeStdDeliveryNote:
      'FREE standard delivery on orders over $150 · Or choose Express Air, Same-Day, Pickup, or White-Glove.',
    onlyLeftOrderSoonPrefix: 'Only',
    onlyLeftOrderSoonSuffix: 'left in stock — order soon.',
    qty: 'Qty:',
    buyNow: 'Buy now',
    shipsFrom: 'Ships from',
    soldBy: 'Sold by',
    returnsPolicy: 'Returns',
    paymentLabel: 'Payment',
    sevenSecureMethods: '7 secure methods',
    savedToWishlist: 'Saved to Wishlist',
    addToList: 'Save to Wishlist',
    techSpecs: 'Technical Specifications',
    fiveDeliveryAvailable: '5 Delivery Options Available',
    sevenPaymentAvailable: '7 Supported Payment Methods',
    thirtyDayReturns: '30-day free returns',
    outOfFive: 'out of 5',
    globalVerifiedRatings: 'verified customer ratings',
    starSingular: 'star',
    topVerifiedReviews: 'Top verified reviews',
    reviewedOn: 'Reviewed on',
    verifiedPurchase: 'Verified Purchase',
    free: 'Free',

    browseBrand: 'Browse Kanso Goods',
    closeMenu: 'Close menu',
    trending: 'Highlights',
    shopByDepartment: 'Shop by Department',
    yourAccountServices: 'Your Account & Services',
    yourOrders: 'Your Orders',
    fiveDeliverySevenPay: '5 Delivery & 7 Payment Methods',

    chooseLocation: 'Choose your location',
    closeLocation: 'Close location picker',
    locationDesc:
      'Delivery speeds, Express+ eligibility, and local pickup options update based on your destination.',
    cityLabel: 'City',
    postalLabel: 'Postal code',
    applyLocation: 'Apply location',

    shoppingCart: 'Shopping Bag',
    itemSingular: 'item',
    itemPlural: 'items',
    closeCart: 'Close shopping bag',
    cartEmptyTitle: 'Your Kanso bag is empty',
    cartEmptyDesc:
      'Explore Electronics, Fashion, Home, Beauty, Watches, Gourmet, Books, and Travel.',
    continueShopping: 'Continue shopping',
    freeShippingQualified: 'Your order qualifies for FREE Standard Shipping.',
    addMorePrefix: 'Add',
    addMoreSuffix: 'more for FREE Standard Shipping.',
    deleteItem: 'Remove',
    deliveryPreview: 'Delivery speed preview',
    promoPlaceholder: 'Promo (WELCOME10, GRAND20)',
    giftPlaceholder: 'Gift card (GIFT50, EMP100)',
    apply: 'Apply',
    redeem: 'Redeem',
    remove: 'Remove',
    subtotal: 'Subtotal',
    promoSavings: 'Promo savings',
    giftCredit: 'Gift card credit',
    estimatedTotal: 'Estimated Total',
    proceedToCheckout: 'Proceed to checkout',

    returnToMarketplace: 'Back to marketplace',
    checkoutTitle: 'Checkout',
    stepContact: '1. Shipping Contact',
    fullName: 'Full name',
    emailAddress: 'Email address',
    phoneNumber: 'Phone number',
    stepDelivery: '2. Delivery Method (5 Options)',
    pickupLocationLabel: 'Pickup boutique / smart locker',
    preferredDate: 'Preferred delivery date',
    timeWindow: 'Time window',
    streetAddress: 'Street address',
    stepPayment: '3. Payment Method (7 Options)',
    demoPaymentNotice: 'No real charge is processed in this demo storefront.',
    cardHolderName: 'Cardholder name',
    last4Digits: 'Last 4 digits',
    paypalEmail: 'PayPal account email',
    applePayNotice:
      'Express Wallet authorization ready. Confirming this order simulates a Face ID / Touch ID token settlement.',
    bnplNoticePrefix: '4 interest-free biweekly installments of',
    bnplWeeks: ['Today', 'Week 2', 'Week 4', 'Week 6'],
    bankIbanNote: 'IBAN: GB82 KANSO 2081 4400 1928 · Inventory is reserved for 48 hours.',
    bankRefLabel: 'Sender name or transfer reference',
    codNote:
      'Pay the courier directly in cash or mobile card terminal on delivery. A $4 handling fee is included.',
    giftCardLabel: 'Gift Card / Voucher Code (try GIFT50 or EMP100)',
    placeOrder: 'Place order',
    demoCheckoutNote: 'Demo checkout — no real card charge is made.',
    orderSummary: 'Order Summary',
    itemsLabel: 'Items',
    orderTotal: 'Order total',
    payingWith: 'Paying with:',
    feeSuffix: 'fee',

    orderPlacedTitle: 'Order placed, thank you!',
    orderNumberPrefix: 'Order',
    confirmationSavedFor: 'Confirmation saved locally for',
    deliveryMethodLabel: 'Delivery Method',
    destinationLabel: 'Destination',
    totalCharged: 'Total:',
    itemsSubtotal: 'Items subtotal',
    shippingHandling: 'Shipping & handling',
    codFee: 'COD handling fee',
    viewYourOrders: 'View your orders',

    noOrdersYet: 'No orders yet',
    noOrdersDesc:
      'Completed orders across all departments appear here with one-click reorder.',
    orderLabel: 'ORDER',
    estPrefix: 'Est.',
    buyAgain: 'Buy again',
    closeOrders: 'Close orders drawer',

    servicesHeading: 'Delivery speeds & accepted payment methods',
    servicesSubtitle:
      'Every order across all 8 departments includes shipment insurance, itemized receipts, and 30-day free returns.',
    fiveDeliveryHeading: '5 Delivery & Pickup Tiers',
    sevenPaymentHeading: '7 Supported Payment Rails',
    noFee: 'No fee',

    backToTop: 'Back to top',
    footerBlurb:
      'Independent multi-department marketplace featuring 36 curated goods across 8 departments, transparent specs, 5 delivery speeds, and 7 payment rails.',
    shopDepartments: 'Shop Departments',
    deliveryAndOrders: 'Delivery & Orders',
    yourOrdersHistory: 'Your Orders History',
    compareDeliveryPayment: 'Compare 5 Delivery & 7 Payment Options',
    todaysFlagshipDeals: "Today's Featured Deals",
    promoAndGiftTitle: 'Promo & Gift Codes',
    footerNote: 'Kanso Goods · Multi-Department Storefront · Orders & wishlist persist locally.',

    toastAddedPrefix: 'Added',
    toastAddedSuffix: 'to bag',
    toastRemovedWish: 'Removed from Wishlist',
    toastSavedWish: 'Saved to Wishlist',
    errRequired: 'Required field',
    errEmail: 'Enter a valid email address',
    errPromoInvalid: 'Invalid or ineligible promo code',
    errGiftInvalid: 'Invalid gift card code',
  },

  fa: {
    brandName: 'کانسو',
    brandTagline: 'فروشگاه جامع',
    deliverTo: 'ارسال به',
    searchDepartment: 'جستجو در دسته‌بندی',
    all: 'همه',
    searchPlaceholder: 'جستجوی محصول، برند، کالای دیجیتال، مد، قهوه...',
    searchButton: 'جستجو',
    savedLists: 'ذخیره‌ها',
    wishlist: 'علاقه‌مندی‌ها',
    returns: 'مرجوعی و',
    orders: 'سفارش‌ها',
    ordersShort: 'سفارش‌ها',
    cart: 'سبد خرید',
    todaysDeals: 'پیشنهادهای امروز',
    deliveryAndPayment: 'ارسال و پرداخت',
    languageSwitchLabel: 'EN',
    languageSwitchTitle: 'تغییر زبان به انگلیسی (LTR)',
    departmentsAndLinks: 'دسته‌بندی‌ها و دسترسی سریع',

    slides: [
      {
        eyebrow: 'فصل جدید · ۸ دسته‌بندی کامل',
        title: 'کالاهای منتخب با ارسال دلخواه شما.',
        subtitle:
          '۳۶ محصول برگزیده با مشخصات کامل فنی، نظرات تاییدشده، ۵ روش ارسال و ۷ شیوه پرداخت امن.',
        cta: 'مشاهده پیشنهادهای امروز',
        action: 'deals',
      },
      {
        eyebrow: 'صوتی و ساعت‌های دقیق',
        title: 'هدفون استودیویی، لپ‌تاپ OLED و ساعت.',
        subtitle:
          'از هدفون‌های حذف نویز و گرامافون تا ساعت‌های اتوماتیک با ارسال هوایی اکسپرس.',
        cta: 'ورود به بخش صوتی و دیجیتال',
        action: 'audio',
      },
      {
        eyebrow: '۵ روش ارسال · ۷ شیوه پرداخت',
        title: 'از کد WELCOME10 یا GIFT50 استفاده کنید.',
        subtitle:
          'پرداخت با کارت، پی‌پال، اپل‌پی، ۴ قسط بدون سود، حواله بانکی، پرداخت در محل یا کارت هدیه.',
        cta: 'مقایسه ارسال و پرداخت',
        action: 'services',
      },
    ],
    browseAllItems: 'مشاهده همه',
    featuredDeal: 'پیشنهاد ویژه',
    shopByTopDept: 'دسته‌های پرفروش',
    seeAllDepts: 'مشاهده هر ۸ دسته‌بندی',
    refreshHomePantry: 'خانه و خوراکی خاص',
    exploreHomeDecor: 'کشف خانه و دکور',
    dealsOnFlagship: 'تخفیف شاخص',
    savePct: 'تخفیف',
    limitedTimeDeal: 'پیشنهاد محدود',
    shopAllDeals: 'مشاهده همه تخفیف‌ها',
    fastDeliveryTitle: 'ارسال سریع و پرداخت منعطف',
    fiveDeliveryTitle: '۵ روش ارسال:',
    fiveDeliveryBody: 'استاندارد، هوایی اکسپرس، همان‌روز، تحویل حضوری و زمان‌بندی ویژه.',
    sevenPayTitle: '۷ شیوه پرداخت:',
    sevenPayBody: 'کارت بانکی، پی‌پال، اپل‌پی، ۴ قسطه، حواله، پرداخت در محل و کارت هدیه.',
    promoCodesTitle: 'کدهای فعال:',
    promoCodesBody: 'کدهای WELCOME10، GRAND20، GIFT50 و EMP100 در تسویه فعال‌اند.',
    compareOptions: 'مقایسه همه گزینه‌ها',
    prevBanner: 'بنر قبلی',
    nextBanner: 'بنر بعدی',

    seeAllDeals: 'مشاهده همه تخفیف‌ها',
    dealBadge: 'تخفیف',
    offSuffix: 'تخفیف',
    resultsCount: 'نتیجه',
    inCategory: 'در دسته',
    searchFor: 'برای',
    dealsLabel: 'تخفیف‌دار',
    filters: 'فیلترها',
    sortBy: 'مرتب‌سازی',
    sortFeatured: 'مرتب‌سازی: برگزیده',
    sortPriceAsc: 'قیمت: کم به زیاد',
    sortPriceDesc: 'قیمت: زیاد به کم',
    sortRatingDesc: 'بالاترین امتیاز',
    sortNameAsc: 'نام: الف تا ی',
    noProductsTitle: 'محصولی با فیلترهای انتخابی پیدا نشد',
    noProductsDesc: 'عبارت جستجو را ساده‌تر کنید یا فیلترهای قیمت و امتیاز را پاک کنید.',
    clearAllFilters: 'پاک کردن همه فیلترها',
    showResults: 'نمایش نتایج',

    department: 'دسته‌بندی',
    allDepartments: 'همه دسته‌بندی‌ها',
    dealsAndFulfillment: 'تخفیف و ارسال',
    todaysDealsFilter: 'پیشنهادهای امروز',
    expressEligible: 'ارسال رایگان اکسپرس+',
    savedWishlist: 'لیست علاقه‌مندی‌ها',
    price: 'بازه قیمت',
    anyPrice: 'همه قیمت‌ها',
    under100: 'زیر ۱۰۰ دلار',
    between100And300: '۱۰۰ تا ۳۰۰ دلار',
    over300: 'بالای ۳۰۰ دلار',
    customerReviews: 'امتیاز خریداران',
    allRatings: 'همه امتیازها',
    andUp: 'و بالاتر',
    starsLabel: 'ستاره',

    options: 'گزینه',
    listPrice: 'قیمت قبلی:',
    expressPlus: 'اکسپرس+',
    freeDelivery: 'ارسال رایگان',
    freePickupPrefix: 'تحویل حضوری رایگان · ارسال استاندارد',
    onlyLeftPrefix: 'تنها',
    onlyLeftSuffix: 'عدد باقی مانده',
    inStock: 'موجود در انبار',
    addToCart: 'افزودن به سبد',
    viewDetailsFor: 'مشاهده جزئیات',

    closeProductDetails: 'بستن جزئیات محصول',
    visitStorePrefix: 'فروشگاه',
    visitStoreSuffix: '',
    verifiedRatings: 'امتیاز تاییدشده',
    payIn4Prefix: 'یا پرداخت در ۴ قسط بدون سود هر کدام',
    payIn4Suffix: 'در مرحله تسویه',
    selectedOption: 'انتخاب شما:',
    aboutThisItem: 'درباره این محصول',
    whatsInTheBox: 'اقلام داخل جعبه',
    expressReturns: 'مرجوعی رایگان اکسپرس+',
    freeStdDeliveryNote:
      'ارسال استاندارد رایگان برای سفارش‌های بالای ۱۵۰ دلار · یا انتخاب اکسپرس هوایی، همان‌روز، حضوری و زمان‌بندی ویژه.',
    onlyLeftOrderSoonPrefix: 'تنها',
    onlyLeftOrderSoonSuffix: 'عدد باقی مانده — زودتر سفارش دهید.',
    qty: 'تعداد:',
    buyNow: 'خرید فوری',
    shipsFrom: 'ارسال از',
    soldBy: 'فروشنده',
    returnsPolicy: 'بازگشت کالا',
    paymentLabel: 'پرداخت',
    sevenSecureMethods: '۷ روش پرداخت امن',
    savedToWishlist: 'در علاقه‌مندی‌ها ذخیره شد',
    addToList: 'ذخیره در علاقه‌مندی‌ها',
    techSpecs: 'مشخصات فنی',
    fiveDeliveryAvailable: '۵ روش ارسال در دسترس',
    sevenPaymentAvailable: '۷ شیوه پرداخت پشتیبانی‌شده',
    thirtyDayReturns: '۳۰ روز ضمانت بازگشت رایگان',
    outOfFive: 'از ۵',
    globalVerifiedRatings: 'نظر تاییدشده مشتریان',
    starSingular: 'ستاره',
    topVerifiedReviews: 'برترین نظرات تاییدشده',
    reviewedOn: 'ثبت‌شده در تاریخ',
    verifiedPurchase: 'خرید تاییدشده',
    free: 'رایگان',

    browseBrand: 'دسترسی به بخش‌های کانسو',
    closeMenu: 'بستن منو',
    trending: 'پیشنهادها',
    shopByDepartment: 'خرید بر اساس دسته‌بندی',
    yourAccountServices: 'حساب کاربری و خدمات',
    yourOrders: 'سفارش‌های شما',
    fiveDeliverySevenPay: '۵ روش ارسال و ۷ شیوه پرداخت',

    chooseLocation: 'انتخاب موقعیت ارسال',
    closeLocation: 'بستن پنجره موقعیت',
    locationDesc:
      'سرعت ارسال، واجد شرایط بودن اکسپرس+ و گزینه‌های تحویل حضوری بر اساس شهر شما به‌روزرسانی می‌شود.',
    cityLabel: 'شهر',
    postalLabel: 'کد پستی',
    applyLocation: 'ثبت موقعیت',

    shoppingCart: 'سبد خرید',
    itemSingular: 'کالا',
    itemPlural: 'کالا',
    closeCart: 'بستن سبد خرید',
    cartEmptyTitle: 'سبد خرید کانسو خالی است',
    cartEmptyDesc:
      'در میان کالای دیجیتال، مد، خانه، عطر، ساعت، خوراکی خاص، کتاب و سفر جستجو کنید.',
    continueShopping: 'ادامه خرید',
    freeShippingQualified: 'سفارش شما واجد شرایط ارسال استاندارد رایگان است.',
    addMorePrefix: 'تنها',
    addMoreSuffix: 'دیگر تا ارسال استاندارد رایگان اضافه کنید.',
    deleteItem: 'حذف',
    deliveryPreview: 'پیش‌نمایش روش ارسال',
    promoPlaceholder: 'کد تخفیف (WELCOME10, GRAND20)',
    giftPlaceholder: 'کارت هدیه (GIFT50, EMP100)',
    apply: 'اعمال',
    redeem: 'ثبت کد',
    remove: 'حذف',
    subtotal: 'جمع جزء',
    promoSavings: 'تخفیف کد',
    giftCredit: 'اعتبار کارت هدیه',
    estimatedTotal: 'مبلغ نهایی تقریبی',
    proceedToCheckout: 'ادامه به تسویه حساب',

    returnToMarketplace: 'بازگشت به فروشگاه',
    checkoutTitle: 'تسویه حساب',
    stepContact: '۱. اطلاعات تماس گیرنده',
    fullName: 'نام و نام خانوادگی',
    emailAddress: 'نشانی ایمیل',
    phoneNumber: 'شماره تماس',
    stepDelivery: '۲. روش ارسال (۵ گزینه)',
    pickupLocationLabel: 'شعبه یا لاکر هوشمند تحویل',
    preferredDate: 'تاریخ تحویل دلخواه',
    timeWindow: 'بازه زمانی تحویل',
    streetAddress: 'نشانی دقیق پستی',
    stepPayment: '۳. شیوه پرداخت (۷ گزینه)',
    demoPaymentNotice: 'در این نسخه آزمایشی هیچ مبلغ واقعی برداشت نمی‌شود.',
    cardHolderName: 'نام دارنده کارت',
    last4Digits: '۴ رقم آخر کارت',
    paypalEmail: 'ایمیل حساب پی‌پال',
    applePayNotice:
      'آماده تایید سریع کیف‌پول دیجیتال. با ثبت سفارش، پرداخت با احراز هویت شبیه‌سازی می‌شود.',
    bnplNoticePrefix: 'پرداخت در ۴ قسط دوهفته‌ای بدون سود به مبلغ',
    bnplWeeks: ['امروز', 'هفته ۲', 'هفته ۴', 'هفته ۶'],
    bankIbanNote: 'شبا / IBAN: GB82 KANSO 2081 4400 1928 · موجودی تا ۴۸ ساعت رزرو می‌ماند.',
    bankRefLabel: 'نام فرستنده یا شماره پیگیری حواله',
    codNote:
      'مبلغ را هنگام تحویل به‌صورت نقدی یا با کارت‌خوان سیار به پیک بپردازید (۴ دلار کارمزد پیک).',
    giftCardLabel: 'کد کارت هدیه یا بن (مثلاً GIFT50 یا EMP100)',
    placeOrder: 'ثبت نهایی سفارش',
    demoCheckoutNote: 'تسویه آزمایشی — هیچ مبلغی از کارت کسر نمی‌شود.',
    orderSummary: 'خلاصه سفارش',
    itemsLabel: 'اقلام',
    orderTotal: 'مبلغ قابل پرداخت',
    payingWith: 'روش پرداخت:',
    feeSuffix: 'کارمزد',

    orderPlacedTitle: 'سفارش شما با موفقیت ثبت شد!',
    orderNumberPrefix: 'سفارش شماره',
    confirmationSavedFor: 'تاییدیه سفارش به صورت محلی برای این ایمیل ذخیره شد:',
    deliveryMethodLabel: 'روش ارسال',
    destinationLabel: 'مقصد تحویل',
    totalCharged: 'مبلغ کل:',
    itemsSubtotal: 'جمع اقلام',
    shippingHandling: 'هزینه ارسال',
    codFee: 'کارمزد پرداخت در محل',
    viewYourOrders: 'مشاهده سفارش‌ها',

    noOrdersYet: 'هنوز سفارشی ثبت نشده',
    noOrdersDesc: 'سفارش‌های تکمیل‌شده از همه دسته‌بندی‌ها با امکان خرید مجدد اینجا نمایش داده می‌شوند.',
    orderLabel: 'سفارش',
    estPrefix: 'تحویل تخمینی:',
    buyAgain: 'خرید دوباره',
    closeOrders: 'بستن پنل سفارش‌ها',

    servicesHeading: 'سرعت‌های ارسال و روش‌های پرداخت پذیرفته‌شده',
    servicesSubtitle:
      'همه سفارش‌ها در هر ۸ دسته‌بندی شامل بیمه کامل ارسال، فاکتور شفاف و ضمانت ۳۰ روزه بازگشت رایگان هستند.',
    fiveDeliveryHeading: '۵ سطح ارسال و تحویل حضوری',
    sevenPaymentHeading: '۷ شیوه پرداخت پشتیبانی‌شده',
    noFee: 'بدون کارمزد',

    backToTop: 'بازگشت به بالا',
    footerBlurb:
      'فروشگاه مستقل چندمنظوره با ۳۶ کالای برگزیده در ۸ دسته‌بندی، مشخصات کامل، ۵ روش ارسال و ۷ شیوه پرداخت امن.',
    shopDepartments: 'دسته‌بندی‌های فروشگاه',
    deliveryAndOrders: 'ارسال و سفارش‌ها',
    yourOrdersHistory: 'تاریخچه سفارش‌های شما',
    compareDeliveryPayment: 'مقایسه ۵ روش ارسال و ۷ شیوه پرداخت',
    todaysFlagshipDeals: 'پیشنهادهای ویژه امروز',
    promoAndGiftTitle: 'کدهای تخفیف و هدیه',
    footerNote: 'کانسو گودز · فروشگاه چندبخشی · سبد خرید و سفارش‌ها به‌صورت محلی ذخیره می‌شوند.',

    toastAddedPrefix: '',
    toastAddedSuffix: 'به سبد خرید اضافه شد',
    toastRemovedWish: 'از لیست علاقه‌مندی‌ها حذف شد',
    toastSavedWish: 'به علاقه‌مندی‌ها اضافه شد',
    errRequired: 'تکمیل این فیلد الزامی است',
    errEmail: 'یک نشانی ایمیل معتبر وارد کنید',
    errPromoInvalid: 'کد تخفیف نامعتبر یا غیرفعال است',
    errGiftInvalid: 'کد کارت هدیه نامعتبر است',
  },
};
