import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import PopularTags from "@/components/PopularTags";
import { blogPosts } from "@/data/blog";
import { siteConfig } from "@/data/site";
import { breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Bangalore Escort Blog | Guides, Pricing & Area Tips",
  description: `Read expert guides on booking call girls in Bangalore safely, pricing in 2026, incall vs outcall, and area comparisons. Love To Nights — call ${siteConfig.phone}.`,
  path: "/blog",
  keywords: [
    "Bangalore Escort Blog",
    "Call Girl Booking Guide",
    "Escort Price Guide Bangalore",
  ],
});

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog" }]} />

      <section className="border-b border-white/5 bg-hero-gradient py-14 sm:py-20">
        <div className="container-main max-w-3xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gold">Blog</p>
          <h1 className="text-3xl font-bold text-white sm:text-5xl">
            Escort Guides & Bangalore Insights
          </h1>
          <p className="mt-4 text-white/55">
            Practical articles from Love To Nights to help you book safely, understand pricing, and
            choose the right area.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-main grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="card-dark block transition hover:border-gold/30"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                {post.category} · {post.readTime} · {post.date}
              </p>
              <h2 className="mt-2 font-sans text-xl font-bold text-white">{post.title}</h2>
              <p className="mt-2 text-sm text-white/50">{post.excerpt}</p>
              <span className="mt-4 inline-block text-sm text-gold">Read article →</span>
            </Link>
          ))}
        </div>
      </section>

      <PopularTags />
    </>
  );
}
