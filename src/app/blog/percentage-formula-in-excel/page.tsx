import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer } from "@/components/Blocks";
import { blogImageSrc, getBlogPost } from "@/lib/blog";
import { absoluteUrl, author, site } from "@/lib/site";

const post = getBlogPost("percentage-formula-in-excel")!;
const PATH = `/blog/${post.slug}/`;

export const metadata: Metadata = {
  title: { absolute: `${post.title} | ${site.name}` },
  description: post.description,
  alternates: { canonical: PATH },
  openGraph: { title: post.title, description: post.description, url: PATH, type: "article" },
};

const faqs = [
  {
    q: "What is the basic percentage formula in Excel?",
    a: "To find what percentage one number is of another, divide the part by the whole: =A1/B1. Then format that cell as a percentage (select it and press Ctrl+Shift+%) — Excel multiplies by 100 and adds the % sign automatically when you apply percentage formatting.",
  },
  {
    q: "Why does my Excel percentage formula show a number like 0.25 instead of 25%?",
    a: "The math is correct — 0.25 is 25% as a decimal. Excel just hasn't formatted the cell as a percentage yet. Select the cell, then apply the Percentage number format (Ctrl+Shift+% or Home > Number Format > Percentage) to display it as 25% instead of 0.25.",
  },
  {
    q: "Why is my percentage 100 times too big in Excel?",
    a: "This happens when you manually multiply by 100 (e.g. =(A1/B1)*100) in a cell that's already formatted as a percentage. Excel's percentage format already multiplies the underlying value by 100 for display, so doing it again in the formula inflates the result by 100x. Either use the plain division formula with percentage formatting, or keep the *100 but format the cell as a regular number, not a percentage — not both.",
  },
  {
    q: "What is the Excel formula for percentage increase or decrease?",
    a: "Use =(new value − old value)/old value, then format the result as a percentage. For example, =(B1-A1)/A1 compares a new value in B1 to an old value in A1. A positive result is an increase; a negative result is a decrease.",
  },
  {
    q: "How do I calculate a percentage of total in Excel (e.g. each row as a percent of the column total)?",
    a: "Divide each row's value by the total, keeping the total cell reference absolute with dollar signs so it doesn't shift when you copy the formula down. For example, =A2/$A$10 (where A10 holds the total), then format as a percentage and copy down the column.",
  },
  {
    q: "How do I add a percentage to a number in Excel, like adding 15% to a price?",
    a: "Multiply the original number by 1 plus the percentage as a decimal: =A1*(1+15%) or =A1*1.15. To subtract a percentage instead (like a 15% discount), use =A1*(1-15%).",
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
              alt="A spreadsheet grid with a percent sign and formula bar, representing percentage formulas in Excel"
              width={1600}
              height={900}
              priority
              className="h-auto w-full"
            />
          </div>

          <QuickAnswer>
            To turn a ratio into a percentage in Excel, divide the part by the whole — e.g. <code>=A1/B1</code> —
            then format the cell as a percentage with Ctrl+Shift+%. Excel&apos;s percentage format automatically
            multiplies the decimal by 100 and adds the % sign, so you should almost never type <code>*100</code>{" "}
            into the formula itself.
          </QuickAnswer>

          <p>
            Whether you&apos;re building a sales dashboard, grading a batch of tests, or working out what share of
            the budget each department used, the question usually comes down to the same few Excel formulas. This
            guide walks through each one — percentage of a number, percentage increase or decrease, percentage of a
            total, and adding or subtracting a percentage — plus the single formatting mistake that causes almost
            every &ldquo;why is my percentage wrong&rdquo; problem in Excel.
          </p>

          <h2>Why Excel percentages trip people up</h2>
          <p>
            The math behind a percentage never changes — part ÷ whole × 100 — but Excel handles the{" "}
            <code>× 100</code> step for you, invisibly, through cell formatting rather than the formula. That&apos;s
            what causes almost every Excel percentage mistake: people either forget that step entirely (and get a
            decimal like 0.25 instead of 25%) or do it twice — once in the formula and once in the formatting — and
            end up with a number 100 times too large.
          </p>
          <p>
            Once you know that one rule — percentage formatting already multiplies by 100, so your formula
            shouldn&apos;t — every other Excel percentage formula is just a variation on simple division or
            multiplication.
          </p>

          <h2>1. Percentage of a number (the basic formula)</h2>
          <p>
            To find what percentage one number is of another, divide the part by the whole, then format the result
            as a percentage.
          </p>
          <ol>
            <li>
              Type the formula: <code>=A1/B1</code> (where A1 is the part and B1 is the whole)
            </li>
            <li>
              Select the cell and press <strong>Ctrl+Shift+%</strong> to apply percentage formatting
            </li>
          </ol>
          <p>
            <strong>Example:</strong> If A1 contains 45 (questions answered correctly) and B1 contains 60 (total
            questions), <code>=A1/B1</code> returns 0.75, which percentage formatting displays as 75%.
          </p>

          <h2>2. Percentage increase or decrease</h2>
          <p>To compare an old value to a new one and find the percentage change:</p>
          <ol>
            <li>
              Type: <code>=(B1-A1)/A1</code> (A1 is the old value, B1 is the new value)
            </li>
            <li>Format the result as a percentage</li>
          </ol>
          <p>
            <strong>Example:</strong> Sales went from 200 units (A1) to 260 units (B1).{" "}
            <code>=(B1-A1)/A1</code> = 0.3, formatted as 30% — a 30% increase. If sales had dropped to 150 units,
            the same formula returns -0.25, formatted as -25% — a 25% decrease. For the full logic behind this
            formula, see our guide on the{" "}
            <Link href="/blog/how-to-calculate-percentage-change/">percentage change formula</Link>.
          </p>

          <h2>3. Percentage of a total (each row as a share of the sum)</h2>
          <p>
            This is the formula behind almost every &ldquo;% of total&rdquo; column in a budget or sales
            spreadsheet. The trick is locking the total cell with dollar signs ($) so it doesn&apos;t shift when you
            copy the formula down a column.
          </p>
          <ol>
            <li>
              In the first row, type: <code>=A2/$A$10</code> (assuming row 10 holds the total in column A)
            </li>
            <li>Format as a percentage</li>
            <li>Copy the formula down the rest of the column — the $A$10 reference stays locked on every row</li>
          </ol>

          <h2>4. Adding or subtracting a percentage</h2>
          <p>To increase a number by a percentage (like adding a 15% markup or tax):</p>
          <p>
            <code>=A1*(1+15%)</code> or <code>=A1*1.15</code>
          </p>
          <p>To decrease a number by a percentage (like applying a 15% discount):</p>
          <p>
            <code>=A1*(1-15%)</code> or <code>=A1*0.85</code>
          </p>
          <p>
            Typing a number followed directly by the % symbol (like <code>15%</code>) inside an Excel formula
            automatically treats it as 0.15 — you don&apos;t need to convert it yourself.
          </p>

          <h2>A full example, start to finish</h2>
          <p>
            Say you&apos;re tracking a class of 30 students, and column B lists how many answered each question
            correctly (out of 30). To show each question&apos;s correct-answer rate as a percentage in column C:
          </p>
          <ol>
            <li>
              In C2, type <code>=B2/30</code> (or reference a cell holding the class size, like{" "}
              <code>=B2/$E$1</code>)
            </li>
            <li>
              Select C2, and press <strong>Ctrl+Shift+%</strong> (Windows) or{" "}
              <strong>Cmd+Shift+%</strong> (Mac) to format it as a percentage
            </li>
            <li>Copy C2 down the rest of the column to apply the same formula and formatting to every row</li>
          </ol>
          <p>
            If 24 students answered question 1 correctly, C2 shows <strong>80%</strong> — not 0.8, and not
            8000%. That one extra keystroke (the formatting shortcut) is the only thing standing between a raw
            decimal and a properly labeled percentage, which is exactly why it&apos;s worth memorizing rather than
            retyping <code>*100</code> every time.
          </p>

          <h2>Quick-reference table</h2>
          <table>
            <thead>
              <tr>
                <th>What you want</th>
                <th>Formula</th>
                <th>Cell format needed</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Percentage of a number</td>
                <td>
                  <code>=A1/B1</code>
                </td>
                <td>Percentage</td>
              </tr>
              <tr>
                <td>Percentage increase/decrease</td>
                <td>
                  <code>=(B1-A1)/A1</code>
                </td>
                <td>Percentage</td>
              </tr>
              <tr>
                <td>Percentage of total</td>
                <td>
                  <code>=A2/$A$10</code>
                </td>
                <td>Percentage</td>
              </tr>
              <tr>
                <td>Add X% to a number</td>
                <td>
                  <code>=A1*(1+15%)</code>
                </td>
                <td>Number (not percentage)</td>
              </tr>
              <tr>
                <td>Subtract X% from a number</td>
                <td>
                  <code>=A1*(1-15%)</code>
                </td>
                <td>Number (not percentage)</td>
              </tr>
            </tbody>
          </table>

          <h2>Common mistakes to avoid</h2>
          <ul>
            <li>
              <strong>Multiplying by 100 in a cell that&apos;s already percentage-formatted.</strong> This is the
              single most common Excel percentage error. If a cell is formatted as a percentage, it already
              multiplies the underlying decimal by 100 for display — adding <code>*100</code> in the formula on top
              of that inflates your result by 100x (0.75 becomes 7,500%, displayed as 7500.00%).
            </li>
            <li>
              <strong>Leaving the cell in General or Number format.</strong> The formula <code>=A1/B1</code> is
              correct, but without percentage formatting applied, it just shows a raw decimal like 0.75 instead of
              75%.
            </li>
            <li>
              <strong>Forgetting to lock the total with $ when copying down.</strong> Without the dollar signs in{" "}
              <code>$A$10</code>, copying the formula down shifts the reference to A11, A12, and so on — breaking
              every row after the first.
            </li>
          </ul>

          <h2>Related guides</h2>
          <p>
            For the underlying math (no spreadsheet needed), see{" "}
            <Link href="/blog/how-to-calculate-percentage/">how to calculate a percentage of a number</Link>, or
            try our <Link href="/percentage-calculator/">free percentage calculator</Link> for a quick one-off
            answer without opening a spreadsheet at all.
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
          name: "How to calculate a percentage in Excel",
          description: post.description,
          step: [
            "Divide the part by the whole using a formula like =A1/B1.",
            "Select the result cell and apply percentage formatting with Ctrl+Shift+%.",
            "Do not also multiply by 100 in the formula — percentage formatting already does that for display.",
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
