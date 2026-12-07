/* ============================================================
   SEHETY CARE — script.js
   ------------------------------------------------------------
   CONFIGURATION
   Replace the sample values below with your real business
   details before publishing.

   - whatsappNumber: international format, digits only,
     no "+" and no spaces (e.g. 201234567890).
   - phoneDisplay / phoneHref: shown and dialled on the site.
   - email: support email address.
   - social: full profile URLs (leave "" to show a "coming soon"
     message instead of a link).
   ============================================================ */

'use strict';

const CONFIG = {
  whatsappNumber: '201000000000',
  phoneDisplay: '+20 100 000 0000',
  phoneHref: '+201000000000',
  email: 'hello@sehetycare.com',
  social: {
    facebook: '',
    instagram: '',
    tiktok: ''
  }
};

/* ============================================================
   CATEGORIES & PRODUCTS (sample data)
   Replace / extend the arrays below to manage your catalog.
   ============================================================ */

const CATEGORIES = [
  { key: 'home-care', nameEn: 'Home Healthcare', nameAr: 'الرعاية المنزلية', icon: 'fa-solid fa-house-medical', descEn: 'Recovery and comfort essentials for care at home.', descAr: 'أساسيات التعافي والراحة للرعاية في المنزل.', image: 'images/products/home-care.jpg' },
  { key: 'mobility', nameEn: 'Mobility & Accessibility', nameAr: 'الحركة وسهولة الوصول', icon: 'fa-solid fa-wheelchair', descEn: 'Daily aids for safe, independent movement.', descAr: 'وسائل يومية لحركة آمنة ومستقلة.', image: 'images/products/sc004.jpg' },
  { key: 'equipment', nameEn: 'Medical Equipment', nameAr: 'الأجهزة الطبية', icon: 'fa-solid fa-stethoscope', descEn: 'Reliable devices for clinics and caregivers.', descAr: 'أجهزة موثوقة للعيادات ومقدمي الرعاية.', image: 'images/products/sc014.jpg' },
  { key: 'personal-care', nameEn: 'Personal Care', nameAr: 'العناية الشخصية', icon: 'fa-solid fa-hand-sparkles', descEn: 'Everyday comfort and hygiene essentials.', descAr: 'أساسيات الراحة والنظافة اليومية.', image: 'images/products/sc011.jpg' },
  { key: 'first-aid', nameEn: 'First Aid', nameAr: 'الإسعافات الأولية', icon: 'fa-solid fa-briefcase-medical', descEn: 'Kits and supplies for everyday moments.', descAr: 'حقائب ومستلزمات للحظات اليومية.', image: 'images/products/sc006.jpg' },
  { key: 'monitoring', nameEn: 'Monitoring Devices', nameAr: 'أجهزة المراقبة', icon: 'fa-solid fa-heart-pulse', descEn: 'Simple devices to track key health readings.', descAr: 'أجهزة بسيطة لمتابعة القراءات الصحية.', image: 'images/products/sc001.jpg' },
  { key: 'clinic', nameEn: 'Hospital & Clinic Supplies', nameAr: 'مستلزمات المستشفيات والعيادات', icon: 'fa-solid fa-hospital', descEn: 'Consumables for professional environments.', descAr: 'مستلزمات للبيئات المهنية.', image: 'images/products/sc013.jpg' }
];

const PRODUCTS = [
  { id: 'SC001', nameEn: 'Blood Pressure Monitor', nameAr: 'جهاز قياس ضغط الدم', descEn: 'Automatic upper-arm monitor with a large, easy-to-read display and memory for daily readings.', descAr: 'جهاز أوتوماتيكي لقياس الضغط من الذراع بشاشة كبيرة سهلة القراءة وذاكرة للقراءات اليومية.', price: 1850, category: 'monitoring', stock: 'in', icon: 'fa-solid fa-heart-pulse' },
  { id: 'SC002', nameEn: 'Digital Thermometer', nameAr: 'ميزان حرارة رقمي', descEn: 'Fast, flexible-tip digital thermometer for accurate everyday temperature checks.', descAr: 'ميزان حرارة رقمي سريع بطرف مرن لقياس دقيق لدرجة الحرارة يوميًا.', price: 245, category: 'monitoring', stock: 'in', icon: 'fa-solid fa-temperature-half' },
  { id: 'SC003', nameEn: 'Fingertip Pulse Oximeter', nameAr: 'جهاز قياس نسبة الأكسجين', descEn: 'Compact fingertip oximeter with a clear display for quick readings.', descAr: 'جهاز صغير لقياس نسبة الأكسجين في الدم بشاشة واضحة لقراءات سريعة.', price: 620, category: 'monitoring', stock: 'in', icon: 'fa-solid fa-lungs' },
  { id: 'SC004', nameEn: 'Foldable Wheelchair', nameAr: 'كرسي متحرك قابل للطي', descEn: 'Lightweight foldable wheelchair with a padded seat and easy-to-use brakes.', descAr: 'كرسي متحرك خفيف الوزن قابل للطي بمقعد مبطن وفرامل سهلة الاستخدام.', price: 3450, category: 'mobility', stock: 'in', icon: 'fa-solid fa-wheelchair' },
  { id: 'SC005', nameEn: 'Quad-Base Walking Cane', nameAr: 'عصا مشي بقاعدة رباعية', descEn: 'Adjustable walking cane with a stable four-point base for extra support.', descAr: 'عصا مشي قابلة للتعديل بقاعدة رباعية ثابتة لدعم إضافي.', price: 390, category: 'mobility', stock: 'in', icon: 'fa-solid fa-person-walking-with-cane' },
  { id: 'SC006', nameEn: 'Home First Aid Kit', nameAr: 'حقيبة إسعافات أولية منزلية', descEn: 'A well-organized starter kit with the everyday essentials for minor injuries.', descAr: 'حقيبة منظمة بمستلزمات أساسية للإصابات البسيطة اليومية.', price: 275, category: 'first-aid', stock: 'in', icon: 'fa-solid fa-briefcase-medical' },
  { id: 'SC007', nameEn: 'Adhesive Bandages (50 pcs)', nameAr: 'لاصقات طبية (٥٠ قطعة)', descEn: 'Breathable adhesive bandages in assorted sizes for small cuts and grazes.', descAr: 'لاصقات طبية مسامية بمقاسات متنوعة للجروح والخدوش الصغيرة.', price: 45, category: 'first-aid', stock: 'in', icon: 'fa-solid fa-bandage' },
  { id: 'SC008', nameEn: 'Digital Glucose Meter', nameAr: 'جهاز قياس السكر', descEn: 'Compact blood glucose meter with a clear display and fast results.', descAr: 'جهاز صغير لقياس سكر الدم بشاشة واضحة ونتائج سريعة.', price: 950, category: 'monitoring', stock: 'in', icon: 'fa-solid fa-droplet' },
  { id: 'SC009', nameEn: 'Compact Nebulizer', nameAr: 'جهاز بخار (نيبوليزر)', descEn: 'Quiet compressor nebulizer for convenient at-home respiratory support.', descAr: 'جهاز بخار هادئ للاستخدام المريح في المنزل.', price: 1290, category: 'home-care', stock: 'in', icon: 'fa-solid fa-wind' },
  { id: 'SC010', nameEn: 'Electric Heating Pad', nameAr: 'وسادة تدفئة كهربائية', descEn: 'Soft heating pad with adjustable heat settings and auto shut-off.', descAr: 'وسادة تدفئة ناعمة بإعدادات حرارة قابلة للتعديل وإيقاف تلقائي.', price: 320, category: 'personal-care', stock: 'in', icon: 'fa-solid fa-fire-flame-curved' },
  { id: 'SC011', nameEn: 'Compression Support Socks', nameAr: 'جوارب ضاغطة', descEn: 'Soft compression socks designed for everyday comfort and support.', descAr: 'جوارب ضاغطة ناعمة مصممة للراحة والدعم اليومي.', price: 180, category: 'personal-care', stock: 'low', icon: 'fa-solid fa-socks' },
  { id: 'SC012', nameEn: 'Disposable Gloves (100 pcs)', nameAr: 'قفازات طبية (١٠٠ قطعة)', descEn: 'Powder-free disposable gloves for home care and clinic use.', descAr: 'قفازات طبية خالية من البودرة للاستخدام المنزلي والعيادات.', price: 150, category: 'clinic', stock: 'in', icon: 'fa-solid fa-hand' },
  { id: 'SC013', nameEn: 'Surgical Face Masks (50 pcs)', nameAr: 'كمامات طبية (٥٠ قطعة)', descEn: 'Comfortable three-layer face masks with soft ear loops.', descAr: 'كمامات طبية بثلاث طبقات مريحة بحلقات أذن ناعمة.', price: 120, category: 'clinic', stock: 'in', icon: 'fa-solid fa-head-side-mask' },
  { id: 'SC014', nameEn: 'Dual-Head Stethoscope', nameAr: 'سماعة طبية مزدوجة', descEn: 'Durable dual-head stethoscope for clear everyday auscultation.', descAr: 'سماعة طبية مزدوجة الرأس متينة لفحص واضح يوميًا.', price: 480, category: 'equipment', stock: 'in', icon: 'fa-solid fa-stethoscope' },
  { id: 'SC015', nameEn: 'Bedside Commode Chair', nameAr: 'كرسي حمام متنقل', descEn: 'Sturdy bedside commode chair with a comfortable seat and easy-clean frame.', descAr: 'كرسي حمام متنقل متين بمقعد مريح وإطار سهل التنظيف.', price: 1450, category: 'home-care', stock: 'in', icon: 'fa-solid fa-toilet' },
  { id: 'SC016', nameEn: 'Infrared Forehead Thermometer', nameAr: 'ميزان حرارة بالأشعة', descEn: 'Contactless forehead thermometer for quick, comfortable readings.', descAr: 'ميزان حرارة بدون تلامس لقراءات سريعة ومريحة.', price: 380, category: 'monitoring', stock: 'in', icon: 'fa-solid fa-temperature-high' }
];

