import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer } from "@/components/Blocks";
import { blogImageSrc, getBlogPost } from "@/lib/blog";
import { absoluteUrl, author, site } from "@/lib/site";

const post = getBlogPost("how-to-calculate-percentage-difference")!;
const PATH = `/blog/${post.slug}/`;

export const metadata: Metadata = {
  title: { absolute: `${post.title} | ${site.name}` },
  description: post.description,
  alternates: { canonical: PATH },
  openGraph: { title: post.title, description: post.description, url: PATH, type: "article" },
};

const faqs = [
  {
    q: "What is the formula for percentage difference?",
    a: "Percentage difference = |A − B| ÷ ((A + B) ÷ 2) × 100. Take the absolute difference between the two numbers, divide it by their average, then multiply by 100.",
  },
  {
    q: "Is percentage difference the same as percentage change?",
    a: "No. Percentage change divides by the original (starting) value, so it depends on which number came first. Percentage difference divides by the average of both values, treats them as equals, and gives the same result no matter which order you compare them in.",
  },
  {
    q: "Does it matter which number I put first in percentage difference?",
    a: "No — that's the whole point of percentage difference. Because the formula divides by the average of both values instead of picking one as the \"starting\" number, swapping A and B gives you the exact same answer.",
  },
  {
    q: "What is the percentage difference between 20 and 30?",
    a: "|20 − 30| ÷ ((20 + 30) ÷ 2) × 100 = 10 ÷ 25 × 100 = 40%. The percentage difference between 20 and 30 is 40%.",
  },
  {
    q: "Can percentage difference be over 100%?",
    a: "Yes. It approaches 100% when one number is close to zero relative to the other, and it can climb well past 100% when the two numbers are extremely far apart — for example, comparing 10 and 1,000.",
  },
  {
    q: "Should I use percentage difference or percentage change for a pay raise or price change?",
    a: "Use percentage change. A raise, a price increase, or any before-and-after comparison has a clear starting point, so percentage change (which measures growth or shrinkage from that starting value) is the right tool — not percentage difference.",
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
              src={blogImageSrc(post)}
              alt="Two overlapping circles with a percent sign and bar chart, showing a 19.4% difference between the values 70 and 85"
              width={1600}
              height={900}
              priority
              className="h-auto w-full"
            />
          </div>

          <QuickAnswer>
            Percentage difference = |A − B| ÷ ((A + B) ÷ 2) × 100. Find the gap between the two numbers, divide it
            by their average (not by either number alone), then multiply by 100. Comparing 20 and 30 gives a
            percentage difference of 40% — and you&apos;d get the exact same 40% comparing 30 and 20, because
            neither number is treated as the &ldquo;starting&rdquo; value.
          </QuickAnswer>

          <h2>What percentage difference actually measures</h2>
          <p>
            Percentage difference answers a specific question: &ldquo;how far apart are these two numbers,
            relative to their size?&rdquo; — without treating either one as the original or the &ldquo;correct&rdquo;
            value. That&apos;s what makes it different from most percentage questions you&apos;ll run into, which
            usually have a clear before-and-after, like a price going up or a salary going down.
          </p>
          <p>
            You&apos;ll reach for percentage difference when you&apos;re comparing two independent measurements
            side by side — two competitors&apos; prices, two lab readings, two survey results — where it genuinely
            doesn&apos;t make sense to call one of them the &ldquo;starting point&rdquo; and the other the result.
            Because the formula is symmetric, the order you list the numbers in never changes the answer.
          </p>

          <h2>The formula, step by step</h2>
          <ul>
            <li>
              <strong>Step 1 — Find the gap:</strong> subtract the smaller number from the larger, or just take{" "}
              <code>|A − B|</code> (the absolute value, so it&apos;s never negative)
            </li>
            <li>
              <strong>Step 2 — Find the average:</strong> <code>(A + B) ÷ 2</code>
            </li>
            <li>
              <strong>Step 3 — Divide and convert:</strong> divide the gap by the average, then multiply by 100
            </li>
          </ul>
          <p>
            Put together: <code>percentage difference = |A − B| ÷ ((A + B) ÷ 2) × 100</code>. The key detail is
            that last denominator — the average of both numbers, not either number by itself. That one choice is
            what keeps the result identical no matter which value you list first.
          </p>

          <h2>Worked examples</h2>
          <p>
            <strong>Example 1 — Two prices:</strong> One store sells a blender for $70; another sells the same
            model for $85. What&apos;s the percentage difference?
          </p>
          <ol>
            <li>Gap: |70 − 85| = 15</li>
            <li>Average: (70 + 85) ÷ 2 = 77.5</li>
            <li>Divide and convert: 15 ÷ 77.5 × 100 ≈ 19.4%</li>
          </ol>
          <p>
            <strong>Answer:</strong> about a 19.4% percentage difference between the two prices.
          </p>

          <p>
            <strong>Example 2 — Two companies&apos; headcounts:</strong> Company A has 20,000 employees; Company B
            has 20,100. How far apart are they, percentage-wise?
          </p>
          <ol>
            <li>Gap: |20,000 − 20,100| = 100</li>
            <li>Average: (20,000 + 20,100) ÷ 2 = 20,050</li>
            <li>Divide and convert: 100 ÷ 20,050 × 100 ≈ 0.5%</li>
          </ol>
          <p>
            <strong>Answer:</strong> roughly a 0.5% percentage difference — a small gap relative to the size of
            both companies.
          </p>

          <p>
            <strong>Example 3 — Order doesn&apos;t matter:</strong> What&apos;s the percentage difference between
            20 and 30? And between 30 and 20?
          </p>
          <ol>
            <li>Gap either way: |20 − 30| = 10, or |30 − 20| = 10 — identical</li>
            <li>Average either way: (20 + 30) ÷ 2 = 25, or (30 + 20) ÷ 2 = 25 — identical</li>
            <li>Divide and convert: 10 ÷ 25 × 100 = 40%, both times</li>
          </ol>
          <p>
            <strong>Answer:</strong> 40% either way. This is the detail that trips people up most — with
            percentage change, swapping the two numbers gives a different answer; with percentage difference, it
            never does.
          </p>

          <h2>Percentage difference vs. percentage change: the mix-up almost everyone makes</h2>
          <p>
            These two get confused constantly, often used interchangeably in headlines and casual conversation,
            even though they&apos;re answering different questions and can give noticeably different numbers for
            the same pair of values.
          </p>
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Percentage difference</th>
                <th>Percentage change</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Divides by</td>
                <td>The average of both numbers</td>
                <td>The original (starting) value only</td>
              </tr>
              <tr>
                <td>Order matters?</td>
                <td>No — symmetric, same answer either way</td>
                <td>Yes — depends which value is &ldquo;before&rdquo;</td>
              </tr>
              <tr>
                <td>Use it when</td>
                <td>Comparing two independent values with no &ldquo;before&rdquo;</td>
                <td>Measuring growth or shrinkage from a known starting point</td>
              </tr>
              <tr>
                <td>Example</td>
                <td>Comparing two stores&apos; prices</td>
                <td>A price going from $70 up to $85</td>
              </tr>
            </tbody>
          </table>
          <p>
            Run the $70-to-$85 example both ways and you can see the gap: the percentage <em>difference</em> is
            about 19.4% (from Example 1 above), but the percentage <em>change</em> from $70 to $85 is{" "}
            <code>(85 − 70) ÷ 70 × 100 ≈ 21.4%</code> — a different number, because percentage change divides by
            the original $70 rather than the average of $70 and $85. For the step-by-step method behind that
            second calculation, see our guide on{" "}
            <Link href="/blog/how-to-calculate-percentage-increase-decrease/">
              calculating percentage increase or decrease
            </Link>
            .
          </p>

          <h2>How to tell which one you need</h2>
          <p>
            Ask whether one of your two numbers came first in time, or is the &ldquo;correct&rdquo; or reference
            value. If yes — a salary before and after a raise, a price before and after a sale, last year&apos;s
            revenue versus this year&apos;s — you want percentage change. If the two numbers are simply two
            separate measurements with no natural order, like two competing quotes or two lab results taken at the
            same time, percentage difference is the honest way to compare them.
          </p>

          <h2>Common mistakes to avoid</h2>
          <ul>
            <li>
              <strong>Dividing by one of the numbers instead of their average.</strong> That calculates percentage
              change, not percentage difference — and it will give you a different (and order-dependent) answer.
            </li>
            <li>
              <strong>Forgetting the absolute value.</strong> The gap between the numbers should never be negative;
              percentage difference describes a distance, not a direction.
            </li>
            <li>
              <strong>Using &ldquo;percentage difference&rdquo; when you mean percentage change.</strong> News
              headlines and casual writing do this constantly — treat the two terms as interchangeable and your
              math (and your reader&apos;s understanding of it) will quietly be wrong.
            </li>
          </ul>

          <h2>A faster way, when you just need the answer</h2>
          <p>
            Once you have your two numbers, our free{" "}
            <Link href="/percentage-calculator/">percentage calculator</Link> can work out the percentage gap
            between them instantly. If what you actually have is a before-and-after pair rather than two
            independent values, use our{" "}
            <Link href="/blog/how-to-calculate-percentage-increase-decrease/">
              percentage increase or decrease guide
            </Link>{" "}
            instead — it covers the formula that applies when order does matter.
          </p>

          <h2>Related guides</h2>
          <p>
            New to percentages generally? Start with{" "}
            <Link href="/blog/how-to-calculate-percentage/">how to calculate a percentage of a number</Link>. If you
            do have a clear old and new value, you actually want{" "}
            <Link href="/blog/how-to-calculate-percentage-change/">the percentage change formula</Link> instead.
            And if you&apos;re comparing business numbers specifically, our{" "}
            <Link href="/blog/how-to-calculate-profit-margin/">profit margin guide</Link> covers a very similar
            mix-up with markup.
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
          name: "How to calculate percentage difference",
          description: post.description,
          step: [
            "Find the gap between the two numbers by subtracting the smaller from the larger.",
            "Find the average of the two numbers by adding them and dividing by 2.",
            "Divide the gap by the average, then multiply by 100.",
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
