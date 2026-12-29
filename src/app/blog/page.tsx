import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Blocks";
import { ArrowRight } from "@/components/Icons";
import { blogImageSrc, blogPosts } from "@/lib/blog";
import { site } from "@/lib/site";

const TITLE = `Blog – Percentage Tips & Guides | ${site.name}`;
const DESCRIPTION =
  "Clear, practical guides on calculating percentages — formulas, discounts, raises, and mental-math tricks, explained with worked examples.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/blog/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/blog/" },
};

export default function BlogIndexPage() {
  return (
    <div className="container-page py-14">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog/" }]} />
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        Percentage Tips &amp; Guides
      </h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
        Practical, worked-example guides on calculating percentages by hand — plus a free calculator whenever
        you&apos;d rather skip the math.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {blogPosts.map((post) => {
          return (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}/`}
              className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[0_8px_24px_-12px_rgba(5,150,105,0.25)]"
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
                <span className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</span>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                  Read more <ArrowRight width={16} height={16} className="transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
