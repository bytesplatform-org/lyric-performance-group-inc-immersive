// The live domain. Set NEXT_PUBLIC_SITE_URL to override it, e.g. on a staging deploy.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.lyricperformancegroupinc.com").replace(/\/$/, "");
