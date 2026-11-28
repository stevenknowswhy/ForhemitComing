import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import {
  fetchPostBySlug,
  fetchPublishedPosts,
  fetchPublishedPostSlugs,
} from "@/lib/blog-convex-server";
import { postDocToListItem } from "@/lib/blog-map";

/**
 * The article view (and its article-only component graph) is loaded
 * lazily so the not-found path below never depends on it: until a real
 * Convex post exists for a slug, this route's only job is to answer
 * 404, and it must do so even if the article graph fails to load.
 * (Fix ruled 2026-11-28: every /blog/<slug> returned a plain 500,
 * including unknown slugs, because the request died before the
 * notFound() below could be reached.)
 */
const BlogArticleView = dynamic(() =>
  import("@/components/blog/BlogArticleView").then((m) => m.BlogArticleView)
);

export const dynamicParams = true;

/**
 * Flagship evidence pieces (ruling D3 A, 2026-11-27) render with the
 * data/evidence article variant. The set is intentionally empty: no
 * flagship post exists yet, and no content was invented to fill it.
 * Add a post's slug here when a real flagship piece is published.
 */
const FLAGSHIP_SLUGS: ReadonlySet<string> = new Set<string>();

export async function generateStaticParams() {
  return fetchPublishedPostSlugs(200);
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  // Defensive: any failure in the data layer means "no such article"
  // for metadata purposes — never a 500.
  const doc = await fetchPostBySlug(slug).catch(() => null);

  if (!doc) return { title: "Article Not Found" };

  const title = doc.metaTitle?.trim() || doc.title;
  const description =
    doc.metaDescription?.trim() || doc.excerpt?.trim() || doc.title;
  const ogUrl = doc.ogImage?.trim() || doc.featuredImage?.trim();

  return {
    title,
    description,
    ...(ogUrl
      ? { openGraph: { title, description, images: [{ url: ogUrl }] } }
      : {}),
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  // Defensive: the fetch helpers already convert Convex failures to
  // null/[], but any unexpected throw here must still land on the
  // custom 404 below, not a 500.
  const doc = await fetchPostBySlug(slug).catch(() => null);

  if (!doc) {
    notFound();
  }

  const allPublished = await fetchPublishedPosts(24).catch(
    () => [] as Awaited<ReturnType<typeof fetchPublishedPosts>>
  );
  const related = allPublished
    .filter((p) => p.slug !== doc.slug)
    .slice(0, 2)
    .map((p) => postDocToListItem(p));

  return (
    <BlogArticleView
      doc={doc}
      relatedItems={related}
      variant={FLAGSHIP_SLUGS.has(doc.slug) ? "flagship" : "standard"}
    />
  );
}
