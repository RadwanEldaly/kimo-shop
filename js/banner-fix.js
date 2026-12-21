(() => {
  const C = window.SITE_CONFIG;
  if (!C) return;
  const map = {
    "assets/games/banners/codm-official.webp": "assets/games/banners/codm-wide.jpg",
    "assets/games/banners/pubg-official.webp": "assets/games/banners/pubg-wide.jpg",
    "assets/games/banners/freefire-official.webp": "assets/games/banners/freefire-wide.jpg",
    "assets/games/banners/eafc-official.webp": "assets/games/banners/eafc-wide.webp",
    "assets/games/banners/efootball-official.webp": ""
  };
  const fix = (obj) => {
    if (!obj || typeof obj !== "object") return;
    if (typeof obj.banner === "string" && map.hasOwnProperty(obj.banner)) {
      obj.banner = map[obj.banner];
    }
  };
  (C.hero || []).forEach(fix);
  (C.games || []).forEach(fix);
  (C.offers || []).forEach(fix);
})();
