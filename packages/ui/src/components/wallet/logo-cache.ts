// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createImageCache } from "./image-cache";

const logoCache = createImageCache({
  name: "token-logos",
  keyHost: "token-logo.invalid",
  maxEntries: 200,
  accepts: (type) => type.startsWith("image/"),
});

export const useCachedLogo = logoCache.useCachedImage;
export const resetLogoCacheForTests = logoCache.resetForTests;
