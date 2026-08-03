import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import PopularTags from "@/components/PopularTags";
import { blogPosts, getPostBySlug } from "@/data/blog";
import { siteConfig } from "@/data/site";
import { articleSchema, breadcrumbSchema, buildMetadata } from "@/lib/seo";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    keywords: [post.category, "Bangalore Call Girls", "Love To Nights", post.title],
  });
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          articleSchema({
            title: post.title,
            description: post.excerpt,
            path: `/blog/${post.slug}`,
            date: post.date,
          }),
        ]}
      />

      <article>
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Blog", href: "/blog" },
            { name: post.title },
          ]}
        />
        <header className="border-b border-white/5 bg-hero-gradient py-14 sm:py-20">
          <div className="container-main max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">
              {post.category} · {post.readTime} · {post.date}
            </p>
            <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">{post.title}</h1>
            <p className="mt-4 text-white/55">{post.excerpt}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={siteConfig.social.tel} className="btn-primary min-w-[200px] text-center">
                📞 Call {siteConfig.phone}
              </a>
              <a
                href={siteConfig.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp min-w-[200px] text-center"
              >
                💬 WhatsApp {siteConfig.phone}
              </a>
            </div>
          </div>
        </header>

        <div className="section-pad">
          <div className="container-main max-w-3xl prose-dark">
            {post.content.map((para) => (
              <p key={para.slice(0, 48)}>{para}</p>
            ))}
            <p>
              Ready to book? Call{" "}
              <a href={siteConfig.social.tel}>{siteConfig.phone}</a> or browse{" "}
              <Link href="/escorts">verified profiles</Link>,{" "}
              <Link href="/locations">Bangalore locations</Link>, and{" "}
              <Link href="/pricing">pricing</Link>.
            </p>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section-pad bg-dark-900/40">
          <div className="container-main max-w-4xl">
            <h2 className="text-center text-2xl font-bold text-white">Related Guides</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="card-dark block transition hover:border-gold/30"
                >
                  <h3 className="font-sans text-base font-bold text-white">{p.title}</h3>
                  <p className="mt-2 line-clamp-2 text-xs text-white/45">{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA />
      <PopularTags />
    </>
  );
}
