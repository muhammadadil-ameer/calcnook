import type { Metadata } from "next";
import Link from "next/link";
import { RelatedCalculators } from "@/components/Blocks";
import { BoltIcon, CheckIcon, ShieldIcon, SparkIcon } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `Free Percentage Calculator | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { title: `Free Percentage Calculator | ${site.name}`, description: site.description, url: "/" },
};

const calculators = [
  {
    href: "/percentage-calculator/",
    title: "Percentage Calculator",
    text: "Find a percentage of a number, what percent one number is of another, the original whole number, or a percentage change.",
  },
];

const steps = [
  { icon: CheckIcon, title: "Pick a calculator", text: "Start with the percentage calculator — more tools are on the way." },
  { icon: BoltIcon, title: "Type your numbers", text: "No sign-up, no \"Calculate\" button — results update instantly." },
  { icon: SparkIcon, title: "Get your answer", text: "A clear, instant result, plus a plain-English explanation of the formula used." },
];

export default function HomePage() {
  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-brand-50/60 to-white">
        <div className="container-page flex flex-col items-center gap-6 py-16 text-center sm:py-20">
          <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Free, fast calculators for everyday math
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted">{site.tagline}</p>
          <Link href="/percentage-calculator/" className="btn btn-primary min-h-12 px-6 text-base">
            Try the Percentage Calculator
          </Link>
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

        <div className="mt-16 flex items-start gap-3 rounded-2xl border border-line bg-surface p-5 text-sm leading-relaxed text-muted">
          <ShieldIcon width={20} height={20} className="mt-0.5 shrink-0 text-brand-600" />
          <p>
            Every calculator on {site.name} runs entirely in your browser. Nothing you type is uploaded, saved, or
            sent to a server.
          </p>
        </div>
      </div>
    </>
  );
}
