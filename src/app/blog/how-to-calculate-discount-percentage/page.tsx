import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer } from "@/components/Blocks";
import { getBlogPost } from "@/lib/blog";
import { absoluteUrl, author, site } from "@/lib/site";

const post = getBlogPost("how-to-calculate-discount-percentage")!;
const PATH = `/blog/${post.slug}/`;

export const metadata: Metadata = {
  title: { absolute: `${post.title} | ${site.name}` },
  description: post.description,
  alternates: { canonical: PATH },
  openGraph: { title: post.title, description: post.description, url: PATH, type: "article" },
};

const faqs = [
  {
    q: "How do I calculate a percent off a price?",
    a: "Multiply the original price by the discount percentage (as a decimal) to get the amount saved, then subtract that from the original price. For example, 30% off $50 is 0.30 × 50 = $15 off, so the final price is $35.",
  },
  {
    q: "What's a quick way to calculate 50%, 25%, or 10% off?",
    a: "50% off is just half the price. 10% off is the price with the decimal point moved one place left (10% of $80 is $8). 25% off is half of 50% off (half the price, then half again).",
  },
  {
    q: "How do I compare two different discounts to find the better deal?",
    a: "Calculate the final price for each, not just the percentage. A \"40% off $60\" item ($36 final) can be a better deal than a \"25% off $50\" item ($37.50 final), even though 25% looks smaller — always compare the actual dollar amount you'd pay.",
  },
  {
    q: "Does a discount percentage apply before or after sales tax?",
    a: "Almost always before tax — the discount is applied to the item's price first, and sales tax is then calculated on that reduced price. Check the receipt if you want to confirm for a specific store.",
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
              alt="Sale price tag with a percent-off symbol, showing a $150 item discounted 25%"
              width={1600}
              height={900}
              priority
              className="h-auto w-full"
            />
          </div>

          <QuickAnswer>
            To calculate a discount, multiply the original price by the discount percentage (as a decimal), then
            subtract that from the original price: price − (price × percent ÷ 100). For example, 30% off $50 is
            50 − (50 × 0.30) = $35.
          </QuickAnswer>

          <h2>The discount formula</h2>
          <p className="text-lg font-semibold text-ink">final price = original price − (original price × percent ÷ 100)</p>
          <p>
            Or, if you only need the amount saved rather than the final price: amount saved = original price ×
            (percent ÷ 100).
          </p>

          <h2>Worked example 1: a simple percent off</h2>
          <p><strong>Question:</strong> A $50 jacket is 30% off. What&apos;s the final price?</p>
          <ol>
            <li>Convert the discount to a decimal: 30 ÷ 100 = 0.30</li>
            <li>Find the amount saved: 50 × 0.30 = $15</li>
            <li>Subtract from the original price: 50 − 15 = $35</li>
          </ol>
          <p><strong>Answer:</strong> The final price is $35 (you save $15).</p>

          <h2>Worked example 2: a bigger discount</h2>
          <p><strong>Question:</strong> A $120 pair of shoes is 45% off. What&apos;s the final price?</p>
          <ol>
            <li>Convert the discount to a decimal: 45 ÷ 100 = 0.45</li>
            <li>Find the amount saved: 120 × 0.45 = $54</li>
            <li>Subtract from the original price: 120 − 54 = $66</li>
          </ol>
          <p><strong>Answer:</strong> The final price is $66 (you save $54).</p>

          <h2>Quick mental-math shortcuts for common discounts</h2>
          <ul>
            <li><strong>10% off:</strong> move the decimal point one place to the left ($80 → $8 saved)</li>
            <li><strong>50% off:</strong> just halve the price</li>
            <li><strong>25% off:</strong> halve the price, then halve it again</li>
            <li><strong>20% off:</strong> find 10% and double it</li>
          </ul>
          <p>
            For more shortcuts like these — including a fast way to estimate a tip and a trick for swapping
            awkward numbers for easier ones — see our{" "}
            <Link href="/blog/mental-math-percentage-tricks/">mental math tricks for percentages</Link> guide.
          </p>

          <h2>Comparing two sales</h2>
          <p>
            A bigger percentage isn&apos;t always the better deal once the starting prices differ — always work out
            the actual final price for each option before deciding. See the FAQ below for a worked comparison.
          </p>

          <p>
            To check any discount instantly without doing the arithmetic, our free{" "}
            <Link href="/percentage-calculator/">percentage calculator</Link> gives you the exact amount saved and
            final price the moment you type in the numbers.
          </p>

          <h2>Related guides</h2>
          <p>
            A discount is a specific case of a broader idea — see{" "}
            <Link href="/blog/how-to-calculate-percentage-increase-decrease/">
              how to calculate a percentage increase or decrease
            </Link>{" "}
            for the general formula, or start from the basics with{" "}
            <Link href="/blog/how-to-calculate-percentage/">how to calculate a percentage of a number</Link>. And if
            you&apos;re stacking two discounts on the same item, see{" "}
            <Link href="/blog/percentage-of-a-percentage/">how to calculate a percentage of a percentage</Link> —
            it&apos;s never as simple as adding them together.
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
          name: "How to calculate a discount percentage",
          description: post.description,
          step: [
            "Convert the discount percentage to a decimal by dividing it by 100.",
            "Multiply the original price by that decimal to get the discount amount.",
            "Subtract the discount amount from the original price to get the final price.",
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
