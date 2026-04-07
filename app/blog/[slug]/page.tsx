import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { siteConfig } from "@/lib/config";
import { articleJsonLd } from "@/lib/schema";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  const url = `${siteConfig.url}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      siteName: siteConfig.name,
      publishedTime: post.publishedAt,
      authors: [post.author],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

function getRelatedPosts(
  currentSlug: string,
  currentCategory: string,
  currentTags: string[],
  allPosts: Awaited<ReturnType<typeof getAllPosts>>
) {
  return allPosts
    .filter((p) => p.slug !== currentSlug)
    .map((p) => {
      let score = 0;
      if (p.category === currentCategory) score += 2;
      for (const tag of p.tags) {
        if (currentTags.includes(tag)) score += 1;
      }
      return { ...p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    getPostBySlug(slug),
    getAllPosts(),
  ]);

  if (!post) {
    notFound();
  }

  const related = getRelatedPosts(post.slug, post.category, post.tags, allPosts);
  const Body = post.body;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd(post)),
        }}
      />

      {/* Post header */}
      <header className="mb-8">
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <span className="inline-block rounded-full bg-purple-100 px-3 py-0.5 text-xs font-medium text-purple-700">
            {post.category}
          </span>
          <time dateTime={post.publishedAt}>{post.publishedAt}</time>
          <span>&middot;</span>
          <span>{post.author}</span>
        </div>
        <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900">
          {post.title}
        </h1>
      </header>

      {/* Article body */}
      <Body />

      {/* Related articles */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-gray-200 pt-10">
          <h2 className="text-xl font-bold text-gray-900">Related Articles</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="block rounded-lg border border-gray-200 p-5 hover:border-purple-300 transition-colors"
              >
                <span className="inline-block rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-medium text-purple-700">
                  {r.category}
                </span>
                <h3 className="mt-3 text-sm font-semibold text-gray-900 leading-snug">
                  {r.title}
                </h3>
                <p className="mt-2 text-xs text-gray-500 line-clamp-2">
                  {r.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