const TINTS = {
  monitoring: ['#eaf6fc', '#d6eef7'],
  mobility: ['#e6f7f6', '#cdf0ee'],
  'first-aid': ['#fdf3ec', '#fbe6d8'],
  equipment: ['#eef1fb', '#dbe2f7'],
  'home-care': ['#eaf7f1', '#d3efe1'],
  'personal-care': ['#f8eef8', '#f0dcef'],
  clinic: ['#eef4f9', '#dbe8f2']
};

/* ============================================================
   TRANSLATIONS
   ============================================================ */

const I18N = {
  en: {
    'nav.home': 'Home',
    'nav.products': 'Products',
    'nav.categories': 'Categories',
    'nav.about': 'About Us',
    'nav.contact': 'Contact',
    'nav.whatsapp': 'WhatsApp',
    'nav.cartOpen': 'Open cart',
    'nav.menu': 'Open menu',
    'nav.close': 'Close',
    'nav.scan': 'Scan to Order',
    'nav.whatsappOrder': 'Order on WhatsApp',

    'hero.eyebrow': 'Premium Medical Supplies',
    'hero.titleA': 'Your Health,',
    'hero.titleB': 'Our Care',
    'hero.subtitle': 'Discover trusted medical supplies, healthcare essentials, and reliable products delivered with care.',
    'hero.cta1': 'Explore Products',
    'hero.cta2': 'Shop Through WhatsApp',
    'hero.chip1': 'Original products',
    'hero.chip2': 'Clear information',
    'hero.chip3': 'Friendly support',
    'hero.float1Title': 'Fast delivery',
    'hero.float1Sub': 'Right to your door',
    'hero.float2Title': 'Care support',
    'hero.float2Sub': 'We help you choose',
    'hero.live': 'Trusted healthcare essentials',

    'trust.eyebrow': 'Why Sehety Care',
    'trust.title': 'Care you can trust, at every step',
    'trust.t1t': 'Original Products Only',
    'trust.t1d': 'We source genuine products from reliable suppliers.',
    'trust.t2t': 'Fair and Transparent Prices',
    'trust.t2d': 'Clear prices with no hidden extras.',
    'trust.t3t': 'Fast Delivery',
    'trust.t3d': 'Prompt delivery with careful packaging.',
    'trust.t4t': 'Clear Product Information',
    'trust.t4d': 'Simple descriptions to help you choose well.',
    'trust.t5t': 'Customer Support',
    'trust.t5d': 'Friendly help before and after your order.',
    'trust.t6t': 'Respect for Privacy',
    'trust.t6d': 'Your details stay private and secure.',

    'categories.eyebrow': 'Shop by Category',
    'categories.title': 'Find what you need, simply',
    'categories.subtitle': 'Browse clear, organized categories designed for easy everyday shopping.',
    'categories.browse': 'Browse Products',
    'categories.count': 'products',

    'catalog.eyebrow': 'Our Products',
    'catalog.title': 'Trusted essentials for every home',
    'catalog.subtitle': 'Search, filter and add to cart in a few taps, or order directly through WhatsApp.',
    'catalog.search': 'Search products',
    'catalog.searchPlaceholder': 'Search products...',
    'catalog.categoryLabel': 'Filter by category',
    'catalog.allCategories': 'All Categories',
    'catalog.sortLabel': 'Sort by',
    'catalog.sortDefault': 'Featured',
    'catalog.sortPriceAsc': 'Price: Low to High',
    'catalog.sortPriceDesc': 'Price: High to Low',
    'catalog.sortNameAsc': 'Name: A to Z',
    'catalog.emptyTitle': 'No products found',
    'catalog.emptyDesc': 'Try a different search term or browse all categories.',
    'catalog.reset': 'Reset filters',
    'catalog.showing': 'Showing {count} products',
    'catalog.addCart': 'Add to Cart',
    'catalog.waOrder': 'WhatsApp',
    'catalog.details': 'Details',
    'catalog.inStock': 'In stock',
    'catalog.lowStock': 'Low stock',

    'cart.title': 'Your Cart',
    'cart.subtitle': 'Review your items before checkout.',
    'cart.emptyTitle': 'Your cart is empty',
    'cart.emptyDesc': 'Browse our products and add the items you need.',
    'cart.browse': 'Browse Products',
    'cart.subtotal': 'Subtotal',
    'cart.deliveryNote': 'Delivery is confirmed with you on WhatsApp.',
    'cart.checkout': 'Checkout on WhatsApp',
    'cart.continue': 'Continue Shopping',
    'cart.clear': 'Clear Cart',
    'cart.remove': 'Remove',
    'cart.qty': 'Quantity',
    'cart.inc': 'Increase quantity',
    'cart.dec': 'Decrease quantity',

    'checkout.title': 'Complete your order',
    'checkout.subtitle': 'We will prepare a WhatsApp message for you to review and send.',
    'checkout.name': 'Full name',
    'checkout.namePh': 'Your name',
    'checkout.phone': 'Phone number',
    'checkout.phonePh': '01XXXXXXXXX',
    'checkout.address': 'Delivery address',
    'checkout.addressPh': 'City, area, street and building',
    'checkout.notes': 'Notes',
    'checkout.optional': '(optional)',
    'checkout.notesPh': 'Any delivery instructions or questions',
    'checkout.total': 'Total',
    'checkout.send': 'Send Order on WhatsApp',
    'checkout.secureNote': 'Your details are private and only used to process your order.',

    'qr.eyebrow': 'Scan and Order',
    'qr.title': 'Scan the code, start a conversation',
    'qr.subtitle': 'Point your phone camera at our WhatsApp QR code to chat with our team instantly, with no typing needed.',
    'qr.step1t': 'Open your camera',
    'qr.step1d': 'Use any phone camera or QR scanner.',
    'qr.step2t': 'Scan the code',
    'qr.step2d': 'Hold steady until the link appears.',
    'qr.step3t': 'Say hello',
    'qr.step3d': 'WhatsApp opens with a ready message.',
    'qr.scanTitle': 'Scan to Order',
    'qr.scanDesc': 'Scan the code to open our WhatsApp business chat.',
    'qr.numberLabel': 'WhatsApp',
    'qr.download': 'Download QR',
    'qr.print': 'Print QR',

    'about.eyebrow': 'About Sehety Care',
    'about.title': 'More Than a Store... A Healthcare Partner',
    'about.lead': 'Sehety Care was built around one simple idea: buying medical supplies should feel clear, calm, and human.',
    'about.p1': 'We help families, caregivers, patients and healthcare professionals find suitable supplies, with honest product information and respectful service at every step.',
    'about.p2': 'From everyday essentials to home healthcare, our focus is convenience, accessibility and trust, so you can shop with confidence.',
    'about.pill1': 'Helpful guidance',
    'about.pill2': 'Clear information',
    'about.pill3': 'Respectful service',
    'about.pill4': 'Accessible shopping',
    'about.cta': 'Talk to our team',
    'about.badgeTitle': 'Care, not just products',
    'about.badgeSub': 'Here to help you choose with confidence',

    'support.eyebrow': 'We are Here to Help',
    'support.title': 'Customer support, the human way',
    'support.subtitle': 'Have a question? Reach us in the way that feels easiest for you.',
    'support.waTitle': 'WhatsApp Support',
    'support.waDesc': 'Chat with our team for quick, friendly help.',
    'support.waBtn': 'Chat on WhatsApp',
    'support.phoneTitle': 'Call Us',
    'support.phoneDesc': 'Speak directly with a member of our team.',
    'support.phoneBtn': 'Call now',
    'support.emailTitle': 'Email Us',
    'support.emailDesc': 'Send your question and we will reply as soon as we can.',
    'support.emailBtn': 'Send email',
    'support.faqTitle': 'Frequently Asked Questions',
    'support.faq1q': 'How do I place an order?',
    'support.faq1a': 'Add products to your cart, then choose Checkout on WhatsApp. Fill in your name, phone and address, and we will prepare a message for you to review and send.',
    'support.faq2q': 'Can I order directly through WhatsApp?',
    'support.faq2a': 'Yes. Every product has a WhatsApp button, and you can also scan our business QR code to start a chat with our team.',
    'support.faq3q': 'How does delivery work?',
    'support.faq3a': 'Delivery times and fees are confirmed on WhatsApp based on your location. We agree the details with you before dispatch.',
    'support.faq4q': 'What is your return policy?',
    'support.faq4a': 'For safety and hygiene reasons, some products cannot be returned once opened. Please contact us on WhatsApp and we will review your case fairly.',
    'support.faq5q': 'Is my information kept private?',
    'support.faq5a': 'Yes. Your details are used only to process your order and communicate with you. We do not sell your information.',
    'support.deliveryTitle': 'Delivery Information',
    'support.deliveryDesc': 'We confirm delivery time and cost with you on WhatsApp before your order is dispatched.',
    'support.returnsTitle': 'Return Policy',
    'support.returnsDesc': 'Unopened items may be eligible for return. Contact us and we will help you find the best solution.',
    'support.formTitle': 'Send a message',
    'support.formDesc': 'Fill in the form and we will continue the conversation on WhatsApp.',
    'support.formMessage': 'Your message',
    'support.formMessagePh': 'How can we help?',
    'support.formSubmit': 'Send via WhatsApp',
    'support.formSuccess': 'Opening WhatsApp with your message...',

    'footer.tagline': 'Your Health, Our Care. More than a store, a healthcare partner.',
    'footer.quickTitle': 'Quick Links',
    'footer.catsTitle': 'Categories',
    'footer.contactTitle': 'Get in Touch',
    'footer.wa': 'Chat on WhatsApp',
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms and Conditions',

    'toast.added': '{name} added to cart',
    'toast.removed': 'Item removed from cart',
    'toast.cleared': 'Cart cleared',
    'toast.emptyCart': 'Your cart is empty',
    'toast.maxQty': 'Maximum quantity reached',
    'toast.qrDownloaded': 'QR code downloaded',
    'toast.qrFailed': 'Could not download the code. Please try again.',
    'toast.openingWa': 'Opening WhatsApp...',
    'toast.waReady': 'Review the message and send it in WhatsApp.',
    'toast.socialSoon': '{platform} link coming soon',

    'err.name': 'Please enter your name.',
    'err.phone': 'Please enter a valid phone number.',
    'err.address': 'Please enter your delivery address.',
    'err.message': 'Please write your message.',

    'details.scan': 'Scan to ask about this product',
    'details.id': 'Product ID',
    'details.order': 'Order on WhatsApp',
    'details.qrFail': 'QR code is unavailable right now.',

    'legal.privacyTitle': 'Privacy Policy',
    'legal.termsTitle': 'Terms and Conditions'
  },

  ar: {
    'nav.home': 'الرئيسية',
    'nav.products': 'المنتجات',
    'nav.categories': 'الفئات',
    'nav.about': 'من نحن',
    'nav.contact': 'اتصل بنا',
    'nav.whatsapp': 'واتساب',
    'nav.cartOpen': 'فتح السلة',
    'nav.menu': 'فتح القائمة',
    'nav.close': 'إغلاق',
    'nav.scan': 'امسح واطلب',
    'nav.whatsappOrder': 'اطلب عبر واتساب',

    'hero.eyebrow': 'مستلزمات طبية موثوقة',
    'hero.titleA': 'صحتك تهمنا،',
    'hero.titleB': 'ورعايتك مسؤوليتنا',
    'hero.subtitle': 'اكتشف مستلزمات طبية موثوقة وأساسيات الرعاية الصحية ومنتجات يطمئن لها قلبك، تُوصَّل بعناية.',
    'hero.cta1': 'تصفّح المنتجات',
    'hero.cta2': 'تسوّق عبر واتساب',
    'hero.chip1': 'منتجات أصلية',
    'hero.chip2': 'معلومات واضحة',
    'hero.chip3': 'دعم ودود',
    'hero.float1Title': 'توصيل سريع',
    'hero.float1Sub': 'حتى باب منزلك',
    'hero.float2Title': 'دعم الرعاية',
    'hero.float2Sub': 'نساعدك في الاختيار',
    'hero.live': 'أساسيات رعاية صحية موثوقة',

    'trust.eyebrow': 'لماذا صحتي كير',
    'trust.title': 'رعاية تطمئن إليها في كل خطوة',
    'trust.t1t': 'منتجات أصلية فقط',
    'trust.t1d': 'نوفّر منتجات أصلية من موردين موثوقين.',
    'trust.t2t': 'أسعار عادلة وشفافة',
    'trust.t2d': 'أسعار واضحة دون أي تكاليف خفية.',
    'trust.t3t': 'توصيل سريع',
    'trust.t3d': 'توصيل سريع مع تغليف بعناية.',
    'trust.t4t': 'معلومات واضحة عن المنتج',
    'trust.t4d': 'وصف بسيط يساعدك على الاختيار بثقة.',
    'trust.t5t': 'دعم العملاء',
    'trust.t5d': 'مساعدة ودودة قبل الطلب وبعده.',
    'trust.t6t': 'احترام الخصوصية',
    'trust.t6d': 'بياناتك تبقى خاصة وآمنة.',

    'categories.eyebrow': 'تسوّق حسب الفئة',
    'categories.title': 'اعثر على ما تحتاجه بسهولة',
    'categories.subtitle': 'تصفّح فئات منظمة وواضحة صُممت لتسهيل التسوّق اليومي.',
    'categories.browse': 'تصفّح المنتجات',
    'categories.count': 'منتج',

    'catalog.eyebrow': 'منتجاتنا',
    'catalog.title': 'أساسيات موثوقة لكل منزل',
    'catalog.subtitle': 'ابحث وفلتر وأضف إلى السلة بلمسات قليلة، أو اطلب مباشرة عبر واتساب.',
    'catalog.search': 'البحث في المنتجات',
    'catalog.searchPlaceholder': 'ابحث عن منتج...',
    'catalog.categoryLabel': 'التصفية حسب الفئة',
    'catalog.allCategories': 'كل الفئات',
    'catalog.sortLabel': 'ترتيب حسب',
    'catalog.sortDefault': 'المميزة',
    'catalog.sortPriceAsc': 'السعر: من الأقل للأعلى',
    'catalog.sortPriceDesc': 'السعر: من الأعلى للأقل',
    'catalog.sortNameAsc': 'الاسم: أ إلى ي',
    'catalog.emptyTitle': 'لا توجد منتجات مطابقة',
    'catalog.emptyDesc': 'جرّب كلمة بحث أخرى أو تصفّح كل الفئات.',
    'catalog.reset': 'إعادة تعيين الفلاتر',
    'catalog.showing': 'عرض {count} منتج',
    'catalog.addCart': 'أضف إلى السلة',
    'catalog.waOrder': 'واتساب',
    'catalog.details': 'التفاصيل',
    'catalog.inStock': 'متوفر',
    'catalog.lowStock': 'كمية محدودة',

    'cart.title': 'سلّتك',
    'cart.subtitle': 'راجع منتجاتك قبل إتمام الطلب.',
    'cart.emptyTitle': 'سلّتك فارغة',
    'cart.emptyDesc': 'تصفّح منتجاتنا وأضف ما تحتاجه.',
    'cart.browse': 'تصفّح المنتجات',
    'cart.subtotal': 'الإجمالي الفرعي',
    'cart.deliveryNote': 'يتم تأكيد التوصيل معك عبر واتساب.',
    'cart.checkout': 'إتمام الطلب عبر واتساب',
    'cart.continue': 'متابعة التسوّق',
    'cart.clear': 'تفريغ السلة',
    'cart.remove': 'إزالة',
    'cart.qty': 'الكمية',
    'cart.inc': 'زيادة الكمية',
    'cart.dec': 'تقليل الكمية',

    'checkout.title': 'أكمل طلبك',
    'checkout.subtitle': 'سنُجهّز لك رسالة واتساب لمراجعتها وإرسالها.',
    'checkout.name': 'الاسم الكامل',
    'checkout.namePh': 'اسمك',
    'checkout.phone': 'رقم الهاتف',
    'checkout.phonePh': '01XXXXXXXXX',
    'checkout.address': 'عنوان التوصيل',
    'checkout.addressPh': 'المدينة، المنطقة، الشارع ورقم المبنى',
    'checkout.notes': 'ملاحظات',
    'checkout.optional': '(اختياري)',
    'checkout.notesPh': 'أي تعليمات توصيل أو أسئلة',
    'checkout.total': 'الإجمالي',
    'checkout.send': 'أرسل الطلب عبر واتساب',
    'checkout.secureNote': 'بياناتك خاصة وتُستخدم فقط لمعالجة طلبك.',

    'qr.eyebrow': 'امسح واطلب',
    'qr.title': 'امسح الرمز وابدأ المحادثة',
    'qr.subtitle': 'وجّه كاميرا هاتفك إلى رمز واتساب للدردشة مع فريقنا فورًا، دون كتابة.',
    'qr.step1t': 'افتح الكاميرا',
    'qr.step1d': 'استخدم كاميرا هاتفك أو أي ماسح رموز.',
    'qr.step2t': 'امسح الرمز',
    'qr.step2d': 'ثبّت يدك حتى يظهر الرابط.',
    'qr.step3t': 'قل مرحبًا',
    'qr.step3d': 'يفتح واتساب برسالة جاهزة.',
    'qr.scanTitle': 'امسح للطلب',
    'qr.scanDesc': 'امسح الرمز لفتح محادثة واتساب للأعمال.',
    'qr.numberLabel': 'واتساب',
    'qr.download': 'تنزيل الرمز',
    'qr.print': 'طباعة الرمز',

    'about.eyebrow': 'عن صحتي كير',
    'about.title': 'أكثر من متجر... شريك في الرعاية الصحية',
    'about.lead': 'تأسست صحتي كير حول فكرة بسيطة: شراء المستلزمات الطبية يجب أن يكون واضحًا ومريحًا وإنسانيًا.',
    'about.p1': 'نساعد العائلات ومقدمي الرعاية والمرضى والمهنيين الصحيين على إيجاد المستلزمات المناسبة، بمعلومات صادقة وخدمة تحترم الجميع.',
    'about.p2': 'من الأساسيات اليومية إلى الرعاية المنزلية، تركيزنا على الراحة وسهولة الوصول والثقة، لتتسوّق باطمئنان.',
    'about.pill1': 'إرشاد مفيد',
    'about.pill2': 'معلومات واضحة',
    'about.pill3': 'خدمة محترمة',
    'about.pill4': 'تسوّق سهل',
    'about.cta': 'تحدّث مع فريقنا',
    'about.badgeTitle': 'رعاية، لا مجرد منتجات',
    'about.badgeSub': 'هنا لمساعدتك على الاختيار بثقة',

    'support.eyebrow': 'نحن هنا لمساعدتك',
    'support.title': 'دعم العملاء بطريقة إنسانية',
    'support.subtitle': 'لديك سؤال؟ تواصل معنا بالطريقة الأسهل لك.',
    'support.waTitle': 'الدعم عبر واتساب',
    'support.waDesc': 'دردش مع فريقنا للحصول على مساعدة سريعة وودودة.',
    'support.waBtn': 'دردش على واتساب',
    'support.phoneTitle': 'اتصل بنا',
    'support.phoneDesc': 'تحدّث مباشرة مع أحد أعضاء فريقنا.',
    'support.phoneBtn': 'اتصل الآن',
    'support.emailTitle': 'راسلنا بالبريد',
    'support.emailDesc': 'أرسل سؤالك وسنرد في أقرب وقت ممكن.',
    'support.emailBtn': 'أرسل بريدًا',
    'support.faqTitle': 'الأسئلة الشائعة',
    'support.faq1q': 'كيف أضع طلبًا؟',
    'support.faq1a': 'أضف المنتجات إلى السلة، ثم اختر «إتمام الطلب عبر واتساب». املأ اسمك وهاتفك وعنوانك، وسنجهّز رسالة لتراجعها وترسلها.',
    'support.faq2q': 'هل يمكنني الطلب مباشرة عبر واتساب؟',
    'support.faq2a': 'نعم. كل منتج له زر واتساب، ويمكنك أيضًا مسح رمز واتساب الخاص بنا لبدء محادثة مع فريقنا.',
    'support.faq3q': 'كيف يتم التوصيل؟',
    'support.faq3a': 'يتم تأكيد مواعيد التوصيل والرسوم عبر واتساب حسب موقعك. نتفق على التفاصيل معك قبل الشحن.',
    'support.faq4q': 'ما سياسة الاسترجاع؟',
    'support.faq4a': 'لأسباب تتعلق بالسلامة والنظافة، بعض المنتجات لا يمكن استرجاعها بعد فتحها. تواصل معنا عبر واتساب وسنراجع حالتك بإنصاف.',
    'support.faq5q': 'هل بياناتي خاصة؟',
    'support.faq5a': 'نعم. تُستخدم بياناتك فقط لمعالجة طلبك والتواصل معك، ولا نبيع معلوماتك.',
    'support.deliveryTitle': 'معلومات التوصيل',
    'support.deliveryDesc': 'نؤكد وقت التوصيل وتكلفته معك عبر واتساب قبل شحن طلبك.',
    'support.returnsTitle': 'سياسة الاسترجاع',
    'support.returnsDesc': 'قد تكون المنتجات غير المفتوحة مؤهلة للاسترجاع. تواصل معنا وسنساعدك في إيجاد أفضل حل.',
    'support.formTitle': 'أرسل رسالة',
    'support.formDesc': 'املأ النموذج وسنكمل المحادثة عبر واتساب.',
    'support.formMessage': 'رسالتك',
    'support.formMessagePh': 'كيف يمكننا مساعدتك؟',
    'support.formSubmit': 'أرسل عبر واتساب',
    'support.formSuccess': 'جارٍ فتح واتساب برسالتك...',

    'footer.tagline': 'صحتك تهمنا. أكثر من متجر، شريك في الرعاية الصحية.',
    'footer.quickTitle': 'روابط سريعة',
    'footer.catsTitle': 'الفئات',
    'footer.contactTitle': 'تواصل معنا',
    'footer.wa': 'الدردشة على واتساب',
    'footer.rights': 'كل الحقوق محفوظة.',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'الشروط والأحكام',

    'toast.added': 'تمت إضافة {name} إلى السلة',
    'toast.removed': 'تمت إزالة المنتج من السلة',
    'toast.cleared': 'تم تفريغ السلة',
    'toast.emptyCart': 'سلّتك فارغة',
    'toast.maxQty': 'تم الوصول للحد الأقصى للكمية',
    'toast.qrDownloaded': 'تم تنزيل رمز QR',
    'toast.qrFailed': 'تعذّر تنزيل الرمز، جرّب مرة أخرى.',
    'toast.openingWa': 'جارٍ فتح واتساب...',
    'toast.waReady': 'راجع الرسالة وأرسلها من واتساب.',
    'toast.socialSoon': 'رابط {platform} قريبًا',

    'err.name': 'يرجى إدخال اسمك.',
    'err.phone': 'يرجى إدخال رقم هاتف صحيح.',
    'err.address': 'يرجى إدخال عنوان التوصيل.',
    'err.message': 'يرجى كتابة رسالتك.',

    'details.scan': 'امسح للاستفسار عن هذا المنتج',
    'details.id': 'رقم المنتج',
    'details.order': 'اطلب عبر واتساب',
    'details.qrFail': 'رمز QR غير متاح حاليًا.',

    'legal.privacyTitle': 'سياسة الخصوصية',
    'legal.termsTitle': 'الشروط والأحكام'
  }
};

