import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="container-page py-14">
      <article className="prose-tool mx-auto max-w-2xl">
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-ink">Contact</h1>
        <p>
          Questions, feedback, or a calculator you&apos;d like to see on {site.name}? Email us at{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </article>
    </div>
  );
}
