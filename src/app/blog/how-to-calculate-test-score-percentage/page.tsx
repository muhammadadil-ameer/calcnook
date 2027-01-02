import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, FaqList, JsonLd, QuickAnswer } from "@/components/Blocks";
import { blogImageSrc, getBlogPost } from "@/lib/blog";
import { absoluteUrl, author, site } from "@/lib/site";

const post = getBlogPost("how-to-calculate-test-score-percentage")!;
const PATH = `/blog/${post.slug}/`;

export const metadata: Metadata = {
  title: { absolute: `${post.title} | ${site.name}` },
  description: post.description,
  alternates: { canonical: PATH },
  openGraph: { title: post.title, description: post.description, url: PATH, type: "article" },
};

const faqs = [
  {
    q: "What is the formula for turning a test score into a percentage?",
    a: "Divide the number of marks you earned by the total possible marks, then multiply by 100: (score ÷ total) × 100. For example, 38 out of 45 is (38 ÷ 45) × 100 = 84.4%.",
  },
  {
    q: "How do I convert a grade like 38/45 to a percentage without a calculator?",
    a: "Turn the fraction into a decimal first by dividing, then move the decimal point two places to the right. 38 ÷ 45 = 0.844, and moving the decimal two places gives 84.4%.",
  },
  {
    q: "How do I calculate a weighted grade percentage from several assignments?",
    a: "Multiply each assignment's percentage score by its weight (as a decimal), then add the results together. For example, a 90% test worth 60% of the grade and an 80% homework average worth 40% gives (90 × 0.60) + (80 × 0.40) = 54 + 32 = 86%.",
  },
  {
    q: "Does a negative-marking exam use a different percentage formula?",
    a: "No — the formula is the same, you just use your net score (correct marks minus any penalty deducted) as the \"score\" in score ÷ total × 100. If an exam deducts 0.25 for each wrong answer, subtract those penalties from your raw correct count first.",
  },
  {
    q: "How many questions can I get wrong and still pass a test?",
    a: "Work backwards from the pass percentage: multiply the total number of questions by the pass percentage (as a decimal) to get the minimum correct answers needed, then subtract that from the total to see how many you can afford to miss. For a 50-question test with a 70% pass mark, you need 50 × 0.70 = 35 correct, so you can miss up to 15.",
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
              alt="Test paper with checkmarks next to a grade circle showing 84%, converted from a score of 38 out of 45"
              width={1600}
              height={900}
              priority
              className="h-auto w-full"
            />
          </div>

          <QuickAnswer>
            To turn a test score into a percentage, divide the marks you earned by the total possible marks,
            then multiply by 100: (score ÷ total) × 100. For example, 38 out of 45 is (38 ÷ 45) × 100 = 84.4%.
          </QuickAnswer>

          <h2>Why scores get converted to percentages</h2>
          <p>
            Tests rarely share the same number of total marks — one quiz might be out of 20, a midterm out of
            45, a final exam out of 150. A raw score on its own doesn&apos;t tell you much, since &quot;38&quot;
            sounds very different depending on whether it&apos;s out of 40 or out of 400. Converting every
            score to a percentage puts them all on the same 0–100 scale, which is why percentages show up on
            report cards, transcripts, and grade calculators everywhere: they let you compare a math quiz to a
            history essay, or your score this term to your score last term, on equal footing.
          </p>

          <h2>The formula</h2>
          <p>
            Every test-score percentage, no matter the subject or the total marks, comes from the same simple
            relationship:
          </p>
          <p className="text-lg font-semibold text-ink">percentage = (score ÷ total marks) × 100</p>
          <p>
            This is the same &quot;what percent is one number of another&quot; formula used across percentage
            math in general — the total marks are the &quot;whole,&quot; and your score is the &quot;part.&quot;
            Three steps get you there:
          </p>
          <ol>
            <li>Divide your score by the total possible marks. This gives you a decimal between 0 and 1.</li>
            <li>Multiply that decimal by 100 to convert it into a percentage.</li>
            <li>Round to one or two decimal places if the result isn&apos;t a whole number.</li>
          </ol>

          <h2>Worked example 1: a straightforward test score</h2>
          <p>
            <strong>Question:</strong> You scored 38 out of 45 on a chemistry test. What percentage is that?
          </p>
          <ol>
            <li>Divide the score by the total: 38 ÷ 45 = 0.8444…</li>
            <li>Multiply by 100: 0.8444 × 100 = 84.44</li>
            <li>Round to one decimal place: 84.4%</li>
          </ol>
          <p><strong>Answer:</strong> 38 out of 45 is 84.4%.</p>

          <h2>Worked example 2: a score out of a round number</h2>
          <p>
            <strong>Question:</strong> You answered 17 questions correctly on a 20-question quiz.
          </p>
          <ol>
            <li>Divide the score by the total: 17 ÷ 20 = 0.85</li>
            <li>Multiply by 100: 0.85 × 100 = 85</li>
          </ol>
          <p>
            <strong>Answer:</strong> 17 out of 20 is 85%. Scores out of &quot;friendly&quot; totals like 10, 20,
            25, 50 or 100 are the easiest to convert, since dividing by them often gives a clean decimal.
          </p>

          <h2>Worked example 3: working backwards from a target percentage</h2>
          <p>
            <strong>Question:</strong> A test has 60 questions, and you need at least 75% to pass. How many
            questions do you need to get right?
          </p>
          <ol>
            <li>Convert the target percentage to a decimal: 75 ÷ 100 = 0.75</li>
            <li>Multiply by the total number of questions: 0.75 × 60 = 45</li>
          </ol>
          <p>
            <strong>Answer:</strong> You need at least 45 correct answers out of 60 to pass. This is the
            &quot;percent of a number&quot; version of the same formula, just rearranged to solve for the score
            instead of the percentage.
          </p>

          <h2>Worked example 4: a weighted grade from multiple components</h2>
          <p>
            <strong>Question:</strong> Your final grade is 60% from a test and 40% from coursework. You scored
            78% on the test and 90% on the coursework. What&apos;s your overall percentage?
          </p>
          <ol>
            <li>Multiply the test score by its weight: 78 × 0.60 = 46.8</li>
            <li>Multiply the coursework score by its weight: 90 × 0.40 = 36</li>
            <li>Add the two results together: 46.8 + 36 = 82.8</li>
          </ol>
          <p>
            <strong>Answer:</strong> Your overall grade is 82.8%. This &quot;weighted average&quot; approach is
            how most courses combine several assignments, each worth a different share of the final mark, into
            a single percentage.
          </p>

          <h2>Handling negative marking and attendance percentages</h2>
          <p>
            A few situations add an extra step before you can apply the core formula, but the formula itself
            never changes:
          </p>
          <ul>
            <li>
              <strong>Negative marking:</strong> if wrong answers cost you points, work out your net score
              first (correct marks minus the penalty total), then divide that net score by the total marks as
              usual. Getting 30 correct and 4 wrong on a test that deducts 0.25 per wrong answer gives a net
              score of 30 − (4 × 0.25) = 29, so the percentage is calculated from 29, not 30.
            </li>
            <li>
              <strong>Attendance percentage:</strong> the same part-over-whole formula applies outside of test
              scores too. Attending 42 out of 48 scheduled classes is (42 ÷ 48) × 100 = 87.5% attendance —
              identical math, different &quot;total.&quot;
            </li>
          </ul>

          <h2>Common mistakes when converting a score to a percentage</h2>
          <p>
            The formula is simple, but a few small mix-ups account for most of the wrong answers people get
            when converting scores by hand:
          </p>
          <ul>
            <li>
              <strong>Dividing the total by the score instead of the score by the total.</strong> 45 ÷ 38
              gives you 1.18, which isn&apos;t a valid percentage of marks earned — always put the number you
              earned on top and the number possible on the bottom.
            </li>
            <li>
              <strong>Forgetting to multiply by 100.</strong> 38 ÷ 45 = 0.844 is the decimal form of the
              result; it still needs multiplying by 100 to read as 84.4%, not 0.844%.
            </li>
            <li>
              <strong>Rounding too early.</strong> If a grade is built from several components, keep the full
              decimal through each step and only round the final answer. Rounding 78 × 0.60 to a whole number
              before adding the coursework portion can shift the final percentage by a point or more on larger
              assignments.
            </li>
            <li>
              <strong>Mixing up the total for a section with the total for the whole test.</strong> If a test
              has 45 marks total but you&apos;re only checking how you did on a 20-mark section, use 20 as the
              total for that section&apos;s percentage, not 45.
            </li>
          </ul>

          <h2>Converting a percentage to a letter grade</h2>
          <p>
            Once you have a percentage, many schools and courses map it to a letter grade using a fixed scale,
            such as 90–100% = A, 80–89% = B, 70–79% = C, 60–69% = D, and below 60% = F. These cutoffs vary
            between institutions and even between individual instructors, so the percentage itself — not the
            letter — is the number that stays comparable across different grading scales. That&apos;s also why
            a transcript or report card will often list both: the percentage as the precise, calculated result,
            and the letter as a simplified summary of which band that percentage falls into. If you&apos;re
            ever unsure which letter a percentage maps to, check the specific grading scale listed in your
            course syllabus rather than assuming a general one applies.
          </p>

          <h2>Percentage vs. percentile: don&apos;t mix them up</h2>
          <p>
            It&apos;s easy to confuse a test&apos;s percentage score with a percentile ranking, but they answer
            two different questions. A percentage score — the one this guide covers — tells you what share of
            the total possible marks you earned: scoring 84% means you got 84% of the available points,
            regardless of how anyone else did. A percentile, by contrast, compares your result to everyone
            else who took the test: scoring in the 84th percentile means you did better than 84% of other
            test-takers, even if your own raw percentage score was much higher or lower than 84%. A test can
            easily produce a high percentage score and a modest percentile (if the test was easy and everyone
            scored well) or the reverse (if the test was hard and most people scored low).
          </p>

          <h2>A faster way, when you just need the answer</h2>
          <p>
            Working it out by hand is useful for understanding the formula, but when you just want the correct
            percentage fast — for a report card, a transcript, or checking your own grading — our free{" "}
            <Link href="/percentage-calculator/">percentage calculator</Link> has a dedicated &quot;X is what %
            of Y&quot; tab built for exactly this: enter your score as X and the total marks as Y, and it
            returns the percentage instantly, with no rounding mistakes.
          </p>

          <h2>Related guides</h2>
          <p>
            This is really the same core formula as{" "}
            <Link href="/blog/how-to-calculate-percentage/">how to calculate a percentage of a number</Link>,
            applied to grading. If you need to convert your grade into decimal form for a spreadsheet or GPA
            calculation, see our{" "}
            <Link href="/blog/percent-to-decimal-and-decimal-to-percent/">
              percent-to-decimal conversion guide
            </Link>
            . Grading a whole class in a spreadsheet? See{" "}
            <Link href="/blog/percentage-formula-in-excel/">how to calculate percentages in Excel</Link>.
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
          name: "How to calculate a test score as a percentage",
          description: post.description,
          step: [
            "Divide the score you got by the total possible marks.",
            "Multiply the result by 100 to express it as a percentage.",
            "Round to one or two decimal places if your school or exam requires it.",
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
