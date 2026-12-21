(() => {
  if (!window.SITE_CONFIG) return;
  // Banner remap: official.webp files are truncated/corrupt (~15KB); use intact wide assets.
  const map = {
    "assets/games/banners/codm-official.webp": "assets/games/banners/codm-wide.jpg",
    "assets/games/banners/pubg-official.webp": "assets/games/banners/pubg-wide.jpg",
    "assets/games/banners/freefire-official.webp": "assets/games/banners/freefire-wide.jpg",
    "assets/games/banners/eafc-official.webp": "assets/games/banners/eafc-wide.webp",
    "assets/games/banners/efootball-official.webp": ""
  };
  const fixBanner = (o) => {
    if (o && typeof o.banner === "string" && Object.prototype.hasOwnProperty.call(map, o.banner)) {
      o.banner = map[o.banner];
    }
  };
  (window.SITE_CONFIG.hero || []).forEach(fixBanner);

  // Full catalog restored here so production never depends on a truncated config.js push.
  window.SITE_CONFIG.games = [
    {
      id: "codm",
      name: "Call of Duty Mobile",
      nameAr: "كول أوف ديوتي موبايل",
      service: "CP",
      description: "اشحن نقاط CP وارجع للمنافسة.",
      banner: "assets/games/banners/codm-wide.jpg",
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
      banner: "assets/games/banners/pubg-wide.jpg",
      logo: "assets/logos/pubg-logo.webp",
      keywords: "pubg ببجي uc",
      packages: [
        { id: "1-1", group: "باقات الشدات (UC)", name: "325 UC", amount: "325 UC", price: 300, currency: "ج" },
        { id: "1-2", group: "باقات الشدات (UC)", name: "385 UC", amount: "385 UC", price: 350, currency: "ج" },
        { id: "1-3", group: "باقات الشدات (UC)", name: "660 UC", amount: "660 UC", price: 550, currency: "ج" },
        { id: "1-4", group: "باقات الشدات (UC)", name: "985 UC", amount: "985 UC", price: 800, currency: "ج" },
        { id: "1-5", group: "باقات الشدات (UC)", name: "1320 UC", amount: "1320 UC", price: 1050, currency: "ج" },
        { id: "1-6", group: "باقات الشدات (UC)", name: "1800 UC", amount: "1800 UC", price: 1330, currency: "ج" },
        { id: "1-7", group: "باقات الشدات (UC)", name: "3850 UC", amount: "3850 UC", price: 2550, currency: "ج" },
        { id: "1-8", group: "باقات الشدات (UC)", name: "8100 UC", amount: "8100 UC", price: 5049, currency: "ج" },
        { id: "1-9", group: "باقات الشدات (UC)", name: "16200 UC", amount: "16200 UC", price: 10049, currency: "ج" },
        { id: "2-1", group: "صناديق وعروض", name: "صندوق 1", amount: "صندوق 1", price: 125, currency: "ج" },
        { id: "2-2", group: "صناديق وعروض", name: "صندوق 2", amount: "صندوق 2", price: 230, currency: "ج" },
        { id: "2-3", group: "صناديق وعروض", name: "صندوق 3", amount: "صندوق 3", price: 350, currency: "ج" },
        { id: "2-4", group: "صناديق وعروض", name: "صندوق الكريستال / عرض", amount: "صندوق الكريستال / عرض", price: 230, currency: "ج" }
      ],
      message: "أهلاً KIMO SHOP، محتاج استفسر عن شحن PUBG Mobile UC."
    },
    {
      id: "freefire",
      name: "Free Fire",
      nameAr: "فري فاير",
      service: "Diamonds",
      description: "شحن Diamonds لخدمات Free Fire.",
      banner: "assets/games/banners/freefire-wide.jpg",
      logo: "assets/logos/freefire-logo.webp",
      keywords: "free fire freefire فري فاير diamonds دايموندز",
      packages: [
        { id: "1-1", group: "باقات الجواهر", name: "1060 💎", amount: "1060 💎", price: 400, currency: "ج", secondaryPrice: "7.2$" },
        { id: "1-2", group: "باقات الجواهر", name: "2180 💎", amount: "2180 💎", price: 760, currency: "ج", secondaryPrice: "14.4$" },
        { id: "1-3", group: "باقات الجواهر", name: "3240 💎", amount: "3240 💎", price: 1130, currency: "ج", secondaryPrice: "21.5$" },
        { id: "1-4", group: "باقات الجواهر", name: "4360 💎", amount: "4360 💎", price: 1510, currency: "ج", secondaryPrice: "28.7$" },
        { id: "1-5", group: "باقات الجواهر", name: "5600 💎", amount: "5600 💎", price: 1780, currency: "ج", secondaryPrice: "35$" },
        { id: "1-6", group: "باقات الجواهر", name: "11200 💎", amount: "11200 💎", price: 3500, currency: "ج", secondaryPrice: "70$" },
        { id: "1-7", group: "باقات الجواهر", name: "16800 💎", amount: "16800 💎", price: 5240, currency: "ج", secondaryPrice: "105$" },
        { id: "1-8", group: "باقات الجواهر", name: "22400 💎", amount: "22400 💎", price: 6950, currency: "ج", secondaryPrice: "140$" },
        { id: "1-9", group: "باقات الجواهر", name: "50400 💎", amount: "50400 💎", price: 15550, currency: "ج", secondaryPrice: "315$" },
        { id: "2-1", group: "العضويات والباس", name: "العضوية الشهرية + 500 💎", amount: "العضوية الشهرية + 500 💎", price: 400, currency: "ج" },
        { id: "2-2", group: "العضويات والباس", name: "العضوية الأسبوعية + 100 💎", amount: "العضوية الأسبوعية + 100 💎", price: 115, currency: "ج" },
        { id: "2-3", group: "العضويات والباس", name: "دروب 49 ج", amount: "دروب 49 ج", price: 55, currency: "ج" },
        { id: "2-4", group: "العضويات والباس", name: "دروب 99 ج", amount: "دروب 99 ج", price: 100, currency: "ج" },
        { id: "2-5", group: "العضويات والباس", name: "بويا باس", amount: "بويا باس", price: 75, currency: "ج" }
      ],
      message: "أهلاً KIMO SHOP، محتاج استفسر عن شحن Free Fire Diamonds."
    },
    {
      id: "eafc",
      name: "EA SPORTS FC",
      nameAr: "إي إيه سبورتس إف سي",
      service: "Points / Coins",
      description: "خدمات ونقاط EA SPORTS FC.",
      banner: "assets/games/banners/eafc-wide.webp",
      logo: "assets/logos/eafc-logo.webp",
      keywords: "ea fc fifa فيفا coins points",
      packages: [
        { id: "1-1", group: "باقات النقاط", name: "40 FC", amount: "40 FC", price: 100, currency: "ج" },
        { id: "1-2", group: "باقات النقاط", name: "100 FC", amount: "100 FC", price: 150, currency: "ج" },
        { id: "1-3", group: "باقات النقاط", name: "520 FC", amount: "520 FC", price: 440, currency: "ج" },
        { id: "1-4", group: "باقات النقاط", name: "1070 FC", amount: "1070 FC", price: 790, currency: "ج" },
        { id: "1-5", group: "باقات النقاط", name: "2200 FC", amount: "2200 FC", price: 1130, currency: "ج" },
        { id: "1-6", group: "باقات النقاط", name: "5750 FC", amount: "5750 FC", price: 1930, currency: "ج" },
        { id: "1-7", group: "باقات النقاط", name: "12000 FC", amount: "12000 FC", price: 3980, currency: "ج" },
        { id: "2-1", group: "باقات وعروض", name: "ستار باس عادي", amount: "ستار باس عادي", price: 430, currency: "ج" },
        { id: "2-2", group: "باقات وعروض", name: "ستار باس بريميوم", amount: "ستار باس بريميوم", price: 670, currency: "ج" },
        { id: "2-3", group: "باقات وعروض", name: "باقة", amount: "باقة", price: 250, currency: "ج" },
        { id: "2-4", group: "باقات وعروض", name: "عرض خاص", amount: "عرض خاص", price: 290, currency: "ج" }
      ],
      message: "أهلاً KIMO SHOP، محتاج استفسر عن خدمات EA SPORTS FC."
    },
    {
      id: "efootball",
      name: "eFootball Mobile",
      nameAr: "بيس موبايل",
      service: "Coins",
      description: "شحن كوينز eFootball وباقات الباس والاشتراكات.",
      banner: "",
      logo: null,
      visual: "efootball",
      keywords: "efootball pes بيس بيس موبايل كوينز coins match pass",
      packages: [
        { id: "1-1", group: "باقات الكوينز", name: "100 كوين", amount: "100", price: 110, currency: "ج" },
        { id: "1-2", group: "باقات الكوينز", name: "300 كوين", amount: "300", price: 200, currency: "ج" },
        { id: "1-3", group: "باقات الكوينز", name: "500 كوين", amount: "500", price: 290, currency: "ج" },
        { id: "1-4", group: "باقات الكوينز", name: "1000 كوين", amount: "1000", price: 520, currency: "ج" },
        { id: "1-5", group: "باقات الكوينز", name: "2000 كوين", amount: "2000", price: 960, currency: "ج" },
        { id: "1-6", group: "باقات الكوينز", name: "3000 كوين", amount: "3000", price: 1370, currency: "ج" },
        { id: "1-7", group: "باقات الكوينز", name: "5000 كوين", amount: "5000", price: 2220, currency: "ج" }
      ],
      message: "أهلاً KIMO SHOP، محتاج استفسر عن شحن eFootball."
    }
  ];
  (window.SITE_CONFIG.games || []).forEach(fixBanner);
  (window.SITE_CONFIG.offers || []).forEach(fixBanner);
})();
