import type { Metadata } from "next";
import { author, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <div className="container-page py-14">
      <article className="prose-tool mx-auto max-w-2xl">
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-ink">About {site.name}</h1>
        <p>
          {site.name} builds small, fast, free calculators for the everyday math people actually need — starting
          with percentages, with more tools planned. Every calculator runs entirely in your browser: nothing you
          type is uploaded or stored anywhere.
        </p>
        <p>
          {site.name} is built and maintained by {author.name}, an {author.jobTitle}. If you spot an issue or have a
          calculator you&apos;d like to see added, use the contact page to get in touch.
        </p>
      </article>
    </div>
  );
}