/* ============================================================
   STATE & STORAGE
   ============================================================ */

const CART_KEY = 'sehety.cart.v1';
const LANG_KEY = 'sehety.lang.v1';

const productMap = new Map(PRODUCTS.map((p) => [p.id, p]));

function clamp(n, min, max) {
  return Math.min(Math.max(n, min), max);
}

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY));
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((it) => it && productMap.has(it.id))
      .map((it) => ({ id: it.id, qty: clamp(parseInt(it.qty, 10) || 1, 1, 99) }));
  } catch (err) {
    return [];
  }
}

function loadLang() {
  const saved = localStorage.getItem(LANG_KEY);
  return saved === 'ar' ? 'ar' : 'en';
}

const state = {
  lang: loadLang(),
  filters: { search: '', category: 'all', sort: 'default' },
  cart: loadCart(),
  detailId: null,
  lastFocus: null
};

/* ============================================================
   HELPERS
   ============================================================ */

const $ = (id) => document.getElementById(id);
const qs = (sel, root) => (root || document).querySelector(sel);
const qsa = (sel, root) => Array.from((root || document).querySelectorAll(sel));

function esc(str) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(str).replace(/[&<>"']/g, (m) => map[m]);
}

function t(key) {
  const dict = I18N[state.lang] || I18N.en;
  if (dict[key] !== undefined) return dict[key];
  if (I18N.en[key] !== undefined) return I18N.en[key];
  return key;
}

function tf(key, vars) {
  let str = t(key);
  Object.keys(vars || {}).forEach((k) => {
    str = str.split('{' + k + '}').join(vars[k]);
  });
  return str;
}

function pName(p) {
  return state.lang === 'ar' ? p.nameAr : p.nameEn;
}

function pDesc(p) {
  return state.lang === 'ar' ? p.descAr : p.descEn;
}

function catName(c) {
  return state.lang === 'ar' ? c.nameAr : c.nameEn;
}

function catDesc(c) {
  return state.lang === 'ar' ? c.descAr : c.descEn;
}

function getCategory(key) {
  return CATEGORIES.find((c) => c.key === key);
}

function getProduct(id) {
  return productMap.get(id);
}

function formatPrice(value) {
  const num = Number(value).toLocaleString('en-US');
  return state.lang === 'ar' ? num + ' ج.م' : num + ' EGP';
}

function formatNumber(value) {
  return Number(value).toLocaleString('en-US');
}

function stockLabel(p) {
  return p.stock === 'low' ? t('catalog.lowStock') : t('catalog.inStock');
}

function stockBadgeHTML(p) {
  return `<span class='stock-badge${p.stock === 'low' ? ' low' : ''}'><i class='fa-solid fa-circle' aria-hidden='true'></i>${esc(stockLabel(p))}</span>`;
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function persistCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
  } catch (err) {}
}

