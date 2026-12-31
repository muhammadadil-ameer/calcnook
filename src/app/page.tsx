import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqList, JsonLd, QuickAnswer, RelatedCalculators, SectionHeading } from "@/components/Blocks";
import { ArrowRight, BoltIcon, CheckIcon, ShieldIcon, SparkIcon } from "@/components/Icons";
import { blogImageSrc, blogPosts } from "@/lib/blog";
import { absoluteUrl, site } from "@/lib/site";

const TITLE = `Percentage Calculator – How It Works + Free Tool | ${site.name}`;
const DESCRIPTION =
  "A percentage calculator finds what percent one number is of another by dividing by the whole and multiplying by 100 — instant, free, no sign-up required.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/" },
};

const calculators = [
  {
    href: "/percentage-calculator/",
    title: "Percentage Calculator",
    text: "Find a percent off a price, calculate a percentage increase or decrease for a raise or salary, work out what percent one number is of another, or find the original whole number.",
  },
];

const steps = [
  { icon: CheckIcon, title: "Pick a calculator", text: "Start with the percentage calculator — more tools are on the way." },
  { icon: BoltIcon, title: "Type your numbers", text: "No sign-up, no \"Calculate\" button — results update instantly." },
  { icon: SparkIcon, title: "Get your answer", text: "A clear, instant result, plus a plain-English explanation of the formula used." },
];

const useCases = [
  {
    title: "Percent off a price (discount)",
    text: "Shopping a sale and want to know what a \"25% off\" tag actually knocks off the price? Enter the original price and the discount percentage to see the amount saved and the final price.",
  },
  {
    title: "Percentage increase or decrease",
    text: "Working out a pay raise, a salary increase, or how much a bill or investment grew or shrank? Enter the old and new values to get the percentage change instantly.",
  },
  {
    title: "What percent one number is of another",
    text: "Comparing a test score, a survey result, or any part-to-whole relationship? Enter both numbers to see what percentage one is of the other.",
  },
  {
    title: "Find the original number",
    text: "Know a percentage of a number but not the number itself? Enter the known value and the percentage to work backward to the original whole number.",
  },
];

const faqs = [
  {
    q: "How do I find a percent off a price?",
    a: "Multiply the original price by the discount percentage (as a decimal), then subtract that from the original price. For example, 25% off $80 is 0.25 × 80 = $20 off, so the final price is $60. Our percentage calculator does this instantly — just enter the price and the percentage.",
  },
  {
    q: "How do I calculate a percentage increase for a raise or salary?",
    a: "Subtract your old salary from your new salary, divide that by the old salary, then multiply by 100. For example, a raise from $50,000 to $54,000 is (4,000 ÷ 50,000) × 100 = 8%. Use the percentage increase/decrease tab on our calculator to work this out for any two numbers.",
  },
  {
    q: "Is there a free online percentage calculator with no sign-up?",
    a: "Yes — CalcNook's percentage calculator is completely free, requires no account or sign-up, and gives instant results as you type. It runs entirely in your browser, so there's nothing to install.",
  },
  {
    q: "What's the difference between percentage change and percentage points?",
    a: "Percentage change is a relative change expressed as a percentage of the original value (going from 20% to 25% is a 25% increase). A percentage point is an absolute difference between two percentages (going from 20% to 25% is a 5 percentage point increase). Mixing the two up is a common source of confusion in statistics and news reporting.",
  },
  {
    q: "Does CalcNook store or share the numbers I enter?",
    a: "No. Every calculation runs locally in your browser using JavaScript — the numbers you type are never uploaded to our server or shared with anyone.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-brand-50/60 to-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-brand-200/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 size-80 rounded-full bg-brand-100/50 blur-3xl"
        />
        <div className="container-page relative flex flex-col items-center gap-6 py-16 text-center sm:py-20">
          <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Percentage Calculator — Find Any Percent Instantly
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            Type two numbers, get an instant percentage — a percent off, a percentage increase, or how much one
            number is of another. Free, with no sign-up.
          </p>
          <div className="max-w-2xl">
            <QuickAnswer>
              <strong className="font-semibold">How it works:</strong> a percentage calculator divides one number
              by another and multiplies the result by 100. For example, to find 20% of 150, it calculates (20 ÷
              100) × 150 = 30. CalcNook runs this instantly in your browser the moment you type.
            </QuickAnswer>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/percentage-calculator/" className="btn btn-primary min-h-12 px-6 text-base">
              Try the Percentage Calculator
            </Link>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-2">
            {["100% free", "No sign-up", "Runs in your browser", "Instant results"].map((badge) => (
              <li
                key={badge}
                className="inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-white/80 px-3 py-1 text-xs font-medium text-brand-700 shadow-sm"
              >
                <CheckIcon width={13} height={13} />
                {badge}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container-page py-14">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Our calculators</h2>
          <p className="mt-2 text-muted">Free to use, no signup required. More tools coming soon.</p>
        </div>
        <RelatedCalculators items={calculators} />

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.title} className="card p-5">
              <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
                <s.icon width={20} height={20} />
              </span>
              <h3 className="mt-3 font-semibold text-ink">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <SectionHeading
            title="Popular percentage calculations"
            sub="Whatever number problem brought you here, it's probably one of these four — all handled by the same calculator."
            id="popular-calculations"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {useCases.map((u) => (
              <div key={u.title} className="card p-5">
                <h3 className="font-semibold text-ink">{u.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{u.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex items-start gap-3 rounded-2xl border border-line bg-surface p-5 text-sm leading-relaxed text-muted">
          <ShieldIcon width={20} height={20} className="mt-0.5 shrink-0 text-brand-600" />
          <p>
            Every calculator on {site.name} runs entirely in your browser. Nothing you type is uploaded, saved, or
            sent to a server.
          </p>
        </div>

        <div className="mt-16">
          <SectionHeading
            title="From the blog"
            sub="Step-by-step guides for calculating percentages by hand, with worked examples."
            id="blog"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[...blogPosts]
              .sort((a, b) => b.date.localeCompare(a.date))
              .slice(0, 3)
              .map((post) => {
              return (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}/`}
                  className="card group flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[0_8px_24px_-12px_rgba(5,150,105,0.25)]"
                >
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={blogImageSrc(post)}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="font-semibold text-ink">{post.title}</span>
                    <span className="mt-1.5 text-sm leading-relaxed text-muted">{post.excerpt}</span>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                      Read more <ArrowRight width={16} height={16} className="transition group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="mt-6 text-center">
            <Link href="/blog/" className="text-sm font-semibold text-brand-700 hover:underline">
              View all posts →
            </Link>
          </div>
        </div>

        <div className="mt-16 mx-auto max-w-3xl">
          <SectionHeading title="Frequently asked questions" id="faq" />
          <FaqList faqs={faqs} />
        </div>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: site.name,
          url: absoluteUrl("/"),
          description: DESCRIPTION,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any (web browser)",
          browserRequirements: "Requires JavaScript",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />
    </>
  );
}
