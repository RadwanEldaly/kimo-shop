window.ASSET_MAP = {
  "assets/logos/store-logo-sm.webp": "PLACEHOLDER"
};

window.resolveAsset = function (path) {
  if (!path) return "";
  if (path.startsWith("data:")) return path;
  if (window.ASSET_MAP && window.ASSET_MAP[path]) return window.ASSET_MAP[path];
  return path;
};
