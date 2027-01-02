export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  date: string;
  /** File extension of the hero image at /blog/<slug>.<imageExt>. Defaults to "jpg". */
  imageExt?: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-calculate-percentage",
    title: "How to Calculate a Percentage of a Number (With Easy Examples)",
    description:
      "Learn the simple formula for finding a percentage of a number, with step-by-step examples you can follow by hand or check instantly with a calculator.",
    excerpt:
      "The one formula behind every percentage-of-a-number question, explained with worked examples you can follow by hand.",
    date: "2026-12-28",
  },
  {
    slug: "how-to-calculate-percentage-increase-decrease",
    title: "How to Calculate Percentage Increase or Decrease (Step by Step)",
    description:
      "A clear, step-by-step guide to calculating percentage increase and decrease — for pay raises, price changes, growth, and more — with worked examples.",
    excerpt:
      "The exact steps for working out how much something has grown or shrunk, in percentage terms, for raises, prices, and more.",
    date: "2026-12-28",
  },
  {
    slug: "how-to-calculate-discount-percentage",
    title: "How to Calculate a Discount Percentage (Percent Off, Explained)",
    description:
      "Find out how much a sale actually saves you. Learn the formula for calculating percent off, final sale price, and how to spot the better deal.",
    excerpt:
      "What a \"30% off\" tag actually takes off the price, and how to work out the real final cost before you buy.",
    date: "2026-12-28",
  },
  {
    slug: "mental-math-percentage-tricks",
    title: "7 Mental Math Tricks for Calculating Percentages in Your Head",
    description:
      "Seven quick, practical tricks for estimating and calculating percentages in your head — for tips, discounts, and everyday math — no calculator needed.",
    excerpt:
      "Seven quick tricks for working out tips, discounts, and everyday percentages in your head, fast.",
    date: "2026-12-28",
  },
  {
    slug: "how-to-calculate-test-score-percentage",
    title: "How to Calculate a Test Score or Grade as a Percentage",
    description:
      "Learn how to convert any test score, exam mark, or grade into a percentage — with worked examples for fractions, negative marking, and weighted grades.",
    excerpt:
      "How to turn \"38 out of 45\" into a percentage grade, step by step, with examples for weighted and curved scores too.",
    date: "2026-12-29",
    imageExt: "svg",
  },
  {
    slug: "percent-to-decimal-and-decimal-to-percent",
    title: "Percent to Decimal and Decimal to Percent: Quick Conversion Guide (With Chart)",
    description:
      "How to convert a percent to a decimal and a decimal to a percent, with simple formulas, worked examples, a quick-reference conversion chart, and common mistakes to avoid.",
    excerpt:
      "The two formulas for switching between percent and decimal form, plus a quick-reference chart for the percentages you'll look up most.",
    date: "2026-12-29",
  },
  {
    slug: "how-to-calculate-profit-margin",
    title: "How to Calculate Profit Margin (Percentage), With Examples",
    description:
      "Learn the profit margin formula, the difference between profit margin and markup, and how to calculate your margin percentage with worked examples.",
    excerpt:
      "The profit margin formula every small business and seller needs, plus the one mistake that gets it confused with markup.",
    date: "2026-12-30",
  },
  {
    slug: "how-to-calculate-percentage-difference",
    title: "How to Calculate Percentage Difference (With Formula & Examples)",
    description:
      "Learn the percentage difference formula, see step-by-step worked examples, and find out exactly how percentage difference is different from percentage change.",
    excerpt:
      "The percentage difference formula explained simply, plus the one mix-up with percentage change almost everyone makes.",
    date: "2026-12-31",
  },
  {
    slug: "percentage-of-a-percentage",
    title: "How to Calculate a Percentage of a Percentage (With Examples)",
    description:
      "Learn how to calculate a percentage of a percentage step by step, with worked examples for stacked discounts, taxes, and commissions — and the common mistake of adding percentages instead of multiplying them.",
    excerpt:
      "Why you can't just add two percentages together, and the simple multiply-the-decimals method that actually works.",
    date: "2027-01-01",
  },
  {
    slug: "how-to-calculate-percentage-change",
    title: "Percentage Change Formula: How to Calculate It (With Examples)",
    description:
      "Learn the percentage change formula step by step, with worked examples for stock prices, population, and sales — plus how it's different from percentage increase/decrease and percentage difference.",
    excerpt:
      "The one signed formula behind every percentage change question, and how it differs from percentage increase, decrease, and difference.",
    date: "2027-01-02",
  },
  {
    slug: "percentage-formula-in-excel",
    title: "How to Calculate Percentage in Excel (Formulas + Examples)",
    description:
      "Every Excel percentage formula you actually need — percentage of a number, percentage of total, percentage increase/decrease, and the #1 mistake that doubles your result.",
    excerpt:
      "The exact Excel formulas for percentages, and why your result is sometimes 100x too big.",
    date: "2027-01-02",
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

/** The hero image path at /blog/<slug>.<ext>, defaulting to .jpg when imageExt is unset. */
export function blogImageSrc(post: BlogPost): string {
  return `/blog/${post.slug}.${post.imageExt ?? "jpg"}`;
}
