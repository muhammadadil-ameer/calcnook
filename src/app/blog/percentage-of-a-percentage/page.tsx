import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer } from "@/components/Blocks";
import { blogImageSrc, getBlogPost } from "@/lib/blog";
import { absoluteUrl, author, site } from "@/lib/site";

const post = getBlogPost("percentage-of-a-percentage")!;
const PATH = `/blog/${post.slug}/`;

export const metadata: Metadata = {
  title: { absolute: `${post.title} | ${site.name}` },
  description: post.description,
  alternates: { canonical: PATH },
  openGraph: { title: post.title, description: post.description, url: PATH, type: "article" },
};

const faqs = [
  {
    q: "What is the formula for a percentage of a percentage?",
    a: "Convert both percentages to decimals, multiply them together, then convert the result back to a percentage. For example, 40% of 90% is 0.4 × 0.9 = 0.36, which is 36%.",
  },
  {
    q: "Can I just add the two percentages together instead?",
    a: "No — adding gives the wrong answer almost every time. 40% of 90% is 36%, not 130%. Percentages only add together when they're both parts of the exact same whole (like 20% of a budget plus 30% of the same budget); when one percentage is being applied to another, you multiply.",
  },
  {
    q: "What does it mean when one percentage is 'of' another?",
    a: "It means the second percentage is being applied to the first, the same way a percentage is applied to any number. \"40% of 90%\" is really \"40% of whatever 90% turns out to be\" — exactly like \"40% of 90 apples,\" just with a percentage standing in for the number.",
  },
  {
    q: "Can a percentage of a percentage be bigger than 100%?",
    a: "Yes, if either percentage is itself over 100%. For example, 150% of 50% = 1.5 × 0.5 = 0.75 = 75%, which stays under 100% — but 150% of 150% = 2.25 = 225%, which doesn't. The same multiply-the-decimals rule applies no matter how big the numbers get.",
  },
  {
    q: "Is this the same as compounding two discounts?",
    a: "Yes — stacking two percentage discounts is the most common real-world version of this calculation. A 20% discount followed by an extra 10% off is not a 30% discount; you apply them one after another by multiplying, which always works out to slightly less than just adding them would suggest.",
  },
  {
    q: "How is this different from percentage points?",
    a: "A percentage of a percentage multiplies two percentages together to get a new percentage of something. Percentage points measure the plain arithmetic difference between two percentages (e.g., going from 20% to 30% is a 10 percentage-point increase). They answer different questions and shouldn't be used interchangeably.",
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
              alt="Two overlapping percent signs with a multiplication symbol between them, showing 40% of 90% equals 36%"
              width={1600}
              height={900}
              priority
              className="h-auto w-full"
            />
          </div>

          <QuickAnswer>
            To find a percentage of a percentage, convert both to decimals and multiply them, then convert the
            result back to a percentage: 40% of 90% = 0.4 × 0.9 = 0.36 = 36%. You can&apos;t get this by adding the
            two percentages — that would (wrongly) give 130%.
          </QuickAnswer>

          <h2>What &ldquo;percentage of a percentage&rdquo; actually means</h2>
          <p>
            This calculation shows up whenever one percentage is being applied on top of another, instead of to a
            plain number. It&apos;s the same idea as finding a percentage of a number — except the &ldquo;whole&rdquo;
            you&apos;re taking a percentage of happens to be expressed as a percentage too, rather than as 50 apples
            or $200.
          </p>
          <p>
            You&apos;ll run into it constantly without necessarily thinking of it that way: a store discount applied
            on top of an already-discounted price, a sales tax added to a price that already had a coupon taken off,
            a commission that takes a cut of a cut, or a grade that&apos;s worth a percentage of your final mark,
            which is itself a percentage. In every one of these, the instinct to just add the two percentages
            together is the single most common mistake people make.
          </p>

          <h2>The formula, step by step</h2>
          <ul>
            <li>
              <strong>Step 1 — Convert both percentages to decimals:</strong> divide each by 100. So 40% becomes
              0.4, and 90% becomes 0.9.
            </li>
            <li>
              <strong>Step 2 — Multiply the two decimals together:</strong> <code>0.4 × 0.9 = 0.36</code>
            </li>
            <li>
              <strong>Step 3 — Convert back to a percentage:</strong> multiply by 100, giving <strong>36%</strong>.
            </li>
          </ul>
          <p>
            Put together: <code>percentage of a percentage = (P1 ÷ 100) × (P2 ÷ 100) × 100</code>, which simplifies
            to just multiplying the two percentage numbers and dividing by 100. For 40% of 90%:{" "}
            <code>(40 × 90) ÷ 100 = 36%</code>.
          </p>

          <h2>Worked examples</h2>
          <p>
            <strong>Example 1 — Stacked store discounts.</strong> An item is already 20% off, and you have a coupon
            for an extra 10% off the discounted price. What&apos;s the total discount?
          </p>
          <ol>
            <li>After the first discount, you&apos;re paying 80% of the original price (100% − 20%).</li>
            <li>The extra 10% off applies to that 80%, not the original 100%.</li>
            <li>
              You end up paying 90% of 80%: <code>0.9 × 0.8 = 0.72</code>, or 72% of the original price.
            </li>
          </ol>
          <p>
            <strong>Answer:</strong> you pay 72% of the original price — a 28% total discount, not 30%. Stacked
            percentage discounts are always a little less generous than simply adding them suggests.
          </p>

          <p>
            <strong>Example 2 — Commission on a referral fee.</strong> A salesperson earns a 25% commission, and
            their manager takes 15% of that commission as an override. What percentage of the original sale does the
            manager actually get?
          </p>
          <ol>
            <li>The salesperson&apos;s commission is 25% of the sale.</li>
            <li>The manager&apos;s override is 15% of that 25%, not 15% of the original sale.</li>
            <li>
              <code>0.15 × 0.25 = 0.0375</code>, or 3.75%.
            </li>
          </ol>
          <p>
            <strong>Answer:</strong> the manager receives 3.75% of the original sale price — a very different number
            from 15%, because the 15% was only ever applied to the commission, not the full sale.
          </p>

          <p>
            <strong>Example 3 — A grade that&apos;s a percentage of a percentage.</strong> Your final exam is worth
            30% of your course grade, and you scored 80% on it. How much does the exam contribute to your overall
            grade, out of 100%?
          </p>
          <ol>
            <li>
              <code>0.3 × 0.8 = 0.24</code>
            </li>
          </ol>
          <p>
            <strong>Answer:</strong> the exam contributes 24 percentage points to your final grade — not 80%, and
            not 30%, but the product of the two.
          </p>

          <h2>The mistake almost everyone makes: adding instead of multiplying</h2>
          <p>
            It&apos;s tempting to add two percentages together, but that&apos;s only correct when both percentages
            are separate parts of the exact same whole — like saying marketing is 20% of the budget and engineering
            is 30% of the same budget, so together they&apos;re 50%. The moment one percentage is being applied{" "}
            <em>to</em> the other, rather than sitting alongside it, you need to multiply instead.
          </p>
          <table>
            <thead>
              <tr>
                <th>Situation</th>
                <th>Adding (wrong here)</th>
                <th>Multiplying (correct)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>20% off, then another 10% off the new price</td>
                <td>30% total off</td>
                <td>28% total off</td>
              </tr>
              <tr>
                <td>40% of 90%</td>
                <td>130%</td>
                <td>36%</td>
              </tr>
              <tr>
                <td>25% commission, 15% override on that commission</td>
                <td>40% of the sale</td>
                <td>3.75% of the sale</td>
              </tr>
            </tbody>
          </table>
          <p>
            A quick way to tell which one you need: ask whether the second percentage is describing a completely
            separate slice of the same whole, or whether it&apos;s being taken from the result of the first
            percentage. If it&apos;s the second, multiply.
          </p>

          <h2>Common mistakes to avoid</h2>
          <ul>
            <li>
              <strong>Adding the two percentages.</strong> By far the most common error — covered in detail above.
            </li>
            <li>
              <strong>Forgetting to convert back to a percentage.</strong> Multiplying two decimals gives you a
              decimal (0.36); don&apos;t forget the final × 100 step, or you&apos;ll report an answer 100 times too
              small.
            </li>
            <li>
              <strong>Mixing this up with percentage points.</strong> &ldquo;40% of 90%&rdquo; (36%) is a completely
              different question from &ldquo;what&apos;s 40 percentage points less than 90%?&rdquo; (50%) — the
              words sound similar, but the math is unrelated.
            </li>
          </ul>

          <h2>A faster way, when you just need the answer</h2>
          <p>
            Our free <Link href="/percentage-calculator/">percentage calculator</Link> handles the &ldquo;X% of
            Y&rdquo; case instantly — just enter one percentage as a decimal in place of the number, or use a
            calculator or spreadsheet to multiply the two decimals directly. If you need the decimal conversions
            spelled out, see our guide on{" "}
            <Link href="/blog/percent-to-decimal-and-decimal-to-percent/">
              converting percent to decimal and decimal to percent
            </Link>
            .
          </p>

          <h2>Related guides</h2>
          <p>
            If what you actually need is the gap between two percentages rather than one applied to the other, see{" "}
            <Link href="/blog/how-to-calculate-percentage-difference/">how to calculate percentage difference</Link>
            . And for the fundamentals this all builds on, start with{" "}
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
          name: "How to calculate a percentage of a percentage",
          description: post.description,
          step: [
            "Convert both percentages to decimals by dividing each by 100.",
            "Multiply the two decimals together.",
            "Multiply the result by 100 to convert it back to a percentage.",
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
