/* KIMO SHOP — central store content.
   Add prices later inside each game's packages array:
   { id, name, amount, price, currency, featured }
   Keep price empty/null until the owner confirms the exact amount.
*/
window.SITE_CONFIG = {
  storeName: "KIMO SHOP",
  storeNameAr: "شحن ألعاب",
  logo: "assets/logos/store-logo.webp",
  logoSmall: "assets/logos/store-logo-sm.webp",
  WHATSAPP_NUMBER: "201151947558",
  payments: {
    etisalatCash: { label: "اتصالات كاش", number: "01151947558" },
    instapay: {
      label: "InstaPay",
      url: "https://ipn.eg/S/kamalsayed2011/instapay/8kDLCx"
    },
    notice: "بعد التحويل ابعت صورة الإيصال وآخر 4 أرقام من الرقم المُحوِّل."
  },
  pricing: {
    currency: "EGP",
    currencyLabel: "ج.م",
    status: "owner-prices-added",
    priceField: "price",
    packageFields: ["id", "name", "amount", "price", "currency", "featured"]
  },
  hero: [
    {
      eyebrow: "KIMO SHOP · GAME TOP-UP",
      title: "اشحن لعبتك. وارجع للماتش.",
      text: "اختار لعبتك، ابعت طلبك على واتساب، وتابع معانا من غير خطوات معقدة.",
      game: "Call of Duty Mobile",
      banner: "assets/games/banners/codm-wide.jpg",
      logo: "assets/logos/store-logo-sm.webp",
      cta: "اطلب شحنك",
      message: "أهلاً KIMO SHOP، محتاج استفسر عن شحن Call of Duty Mobile (CP)."
    },
    {
      eyebrow: "BATTLE ROYALE · UC",
      title: "جهّز الـ loadout قبل النزول.",
      text: "شحن PUBG Mobile UC — اسأل عن الباقات المتاحة والسعر الحالي.",
      game: "PUBG Mobile",
      banner: "assets/games/banners/pubg-wide.jpg",
      logo: "assets/logos/pubg-logo.webp",
      cta: "اطلب UC",
      message: "أهلاً KIMO SHOP، محتاج استفسر عن شحن PUBG Mobile UC."
    },
    {
      eyebrow: "FREE FIRE · DIAMONDS",
      title: "اللعبة جاهزة. ناقصك الشحن.",
      text: "شحن Free Fire Diamonds — ابعتلنا واستفسر عن المتاح.",
      game: "Free Fire",
      banner: "assets/games/banners/freefire-wide.jpg",
      logo: "assets/logos/freefire-logo.webp",
      cta: "اطلب Diamonds",
      message: "أهلاً KIMO SHOP، محتاج استفسر عن شحن Free Fire Diamonds."
    },
    {
      eyebrow: "EA SPORTS FC",
      title: "خلّي تشكيلتك أقوى.",
      text: "استفسر عن خدمات EA SPORTS FC والباقات المتاحة.",
      game: "EA SPORTS FC",
      banner: "assets/games/banners/eafc-wide.webp",
      logo: "assets/logos/eafc-logo.webp",
      cta: "استفسر عن EA FC",
      message: "أهلاً KIMO SHOP، محتاج استفسر عن خدمات EA SPORTS FC."
    }
  ],
  games: [],
  offers: [],
  loyalty: {
    segments: ["10%", "20%", "30%", "40%", "50%", "60%", "70%", "80%", "90%", "100%"],
    probabilitiesApproved: false,
    status: "preview-only"
  }
};
