export const site = {
  name: "CalcNook",
  tagline: "Free, fast calculators for the everyday math you actually need — starting with percentages.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://calcnook.org").replace(/\/$/, ""),
  email: "muhammadadilameer5@gmail.com",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID || "",
  googleVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  /** IndexNow key; the matching file is public/<key>.txt. */
  indexNowKey: "",
  launchDate: "2026-12-27",
  description:
    "Free percentage calculator — find what percent a number is, calculate percentage change, and more. No signup, instant results, works on any device.",
};

export const seoPath = "https://dailysolution.org/seo-services/";

export const author = {
  name: "Muhammad Adil",
  jobTitle: "SEO Specialist",
  sameAs: "https://www.linkedin.com/in/muhammad-adil-seo/",
};

export function absoluteUrl(path: string) {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
