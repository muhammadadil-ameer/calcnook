export const site = {
  name: "CalcNook",
  tagline:
    "Free, fast calculators for the everyday math you actually need — find a percent off, a percentage increase, or what percent one number is of another, instantly.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://calcnook.org").replace(/\/$/, ""),
  email: "muhammadadilameer5@gmail.com",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "G-T4158HM1DD",
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID || "zzivby4j2a",
  googleVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  /** IndexNow key; the matching file is public/<key>.txt. */
  indexNowKey: "4ed4319b3f114d4ab2791c3c695c1b90",
  launchDate: "2026-12-27",
  description:
    "Free online percentage calculator — find a percent off a price, calculate a percentage increase or decrease, or work out what percent one number is of another. No signup, instant results, works on any device.",
};

export const author = {
  name: "Muhammad Adil",
  jobTitle: "SEO Specialist",
  sameAs: "https://www.linkedin.com/in/muhammad-adil-seo/",
};

export function absoluteUrl(path: string) {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
