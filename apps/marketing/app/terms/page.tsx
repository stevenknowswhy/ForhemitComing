import type { Metadata } from "next";
import { TermsPageClient } from "./TermsPageClient";

const title = "Terms of Use";
const description =
  "The terms governing use of the Forhemit website — its content, tools, and publications, and the limits of the information provided here.";

export const metadata: Metadata = {
  title,
  alternates: { canonical: "/terms" },
  description,
  openGraph: {
    title,
    description,
  },
};

export default function TermsPage() {
  return <TermsPageClient />;
}
