import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer } from "@/components/Blocks";
import { blogImageSrc, getBlogPost } from "@/lib/blog";
import { absoluteUrl, author, site } from "@/lib/site";

const post = getBlogPost("percent-to-decimal-and-decimal-to-percent")!;
const PATH = `/blog/${post.slug}/`;

export const metadata: Metadata = {
  title: { absolute: `${post.title} | ${site.name}` },
  description: post.description,
  alternates: { canonical: PATH },
  openGraph: { title: post.title, description: post.description, url: PATH, type: "article" },
};

const chart = [
  ["1%", "0.01"],
  ["5%", "0.05"],
  ["10%", "0.1"],
  ["12.5%", "0.125"],
  ["20%", "0.2"],
  ["25%", "0.25"],
  ["33.3%", "0.333"],
  ["50%", "0.5"],
  ["75%", "0.75"],
  ["100%", "1"],
  ["150%", "1.5"],
  ["200%", "2"],
];

const faqs = [
  {
    q: "How do you convert a percent to a decimal?",
    a: "Divide the percentage by 100, which is the same as moving the decimal point two places to the left. For example, 45% becomes 45 ÷ 100 = 0.45.",
  },
  {
    q: "How do you convert a decimal to a percent?",
    a: "Multiply the decimal by 100, which is the same as moving the decimal point two places to the right, then add a percent sign. For example, 0.7 becomes 0.7 × 100 = 70%.",
  },
  {
    q: "What is 0.25 as a percent?",
    a: "0.25 as a percent is 25%. Multiply 0.25 by 100 (move the decimal point two places right) to get 25, then add the % sign.",
  },
  {
    q: "What is 7% as a decimal?",
    a: "7% as a decimal is 0.07. Divide 7 by 100 (move the decimal point two places left), which gives 0.07 — note the extra leading zero since 7 only has one digit.",
  },
  {
    q: "Why do percentages and decimals represent the same value?",
    a: "Percent literally means \"per hundred,\" so a percentage is just a decimal that's been scaled up by 100 to make it easier to read and compare. 0.5 and 50% both mean exactly half — they're the same value written two different ways.",
  },
  {
    q: "Is 100% the same as 1 in decimal form?",
    a: "Yes. 100% means 100 per hundred, i.e. the whole amount, which as a decimal is 1.0. Anything over 100% (like 150%, or 1.5 as a decimal) means more than the original whole amount.",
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
              alt="Percent sign with an arrow pointing to the decimal 0.25, illustrating the percent-to-decimal conversion"
              width={1600}
              height={900}
              priority
              className="h-auto w-full"
            />
          </div>

          <QuickAnswer>
            To convert a percent to a decimal, divide by 100 (45% = 45 ÷ 100 = 0.45). To convert a decimal to a
            percent, multiply by 100 and add the % sign (0.45 × 100 = 45%). Either way, you&apos;re just moving the
            decimal point two places.
          </QuickAnswer>

          <h2>What &ldquo;percent&rdquo; and &ldquo;decimal&rdquo; actually mean</h2>
          <p>
            A percentage and a decimal are two different ways of writing the exact same value. &ldquo;Percent&rdquo;
            comes from the Latin <em>per centum</em>, meaning &ldquo;per hundred&rdquo; — so 45% literally means 45
            out of every 100. A decimal just writes that same proportion as a fraction of 1 instead of a fraction of
            100. That&apos;s the whole relationship: a percentage is a decimal that&apos;s been scaled up by 100 to
            make it easier to read at a glance, and a decimal is a percentage scaled back down to a fraction of one
            whole.
          </p>

          <p>
            You&apos;ll see both forms used constantly, often for the exact same number. A loan offer might advertise
            a &ldquo;4.5% interest rate,&rdquo; while the spreadsheet that calculates your monthly payment stores it
            internally as 0.045. A teacher might hand back a test marked &ldquo;88%,&rdquo; while a grading app
            averages it into your GPA as 0.88. Neither form is more &ldquo;correct&rdquo; than the other — percent is
            easier for people to read and compare at a glance, while decimal form is what most formulas, spreadsheets,
            and programming languages expect to actually do math with. Knowing how to move fluently between the two is
            what lets you plug a percentage you read somewhere straight into a calculation without a formula error.
          </p>

          <h2>The two formulas</h2>
          <p>Both conversions use the same two numbers (100 and the decimal point) — just in opposite directions.</p>
          <ul>
            <li>
              <strong>Percent → decimal:</strong> divide by 100 — <code>decimal = percent ÷ 100</code>
            </li>
            <li>
              <strong>Decimal → percent:</strong> multiply by 100 — <code>percent = decimal × 100</code>
            </li>
          </ul>
          <p>
            Because dividing or multiplying by 100 only moves the decimal point two places, you can usually skip the
            arithmetic entirely: move the decimal point left to go from percent to decimal, or right to go from
            decimal to percent.
          </p>

          <h3>Why the shortcut works</h3>
          <p>
            Moving the decimal point is just a shortcut for the same division or multiplication by 100 — it works
            because our number system is base-10, so multiplying or dividing by 100 always shifts every digit two
            places. Once this clicks, you rarely need to write out the full division: 62% becomes 0.62 as fast as you
            can read it, and 0.09 becomes 9% just as quickly.
          </p>

          <h2>Converting percent to decimal: worked examples</h2>
          <p>
            <strong>Example 1:</strong> Convert 45% to a decimal.
          </p>
          <ol>
            <li>Divide by 100: 45 ÷ 100 = 0.45</li>
          </ol>
          <p><strong>Answer:</strong> 45% = 0.45</p>

          <p>
            <strong>Example 2:</strong> Convert 7% to a decimal (a common source of errors, since 7 is a single
            digit).
          </p>
          <ol>
            <li>Divide by 100: 7 ÷ 100 = 0.07</li>
          </ol>
          <p>
            <strong>Answer:</strong> 7% = 0.07 — note the leading zero after the decimal point, which is easy to
            drop by mistake.
          </p>

          <p>
            <strong>Example 3:</strong> Convert 125% to a decimal (a percentage over 100%).
          </p>
          <ol>
            <li>Divide by 100: 125 ÷ 100 = 1.25</li>
          </ol>
          <p><strong>Answer:</strong> 125% = 1.25 — a value greater than 1 makes sense, since 125% is more than the whole amount.</p>

          <p>
            <strong>Example 4:</strong> Convert 33.3% (a repeating decimal, often rounded from the fraction ⅓) to a
            decimal.
          </p>
          <ol>
            <li>Divide by 100: 33.3 ÷ 100 = 0.333</li>
          </ol>
          <p>
            <strong>Answer:</strong> 33.3% = 0.333 — in practice this is usually a rounded approximation of exactly
            one-third (0.3333…), which is worth knowing if you&apos;re working with recurring percentages like
            thirds or sevenths.
          </p>

          <h2>Converting decimal to percent: worked examples</h2>
          <p>
            <strong>Example 1:</strong> Convert 0.6 to a percent.
          </p>
          <ol>
            <li>Multiply by 100: 0.6 × 100 = 60</li>
            <li>Add the % sign: 60%</li>
          </ol>
          <p><strong>Answer:</strong> 0.6 = 60%</p>

          <p>
            <strong>Example 2:</strong> Convert 0.08 to a percent.
          </p>
          <ol>
            <li>Multiply by 100: 0.08 × 100 = 8</li>
            <li>Add the % sign: 8%</li>
          </ol>
          <p><strong>Answer:</strong> 0.08 = 8%</p>

          <p>
            <strong>Example 3:</strong> Convert 1.5 to a percent (a decimal greater than 1).
          </p>
          <ol>
            <li>Multiply by 100: 1.5 × 100 = 150</li>
            <li>Add the % sign: 150%</li>
          </ol>
          <p><strong>Answer:</strong> 1.5 = 150%</p>

          <p>
            <strong>Example 4:</strong> Convert 0.004 to a percent (a small decimal with leading zeros).
          </p>
          <ol>
            <li>Multiply by 100: 0.004 × 100 = 0.4</li>
            <li>Add the % sign: 0.4%</li>
          </ol>
          <p>
            <strong>Answer:</strong> 0.004 = 0.4% — a common one to double-check, since it&apos;s easy to misplace a
            zero and land on 4% (ten times too large) instead.
          </p>

          <h2>Quick-reference conversion chart</h2>
          <p>
            Bookmark this for the percentages and decimals you&apos;ll look up most often — grades, discounts,
            interest rates, and probabilities:
          </p>
          <table>
            <thead>
              <tr>
                <th>Percent</th>
                <th>Decimal</th>
              </tr>
            </thead>
            <tbody>
              {chart.map(([pct, dec]) => (
                <tr key={pct}>
                  <td>{pct}</td>
                  <td>{dec}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2>Common mistakes to avoid</h2>
          <ul>
            <li>
              <strong>Moving the decimal point the wrong way.</strong> Percent to decimal always gets{" "}
              <em>smaller</em> (divide by 100); decimal to percent always gets <em>bigger</em> (multiply by 100). If
              your converted number moved the wrong direction, flip it.
            </li>
            <li>
              <strong>Dropping a leading zero.</strong> Small percentages like 3% or 7% convert to 0.03 and 0.07 —
              it&apos;s easy to accidentally write 0.3 or 0.7, which are ten times too large.
            </li>
            <li>
              <strong>Forgetting the % sign.</strong> A decimal with no percent sign (0.45) and the number 45 mean
              completely different things — always double-check which form you&apos;re working with before using it
              in a calculation.
            </li>
            <li>
              <strong>Mixing up percent and percentage points.</strong> Going from 40% to 50% is a 10-point (a{" "}
              <em>percentage-point</em>) increase, but a 25% increase in relative terms — the two aren&apos;t the same
              number.
            </li>
          </ul>

          <h2>Where this conversion actually comes up</h2>
          <p>
            Percent-to-decimal conversion isn&apos;t just a classroom exercise — it&apos;s the hidden first step
            behind a lot of everyday calculations:
          </p>
          <ul>
            <li><strong>Grades and GPA:</strong> an 85% test score is 0.85 when it&apos;s averaged into a weighted grade formula.</li>
            <li><strong>Interest rates:</strong> a 4.5% annual interest rate is written as 0.045 in most finance and loan formulas.</li>
            <li><strong>Discounts and tax:</strong> a 20% discount or an 8% sales tax rate both get converted to 0.2 and 0.08 before they&apos;re multiplied against a price.</li>
            <li><strong>Statistics and probability:</strong> a 30% chance of rain is the same thing as a 0.3 probability in a weather model.</li>
          </ul>

          <h2>Negative percentages and decimals</h2>
          <p>
            The same two formulas work exactly the same way with negative numbers — a decrease, a loss, or a drop is
            just a percentage or decimal with a minus sign in front of it. A stock that fell 12% changed by −0.12 in
            decimal form (−12 ÷ 100 = −0.12), and a decimal of −0.05 on a report converts back to −5%. The sign
            carries straight through the conversion; only the number itself gets divided or multiplied by 100.
          </p>

          <h2>A faster way, when you just need the answer</h2>
          <p>
            Converting between percent and decimal is simple once you know the trick, but when you need to go
            further — find a percentage of a number, work out a percentage increase, or calculate a discount — our
            free <Link href="/percentage-calculator/">percentage calculator</Link> handles the whole calculation
            instantly. You might also find our guide on{" "}
            <Link href="/blog/how-to-calculate-percentage/">how to calculate a percentage of a number</Link> useful
            for the next step.
          </p>

          <h2>Related guides</h2>
          <p>
            This conversion comes up constantly in business math — see how it&apos;s used in{" "}
            <Link href="/blog/how-to-calculate-profit-margin/">calculating profit margin</Link>. It&apos;s also
            handy for turning a{" "}
            <Link href="/blog/how-to-calculate-test-score-percentage/">test score into a decimal grade</Link>{" "}
            for a transcript or GPA calculation.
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
          name: "How to convert a percent to a decimal and a decimal to a percent",
          description: post.description,
          step: [
            "To convert a percent to a decimal, remove the % sign and divide the number by 100.",
            "To convert a decimal to a percent, multiply the number by 100 and add a % sign.",
            "Double-check by converting your answer back the other way — you should land on the original number.",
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
