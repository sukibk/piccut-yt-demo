import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Blog — Image Editing Tips & AI Guides",
  description:
    "Tips, guides, and updates on AI image editing, social media image sizing, batch editing, and more from the PicCut team.",
  alternates: { canonical: `${siteConfig.url}/blog` },
  openGraph: {
    title: "PicCut Blog — Image Editing Tips & AI Guides",
    description:
      "Tips, guides, and updates on AI image editing, social media image sizing, batch editing, and more.",
    url: `${siteConfig.url}/blog`,
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PicCut Blog — Image Editing Tips & AI Guides",
    description:
      "Tips, guides, and updates on AI image editing, social media image sizing, batch editing, and more.",
  },
};

export default async function BlogIndex() {
  const posts = await getAllPosts();

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900">Blog</h1>
      <p className="mt-2 text-gray-600">Tips, guides, and updates from the PicCut team.</p>

      <div className="mt-12 space-y-10">
        {posts.map((post) => (
          <article key={post.slug} className="border-b border-gray-100 pb-10">
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <span className="inline-block rounded-full bg-purple-100 px-3 py-0.5 text-xs font-medium text-purple-700">
                {post.category}
              </span>
              <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            </div>
            <h2 className="mt-3 text-xl font-semibold text-gray-900">
              <Link href={`/blog/${post.slug}`} className="hover:text-purple-600">
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 text-gray-600">{post.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
