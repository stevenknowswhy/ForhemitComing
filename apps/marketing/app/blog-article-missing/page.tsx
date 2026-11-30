import { notFound } from "next/navigation";

/**
 * Landing route for the middleware blog-slug guard (D15, 2026-11-30):
 * confirmed-unknown /blog/<slug> requests are rewritten here so the
 * response is the site's real 404 instead of the article route's 500.
 * This page intentionally imports nothing beyond next/navigation, so
 * it can never hit the article route's module-evaluation failure.
 */
export default function BlogArticleMissingPage() {
  notFound();
}
