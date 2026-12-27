import type { Metadata } from "next";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer } from "@/components/Blocks";
import { CheckIcon, PercentIcon } from "@/components/Icons";
import PercentageCalculator from "@/components/tools/PercentageCalculator";
import { absoluteUrl, author, site } from "@/lib/site";

const TITLE = "Percentage Calculator – Find a %, Change, or the Whole Number, Free";
const DESCRIPTION =
  "Free percentage calculator. Find what X% of a number is, what percent one number is of another, the original whole number, or the percentage increase/decrease between two values — instantly, in your browser.";
const PATH = "/percentage-calculator/";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
};

const facts = [
  "Free, no signup, and runs entirely in your browser — your numbers are never sent to a server.",
  "Covers all four common percentage calculations in one tool: X% of Y, X is what % of Y, X is Y% of what number, and percentage increase/decrease.",
  "Updates the result instantly as you type — no \"Calculate\" button needed.",
  "Works on phone, tablet or desktop, and handles decimals and negative numbers.",
];

const faqs = [
  {
    q: "How do you calculate a percentage of a number?",
    a: "Divide the percentage by 100 to get a decimal, then multiply it by the number. For example, to find 20% of 150: 20 ÷ 100 = 0.2, then 0.2 × 150 = 30. So 20% of 150 is 30. This calculator's first tab does this instantly for any two numbers you enter.",
  },
  {
    q: "How do I find what percentage one number is of another?",
    a: "Divide the first number by the second, then multiply by 100. For example, to find what percent 30 is of 120: 30 ÷ 120 = 0.25, then 0.25 × 100 = 25%. So 30 is 25% of 120. Use the \"X is what % of Y\" tab above to calculate this for your own numbers.",
  },
  {
    q: "How do I calculate percentage increase or decrease?",
    a: "Subtract the original value from the new value, divide that difference by the original value, then multiply by 100. For example, going from 80 to 100 is an increase of 20, and 20 ÷ 80 × 100 = 25%, so that's a 25% increase. If the new value is smaller than the original, the result is a percentage decrease instead.",
  },
  {
    q: "How do I find the original number if I know a percentage of it?",
    a: "Divide the known value by the percentage expressed as a decimal. For example, if 40 is 25% of an unknown number: 40 ÷ 0.25 = 160, so the original number is 160. The \"X is Y% of what\" tab handles this calculation automatically.",
  },
  {
    q: "Does this calculator store or send my numbers anywhere?",
    a: "No. All calculations run locally in your browser using JavaScript. Nothing you type into this calculator is uploaded, saved or sent to any server.",
  },
];

export default function PercentageCalculatorPage() {
  return (
    <>
      <div className="border-b border-line bg-gradient-to-b from-brand-50/60 to-white">
        <div className="container-page pt-6 pb-8">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Percentage Calculator", href: PATH }]} />
          <div className="mt-4 flex items-start gap-3">
            <span className="hidden size-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white sm:grid">
              <PercentIcon width={22} height={22} />
            </span>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Percentage Calculator</h1>
              <p className="mt-1 text-xs text-muted">
                By {author.name}, {author.jobTitle} · Last updated {site.launchDate}
              </p>
            </div>
          </div>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            Find a percentage of a number, work out what percent one number is of another, find the original whole
            number, or calculate percentage increase and decrease — pick a tab below and get your answer instantly.
          </p>
          <div className="mt-4 max-w-3xl">
            <QuickAnswer>
              To find X% of a number, divide X by 100 and multiply by the number (e.g. 20% of 150 = 0.2 × 150 = 30).
              Use the tabs below for the other three common percentage questions: what percent one number is of
              another, the original number behind a percentage, and percentage increase/decrease between two values.
            </QuickAnswer>
          </div>
        </div>
      </div>

      <div className="container-page">
        <section aria-label="Percentage calculator" className="card -mt-4 p-4 shadow-[0_12px_40px_-24px_rgba(5,150,105,0.35)] sm:p-6">
          <PercentageCalculator />
        </section>

        <article className="prose-tool mx-auto mt-6 max-w-3xl">
          <ul className="not-prose mb-8 grid gap-2 rounded-2xl border border-line bg-surface p-4 sm:grid-cols-2">
            {facts.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-muted">
                <CheckIcon width={16} height={16} className="mt-0.5 shrink-0 text-brand-600" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <h2 id="how-to">How to use the percentage calculator</h2>
          <ol>
            <li>Pick the calculation you need: a percentage of a number, what percent one number is of another, the original whole number, or a percentage change.</li>
            <li>Enter your two numbers into the fields.</li>
            <li>Read the result — it updates instantly, with no button to click.</li>
          </ol>

          <h2>The percentage formulas, explained</h2>
          <p>
            A percentage is just a fraction out of 100. All four calculations above come from the same basic
            relationship — <strong>part = percent ÷ 100 × whole</strong> — rearranged for whichever value you&apos;re
            solving for:
          </p>
          <ul>
            <li><strong>X% of Y:</strong> (X ÷ 100) × Y</li>
            <li><strong>X is what % of Y:</strong> (X ÷ Y) × 100</li>
            <li><strong>X is Y% of what number:</strong> X ÷ (Y ÷ 100)</li>
            <li><strong>% increase/decrease from A to B:</strong> ((B − A) ÷ A) × 100</li>
          </ul>

          <h2>Where percentage calculations come up</h2>
          <p>
            Percentages show up everywhere: figuring out a tip at a restaurant, working out sales tax or VAT on a
            purchase, comparing exam or test scores, tracking a pay raise or salary increase, reading a discount on a
            sale price tag, checking the interest on a loan or credit card balance, or understanding how much a bill,
            paycheck or investment grew or shrank between two periods. This calculator is built to handle all of
            those with the same four tabs, so you don&apos;t need a separate tool for each one.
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
          "@type": "HowTo",
          name: "How to use the percentage calculator",
          description: DESCRIPTION,
          totalTime: "PT1M",
          supply: [],
          tool: [{ "@type": "HowToTool", name: "Percentage Calculator" }],
          step: [
            "Pick the calculation you need: a percentage of a number, what percent one number is of another, the original whole number, or a percentage change.",
            "Enter your two numbers into the fields.",
            "Read the result — it updates instantly, with no button to click.",
          ].map((text, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: text.replace(/[.:][\s\S]*$/, "").slice(0, 70),
            text,
            url: `${absoluteUrl(PATH)}#how-to`,
          })),
        }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Percentage Calculator",
          url: absoluteUrl(PATH),
          description: DESCRIPTION,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any (web browser)",
          browserRequirements: "Requires JavaScript",
          isAccessibleForFree: true,
          featureList: facts,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: { "@id": `${site.url}/#organization` },
          author: { "@type": "Person", name: author.name, jobTitle: author.jobTitle, sameAs: author.sameAs },
          dateModified: site.launchDate,
        }}
      />
    </>
  );
}
