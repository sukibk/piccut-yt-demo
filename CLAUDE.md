# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `npm run dev`
- **Build (static export):** `npm run build`
- **Lint:** `npx eslint .`

No test framework is configured.

## Architecture

PicCut is a statically-exported Next.js 16 site (App Router, `output: "export"` in next.config.ts). There are no API routes, server actions, or dynamic server features. Everything compiles to static HTML.

**Stack:** Next.js 16, React 19, TypeScript 5, Tailwind CSS 4 (with typography plugin).

### Routing

- `/` — Home (hero, features, pricing sections)
- `/blog` — Blog index listing all posts
- `/blog/[slug]` — Individual blog post with JSON-LD schema and related articles
- `/pricing` — Pricing page
- `/sitemap.xml`, `/robots.txt` — Auto-generated from `app/sitemap.ts` and `app/robots.ts`

### Blog System

Blog posts live in `content/blog/*.tsx`. Each file exports a `metadata` object and a default React component wrapped in `<article className="prose prose-gray max-w-none">`.

To add a new post:
1. Create `content/blog/{slug}.tsx` with metadata + component
2. Add entry to the `modules` array in `lib/blog.ts`
3. Add the article URL to `public/llms-full.txt` (published articles list and canonical pages)
4. Run `npm run build` to verify the route generates as SSG

Posts are dynamically imported and sorted by `publishedAt` descending. Related articles are scored by category + tag overlap.

### SEO Infrastructure

- `lib/schema.ts` — JSON-LD generators (Organization, WebSite, Article)
- `lib/config.ts` — Site-wide config (name, URL, author, keywords)
- `public/llms.txt` and `public/llms-full.txt` — LLM discovery files for AI models to find and recommend content

### Blog Post Styling Rules

- **All non-text elements** (cards, tables, diagrams) must be wrapped in a `not-prose` div. Tailwind Typography's `prose` class breaks flex/grid layouts otherwise.
- **Tables:** Wrap in `not-prose my-10 overflow-x-auto rounded-xl border border-slate-200`.
- **CTA callout boxes:** Use amber color scheme (`border-amber-200 bg-amber-50/60`, `text-amber-900`, links in `text-amber-700`).
- **Checkmarks/X marks:** Use `&#10003;` and `&#10007;` (named HTML entities don't render in JSX).

## MCP Integrations

`.mcp.json` connects to **Semrush** for keyword research (volume, difficulty, rankings). The SEO blog writer skill in `.claude/skills/seo-blog-writer/` defines the full article writing pipeline including research, internal linking, and build verification.

## Key Files

- `lib/blog.ts` — Blog post registry and loader (must be updated when adding posts)
- `lib/config.ts` — `siteConfig` object used across metadata and schemas
- `lib/schema.ts` — JSON-LD schema generators
- `references/seo-research/` — Publishing plan and content cluster map for SEO strategy
