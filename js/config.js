/**
 * إعدادات المتجر — المصدر الوحيد لاسم المتجر واللوجو ورقم واتساب
 * غيّر القيم من هنا فقط.
 */
window.SITE_CONFIG = {
  storeName: "KIMO SHOP",
  storeNameAr: "شحن ألعاب",
  logo: "assets/logos/store-logo.webp",
  logoSmall: "assets/logos/store-logo-sm.webp",
  WHATSAPP_NUMBER: "201151947558",
  ETISALAT_CASH_NUMBER: "01151947558",
  payments: {
    etisalatCash: {
      label: "اتصالات كاش",
      number: "01151947558"
    },
    instapay: {
      label: "InstaPay",
      url: "https://ipn.eg/S/kamalsayed2011/instapay/8kDLCx"
    },
    notice: "يرجى إرسال صورة التحويل + آخر أربعة أرقام من الرقم اللي هتبعت منه."
  },
  hero: [
    {
      title: "شحن ألعاب عبر واتساب",
      text: "PUBG Mobile · Free Fire · Call of Duty Mobile · TikTok والمزيد. اسأل عن الباقات المتاحة.",
      game: "شحن ألعاب",
      cta: "استفسر الآن",
      message: "مرحباً، أريد الاستفسار عن خدمات الشحن المتاحة.",
      art: "assets/games/cod/codm.webp"
    },
    {
      title: "شحن PUBG Mobile",
      text: "وحدات UC — اسأل عن الباقات والأسعار الحالية.",
      game: "PUBG Mobile",
      cta: "استفسر عن UC",
      message: "مرحباً، أريد الاستفسار عن شحن PUBG Mobile (UC).",
      logo: "assets/logos/pubg-logo.webp"
    },
    {
      title: "شحن Free Fire",
      text: "Diamonds — تواصل معنا لمعرفة الباقات المتاحة.",
      game: "Free Fire",
      cta: "استفسر عن الدايموندز",
      message: "مرحباً، أريد الاستفسار عن شحن Free Fire (Diamonds).",
      logo: "assets/logos/freefire-logo.webp"
    }
  ],
  games: [
    {
      id: "pubg",
      name: "PUBG Mobile",
      service: "UC",
      short: "شحن وحدات UC",
      keys: "ببجي pubg uc",
      logo: "assets/logos/pubg-logo.webp",
      packages: []
    },
    {
      id: "freefire",
      name: "Free Fire",
      service: "Diamonds",
      short: "شحن الدايموندز",
      keys: "فري فاير freefire diamonds",
      logo: "assets/logos/freefire-logo.webp",
      packages: []
    },
    {
      id: "tiktok",
      name: "TikTok",
      service: "Coins",
      short: "شحن كوينز تيك توك",
      keys: "تيك توك tiktok coins",
      logo: "assets/logos/tiktok-icon.webp",
      packages: []
    },
    {
      id: "codm",
      name: "Call of Duty Mobile",
      service: "CP",
      short: "شحن CP",
      keys: "كود cod cp",
      art: "assets/games/cod/codm.webp",
      packages: []
    },
    {
      id: "eafc",
      name: "EA SPORTS FC",
      service: "عملات / نقاط",
      short: "خدمات EA SPORTS FC",
      keys: "فيفا fifa ea fc",
      logo: "assets/logos/eafc-logo.webp",
      packages: []
    },
    {
      id: "other",
      name: "خدمات أخرى",
      service: "ألعاب متعددة",
      short: "اسأل عن أي لعبة أخرى",
      keys: "roblox valorant genshin",
      wordmark: "More",
      packages: []
    }
  ],
  offers: [
    {
      game: "Call of Duty Mobile",
      package: "شحن CP — اسأل عن الباقات",
      art: "assets/games/cod/codm.webp",
      message: "مرحباً، أريد الاستفسار عن شحن Call of Duty Mobile (CP)."
    },
    {
      game: "Call of Duty Mobile",
      package: "شحن CP — صورة ترويجية · اسأل عن الباقات",
      art: "assets/games/cod/black-ops-6.webp",
      message: "مرحباً، أريد الاستفسار عن شحن Call of Duty Mobile (CP)."
    },
    {
      game: "Call of Duty Mobile",
      package: "شحن CP — صورة ترويجية · اسأل عن الباقات",
      art: "assets/games/cod/warzone.webp",
      message: "مرحباً، أريد الاستفسار عن شحن Call of Duty Mobile (CP)."
    },
    {
      game: "PUBG Mobile",
      package: "شحن UC — اسأل عن الأسعار",
      logo: "assets/logos/pubg-logo.webp",
      message: "مرحباً، أريد الاستفسار عن شحن PUBG Mobile (UC)."
    },
    {
      game: "Free Fire",
      package: "شحن Diamonds — اسأل عن الباقات",
      logo: "assets/logos/freefire-logo.webp",
      message: "مرحباً، أريد الاستفسار عن شحن Free Fire (Diamonds)."
    }
  ]
};
