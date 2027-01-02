import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer } from "@/components/Blocks";
import { blogImageSrc, getBlogPost } from "@/lib/blog";
import { absoluteUrl, author, site } from "@/lib/site";

const post = getBlogPost("how-to-calculate-percentage")!;
const PATH = `/blog/${post.slug}/`;

export const metadata: Metadata = {
  title: { absolute: `${post.title} | ${site.name}` },
  description: post.description,
  alternates: { canonical: PATH },
  openGraph: { title: post.title, description: post.description, url: PATH, type: "article" },
};

const faqs = [
  {
    q: "What is the formula for finding a percentage of a number?",
    a: "Divide the percentage by 100 to get a decimal, then multiply it by the number: (percent ÷ 100) × number. For example, 15% of 200 is (15 ÷ 100) × 200 = 30.",
  },
  {
    q: "How do I find what percent one number is of another?",
    a: "Divide the part by the whole, then multiply by 100: (part ÷ whole) × 100. For example, if you scored 42 out of 50, that's (42 ÷ 50) × 100 = 84%.",
  },
  {
    q: "How do I find the original number from a percentage?",
    a: "Divide the known value by the percentage expressed as a decimal: value ÷ (percent ÷ 100). For example, if 18 is 30% of a number, the number is 18 ÷ 0.30 = 60.",
  },
  {
    q: "Can I calculate a percentage without a calculator?",
    a: "Yes — for round numbers like 10%, 25%, or 50%, you can estimate quickly (10% is just moving the decimal point one place left). For exact answers with any numbers, a calculator removes the risk of arithmetic mistakes.",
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
              alt="Calculator with a percent sign, showing 20% of 150 equals 30"
              width={1600}
              height={900}
              priority
              className="h-auto w-full"
            />
          </div>

          <QuickAnswer>
            To find a percentage of a number, divide the percentage by 100 and multiply by the number:
            (percent ÷ 100) × number. For example, 20% of 150 is (20 ÷ 100) × 150 = 30.
          </QuickAnswer>

          <h2>The percentage formula</h2>
          <p>
            Every percentage calculation — no matter how it&apos;s worded — comes from one relationship:
          </p>
          <p className="text-lg font-semibold text-ink">part = (percent ÷ 100) × whole</p>
          <p>
            Rearrange that same equation depending on which value you&apos;re solving for, and you can answer any of
            the four common percentage questions:
          </p>
          <ul>
            <li><strong>Find a percentage of a number</strong> (e.g. what is 20% of 150?) — (percent ÷ 100) × whole</li>
            <li><strong>Find what percent one number is of another</strong> (e.g. what % is 30 of 120?) — (part ÷ whole) × 100</li>
            <li><strong>Find the original number</strong> (e.g. 40 is 25% of what?) — part ÷ (percent ÷ 100)</li>
            <li><strong>Find a percentage change</strong> (e.g. from 80 to 100, what % increase?) — ((new − old) ÷ old) × 100</li>
          </ul>

          <h2>Worked example 1: finding a percentage of a number</h2>
          <p>
            <strong>Question:</strong> What is 20% of 150?
          </p>
          <ol>
            <li>Convert the percentage to a decimal: 20 ÷ 100 = 0.2</li>
            <li>Multiply by the number: 0.2 × 150 = 30</li>
          </ol>
          <p><strong>Answer:</strong> 20% of 150 is 30.</p>

          <h2>Worked example 2: finding what percent one number is of another</h2>
          <p>
            <strong>Question:</strong> 30 is what percent of 120?
          </p>
          <ol>
            <li>Divide the part by the whole: 30 ÷ 120 = 0.25</li>
            <li>Multiply by 100: 0.25 × 100 = 25</li>
          </ol>
          <p><strong>Answer:</strong> 30 is 25% of 120.</p>

          <h2>Worked example 3: finding the original number</h2>
          <p>
            <strong>Question:</strong> 40 is 25% of what number?
          </p>
          <ol>
            <li>Convert the percentage to a decimal: 25 ÷ 100 = 0.25</li>
            <li>Divide the known value by that decimal: 40 ÷ 0.25 = 160</li>
          </ol>
          <p><strong>Answer:</strong> 40 is 25% of 160.</p>

          <h2>A faster way, when you just need the answer</h2>
          <p>
            Doing the math by hand is a useful skill, but when you just need a correct result quickly — for
            homework, a bill, or a work spreadsheet — our free{" "}
            <Link href="/percentage-calculator/">percentage calculator</Link> handles all three of these
            calculations (plus percentage increase/decrease) instantly, with no sign-up. If you need to convert
            that percentage into decimal form for a formula or spreadsheet, see our guide on{" "}
            <Link href="/blog/percent-to-decimal-and-decimal-to-percent/">
              converting percent to decimal and decimal to percent
            </Link>
            .
          </p>

          <h2>Related guides</h2>
          <p>
            Once you&apos;re comfortable with the basic formula, see how it extends to{" "}
            <Link href="/blog/how-to-calculate-percentage-increase-decrease/">
              calculating a percentage increase or decrease
            </Link>{" "}
            for raises and price changes, or try our{" "}
            <Link href="/blog/mental-math-percentage-tricks/">mental math tricks for percentages</Link> to work
            these out in your head. If you need to apply one percentage on top of another, see{" "}
            <Link href="/blog/percentage-of-a-percentage/">how to calculate a percentage of a percentage</Link>. And
            if you&apos;re comparing an old value to a new one, see the{" "}
            <Link href="/blog/how-to-calculate-percentage-change/">percentage change formula</Link>. Working in a
            spreadsheet? See{" "}
            <Link href="/blog/percentage-formula-in-excel/">how to calculate percentages in Excel</Link>.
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
          name: "How to calculate a percentage of a number",
          description: post.description,
          step: [
            "Identify the part and the whole — the two numbers you're comparing.",
            "Divide the part by the whole.",
            "Multiply the result by 100 to express it as a percentage.",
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