/* ============================================================
   WHATSAPP MESSAGE BUILDING
   ============================================================ */

function waUrl(text) {
  return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text);
}

function generalWaText() {
  return state.lang === 'ar'
    ? 'مرحبًا صحتي كير،\n\nأرغب في معرفة المزيد عن منتجاتكم.'
    : 'Hello Sehety Care,\n\nI would like to know more about your products.';
}

function productAskUrl(p) {
  const text = state.lang === 'ar'
    ? 'مرحبًا صحتي كير، أرغب في الاستفسار عن المنتج رقم: ' + p.id + ' – ' + pName(p) + '.'
    : 'Hello Sehety Care, I would like to ask about Product ID: ' + p.id + ' – ' + pName(p) + '.';
  return waUrl(text);
}

function productOrderUrl(p, qty) {
  const q = clamp(parseInt(qty, 10) || 1, 1, 99);
  const text = state.lang === 'ar'
    ? 'مرحبًا صحتي كير،\n\nأرغب في طلب:\n- ' + pName(p) + ' (' + p.id + ') × ' + q + '\n\nيرجى تأكيد التوفر وتفاصيل التوصيل.\n\nشكرًا لكم.'
    : 'Hello Sehety Care,\n\nI would like to order:\n- ' + pName(p) + ' (' + p.id + ') × ' + q + '\n\nPlease confirm availability and delivery details.\n\nThank you.';
  return waUrl(text);
}

function subtotal() {
  return state.cart.reduce((sum, it) => {
    const p = getProduct(it.id);
    return sum + (p ? p.price * it.qty : 0);
  }, 0);
}

function orderMessage(customer) {
  const ar = state.lang === 'ar';
  const lines = [];
  if (ar) {
    lines.push('مرحبًا صحتي كير،', '', 'أرغب في تقديم طلب.', '');
    lines.push('الاسم: ' + customer.name);
    lines.push('الهاتف: ' + customer.phone);
    lines.push('العنوان: ' + customer.address);
    if (customer.notes && customer.notes.trim()) lines.push('ملاحظات: ' + customer.notes.trim());
    lines.push('', 'المنتجات:');
    state.cart.forEach((it) => {
      const p = getProduct(it.id);
      if (p) lines.push('- ' + pName(p) + ' × ' + it.qty + ' — ' + formatPrice(p.price * it.qty));
    });
    lines.push('', 'الإجمالي: ' + formatPrice(subtotal()), '', 'يرجى تأكيد التوفر وتفاصيل التوصيل.', '', 'شكرًا لكم.');
  } else {
    lines.push('Hello Sehety Care,', '', 'I would like to place an order.', '');
    lines.push('Customer Name: ' + customer.name);
    lines.push('Phone: ' + customer.phone);
    lines.push('Address: ' + customer.address);
    if (customer.notes && customer.notes.trim()) lines.push('Notes: ' + customer.notes.trim());
    lines.push('', 'Products:');
    state.cart.forEach((it) => {
      const p = getProduct(it.id);
      if (p) lines.push('- ' + pName(p) + ' × ' + it.qty + ' — ' + formatPrice(p.price * it.qty));
    });
    lines.push('', 'Total: ' + formatPrice(subtotal()), '', 'Please confirm availability and delivery details.', '', 'Thank you.');
  }
  return lines.join('\n');
}

