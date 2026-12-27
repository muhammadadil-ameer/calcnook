import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms/" },
};

export default function Terms() {
  return (
    <div className="container-page py-14">
      <article className="prose-tool mx-auto max-w-2xl">
        <h1 className="mb-1 text-3xl font-extrabold tracking-tight text-ink">Terms of Service</h1>
        <p className="mb-6 text-sm text-muted">Last updated: {site.launchDate}</p>

        <p>
          By using {site.name}, you agree to these terms. If you do not agree, please do not use the site.
        </p>

        <h2>Use of the calculators</h2>
        <p>
          Our calculators are provided free of charge for general informational purposes. They are not professional
          financial, medical, legal or tax advice, and results should be verified independently before you rely on
          them for an important decision.
        </p>

        <h2>No warranty</h2>
        <p>
          The site and its calculators are provided &ldquo;as is&rdquo;, without warranties of any kind, express or
          implied. We do our best to keep calculations accurate, but we do not guarantee the site will be error-free
          or uninterrupted.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the fullest extent permitted by law, {site.name} and its operator are not liable for any damages
          arising from your use of, or inability to use, this website.
        </p>

        <h2>Changes</h2>
        <p>We may update these terms from time to time. Continued use of the site after a change means you accept the updated terms.</p>

        <h2>Contact</h2>
        <p>
          Questions about these terms? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </article>
    </div>
  );
}
