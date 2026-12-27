import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  alternates: { canonical: "/disclaimer/" },
};

export default function Disclaimer() {
  return (
    <div className="container-page py-14">
      <article className="prose-tool mx-auto max-w-2xl">
        <h1 className="mb-6 text-3xl font-extrabold tracking-tight text-ink">Disclaimer</h1>
        <p>
          The calculators on {site.name} are provided for general informational and educational purposes only. They
          are not a substitute for professional advice. Always verify important calculations independently and
          consult a qualified professional before making decisions based on them.
        </p>
        <p>
          We make reasonable efforts to keep our calculators accurate, but we make no guarantee of completeness,
          reliability, or accuracy of any result produced by this site.
        </p>
      </article>
    </div>
  );
}