function openWa(url) {
  window.open(url, '_blank', 'noopener');
  toast(t('toast.openingWa'), 'info');
}

function refreshWaLinks() {
  const href = waUrl(generalWaText());
  qsa('[data-wa-link]').forEach((a) => {
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  });
}

/* ============================================================
   TOASTS
   ============================================================ */

function toast(message, type) {
  const container = $('toastContainer');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'toast ' + (type || 'info');
  const icon = type === 'success' ? 'fa-circle-check' : type === 'warn' ? 'fa-triangle-exclamation' : 'fa-circle-info';
  el.innerHTML = `<i class='fa-solid ${icon}' aria-hidden='true'></i><span></span>`;
  el.querySelector('span').textContent = message;
  container.appendChild(el);
  window.setTimeout(() => {
    el.classList.add('is-leaving');
    window.setTimeout(() => el.remove(), 280);
  }, 3200);
}

/* ============================================================
   I18N APPLICATION
   ============================================================ */

function applyLanguage(lang) {
  state.lang = lang === 'ar' ? 'ar' : 'en';
  const isAr = state.lang === 'ar';

  document.documentElement.lang = state.lang;
  document.documentElement.dir = isAr ? 'rtl' : 'ltr';
  document.title = isAr ? 'صحتي كير — صحتك تهمنا' : 'Sehety Care — Your Health, Our Care';
  try {
    localStorage.setItem(LANG_KEY, state.lang);
  } catch (err) {}

  qsa('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === state.lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  qsa('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  qsa('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  qsa('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });

  buildCategoryFilter();
  renderCategories();
  renderFooterCategories();
  renderProducts();
  renderCart();
  refreshWaLinks();
  updateConfigLinks();
  generateBusinessQR();

  if (state.detailId && $('detailsModal') && $('detailsModal').classList.contains('is-open')) {
    renderDetailsContent(state.detailId);
  }
  if ($('checkoutModal') && $('checkoutModal').classList.contains('is-open')) {
    renderCheckoutSummary();
  }
}

/* ============================================================
   CATEGORIES
   ============================================================ */

function renderCategories() {
  const grid = $('categoryGrid');
  if (!grid) return;
  grid.innerHTML = CATEGORIES.map((c) => {
    const count = PRODUCTS.filter((p) => p.category === c.key).length;
    return `<article class='category-card'>
      <div class='category-media'>
        <img class='category-photo' src='${esc(c.image)}' alt='' width='1000' height='750' loading='lazy' decoding='async' onload="this.closest('.category-media').classList.add('has-photo')" onerror="this.remove()" />
        <span class='category-count'>${count} ${esc(t('categories.count'))}</span>
        <span class='category-ic'><i class='${c.icon}' aria-hidden='true'></i></span>
      </div>
      <div class='category-body'>
        <h3>${esc(catName(c))}</h3>
        <p>${esc(catDesc(c))}</p>
        <button type='button' class='cat-browse' data-cat='${c.key}'>
          ${esc(t('categories.browse'))} <i class='fa-solid fa-arrow-right' aria-hidden='true'></i>
        </button>
      </div>
    </article>`;
  }).join('');
}

function renderFooterCategories() {
  const list = $('footerCategories');
  if (!list) return;
  list.innerHTML = CATEGORIES.map(
    (c) => `<li><a href='#products' data-footer-cat='${c.key}'>${esc(catName(c))}</a></li>`
  ).join('');
}

function buildCategoryFilter() {
  const select = $('categoryFilter');
  if (!select) return;
  select.innerHTML =
    `<option value='all'>${esc(t('catalog.allCategories'))}</option>` +
    CATEGORIES.map((c) => `<option value='${c.key}'>${esc(catName(c))}</option>`).join('');
  const exists = CATEGORIES.some((c) => c.key === state.filters.category);
  if (!exists) state.filters.category = 'all';
  select.value = state.filters.category;
}

/* ============================================================
   PRODUCTS
   ============================================================ */

function getFilteredProducts() {
  const query = state.filters.search.trim().toLowerCase();
  let list = PRODUCTS.slice();

  if (state.filters.category !== 'all') {
    list = list.filter((p) => p.category === state.filters.category);
  }

  if (query) {
    list = list.filter((p) => {
      const cat = getCategory(p.category);
      const haystack = [
        p.nameEn, p.nameAr, p.descEn, p.descAr, p.id,
        cat ? cat.nameEn : '', cat ? cat.nameAr : ''
      ].join(' ').toLowerCase();
      return haystack.includes(query);
    });
  }

  switch (state.filters.sort) {
    case 'price-asc':
      list.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      list.sort((a, b) => b.price - a.price);
      break;
    case 'name-asc':
      list.sort((a, b) => pName(a).localeCompare(pName(b), state.lang));
      break;
    default:
      break;
  }
  return list;
}

function productImage(p) {
  return `images/products/${p.id.toLowerCase()}.jpg`;
}

function productCardHTML(p) {
  const tint = TINTS[p.category] || TINTS.monitoring;
  const cat = getCategory(p.category);
  return `<article class='product-card' data-id='${p.id}'>
    <div class='product-media' style='--media-a:${tint[0]};--media-b:${tint[1]}'>
      <img class='product-photo' src='${esc(productImage(p))}' alt='' width='1000' height='750' loading='lazy' decoding='async' onload="this.closest('.product-media').classList.add('has-photo')" onerror="this.remove()" />
      <span class='product-id'>${p.id}</span>
      ${stockBadgeHTML(p)}
      <span class='product-media-icon'><i class='${p.icon}' aria-hidden='true'></i></span>
    </div>
    <div class='product-body'>
      <span class='product-cat'>${cat ? esc(catName(cat)) : ''}</span>
      <h3>${esc(pName(p))}</h3>
      <p class='product-desc'>${esc(pDesc(p))}</p>
      <div class='product-price'>${formatNumber(p.price)} <span>${state.lang === 'ar' ? 'ج.م' : 'EGP'}</span></div>
      <div class='qty-row'>
        <div class='qty-stepper'>
          <button type='button' data-qty='dec' aria-label='${esc(t('cart.dec'))}'><i class='fa-solid fa-minus' aria-hidden='true'></i></button>
          <input type='text' inputmode='numeric' value='1' data-qty-input aria-label='${esc(t('cart.qty'))}'>
          <button type='button' data-qty='inc' aria-label='${esc(t('cart.inc'))}'><i class='fa-solid fa-plus' aria-hidden='true'></i></button>
        </div>
        <button type='button' class='btn btn-primary' data-add='${p.id}'>
          <i class='fa-solid fa-cart-plus' aria-hidden='true'></i>${esc(t('catalog.addCart'))}
        </button>
      </div>
      <div class='product-actions'>
        <a class='btn btn-wa-soft' href='${esc(productOrderUrl(p, 1))}' data-wa-product='${p.id}' target='_blank' rel='noopener'>
          <i class='fa-brands fa-whatsapp' aria-hidden='true'></i>${esc(t('catalog.waOrder'))}
        </a>
        <button type='button' class='btn btn-soft' data-details='${p.id}'>
          <i class='fa-solid fa-circle-info' aria-hidden='true'></i>${esc(t('catalog.details'))}
        </button>
      </div>
    </div>
  </article>`;
}

function renderProducts() {
  const grid = $('productGrid');
  if (!grid) return;
  const list = getFilteredProducts();
  const count = $('resultsCount');
  if (count) count.textContent = tf('catalog.showing', { count: formatNumber(list.length) });
  const empty = $('emptyState');
  if (list.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.hidden = false;
  } else {
    if (empty) empty.hidden = true;
    grid.innerHTML = list.map(productCardHTML).join('');
  }
  const clear = $('searchClear');
  if (clear) clear.hidden = !state.filters.search;
}

/* ============================================================
   CART
   ============================================================ */

function updateCartBadge() {
  const badge = $('cartCount');
  if (!badge) return;
  const qty = state.cart.reduce((sum, it) => sum + it.qty, 0);
  badge.textContent = String(qty);
  badge.classList.toggle('is-zero', qty === 0);
}

function bumpBadge() {
  const badge = $('cartCount');
  if (badge && badge.animate) {
    badge.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }],
      { duration: 320, easing: 'ease-out' }
    );
  }
}

function cartItemHTML(item) {
  const p = getProduct(item.id);
  if (!p) return '';
  return `<div class='cart-item' data-id='${p.id}'>
    <div class='cart-item-thumb'>
      <i class='${p.icon}' aria-hidden='true'></i>
      <img class='cart-item-photo' src='${esc(productImage(p))}' alt='' width='1000' height='750' loading='lazy' decoding='async' onload="this.closest('.cart-item-thumb').classList.add('has-photo')" onerror="this.remove()" />
    </div>
    <div class='cart-item-info'>
      <h4>${esc(pName(p))}</h4>
      <span class='cart-item-price'>${esc(formatPrice(p.price))}</span>
      <div class='qty-stepper'>
        <button type='button' data-cart-dec aria-label='${esc(t('cart.dec'))}' ${item.qty <= 1 ? 'disabled' : ''}><i class='fa-solid fa-minus' aria-hidden='true'></i></button>
        <span>${item.qty}</span>
        <button type='button' data-cart-inc aria-label='${esc(t('cart.inc'))}'><i class='fa-solid fa-plus' aria-hidden='true'></i></button>
      </div>
    </div>
    <div class='cart-item-end'>
      <strong>${esc(formatPrice(p.price * item.qty))}</strong>
      <button type='button' class='cart-remove' data-cart-remove aria-label='${esc(t('cart.remove'))} ${esc(pName(p))}'><i class='fa-solid fa-trash-can' aria-hidden='true'></i></button>
    </div>
  </div>`;
}

