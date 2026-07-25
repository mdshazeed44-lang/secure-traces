import logoAsset from "@/assets/logo.png";

export const SITE_URL = "https://securetraces.com";
export const SITE_NAME = "Secure Traces";
export const ORG_LOGO = `${SITE_URL}${logoAsset}`;

export const siteUrl = (path: string = "/") =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;