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
    status: "awaiting-owner-prices",
    priceField: "price",
    packageFields: ["id", "name", "amount", "price", "currency", "featured"]
  },
  hero: [
    {
      eyebrow: "KIMO SHOP · GAME TOP-UP",
      title: "اشحن لعبتك. وارجع للماتش.",
      text: "اختار لعبتك، ابعت طلبك على واتساب، وتابع معانا من غير خطوات معقدة.",
      game: "Call of Duty Mobile",
      banner: "https://assets.zyrosite.com/cdn-cgi/image/format%3Dauto%2Cw%3D1440%2Ch%3D756%2Cfit%3Dcrop%2Cf%3Djpeg/Yyv3erRLZauyEBPq/codm-banner-2-YbNvkzgorMSPxpV6.jpg",
      logo: "assets/logos/store-logo-sm.webp",
      cta: "اطلب شحنك",
      message: "أهلاً KIMO SHOP، محتاج استفسر عن شحن Call of Duty Mobile (CP)."
    },
    {
      eyebrow: "BATTLE ROYALE · UC",
      title: "جهّز الـ loadout قبل النزول.",
      text: "شحن PUBG Mobile UC — اسأل عن الباقات المتاحة والسعر الحالي.",
      game: "PUBG Mobile",
      banner: "https://img.redbull.com/images/c_crop%2Cx_243%2Cy_0%2Ch_1080%2Cw_1620/c_fill%2Cw_1500%2Ch_1000/q_auto%2Cf_auto/redbullcom/2020/7/7/b4zfird9e7fauc3qwvbv/pubg-mobile-livik",
      logo: "assets/logos/pubg-logo.webp",
      cta: "اطلب UC",
      message: "أهلاً KIMO SHOP، محتاج استفسر عن شحن PUBG Mobile UC."
    },
    {
      eyebrow: "FREE FIRE · DIAMONDS",
      title: "اللعبة جاهزة. ناقصك الشحن.",
      text: "شحن Free Fire Diamonds — ابعتلنا واستفسر عن المتاح.",
      game: "Free Fire",
      banner: "https://cdn.wildflamestudio.com/common/web_event/official2.ff.garena.all/202210/c23d656a45bc5c75cd77d53065605fe0.jpg",
      logo: "assets/logos/freefire-logo.webp",
      cta: "اطلب Diamonds",
      message: "أهلاً KIMO SHOP، محتاج استفسر عن شحن Free Fire Diamonds."
    },
    {
      eyebrow: "EA SPORTS FC",
      title: "خلّي تشكيلتك أقوى.",
      text: "استفسر عن خدمات EA SPORTS FC والباقات المتاحة.",
      game: "EA SPORTS FC",
      banner: "https://gdm-universal-media.b-cdn.net/realsport-production/b4d5eb3e-fc-26-world-cup-mode.webp?height=840&width=1600",
      logo: "assets/logos/eafc-logo.webp",
      cta: "استفسر عن EA FC",
      message: "أهلاً KIMO SHOP، محتاج استفسر عن خدمات EA SPORTS FC."
    }
  ],
  games: [
    {
      id: "codm",
      name: "Call of Duty Mobile",
      nameAr: "كول أوف ديوتي موبايل",
      service: "CP",
      description: "اشحن نقاط CP وارجع للمنافسة.",
      banner: "https://assets.zyrosite.com/cdn-cgi/image/format%3Dauto%2Cw%3D1440%2Ch%3D756%2Cfit%3Dcrop%2Cf%3Djpeg/Yyv3erRLZauyEBPq/codm-banner-2-YbNvkzgorMSPxpV6.jpg",
      logo: null,
      keywords: "codm call of duty كول اوف ديوتي كود cp",
      packages: [],
      message: "أهلاً KIMO SHOP، محتاج استفسر عن شحن Call of Duty Mobile (CP)."
    },
    {
      id: "pubg",
      name: "PUBG Mobile",
      nameAr: "ببجي موبايل",
      service: "UC",
      description: "شحن UC لباقات PUBG Mobile.",
      banner: "https://img.redbull.com/images/c_crop%2Cx_243%2Cy_0%2Ch_1080%2Cw_1620/c_fill%2Cw_1500%2Ch_1000/q_auto%2Cf_auto/redbullcom/2020/7/7/b4zfird9e7fauc3qwvbv/pubg-mobile-livik",
      logo: "assets/logos/pubg-logo.webp",
      keywords: "pubg ببجي uc",
      packages: [],
      message: "أهلاً KIMO SHOP، محتاج استفسر عن شحن PUBG Mobile UC."
    },
    {
      id: "freefire",
      name: "Free Fire",
      nameAr: "فري فاير",
      service: "Diamonds",
      description: "شحن Diamonds لخدمات Free Fire.",
      banner: "https://cdn.wildflamestudio.com/common/web_event/official2.ff.garena.all/202210/c23d656a45bc5c75cd77d53065605fe0.jpg",
      logo: "assets/logos/freefire-logo.webp",
      keywords: "free fire freefire فري فاير diamonds دايموندز",
      packages: [],
      message: "أهلاً KIMO SHOP، محتاج استفسر عن شحن Free Fire Diamonds."
    },
    {
      id: "eafc",
      name: "EA SPORTS FC",
      nameAr: "إي إيه سبورتس إف سي",
      service: "Points / Coins",
      description: "خدمات ونقاط EA SPORTS FC.",
      banner: "https://gdm-universal-media.b-cdn.net/realsport-production/b4d5eb3e-fc-26-world-cup-mode.webp?height=840&width=1600",
      logo: "assets/logos/eafc-logo.webp",
      keywords: "ea fc fifa فيفا coins points",
      packages: [],
      message: "أهلاً KIMO SHOP، محتاج استفسر عن خدمات EA SPORTS FC."
    },
    {
      id: "tiktok",
      name: "TikTok",
      nameAr: "تيك توك",
      service: "Coins",
      description: "شحن TikTok Coins — استفسر عن الباقات.",
      banner: "",
      logo: "assets/logos/tiktok-icon.webp",
      visual: "tiktok",
      keywords: "tiktok تيك توك coins كوينز",
      packages: [],
      message: "أهلاً KIMO SHOP، محتاج استفسر عن شحن TikTok Coins."
    },
    {
      id: "other",
      name: "Other Games",
      nameAr: "ألعاب تانية",
      service: "Ask us",
      description: "مش لاقي لعبتك؟ اسألنا عنها.",
      banner: "",
      logo: null,
      visual: "other",
      keywords: "other games العاب اخرى روبلوكس roblox valorant",
      packages: [],
      message: "أهلاً KIMO SHOP، محتاج استفسر عن شحن لعبة تانية."
    }
  ],
  offers: [
    {
      game: "Call of Duty Mobile",
      title: "شحن CP",
      description: "اسأل عن الباقات المتاحة",
      banner: "https://assets.zyrosite.com/cdn-cgi/image/format%3Dauto%2Cw%3D1440%2Ch%3D756%2Cfit%3Dcrop%2Cf%3Djpeg/Yyv3erRLZauyEBPq/codm-banner-2-YbNvkzgorMSPxpV6.jpg",
      message: "أهلاً KIMO SHOP، ممكن أعرف باقات شحن Call of Duty Mobile؟"
    },
    {
      game: "PUBG Mobile",
      title: "شحن UC",
      description: "اسأل عن الأسعار الحالية",
      banner: "https://img.redbull.com/images/c_crop%2Cx_243%2Cy_0%2Ch_1080%2Cw_1620/c_fill%2Cw_1500%2Ch_1000/q_auto%2Cf_auto/redbullcom/2020/7/7/b4zfird9e7fauc3qwvbv/pubg-mobile-livik",
      message: "أهلاً KIMO SHOP، ممكن أعرف باقات PUBG Mobile UC؟"
    },
    {
      game: "Free Fire",
      title: "شحن Diamonds",
      description: "اسأل عن الباقات المتاحة",
      banner: "https://cdn.wildflamestudio.com/common/web_event/official2.ff.garena.all/202210/c23d656a45bc5c75cd77d53065605fe0.jpg",
      message: "أهلاً KIMO SHOP، ممكن أعرف باقات Free Fire Diamonds؟"
    },
    {
      game: "EA SPORTS FC",
      title: "خدمات EA FC",
      description: "اسأل عن المتاح",
      banner: "https://gdm-universal-media.b-cdn.net/realsport-production/b4d5eb3e-fc-26-world-cup-mode.webp?height=840&width=1600",
      message: "أهلاً KIMO SHOP، ممكن أعرف خدمات EA SPORTS FC؟"
    }
  ],
  loyalty: {
    spinsAfterVerifiedCompletedOrders: 5,
    spinsGrantedPerCustomer: 1,
    onlyFirstQualification: true,
    rewards: [
      "10%", "20%", "30%", "40%", "50%",
      "60%", "70%", "80%", "90%", "100%"
    ],
    probabilitiesApproved: false,
    status: "preview-only"
  }
};