function renderCart() {
  const drawer = $('cartDrawer');
  if (!drawer) return;
  const isEmpty = state.cart.length === 0;
  drawer.classList.toggle('is-empty', isEmpty);
  const items = $('cartItems');
  if (items) items.innerHTML = state.cart.map(cartItemHTML).join('');
  const foot = $('cartFoot');
  if (foot) foot.hidden = isEmpty;
  const sub = $('cartSubtotal');
  if (sub) sub.textContent = formatPrice(subtotal());
  const checkout = $('cartCheckout');
  if (checkout) checkout.disabled = isEmpty;
  updateCartBadge();
}

function addToCart(id, qty) {
  const p = getProduct(id);
  if (!p) return;
  const amount = clamp(parseInt(qty, 10) || 1, 1, 99);
  const existing = state.cart.find((it) => it.id === id);
  if (existing) {
    existing.qty = clamp(existing.qty + amount, 1, 99);
  } else {
    state.cart.push({ id: id, qty: amount });
  }
  persistCart();
  renderCart();
  bumpBadge();
  toast(tf('toast.added', { name: pName(p) }), 'success');
}

function setCartQty(id, qty) {
  const item = state.cart.find((it) => it.id === id);
  if (!item) return;
  item.qty = clamp(parseInt(qty, 10) || 1, 1, 99);
  persistCart();
  renderCart();
  bumpBadge();
}

function removeFromCart(id) {
  state.cart = state.cart.filter((it) => it.id !== id);
  persistCart();
  renderCart();
  toast(t('toast.removed'), 'info');
}

function clearCart() {
  if (state.cart.length === 0) return;
  state.cart = [];
  persistCart();
  renderCart();
  toast(t('toast.cleared'), 'info');
}

function openCart() {
  renderCart();
  const drawer = $('cartDrawer');
  const overlay = $('overlay');
  if (!drawer) return;
  state.lastFocus = document.activeElement;
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  if (overlay) {
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add('is-visible'));
  }
  syncBodyLock();
  const closeBtn = $('cartClose');
  if (closeBtn) window.setTimeout(() => closeBtn.focus(), 30);
}

function closeCart(restore) {
  const drawer = $('cartDrawer');
  if (!drawer || !drawer.classList.contains('is-open')) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  const overlay = $('overlay');
  if (overlay) {
    overlay.classList.remove('is-visible');
    window.setTimeout(() => {
      if (!drawer.classList.contains('is-open')) overlay.hidden = true;
    }, 300);
  }
  syncBodyLock();
  if (restore !== false && state.lastFocus) {
    state.lastFocus.focus();
    state.lastFocus = null;
  }
}

/* ============================================================
   MODALS & FOCUS
   ============================================================ */

function syncBodyLock() {
  const locked =
    !!qs('.modal.is-open') ||
    !!qs('.mobile-menu.is-open') ||
    !!($('cartDrawer') && $('cartDrawer').classList.contains('is-open'));
  document.body.classList.toggle('no-scroll', locked);
}

function openModal(modal) {
  if (!modal) return;
  state.lastFocus = document.activeElement;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  syncBodyLock();
  const focusTarget = modal.querySelector('.modal-close');
  if (focusTarget) window.setTimeout(() => focusTarget.focus(), 30);
}

function closeModal(modal) {
  if (!modal || !modal.classList.contains('is-open')) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  syncBodyLock();
  if (state.lastFocus) {
    state.lastFocus.focus();
    state.lastFocus = null;
  }
}

function getActiveDialog() {
  const modal = qs('.modal.is-open .modal-dialog');
  if (modal) return modal;
  if ($('cartDrawer') && $('cartDrawer').classList.contains('is-open')) return $('cartDrawer');
  if ($('mobileMenu') && $('mobileMenu').classList.contains('is-open')) return $('mobileMenu');
  return null;
}

function closeTopLayer() {
  const modal = qs('.modal.is-open');
  if (modal) {
    closeModal(modal);
    return;
  }
  if ($('cartDrawer') && $('cartDrawer').classList.contains('is-open')) {
    closeCart();
    return;
  }
  closeMenu();
}

