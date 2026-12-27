import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} handles your data.`,
  alternates: { canonical: "/privacy/" },
};

export default function Privacy() {
  return (
    <div className="container-page py-14">
      <article className="prose-tool mx-auto max-w-2xl">
        <h1 className="mb-1 text-3xl font-extrabold tracking-tight text-ink">Privacy Policy</h1>
        <p className="mb-6 text-sm text-muted">Last updated: {site.launchDate}</p>

        <p>
          This policy explains what information {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects when you
          use {site.url.replace(/^https?:\/\//, "")}. The short version: our calculators run entirely in your
          browser and the numbers you enter are never uploaded to our server.
        </p>

        <h2>Numbers you enter into our calculators</h2>
        <ul>
          <li>Every calculation runs inside your browser using JavaScript.</li>
          <li>The numbers you type are <strong>not uploaded</strong> to our server or any third party.</li>
          <li>We do not store what you enter — it exists only in your browser&apos;s memory until you close or reload the page.</li>
        </ul>

        <h2>Information collected automatically</h2>
        <p>
          Our hosting provider processes standard technical data (such as IP address, browser type, and requested
          pages) to deliver the website and protect it from abuse. We also use Google Analytics and Microsoft
          Clarity to understand overall traffic and how visitors use the site (such as pages viewed, approximate
          location, device type, and general interaction patterns like scrolling and clicks). These tools do not
          receive the numbers you type into our calculators, and session recordings mask input fields by default.
        </p>

        <h2>Children</h2>
        <p>This website is not directed at children under 13, and we do not knowingly collect their personal information.</p>

        <h2>Your rights</h2>
        <p>
          Because we do not store your calculator inputs, the only personal data we may hold is email correspondence
          you send us directly. Contact us at <a href={`mailto:${site.email}`}>{site.email}</a> to make a request.
        </p>

        <h2>Changes to this policy</h2>
        <p>If how we handle data changes, we will update this page before the change takes effect.</p>
      </article>
    </div>
  );
}
