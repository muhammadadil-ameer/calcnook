import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer } from "@/components/Blocks";
import { blogImageSrc, getBlogPost } from "@/lib/blog";
import { absoluteUrl, author, site } from "@/lib/site";

const post = getBlogPost("how-to-calculate-profit-margin")!;
const PATH = `/blog/${post.slug}/`;

export const metadata: Metadata = {
  title: { absolute: `${post.title} | ${site.name}` },
  description: post.description,
  alternates: { canonical: PATH },
  openGraph: { title: post.title, description: post.description, url: PATH, type: "article" },
};

const faqs = [
  {
    q: "What is the formula for profit margin?",
    a: "Profit margin = (profit ÷ revenue) × 100. Subtract your costs from your revenue to get profit, divide that by revenue, then multiply by 100 to express it as a percentage.",
  },
  {
    q: "What's the difference between profit margin and markup?",
    a: "Profit margin is profit divided by the selling price (revenue); markup is profit divided by the cost. On the same sale, markup is always a bigger percentage than margin — a $50 cost sold for $100 has a 100% markup but only a 50% margin, because they divide by different numbers.",
  },
  {
    q: "What is a good profit margin?",
    a: "It depends heavily on the industry. Retail and grocery businesses often run on thin margins of 2–5%, while software and professional services can see 20% or higher. There's no single \"good\" number — what matters is comparing your margin to others in your specific industry.",
  },
  {
    q: "How do you calculate profit margin percentage from cost and selling price?",
    a: "Subtract cost from the selling price to get profit, divide that profit by the selling price (not the cost), then multiply by 100. For example, a $30 cost sold for $50 gives $20 profit, and $20 ÷ $50 × 100 = 40% margin.",
  },
  {
    q: "Is net profit margin different from gross profit margin?",
    a: "Yes. Gross profit margin only subtracts the direct cost of making or buying the product (cost of goods sold). Net profit margin subtracts every business expense — rent, salaries, taxes, marketing — so it's always a smaller percentage than gross margin for the same business.",
  },
  {
    q: "Can profit margin be negative?",
    a: "Yes — a negative profit margin means your costs were higher than your revenue, so you made a loss rather than a profit on that sale or period. The same formula still applies; the result is just a negative percentage.",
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
              alt="Dollar sign with a rising bar chart and percent sign, representing a 25% profit margin on $500 of sales"
              width={1600}
              height={900}
              priority
              className="h-auto w-full"
            />
          </div>

          <QuickAnswer>
            Profit margin = (profit ÷ revenue) × 100. Subtract your costs from your revenue to find profit, divide
            that profit by the revenue (the selling price, not the cost), then multiply by 100. A $100 sale that
            cost $70 to make has $30 profit, so the margin is 30 ÷ 100 × 100 = 30%.
          </QuickAnswer>

          <h2>What profit margin actually measures</h2>
          <p>
            Profit margin tells you what percentage of each dollar (or pound, or rupee) of revenue you actually keep
            as profit after costs. It&apos;s one of the most-searched business calculations because it&apos;s the
            fastest way to compare how efficiently two products, sales, or entire businesses turn revenue into
            profit — regardless of how big the numbers are. A $10,000 sale and a $10 sale can have the exact same
            profit margin, even though the dollar amounts of profit are wildly different.
          </p>

          <p>
            You&apos;ll see profit margin used everywhere: an investor sizing up a company before putting money in,
            a small business owner deciding whether a product line is actually worth keeping on the shelf, a
            freelancer checking whether a client project paid enough after software and contractor costs, or an
            e-commerce seller comparing two suppliers who quote different prices for the same item. In every case,
            the question being answered is the same: out of everything that came in, how much actually stayed as
            profit?
          </p>

          <h2>The formula</h2>
          <p>
            Profit margin always starts from the same two numbers: how much money came in (revenue), and how much
            profit you actually kept.
          </p>
          <ul>
            <li>
              <strong>Step 1 — Find your profit:</strong> <code>profit = revenue − cost</code>
            </li>
            <li>
              <strong>Step 2 — Divide by revenue:</strong> <code>profit ÷ revenue</code>
            </li>
            <li>
              <strong>Step 3 — Convert to a percentage:</strong> multiply the result by 100
            </li>
          </ul>
          <p>
            Put together: <code>profit margin % = (revenue − cost) ÷ revenue × 100</code>. This is the same
            part-of-a-whole calculation behind every percentage question — here, the &ldquo;part&rdquo; is your
            profit and the &ldquo;whole&rdquo; is the revenue it came from.
          </p>

          <h2>Worked examples</h2>
          <p>
            <strong>Example 1:</strong> You sell a product for $100. It costs you $70 to make or buy. What&apos;s
            your profit margin?
          </p>
          <ol>
            <li>Profit: $100 − $70 = $30</li>
            <li>Divide by revenue: $30 ÷ $100 = 0.3</li>
            <li>Convert to percent: 0.3 × 100 = 30%</li>
          </ol>
          <p>
            <strong>Answer:</strong> 30% profit margin.
          </p>

          <p>
            <strong>Example 2:</strong> A freelance project brings in $2,500 in revenue, with $1,800 in costs
            (software, contractors, your time billed at cost). What&apos;s the margin?
          </p>
          <ol>
            <li>Profit: $2,500 − $1,800 = $700</li>
            <li>Divide by revenue: $700 ÷ $2,500 = 0.28</li>
            <li>Convert to percent: 0.28 × 100 = 28%</li>
          </ol>
          <p>
            <strong>Answer:</strong> 28% profit margin.
          </p>

          <p>
            <strong>Example 3:</strong> Working backwards — you want a 40% profit margin on a product that costs you
            $60 to make. What should you charge?
          </p>
          <ol>
            <li>
              If margin is 40% of revenue, cost must be the remaining 60% of revenue:{" "}
              <code>revenue × 0.6 = cost</code>
            </li>
            <li>Solve for revenue: $60 ÷ 0.6 = $100</li>
          </ol>
          <p>
            <strong>Answer:</strong> Charge $100. Check it: ($100 − $60) ÷ $100 × 100 = 40% ✓.
          </p>

          <h2>Profit margin vs. markup: the mistake almost everyone makes</h2>
          <p>
            These two numbers get confused constantly because they&apos;re calculated from the same two figures —
            cost and profit — but they divide by different things:
          </p>
          <ul>
            <li>
              <strong>Profit margin</strong> divides profit by <strong>revenue</strong> (the selling price).
            </li>
            <li>
              <strong>Markup</strong> divides profit by <strong>cost</strong>.
            </li>
          </ul>
          <p>
            Take a product that costs $50 and sells for $100 (so profit is $50). The markup is $50 ÷ $50 × 100 =
            100% — you doubled the cost. But the profit margin is $50 ÷ $100 × 100 = 50% — half of what you took in
            is profit. Markup is always a larger number than margin on the same sale, and mixing the two up is one
            of the most common pricing mistakes small businesses make, often leading to prices set too low because
            a target &ldquo;30% margin&rdquo; was mistakenly priced in as a 30% markup instead.
          </p>

          <h2>Gross margin vs. net margin</h2>
          <p>
            &ldquo;Profit margin&rdquo; can mean two different things depending on which costs you subtract:
          </p>
          <ul>
            <li>
              <strong>Gross profit margin</strong> only subtracts the direct cost of the product itself (materials,
              manufacturing, or wholesale cost) — it ignores overhead like rent or marketing.
            </li>
            <li>
              <strong>Net profit margin</strong> subtracts every business expense: cost of goods, rent, salaries,
              taxes, software subscriptions, advertising — everything. It&apos;s always a smaller percentage than
              gross margin for the same business, since more costs are being deducted.
            </li>
          </ul>
          <p>
            Both use the exact same formula — profit ÷ revenue × 100 — they just define &ldquo;profit&rdquo;
            differently depending on which costs are included.
          </p>

          <h2>Typical profit margins, by industry</h2>
          <p>
            There&apos;s no universal &ldquo;good&rdquo; margin — what counts as healthy depends entirely on the
            industry, since some businesses run on high volume and thin margins while others run on low volume and
            thick margins:
          </p>
          <ul>
            <li><strong>Grocery and retail:</strong> often as low as 2–5% net margin — profit comes from very high sales volume.</li>
            <li><strong>Restaurants:</strong> typically 3–9% net margin, after food cost, labor, and rent eat into revenue.</li>
            <li><strong>E-commerce and consumer goods:</strong> commonly 10–20%, depending on how much is spent on advertising.</li>
            <li><strong>Software and digital services:</strong> frequently 20–40%+, since there&apos;s little ongoing cost to deliver each additional sale.</li>
          </ul>
          <p>
            Because of this spread, the only fair comparison is against similar businesses — a 5% margin that looks
            thin for a software company is often considered strong for a grocery store.
          </p>

          <h2>Common mistakes to avoid</h2>
          <ul>
            <li>
              <strong>Dividing by cost instead of revenue.</strong> This calculates markup, not margin — a very
              common pricing error that overstates how much profit you&apos;re actually keeping.
            </li>
            <li>
              <strong>Forgetting hidden costs.</strong> Shipping, payment-processing fees, returns, and your own
              time are easy to leave out of &ldquo;cost,&rdquo; which makes a margin look healthier than it really
              is.
            </li>
            <li>
              <strong>Comparing margins across different industries.</strong> A 5% margin might be excellent for a
              grocery store and alarming for a software company — margin is only meaningful compared against similar
              businesses.
            </li>
          </ul>

          <h2>A faster way, when you just need the answer</h2>
          <p>
            Once you have your profit and revenue figures, our free{" "}
            <Link href="/percentage-calculator/">percentage calculator</Link> can instantly work out what percentage
            your profit is of your revenue — just enter profit as the part and revenue as the whole. If you need to
            convert that result into a decimal for a spreadsheet formula, see our guide on{" "}
            <Link href="/blog/percent-to-decimal-and-decimal-to-percent/">
              converting percent to decimal and decimal to percent
            </Link>
            .
          </p>

          <h2>Related guides</h2>
          <p>
            Margin confuses people in the same way as{" "}
            <Link href="/blog/how-to-calculate-percentage-difference/">percentage difference</Link> does — both
            involve picking the right number to divide by. And if you&apos;re new to percentages generally, start
            with{" "}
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
          name: "How to calculate profit margin",
          description: post.description,
          step: [
            "Subtract your costs from your revenue to find your profit.",
            "Divide that profit by the revenue (the selling price, not the cost).",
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
