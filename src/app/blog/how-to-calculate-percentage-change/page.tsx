import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer } from "@/components/Blocks";
import { blogImageSrc, getBlogPost } from "@/lib/blog";
import { absoluteUrl, author, site } from "@/lib/site";

const post = getBlogPost("how-to-calculate-percentage-change")!;
const PATH = `/blog/${post.slug}/`;

export const metadata: Metadata = {
  title: { absolute: `${post.title} | ${site.name}` },
  description: post.description,
  alternates: { canonical: PATH },
  openGraph: { title: post.title, description: post.description, url: PATH, type: "article" },
};

const faqs = [
  {
    q: "What is the formula for percentage change?",
    a: "Percentage change = (new value − old value) ÷ old value × 100. Always divide by the old (original) value, never the new one. A positive result means an increase; a negative result means a decrease.",
  },
  {
    q: "Is percentage change the same as percentage increase or decrease?",
    a: "They describe the same math, just framed differently. \"Percentage change\" is the general, signed version of the formula — positive for an increase, negative for a decrease. \"Percentage increase\" and \"percentage decrease\" are the same calculation, but already labeled by direction, with the sign dropped and the word \"increase\" or \"decrease\" used instead.",
  },
  {
    q: "What's the difference between percentage change and percentage difference?",
    a: "Percentage change compares a new value to an old (original) value — order matters, and the result can be positive or negative. Percentage difference compares two values with no inherent order, dividing by their average instead of an \"old\" value, and is always expressed as a positive number.",
  },
  {
    q: "Why do I get a different answer if I divide by the new value instead of the old value?",
    a: "Dividing by the wrong value is the most common percentage change mistake. Going from 50 to 75 is a 50% increase (25 ÷ 50), but dividing by the new value instead (25 ÷ 75) incorrectly gives 33.3%. Always divide by the original (old) value, not the one you ended up with.",
  },
  {
    q: "Can percentage change be more than 100%?",
    a: "Yes. If a value more than doubles, the percentage change exceeds 100%. For example, going from 10 to 25 is a (25 − 10) ÷ 10 × 100 = 150% increase, since the new value is two and a half times the original.",
  },
  {
    q: "What's the difference between a percentage change and a percentage point change?",
    a: "A percentage change measures relative change (how much something grew or shrank compared to its starting value). A percentage point change measures the raw, absolute difference between two percentages. If interest rates go from 4% to 6%, that's a 2 percentage point increase, but a 50% percentage change, since (6 − 4) ÷ 4 × 100 = 50%.",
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
              alt="An upward arrow and a downward arrow next to a percent sign, representing percentage increase and decrease"
              width={1600}
              height={900}
              priority
              className="h-auto w-full"
            />
          </div>

          <QuickAnswer>
            Percentage change = (new value − old value) ÷ old value × 100. Subtract the old value from the new
            value, divide that difference by the old value, then multiply by 100. A positive result is a percentage
            increase; a negative result is a percentage decrease. Going from $50 to $65 is (65 − 50) ÷ 50 × 100 =
            30% change (an increase).
          </QuickAnswer>

          <h2>What &ldquo;percentage change&rdquo; actually means</h2>
          <p>
            Percentage change tells you how much a value has grown or shrunk, expressed as a percentage of where it
            started. It&apos;s the single formula behind a huge range of everyday questions: how much a stock price
            moved this week, how much a city&apos;s population rose or fell over a decade, how a company&apos;s
            revenue compares to last quarter, or how a weight, temperature, or score shifted over time.
          </p>
          <p>
            What makes percentage change useful — and occasionally confusing — is that it&apos;s a single formula
            that covers both directions at once. The same calculation that gives you a 20% increase also gives you a
            -20% decrease if the numbers are reversed; the sign of the result is what tells you which way things
            moved, so you never need to remember two separate formulas for &ldquo;up&rdquo; and &ldquo;down.&rdquo;
          </p>

          <h2>The formula</h2>
          <p>Percentage change always starts from two numbers: where a value started (old) and where it ended up (new).</p>
          <ul>
            <li>
              <strong>Step 1 — Find the difference:</strong> <code>new value − old value</code>
            </li>
            <li>
              <strong>Step 2 — Divide by the old value:</strong> the result from step 1, divided by the{" "}
              <em>original</em> value — never the new one
            </li>
            <li>
              <strong>Step 3 — Convert to a percentage:</strong> multiply the result by 100
            </li>
          </ul>
          <p>
            Put together: <code>percentage change % = (new − old) ÷ old × 100</code>. If the result is positive,
            the value increased; if it&apos;s negative, the value decreased. The size of the number tells you how
            big the change was, and the sign tells you which direction it went.
          </p>

          <h2>Worked examples</h2>
          <p>
            <strong>Example 1 — Stock price (increase):</strong> A stock opens the week at $50 and closes at $65.
            What&apos;s the percentage change?
          </p>
          <ol>
            <li>Difference: $65 − $50 = $15</li>
            <li>Divide by the old value: $15 ÷ $50 = 0.3</li>
            <li>Convert to percent: 0.3 × 100 = 30%</li>
          </ol>
          <p>
            <strong>Answer:</strong> +30% — a 30% increase.
          </p>

          <p>
            <strong>Example 2 — City population (decrease):</strong> A town&apos;s population drops from 50,000
            people to 46,000 over five years. What&apos;s the percentage change?
          </p>
          <ol>
            <li>Difference: 46,000 − 50,000 = -4,000</li>
            <li>Divide by the old value: -4,000 ÷ 50,000 = -0.08</li>
            <li>Convert to percent: -0.08 × 100 = -8%</li>
          </ol>
          <p>
            <strong>Answer:</strong> -8% — an 8% decrease. The negative sign confirms the population shrank.
          </p>

          <p>
            <strong>Example 3 — Monthly sales (more than doubling):</strong> A shop sold 80 units last month and 210
            units this month. What&apos;s the percentage change?
          </p>
          <ol>
            <li>Difference: 210 − 80 = 130</li>
            <li>Divide by the old value: 130 ÷ 80 = 1.625</li>
            <li>Convert to percent: 1.625 × 100 = 162.5%</li>
          </ol>
          <p>
            <strong>Answer:</strong> +162.5% — sales more than doubled (anything over 100% means the new value is
            more than twice the old value).
          </p>

          <h2>Percentage change vs. percentage increase/decrease vs. percentage difference</h2>
          <p>
            These three terms get mixed up constantly because they all measure &ldquo;how different are two
            numbers,&rdquo; but each one answers a slightly different question:
          </p>
          <table>
            <thead>
              <tr>
                <th>Term</th>
                <th>What it compares</th>
                <th>Divides by</th>
                <th>Can be negative?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Percentage change</td>
                <td>A new value vs. an old (original) value</td>
                <td>The old value</td>
                <td>Yes — sign shows direction</td>
              </tr>
              <tr>
                <td>Percentage increase / decrease</td>
                <td>Same as percentage change, already labeled by direction</td>
                <td>The old value</td>
                <td>No — the word does that job instead</td>
              </tr>
              <tr>
                <td>Percentage difference</td>
                <td>Two values with no inherent order (neither is &ldquo;original&rdquo;)</td>
                <td>The average of both values</td>
                <td>No — always expressed as positive</td>
              </tr>
            </tbody>
          </table>
          <p>
            In practice, &ldquo;percentage change,&rdquo; &ldquo;percentage increase,&rdquo; and &ldquo;percentage
            decrease&rdquo; are the same calculation — percentage change is just the general, signed version, while
            increase/decrease is the same number with the sign replaced by a direction word. Percentage
            difference is the odd one out: it&apos;s for comparing two values where neither one is clearly the
            &ldquo;before,&rdquo; so it divides by their average instead of treating one as the starting point. See
            our full guide on{" "}
            <Link href="/blog/how-to-calculate-percentage-difference/">percentage difference</Link> for more on
            that distinction.
          </p>

          <h2>Percentage change vs. percentage point change</h2>
          <p>
            One more mix-up worth knowing: a <strong>percentage point</strong> is the raw, absolute gap between two
            percentages — not a percentage change of those percentages. If an interest rate moves from 4% to 6%,
            that&apos;s a 2 percentage point increase (6 − 4 = 2). But as a percentage change, it&apos;s
            (6 − 4) ÷ 4 × 100 = 50% — a much bigger-sounding number for the exact same move. News headlines often
            pick whichever framing sounds more dramatic, so it&apos;s worth checking which one is actually being
            reported.
          </p>

          <h2>Common mistakes to avoid</h2>
          <ul>
            <li>
              <strong>Dividing by the new value instead of the old value.</strong> Going from 50 to 75 is a 50%
              increase (25 ÷ 50), but dividing by the new value instead (25 ÷ 75) wrongly gives 33.3%. Always divide
              by where the value <em>started</em>.
            </li>
            <li>
              <strong>Dropping the sign.</strong> A percentage change can be negative, and that negative sign is the
              only thing that tells you the value went down rather than up — don&apos;t round it away.
            </li>
            <li>
              <strong>Confusing percentage change with percentage points.</strong> A rate moving from 4% to 6% is
              both a &ldquo;2 percentage point&rdquo; change and a &ldquo;50% change&rdquo; — they&apos;re not the
              same number, and mixing them up can make a small move look huge (or a big move look small).
            </li>
          </ul>

          <h2>A faster way, when you just need the answer</h2>
          <p>
            Once you have your old and new values, our free{" "}
            <Link href="/percentage-calculator/">percentage calculator</Link> can work out the percentage change
            instantly. If you&apos;re specifically trying to describe a rise or fall in plain terms, see our guide
            on{" "}
            <Link href="/blog/how-to-calculate-percentage-increase-decrease/">
              calculating percentage increase or decrease
            </Link>
            .
          </p>

          <h2>Related guides</h2>
          <p>
            If you&apos;re comparing two values with no clear &ldquo;before&rdquo; and &ldquo;after,&rdquo; you want{" "}
            <Link href="/blog/how-to-calculate-percentage-difference/">percentage difference</Link> instead. And if
            you&apos;re new to percentages generally, start with{" "}
            <Link href="/blog/how-to-calculate-percentage/">how to calculate a percentage of a number</Link>.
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
          name: "How to calculate percentage change",
          description: post.description,
          step: [
            "Subtract the old value from the new value to find the difference.",
            "Divide that difference by the old (original) value, not the new one.",
            "Multiply the result by 100 — positive means an increase, negative means a decrease.",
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
