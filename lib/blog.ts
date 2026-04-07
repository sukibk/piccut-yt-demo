export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  author: string;
  category: string;
  tags: string[];
  body: React.ComponentType;
};

const posts: BlogPost[] = [];

// Dynamically import all blog posts
const modules = [
  {
    slug: "how-to-resize-images-for-every-social-media-platform",
    mod: () => import("@/content/blog/how-to-resize-images-for-every-social-media-platform"),
  },
  {
    slug: "5-ways-ai-is-changing-photo-editing",
    mod: () => import("@/content/blog/5-ways-ai-is-changing-photo-editing"),
  },
  {
    slug: "why-social-media-managers-need-batch-image-editing",
    mod: () => import("@/content/blog/why-social-media-managers-need-batch-image-editing"),
  },
  {
    slug: "free-canva-alternatives-for-social-media-managers",
    mod: () => import("@/content/blog/free-canva-alternatives-for-social-media-managers"),
  },
];

let loaded = false;

async function loadPosts() {
  if (loaded) return;
  for (const { slug, mod } of modules) {
    const m = await mod();
    posts.push({ slug, ...m.metadata, body: m.default });
  }
  posts.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  loaded = true;
}

export async function getAllPosts(): Promise<BlogPost[]> {
  await loadPosts();
  return posts;
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  await loadPosts();
  return posts.find((p) => p.slug === slug);
}
