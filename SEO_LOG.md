# CalcNook SEO / Growth Log

Running log of the daily automated SEO/growth workflow for calcnook.org. Read this file at
the start of every run to avoid repeating a blog topic, a directory submission, or a traffic
action.

---

## 2026-12-29

**Note:** This is the first logged run (no prior `SEO_LOG.md` existed in the repo). The 4
existing blog posts (how-to-calculate-percentage, how-to-calculate-percentage-increase-decrease,
how-to-calculate-discount-percentage, mental-math-percentage-tricks) were already live before
this run, along with Gemini-generated `.jpg` hero images for each (no `BlogArt.tsx` component
exists anymore — the hero-art approach had since moved to raster images generated outside this
environment).

### 1) Indexing
- Claude in Chrome (browser) was not connected/available in this session's tool set, and no
  GSC connector is available either.
- **Skipped gracefully**: no Pages/URL Inspection check, no "Request Indexing" submission, no
  IndexNow ping this run. This did not block the rest of the day's work.

### 2) Blog post — topic selection & publication

**Keyword research method followed:**
- Pulled real query data via Ubersuggest `keyword_suggestions`, seeded from "percentage
  calculator", "percent off calculator", "percentage of a number", for US (loc 2840) and UK
  (loc 2826).
- Read through the raw query list and grouped into intent clusters:
  - General percent-of-a-number / percent-off queries — already covered by existing posts.
  - Body composition / fitness queries ("body fat percentage calculator", "weight loss
    percentage calculator") — **rejected**: a different domain's formula (body-measurement
    math), not a part/whole calculation our tool performs.
  - Tax / interest / loan percentage queries ("tax percentage calculator", "income tax
    percentage calculator", "interest percentage calculator") — **rejected**: mostly a lookup
    intent (an actual tax/interest rate) rather than a pure percent-of-a-number calculation —
    same reasoning as the body-fat rejection.
  - Grades / test-score / attendance queries ("grades percentage calculator", "marks to
    percentage calculator", "percentage calculator for test scores", "class rank percentage
    calculator", "attendance percentage calculator") — **accepted**: converting a raw score
    (e.g. "38 out of 45") or an attendance count into a percentage is exactly the part ÷ whole
    × 100 calculation the site's "X is what % of Y" calculator tab performs, applied to a very
    common, relatable scenario (students/teachers/parents) that none of the 4 existing posts
    target directly.
- Cross-checked against `src/lib/blog.ts` and this log (first run) — no overlap with existing
  posts or previously-rejected topics.

**Topic chosen:** How to Calculate a Test Score or Grade as a Percentage
**Primary keyword:** "grades percentage calculator" — US volume 12,100 / SD 29. Secondary
long-tails covered in-post: "marks to percentage calculator", "percentage calculator for test
scores", "attendance percentage calculator" (US vol 260 / SD 10), "how to calculate test score
percentage" (US vol 140 / SD 23, low-competition exact match for the post's core intent).
Relevance: every worked example in the post reduces to score ÷ total × 100 — the identical
formula the site's calculator already solves — so the internal link to
`/percentage-calculator/` (its "X is what % of Y" tab) is a genuinely usable next step.

**Published:**
- Title: "How to Calculate a Test Score or Grade as a Percentage"
- Slug: `how-to-calculate-test-score-percentage`
- Word count: ~1,257 words (body content, meets the 1,200-word minimum)
- Includes: QuickAnswer block, 4 worked examples (straightforward score, round-number score,
  reverse/target-score calculation, weighted-grade average), a common-mistakes section, a
  percentage-to-letter-grade section, a percentage-vs-percentile explainer, FaqList with 5
  Q&As (FAQPage schema via `FaqList`), BlogPosting JSON-LD, Breadcrumbs, and an internal link
  to `/percentage-calculator/`.
- New on-brand hero art: hand-coded inline SVG at
  `public/blog/how-to-calculate-test-score-percentage.svg` (emerald gradient background,
  exam-paper card with checkmarks/score, arrow, percentage-ring result card). No external
  image-generation tool is available in this environment, so SVG was used instead of a raster
  image for this post. Since the existing 4 posts use `.jpg` hero images (generated outside
  this environment), `BlogPost` in `src/lib/blog.ts` gained an optional `imageExt` field
  (defaults to `"jpg"`) plus a `blogImageSrc()` helper, used by the post page, the `/blog/`
  index card, and the homepage "From the blog" teaser, so both image types keep working.
  `next.config.ts` was updated with `images.dangerouslyAllowSVG: true` (with a strict
  sandboxed CSP for served images) so `next/image` can serve the new SVG.
- `npm run lint` and `npm run build` both passed before committing.
- Committed and pushed to `main` (auto-deploys via Vercel).
- Verified live at https://calcnook.org/blog/how-to-calculate-test-score-percentage/ after
  deploy.
- Indexing submission for the new URL: **skipped** (browser unavailable this run, see Task 1).

### 3) Organic traffic action
- Chosen action: **internal linking** (option ii from the rotation) — the other two options
  (GSC near-miss review, Ubersuggest pagespeed audit) were available in principle via
  Ubersuggest, but internal linking was the safest, most directly useful improvement to pair
  with today's new post, and this is the first logged run so there's no prior-day action to
  avoid repeating.
- Added two genuine contextual cross-links between existing posts that previously had none:
  - `how-to-calculate-discount-percentage` → `mental-math-percentage-tricks`, from its
    "Quick mental-math shortcuts for common discounts" section (a natural next-read for
    someone using mental shortcuts on a discount).
  - `mental-math-percentage-tricks` → `how-to-calculate-discount-percentage`, right after the
    halving trick (trick 5), which is literally the discount-at-the-register scenario.
- Committed together with the rest of today's changes.

### 4) Backlinks
- Claude in Chrome (browser) was not available/connected in this session.
- **Skipped gracefully**: no directory/listing-site submission this run — signing in via
  Google, stopping at password fields, and avoiding CAPTCHAs all require an interactive
  browser. No directory has been submitted to yet in this log, so the first available
  directory (e.g. SaaSHub, AlternativeTo, Product Hunt, or similar free tool directories)
  remains open for the next run that has Claude in Chrome connected.

### Needs user attention
- Claude in Chrome was not connected this run, so the GSC indexing check/request, the
  IndexNow ping, and the directory/backlink submission were all skipped (tasks 1 and 4). If
  this is meant to run daily with full coverage, connecting the browser extension (signed in
  as muhammadadilameer5@gmail.com) before the next scheduled run would let those tasks
  complete.
- `next.config.ts` now allows SVG through `next/image` (`dangerouslyAllowSVG`) so the new
  post's hand-coded SVG hero art can render. This is scoped with a sandboxed CSP and only
  affects site-served images, but flagging the config change in case it's unwanted.
