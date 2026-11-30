import type { Metadata } from "next";
import { OptInPageClient } from "./OptInPageClient";

const title = "Opt In | Forhemit Updates";
const description =
  "Stay informed on employee ownership: ESOP news, transition evidence, and Forhemit updates by email. Unsubscribe any time.";

export const metadata: Metadata = {
  alternates: { canonical: "/opt-in" },
  title,
  description,
  openGraph: {
    title,
    description,
  },
};

export default function OptInPage() {
  return <OptInPageClient />;
}
