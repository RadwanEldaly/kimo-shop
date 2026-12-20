# الأصول

## البنية
```
assets/
├── logos/                 # شعارات مربعة / أفقية ضيقة
│   ├── store-logo.webp
│   ├── store-logo-sm.webp
│   ├── pubg-logo.webp
│   └── freefire-logo.webp
├── games/
│   └── cod/               # أغلفة عمودية (portrait)
│       ├── codm.webp
│       ├── black-ops-6.webp
│       ├── black-ops-7.webp
│       ├── warzone.webp
│       ├── modern-warfare.webp
│       └── modern-warfare-3.webp
├── banners/               # بانرات أفقية (landscape) — فارغ حاليًا
│   # ضع هنا: pubg-banner.webp, freefire-banner.webp, tiktok-banner.webp …
└── og.jpg
```

## أنواع الصور في config.js
| الحقل | الاستخدام |
|--------|-----------|
| `logo` | شعار على خلفية بيضاء — Top Ups / Hero عند عدم وجود art |
| `art` | غلاف عمودي — Hero / Cards / Deals |
| `banner` | بانر أفقي عريض — مفضّل للهيرو والعروض عند التوفر |
| `wordmark` | نص بديل عند غياب الصور |

## ناقص (لا تُخترع صور)
- بانر أفقي PUBG Mobile
- بانر أفقي Free Fire
- لوجو / بانر TikTok
- لوجو / بانر EA SPORTS FC

أضف الملف تحت `assets/` وحدّث المسار في `js/config.js`.

## واتساب
عدّل `WHATSAPP_NUMBER` في `js/config.js` (دولي بدون +).  
لا تستخدم رقم اتصالات كاش كوجهة واتساب.