function trapFocus(e) {
  const layer = getActiveDialog();
  if (!layer) return;
  const selector =
    "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";
  const list = Array.from(layer.querySelectorAll(selector)).filter(
    (el) => el.offsetWidth > 0 || el.offsetHeight > 0 || el === document.activeElement
  );
  if (!list.length) return;
  const first = list[0];
  const last = list[list.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

/* ============================================================
   PRODUCT DETAILS MODAL
   ============================================================ */

function renderDetailsContent(id) {
  const p = getProduct(id);
  const host = $('detailsContent');
  if (!p || !host) return;
  state.detailId = id;
  const tint = TINTS[p.category] || TINTS.monitoring;
  const cat = getCategory(p.category);

  host.innerHTML = `<div class='details-media' style='background:linear-gradient(135deg, ${tint[0]}, ${tint[1]})'>
      <div class='details-media-inner'>
        <i class='${p.icon}' aria-hidden='true'></i>
        <img class='details-photo' src='${esc(productImage(p))}' alt='' width='1000' height='750' loading='lazy' decoding='async' onload="this.closest('.details-media').classList.add('has-photo')" onerror="this.remove()" />
      </div>
      <div class='details-qr'>
        <div class='qr-frame qr-frame-sm' id='productQR'></div>
        <p>${esc(t('details.scan'))}</p>
      </div>
    </div>
    <div class='details-info'>
      <span class='product-cat'>${cat ? esc(catName(cat)) : ''}</span>
      <h2 id='detailsTitle'>${esc(pName(p))}</h2>
      <p class='details-desc'>${esc(pDesc(p))}</p>
      <div class='details-meta'>
        ${stockBadgeHTML(p)}
        <span class='details-id'>${esc(t('details.id'))}: ${p.id}</span>
      </div>
      <div class='details-price'>${esc(formatPrice(p.price))}</div>
      <div class='qty-row'>
        <div class='qty-stepper'>
          <button type='button' data-dq='dec' aria-label='${esc(t('cart.dec'))}'><i class='fa-solid fa-minus' aria-hidden='true'></i></button>
          <input type='text' inputmode='numeric' value='1' data-dq-input aria-label='${esc(t('cart.qty'))}'>
          <button type='button' data-dq='inc' aria-label='${esc(t('cart.inc'))}'><i class='fa-solid fa-plus' aria-hidden='true'></i></button>
        </div>
        <button type='button' class='btn btn-primary' data-detail-add><i class='fa-solid fa-cart-plus' aria-hidden='true'></i>${esc(t('catalog.addCart'))}</button>
      </div>
      <a class='btn btn-wa btn-block' href='${esc(productOrderUrl(p, 1))}' data-detail-wa='${p.id}' target='_blank' rel='noopener'>
        <i class='fa-brands fa-whatsapp' aria-hidden='true'></i>${esc(t('details.order'))}
      </a>
    </div>`;

  generateQR($('productQR'), productAskUrl(p), 150);
}

function openDetails(id) {
  renderDetailsContent(id);
  openModal($('detailsModal'));
}

/* ============================================================
   CHECKOUT
   ============================================================ */

function renderCheckoutSummary() {
  const host = $('checkoutSummary');
  if (!host) return;
  host.innerHTML = state.cart
    .map((it) => {
      const p = getProduct(it.id);
      if (!p) return '';
      return `<div class='checkout-line'><span>${esc(pName(p))} × ${it.qty}</span><span>${esc(formatPrice(p.price * it.qty))}</span></div>`;
    })
    .join('');
  const total = $('checkoutTotal');
  if (total) total.textContent = formatPrice(subtotal());
}

function openCheckout() {
  if (state.cart.length === 0) {
    toast(t('toast.emptyCart'), 'warn');
    return;
  }
  closeCart(false);
  const opener = $('cartOpenBtn');
  if (opener) opener.focus();
  renderCheckoutSummary();
  openModal($('checkoutModal'));
}

function isValidPhone(value) {
  const digits = value.replace(/\D/g, '').length;
  return /^[+]?[\d\s()-]+$/.test(value) && digits >= 8 && digits <= 15;
}

function showFieldError(input, message) {
  if (!input) return;
  const field = input.closest('.field');
  if (!field) return;
  const err = field.querySelector('.field-error');
  field.classList.toggle('is-invalid', !!message);
  if (err) err.textContent = message || '';
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
}

function clearFieldError(input) {
  showFieldError(input, '');
}

/* ============================================================
   QR CODES
   ============================================================ */

function generateQR(container, text, size) {
  if (!container) return;
  container.innerHTML = '';
  if (typeof QRCode === 'undefined') {
    container.innerHTML = `<a href='${esc(text)}' target='_blank' rel='noopener' style='font-size:.8rem;color:#064477;font-weight:700;text-align:center;padding:6px'>${esc(t('details.qrFail'))}</a>`;
    return;
  }
  try {
    new QRCode(container, {
      text: text,
      width: size || 200,
      height: size || 200,
      colorDark: '#064477',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M
    });
  } catch (err) {
    container.innerHTML = `<a href='${esc(text)}' target='_blank' rel='noopener' style='font-size:.8rem;color:#064477;font-weight:700;text-align:center;padding:6px'>${esc(t('details.qrFail'))}</a>`;
  }
}

function generateBusinessQR() {
  generateQR($('businessQR'), waUrl(generalWaText()), 200);
}

function getQRDataUrl(container) {
  if (!container) return '';
  const canvas = container.querySelector('canvas');
  if (canvas) {
    try {
      return canvas.toDataURL('image/png');
    } catch (err) {}
  }
  const img = container.querySelector('img');
  return img ? img.src : '';
}

function downloadBusinessQR() {
  const url = getQRDataUrl($('businessQR'));
  if (!url) {
    toast(t('toast.qrFailed'), 'warn');
    return;
  }
  const link = document.createElement('a');
  link.href = url;
  link.download = 'sehety-care-whatsapp-qr.png';
  document.body.appendChild(link);
  link.click();
  link.remove();
  toast(t('toast.qrDownloaded'), 'success');
}

function printBusinessQR() {
  const url = getQRDataUrl($('businessQR'));
  if (!url) {
    toast(t('toast.qrFailed'), 'warn');
    return;
  }
  const win = window.open('', '_blank');
  if (!win) {
    toast(t('toast.qrFailed'), 'warn');
    return;
  }
  win.document.write(
    "<!DOCTYPE html><html dir='" + (state.lang === 'ar' ? 'rtl' : 'ltr') + "'><head><meta charset='utf-8'>" +
    "<title>Sehety Care QR</title><style>body{font-family:Arial,sans-serif;text-align:center;padding:40px;color:#064477}" +
    "img{width:320px;height:320px;display:block;margin:24px auto}h1{margin:0}p{color:#51677a}</style></head><body>" +
    '<h1>Sehety Care</h1><img src="' + url + '" alt="WhatsApp QR code">' +
    '<p>Scan to order on WhatsApp</p><p>' + esc(CONFIG.phoneDisplay) + '</p></body></html>'
  );
  win.document.close();
  win.focus();
  window.setTimeout(() => win.print(), 400);
}

/* ============================================================
   CONFIG-DRIVEN LINKS
   ============================================================ */

function updateConfigLinks() {
  const biz = $('businessNumberLabel');
  if (biz) biz.textContent = CONFIG.phoneDisplay;
  const footerPhone = $('footerPhone');
  if (footerPhone) footerPhone.textContent = CONFIG.phoneDisplay;
  const footerEmail = $('footerEmailText');
  if (footerEmail) footerEmail.textContent = CONFIG.email;

  const tel = 'tel:' + String(CONFIG.phoneHref).replace(/\s/g, '');
  const call = $('callLink');
  if (call) call.href = tel;
  const footerCall = $('footerCall');
  if (footerCall) footerCall.href = tel;

  const mail = 'mailto:' + CONFIG.email;
  const email = $('emailLink');
  if (email) email.href = mail;
  const footerEmailLink = $('footerEmail');
  if (footerEmailLink) footerEmailLink.href = mail;
}

function updateSocialLinks() {
  qsa('[data-social]').forEach((a) => {
    const key = a.dataset.social;
    const url = CONFIG.social[key];
    if (url) {
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    } else {
      a.href = '#';
    }
  });
}

/* ============================================================
   LEGAL MODAL
   ============================================================ */

function legalContent(kind) {
  const ar = state.lang === 'ar';

  if (kind === 'terms') {
    return {
      title: t('legal.termsTitle'),
      body: ar
        ? `<p>باستخدامك صحتي كير فإنك توافق على الشروط التالية. يرجى قراءتها بعناية.</p>
           <h3>معلومات المنتجات</h3>
           <p>أوصاف المنتجات مقدمة لمعلومات عامة ولا تُغني عن الاستشارة الطبية المتخصصة. اقرأ الملصقات والتعليمات دائمًا، واستشر مختصًا صحيًا عند الحاجة.</p>
           <h3>الأسعار والتوفر</h3>
           <p>تُعرض الأسعار بالجنيه المصري. يتم تأكيد التوفر والإجمالي النهائي من فريقنا عبر واتساب قبل الشحن.</p>
           <h3>الطلبات</h3>
           <p>إرسال الطلب عبر واتساب يُعد طلبًا مبدئيًا، ويُؤكد الطلب بعد رد فريقنا واتفاقه معك على التفاصيل.</p>
           <h3>التوصيل</h3>
           <p>يتم تأكيد مواعيد التوصيل والرسوم عبر واتساب حسب موقعك.</p>
           <h3>الاسترجاع</h3>
           <p>قد تكون المنتجات غير المفتوحة مؤهلة للاسترجاع. لأسباب تتعلق بالسلامة والنظافة، بعض المنتجات لا يمكن استرجاعها بعد فتحها.</p>
           <h3>التواصل</h3>
           <p>لأي استفسارات، تواصل معنا عبر واتساب.</p>
           <p><small>هذه الصفحة نموذج عام ويُفضّل مراجعتها قبل النشر.</small></p>`
        : `<p>By using Sehety Care you agree to the terms below. Please read them carefully.</p>
           <h3>Product information</h3>
           <p>Product descriptions are provided for general information and do not replace professional medical advice. Always read labels and instructions, and consult a healthcare professional when needed.</p>
           <h3>Prices and availability</h3>
           <p>Prices are shown in Egyptian Pounds (EGP). Availability and final totals are confirmed by our team on WhatsApp before dispatch.</p>
           <h3>Orders</h3>
           <p>Submitting an order through WhatsApp is a request. Your order is confirmed once our team replies and agrees the details with you.</p>
           <h3>Delivery</h3>
           <p>Delivery times and fees are confirmed on WhatsApp based on your location.</p>
           <h3>Returns</h3>
           <p>Unopened items may be eligible for return. For safety and hygiene reasons, some products cannot be returned once opened.</p>
           <h3>Contact</h3>
           <p>For any questions, contact us on WhatsApp.</p>
           <p><small>This page is a general template and should be reviewed before publishing.</small></p>`
    };
  }

  return {
    title: t('legal.privacyTitle'),
    body: ar
      ? `<p>تحترم صحتي كير خصوصيتك، وتوضح هذه السياسة المعلومات التي نجمعها وكيفية استخدامها.</p>
         <h3>المعلومات التي نجمعها</h3>
         <p>عند تقديم طلب أو التواصل معنا، نجمع اسمك ورقم هاتفك وعنوان التوصيل وأي ملاحظات تختار مشاركتها.</p>
         <h3>كيفية الاستخدام</h3>
         <p>نستخدم بياناتك فقط لمعالجة الطلبات وترتيب التوصيل والرد على أسئلتك.</p>
         <h3>المشاركة</h3>
         <p>لا نبيع معلوماتك، وقد تُشارك التفاصيل فقط عند الحاجة لإتمام التوصيل أو وفقًا للقانون.</p>
         <h3>سلّتك</h3>
         <p>تُحفظ سلّتك في متصفحك عبر التخزين المحلي. تُرسل تفاصيل الطلب عبر واتساب فقط عندما تختار إرسالها.</p>
         <h3>خياراتك</h3>
         <p>يمكنك التواصل معنا للاستفسار عن بياناتك أو تصحيحها أو طلب حذفها.</p>
         <p><small>هذه الصفحة نموذج عام ويُفضّل مراجعتها قبل النشر.</small></p>`
      : `<p>Sehety Care respects your privacy. This policy explains what information we collect and how we use it.</p>
         <h3>Information we collect</h3>
         <p>When you place an order or contact us, we collect your name, phone number, delivery address, and any notes you choose to share.</p>
         <h3>How we use it</h3>
         <p>We use your details only to process orders, arrange delivery, and respond to your questions.</p>
         <h3>Sharing</h3>
         <p>We do not sell your information. Details may be shared only as needed to fulfil your delivery or where required by law.</p>
         <h3>Your cart</h3>
         <p>Your cart is saved in your own browser using local storage. Order details are sent through WhatsApp only when you choose to send them.</p>
         <h3>Your choices</h3>
         <p>You can contact us to ask about, correct, or request deletion of your information.</p>
         <p><small>This page is a general template and should be reviewed before publishing.</small></p>`
  };
}

function openLegal(kind) {
  const data = legalContent(kind);
  const title = $('legalTitle');
  const body = $('legalBody');
  if (title) title.textContent = data.title;
  if (body) body.innerHTML = data.body;
  openModal($('legalModal'));
}

/* ============================================================
   MOBILE MENU
   ============================================================ */

function openMenu() {
  const menu = $('mobileMenu');
  if (!menu) return;
  menu.classList.add('is-open');
  menu.setAttribute('aria-hidden', 'false');
  const toggle = $('menuToggle');
  if (toggle) toggle.setAttribute('aria-expanded', 'true');
  syncBodyLock();
  const first = menu.querySelector('.mobile-nav a');
  if (first) window.setTimeout(() => first.focus(), 40);
}

function closeMenu() {
  const menu = $('mobileMenu');
  if (!menu || !menu.classList.contains('is-open')) return;
  const hadFocus = menu.contains(document.activeElement);
  menu.classList.remove('is-open');
  menu.setAttribute('aria-hidden', 'true');
  const toggle = $('menuToggle');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
  syncBodyLock();
  if (hadFocus && toggle) toggle.focus();
}

function scrollToProducts() {
  const target = $('products');
  if (!target) return;
  target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
}

function applyCategoryFilter(key) {
  state.filters.category = key;
  const select = $('categoryFilter');
  if (select) select.value = key;
  renderProducts();
  scrollToProducts();
}

/* ============================================================
   EVENT WIRING
   ============================================================ */

function bindEvents() {
  qsa('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.lang && btn.dataset.lang !== state.lang) applyLanguage(btn.dataset.lang);
    });
  });

  const menuToggle = $('menuToggle');
  if (menuToggle) menuToggle.addEventListener('click', openMenu);
  const menuClose = $('menuClose');
  if (menuClose) menuClose.addEventListener('click', closeMenu);
  qsa('#mobileMenu .mobile-nav a').forEach((a) => a.addEventListener('click', closeMenu));

  const cartOpenBtn = $('cartOpenBtn');
  if (cartOpenBtn) cartOpenBtn.addEventListener('click', openCart);
  const cartClose = $('cartClose');
  if (cartClose) cartClose.addEventListener('click', () => closeCart());
  const overlay = $('overlay');
  if (overlay) overlay.addEventListener('click', () => closeCart());
  const cartContinue = $('cartContinue');
  if (cartContinue) cartContinue.addEventListener('click', () => closeCart());
  const cartStart = $('cartStartShopping');
  if (cartStart)
    cartStart.addEventListener('click', () => {
      closeCart();
      scrollToProducts();
    });
  const cartClear = $('cartClear');
  if (cartClear) cartClear.addEventListener('click', clearCart);
  const cartCheckout = $('cartCheckout');
  if (cartCheckout) cartCheckout.addEventListener('click', openCheckout);

  const cartItems = $('cartItems');
  if (cartItems) {
    cartItems.addEventListener('click', (e) => {
      const row = e.target.closest('.cart-item');
      if (!row) return;
      const id = row.dataset.id;
      const item = state.cart.find((it) => it.id === id);
      if (!item) return;
      if (e.target.closest('[data-cart-inc]')) setCartQty(id, item.qty + 1);
      else if (e.target.closest('[data-cart-dec]')) setCartQty(id, item.qty - 1);
      else if (e.target.closest('[data-cart-remove]')) removeFromCart(id);
    });
  }

  const productGrid = $('productGrid');
  if (productGrid) {
    productGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.product-card');
      if (!card) return;
      const id = card.dataset.id;
      const input = card.querySelector('[data-qty-input]');

      const waLink = e.target.closest('[data-wa-product]');
      if (waLink) {
        e.preventDefault();
        const p = getProduct(id);
        if (p) openWa(productOrderUrl(p, input ? input.value : 1));
        return;
      }
      if (e.target.closest('[data-add]')) {
        addToCart(id, input ? input.value : 1);
        return;
      }
      if (e.target.closest('[data-details]')) {
        openDetails(id);
        return;
      }
      const qbtn = e.target.closest('[data-qty]');
      if (qbtn && input) {
        let value = parseInt(input.value, 10) || 1;
        value += qbtn.dataset.qty === 'inc' ? 1 : -1;
        input.value = String(clamp(value, 1, 99));
      }
    });
    productGrid.addEventListener('change', (e) => {
      if (e.target.matches('[data-qty-input]')) {
        e.target.value = String(clamp(parseInt(e.target.value, 10) || 1, 1, 99));
      }
    });
  }

  const categoryGrid = $('categoryGrid');
  if (categoryGrid) {
    categoryGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-browse');
      if (!btn) return;
      applyCategoryFilter(btn.dataset.cat);
    });
  }

  const footerCategories = $('footerCategories');
  if (footerCategories) {
    footerCategories.addEventListener('click', (e) => {
      const link = e.target.closest('[data-footer-cat]');
      if (!link) return;
      e.preventDefault();
      applyCategoryFilter(link.dataset.footerCat);
    });
  }

  const search = $('productSearch');
  if (search) {
    search.addEventListener('input', () => {
      state.filters.search = search.value;
      renderProducts();
    });
    search.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') e.preventDefault();
    });
  }
  const searchClear = $('searchClear');
  if (searchClear) {
    searchClear.addEventListener('click', () => {
      state.filters.search = '';
      if (search) {
        search.value = '';
        search.focus();
      }
      renderProducts();
    });
  }
  const categoryFilter = $('categoryFilter');
  if (categoryFilter) {
    categoryFilter.addEventListener('change', () => {
      state.filters.category = categoryFilter.value;
      renderProducts();
    });
  }
  const sortFilter = $('sortFilter');
  if (sortFilter) {
    sortFilter.addEventListener('change', () => {
      state.filters.sort = sortFilter.value;
      renderProducts();
    });
  }
  const resetFilters = $('resetFilters');
  if (resetFilters) {
    resetFilters.addEventListener('click', () => {
      state.filters = { search: '', category: 'all', sort: 'default' };
      if (search) search.value = '';
      if (categoryFilter) categoryFilter.value = 'all';
      if (sortFilter) sortFilter.value = 'default';
      renderProducts();
    });
  }

  const detailsContent = $('detailsContent');
  if (detailsContent) {
    detailsContent.addEventListener('click', (e) => {
      const qbtn = e.target.closest('[data-dq]');
      if (qbtn) {
        const input = detailsContent.querySelector('[data-dq-input]');
        if (!input) return;
        let value = parseInt(input.value, 10) || 1;
        value += qbtn.dataset.dq === 'inc' ? 1 : -1;
        input.value = String(clamp(value, 1, 99));
        return;
      }
      if (e.target.closest('[data-detail-add]')) {
        const input = detailsContent.querySelector('[data-dq-input]');
        addToCart(state.detailId, input ? input.value : 1);
        return;
      }
      const waLink = e.target.closest('[data-detail-wa]');
      if (waLink) {
        e.preventDefault();
        const input = detailsContent.querySelector('[data-dq-input]');
        const p = getProduct(state.detailId);
        if (p) openWa(productOrderUrl(p, input ? input.value : 1));
      }
    });
    detailsContent.addEventListener('change', (e) => {
      if (e.target.matches('[data-dq-input]')) {
        e.target.value = String(clamp(parseInt(e.target.value, 10) || 1, 1, 99));
      }
    });
  }

  document.addEventListener('click', (e) => {
    const closer = e.target.closest('[data-close-modal]');
    if (closer) {
      const modal = closer.closest('.modal');
      if (modal) closeModal(modal);
    }
  });

  const checkoutForm = $('checkoutForm');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('oName');
      const phone = $('oPhone');
      const address = $('oAddress');
      const notes = $('oNotes');
      let ok = true;
      let firstBad = null;

      if (!name || name.value.trim().length < 2) {
        showFieldError(name, t('err.name'));
        ok = false;
        firstBad = firstBad || name;
      } else clearFieldError(name);
      if (!phone || !isValidPhone(phone.value.trim())) {
        showFieldError(phone, t('err.phone'));
        ok = false;
        firstBad = firstBad || phone;
      } else clearFieldError(phone);
      if (!address || address.value.trim().length < 5) {
        showFieldError(address, t('err.address'));
        ok = false;
        firstBad = firstBad || address;
      } else clearFieldError(address);
      if (!ok) {
        if (firstBad) firstBad.focus();
        return;
      }
      const message = orderMessage({
        name: name.value.trim(),
        phone: phone.value.trim(),
        address: address.value.trim(),
        notes: notes ? notes.value.trim() : ''
      });
      openWa(waUrl(message));
      closeModal($('checkoutModal'));
    });
  }

  const contactForm = $('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('cName');
      const phone = $('cPhone');
      const message = $('cMessage');
      let ok = true;
      let firstBad = null;

      if (!name || name.value.trim().length < 2) {
        showFieldError(name, t('err.name'));
        ok = false;
        firstBad = firstBad || name;
      } else clearFieldError(name);
      if (!phone || !isValidPhone(phone.value.trim())) {
        showFieldError(phone, t('err.phone'));
        ok = false;
        firstBad = firstBad || phone;
      } else clearFieldError(phone);
      if (!message || message.value.trim().length < 2) {
        showFieldError(message, t('err.message'));
        ok = false;
        firstBad = firstBad || message;
      } else clearFieldError(message);
      if (!ok) {
        if (firstBad) firstBad.focus();
        return;
      }
      const ar = state.lang === 'ar';
      const text = ar
        ? 'مرحبًا صحتي كير،\n\nالاسم: ' + name.value.trim() + '\nالهاتف: ' + phone.value.trim() + '\n\nالرسالة:\n' + message.value.trim()
        : 'Hello Sehety Care,\n\nName: ' + name.value.trim() + '\nPhone: ' + phone.value.trim() + '\n\nMessage:\n' + message.value.trim();
      openWa(waUrl(text));
      contactForm.reset();
      qsa('.field', contactForm).forEach((f) => f.classList.remove('is-invalid'));
    });
  }

  if (checkoutForm || contactForm) {
    [checkoutForm, contactForm].forEach((form) => {
      if (!form) return;
      form.addEventListener('input', (e) => {
        if (e.target.closest('.field')) clearFieldError(e.target);
      });
    });
  }

  const downloadQR = $('downloadQR');
  if (downloadQR) downloadQR.addEventListener('click', downloadBusinessQR);
  const printQR = $('printQR');
  if (printQR) printQR.addEventListener('click', printBusinessQR);

  qsa('[data-legal]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      openLegal(a.dataset.legal);
    });
  });

  qsa('[data-social]').forEach((a) => {
    a.addEventListener('click', (e) => {
      if (!CONFIG.social[a.dataset.social]) {
        e.preventDefault();
        const platform = a.dataset.social.charAt(0).toUpperCase() + a.dataset.social.slice(1);
        toast(tf('toast.socialSoon', { platform: platform }), 'info');
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeTopLayer();
      return;
    }
    if (e.key === 'Tab') trapFocus(e);
  });

  window.addEventListener(
    'scroll',
    () => {
      onScroll();
    },
    { passive: true }
  );

  window.addEventListener('resize', () => {
    if (window.innerWidth > 980) closeMenu();
  });
}

/* ============================================================
   SCROLL STATE
   ============================================================ */

function onScroll() {
  const header = $('siteHeader');
  if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);

  const marker = window.scrollY + 130;
  const ids = ['home', 'categories', 'products', 'about', 'support'];
  let current = 'home';
  ids.forEach((id) => {
    const el = $(id);
    if (el && el.offsetTop <= marker) current = id;
  });
  qsa('.desktop-nav .nav-link').forEach((a) => {
    a.classList.toggle('is-active', a.getAttribute('href') === '#' + current);
  });
}

/* ============================================================
   INIT
   ============================================================ */

function init() {
  bindEvents();
  updateSocialLinks();

  const year = $('year');
  if (year) year.textContent = String(new Date().getFullYear());

  applyLanguage(state.lang);

  const sortFilter = $('sortFilter');
  if (sortFilter) sortFilter.value = state.filters.sort;

  onScroll();
}

init();
