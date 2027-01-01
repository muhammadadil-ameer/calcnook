import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer } from "@/components/Blocks";
import { getBlogPost } from "@/lib/blog";
import { absoluteUrl, author, site } from "@/lib/site";

const post = getBlogPost("how-to-calculate-percentage-increase-decrease")!;
const PATH = `/blog/${post.slug}/`;

export const metadata: Metadata = {
  title: { absolute: `${post.title} | ${site.name}` },
  description: post.description,
  alternates: { canonical: PATH },
  openGraph: { title: post.title, description: post.description, url: PATH, type: "article" },
};

const faqs = [
  {
    q: "What is the formula for percentage increase or decrease?",
    a: "Subtract the old value from the new value, divide by the old value, then multiply by 100: ((new − old) ÷ old) × 100. A positive result is a percentage increase; a negative result is a percentage decrease.",
  },
  {
    q: "How do I calculate a percentage increase for a pay raise?",
    a: "Use the same formula with your old and new salary. For example, a raise from $45,000 to $48,600 is ((48,600 − 45,000) ÷ 45,000) × 100 = 8%.",
  },
  {
    q: "What's the difference between percentage increase and percentage points?",
    a: "Percentage increase is relative to the starting value (going from 20% to 25% is a 25% increase, since 5 ÷ 20 × 100 = 25). A percentage point is the plain difference between two percentages (20% to 25% is a 5 percentage point increase). The two are easy to mix up in news and statistics.",
  },
  {
    q: "Why is my percentage decrease showing as a negative number?",
    a: "That's expected — a negative result from the formula means the value went down, not up. Most calculators (including ours) show this as \"a 12% decrease\" rather than \"−12%\" to make it easier to read.",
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
              alt="Bar chart with an upward arrow and a percent sign, showing a +25% increase and a -10% decrease"
              width={1600}
              height={900}
              priority
              className="h-auto w-full"
            />
          </div>

          <QuickAnswer>
            To calculate a percentage increase or decrease, subtract the old value from the new value, divide the
            result by the old value, then multiply by 100: ((new − old) ÷ old) × 100. For example, going from 80 to
            100 is ((100 − 80) ÷ 80) × 100 = 25% increase.
          </QuickAnswer>

          <h2>The percentage change formula</h2>
          <p className="text-lg font-semibold text-ink">% change = ((new value − old value) ÷ old value) × 100</p>
          <p>
            The result tells you two things at once: the size of the change, and its direction. A positive number
            means the value went up (a percentage increase); a negative number means it went down (a percentage
            decrease).
          </p>

          <h2>Worked example 1: percentage increase</h2>
          <p><strong>Question:</strong> A product&apos;s price rose from $80 to $100. What&apos;s the percentage increase?</p>
          <ol>
            <li>Find the difference: 100 − 80 = 20</li>
            <li>Divide by the original value: 20 ÷ 80 = 0.25</li>
            <li>Multiply by 100: 0.25 × 100 = 25</li>
          </ol>
          <p><strong>Answer:</strong> That&apos;s a 25% increase.</p>

          <h2>Worked example 2: percentage decrease</h2>
          <p><strong>Question:</strong> A phone bill dropped from $60 to $45. What&apos;s the percentage decrease?</p>
          <ol>
            <li>Find the difference: 45 − 60 = −15</li>
            <li>Divide by the original value: −15 ÷ 60 = −0.25</li>
            <li>Multiply by 100: −0.25 × 100 = −25</li>
          </ol>
          <p><strong>Answer:</strong> That&apos;s a 25% decrease.</p>

          <h2>Worked example 3: a pay raise</h2>
          <p><strong>Question:</strong> A salary went from $50,000 to $54,000. What&apos;s the percentage raise?</p>
          <ol>
            <li>Find the difference: 54,000 − 50,000 = 4,000</li>
            <li>Divide by the original salary: 4,000 ÷ 50,000 = 0.08</li>
            <li>Multiply by 100: 0.08 × 100 = 8</li>
          </ol>
          <p><strong>Answer:</strong> That&apos;s an 8% raise.</p>

          <h2>Where this comes up</h2>
          <p>
            This same formula covers a pay raise or salary increase, a price change on a bill or sale item, growth
            or decline in an investment, and year-over-year changes in any statistic you&apos;re tracking.
          </p>

          <p>
            To skip the manual steps, our free{" "}
            <Link href="/percentage-calculator/">percentage calculator</Link> has a dedicated percentage
            increase/decrease tab — just enter the old and new values for an instant result.
          </p>

          <h2>Related guides</h2>
          <p>
            If you&apos;re new to percentages, start with{" "}
            <Link href="/blog/how-to-calculate-percentage/">how to calculate a percentage of a number</Link>. A
            discount is really just a percentage decrease — see{" "}
            <Link href="/blog/how-to-calculate-discount-percentage/">how to calculate a discount percentage</Link>{" "}
            for that specific case. For the general, signed version of this same formula — and how it differs from
            percentage points — see{" "}
            <Link href="/blog/how-to-calculate-percentage-change/">the percentage change formula</Link>. And if
            you&apos;re comparing two values without a clear before/after, you may actually want{" "}
            <Link href="/blog/how-to-calculate-percentage-difference/">percentage difference</Link> instead.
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
          name: "How to calculate percentage increase or decrease",
          description: post.description,
          step: [
            "Find the difference between the new value and the old value.",
            "Divide that difference by the old (original) value, not the new one.",
            "Multiply the result by 100 — a positive answer is a percentage increase, a negative answer is a percentage decrease.",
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
