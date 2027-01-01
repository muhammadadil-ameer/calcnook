import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer } from "@/components/Blocks";
import { getBlogPost } from "@/lib/blog";
import { absoluteUrl, author, site } from "@/lib/site";

const post = getBlogPost("mental-math-percentage-tricks")!;
const PATH = `/blog/${post.slug}/`;

export const metadata: Metadata = {
  title: { absolute: `${post.title} | ${site.name}` },
  description: post.description,
  alternates: { canonical: PATH },
  openGraph: { title: post.title, description: post.description, url: PATH, type: "article" },
};

const tricks = [
  {
    title: "1. Find 10% by moving the decimal point",
    text: "10% of any number is that number with the decimal point moved one place to the left. 10% of $64 is $6.40. This is the building block for most of the other tricks below.",
  },
  {
    title: "2. Find 1% the same way, two places",
    text: "1% of a number is the decimal point moved two places left. 1% of $350 is $3.50. Useful for fine-tuning an estimate, like figuring out 1% increments for tips or taxes.",
  },
  {
    title: "3. Build any percentage from 10% and 1%",
    text: "Once you have 10% and 1%, you can combine them. 23% of $80 is (10% × 2) + (1% × 3) = $8 + $8 + $0.80 + $0.80 + $0.80 = $16.40. It sounds slow written out, but with practice it's faster than it looks.",
  },
  {
    title: "4. Swap the numbers for an easier calculation",
    text: "X% of Y always equals Y% of X, because both work out to the same formula. 4% of 75 is awkward, but 75% of 4 (which is just 3) is instant — and they give the same answer.",
  },
  {
    title: "5. Use halving for 50%, 25%, and 12.5%",
    text: "50% is just half. 25% is half of half. 12.5% is half of that again. For a $200 item: 50% off is $100, 25% off is $50, 12.5% off is $25.",
  },
  {
    title: "6. Estimate a tip by doubling 10%",
    text: "A fast way to estimate a 20% tip: find 10% of the bill, then double it. On a $42 bill, 10% is $4.20, so 20% is $8.40.",
  },
  {
    title: "7. Round first, then adjust",
    text: "For messy numbers, round to something easy, calculate, then nudge the answer. 19% of $82 is close to 20% of $80 ($16) — a useful, fast estimate when you don't need an exact figure.",
  },
];

const faqs = [
  {
    q: "What's the fastest way to calculate a percentage in your head?",
    a: "Start from 10% (move the decimal point one place left) and 1% (two places left), then add or combine those building blocks to reach the percentage you need. Most everyday percentages (15%, 20%, 25%, etc.) can be built this way in a few seconds.",
  },
  {
    q: "Is there a trick for calculating a 15% or 18% tip?",
    a: "Find 10% of the bill, then add half of that 10% again for 15% (10% + 5%), or find 20% (double the 10%) and subtract a bit for 18%. Both are quick estimates that work well enough for tipping.",
  },
  {
    q: "Why does X% of Y equal Y% of X?",
    a: "Both are really the same multiplication, just written in a different order: (X ÷ 100) × Y is the same value as (Y ÷ 100) × X, since multiplication can be reordered. Picking whichever version has the easier numbers makes mental math faster.",
  },
  {
    q: "When should I just use a calculator instead?",
    a: "Mental math tricks are great for quick estimates — tipping, a rough discount, a ballpark figure. For anything where the exact number matters (a bill, a grade, a work spreadsheet), a calculator removes any risk of a small arithmetic slip.",
  },
];

export default function Post() {
  return (
    <>
      <div className="container-page py-14">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Blog", href: "/blog/" },
            { name: post.title, href: PATH },
          ]}
        />
        <article className="prose-tool mx-auto mt-4 max-w-2xl">
          <h1 className="mb-1 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{post.title}</h1>
          <p className="mb-6 text-sm text-muted">
            By {author.name}, {author.jobTitle} · Last updated {post.date}
          </p>

          <div className="mb-8 overflow-hidden rounded-2xl">
            <Image
              src={`/blog/${post.slug}.jpg`}
              alt="Lightbulb with a percent sign inside, representing a quick mental math trick for calculating 50% by dividing by 10"
              width={1600}
              height={900}
              priority
              className="h-auto w-full"
            />
          </div>

          <QuickAnswer>
            The fastest mental-math trick for percentages is to find 10% first (move the decimal point one place
            left), then build any other percentage from that — double it for 20%, halve it for 5%, and so on.
          </QuickAnswer>

          <p>
            These seven tricks work together — most start from the same simple step (finding 10%) and build up from
            there. You don&apos;t need all seven; pick two or three that click and you&apos;ll be estimating
            percentages faster than reaching for your phone.
          </p>

          {tricks.map((t) => (
            <div key={t.title}>
              <h2>{t.title}</h2>
              <p>{t.text}</p>
            </div>
          ))}

          <p>
            Trick 5 above comes up constantly at the register — for the full discount formula and more worked
            examples, see our guide to{" "}
            <Link href="/blog/how-to-calculate-discount-percentage/">how to calculate a discount percentage</Link>.
          </p>

          <h2>When to double-check with a calculator</h2>
          <p>
            These tricks are built for speed, not perfect precision — they&apos;re great for a quick estimate at a
            restaurant or a store. When the exact number matters, our free{" "}
            <Link href="/percentage-calculator/">percentage calculator</Link> gives you the precise answer instantly,
            with no sign-up.
          </p>

          <h2>Related guides</h2>
          <p>
            Want the fundamentals behind these shortcuts? Start with{" "}
            <Link href="/blog/how-to-calculate-percentage/">how to calculate a percentage of a number</Link>, or
            see our{" "}
            <Link href="/blog/percent-to-decimal-and-decimal-to-percent/">
              percent-to-decimal conversion guide
            </Link>{" "}
            for the math these tricks are built on. And if you&apos;ve ever had to stack two discounts or
            commissions, see{" "}
            <Link href="/blog/percentage-of-a-percentage/">how to calculate a percentage of a percentage</Link>.
          </p>

          <section>
            <h2>Frequently asked questions</h2>
            <FaqList faqs={faqs} />
          </section>
        </article>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          url: absoluteUrl(PATH),
          datePublished: post.date,
          dateModified: post.date,
          author: { "@type": "Person", name: author.name, jobTitle: author.jobTitle, sameAs: author.sameAs },
          publisher: { "@id": `${site.url}/#organization` },
          mainEntityOfPage: absoluteUrl(PATH),
        }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to find 10% of a number in your head",
          description: "The fastest mental-math shortcut for percentages: find 10% first, then scale it.",
          step: [
            "Move the decimal point one place to the left to get 10% of the number.",
            "Multiply or divide that 10% figure to reach the percentage you actually need (e.g. double it for 20%, halve it for 5%).",
            "Add or subtract smaller pieces (like 1% or 5%) to fine-tune an awkward percentage.",
          ].map((text, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: text.replace(/[.:][\s\S]*$/, "").slice(0, 70),
            text,
            url: `${absoluteUrl(PATH)}#how-to`,
          })),
        }}
      />
    </>
  );
}
