import type { Metadata } from "next";
import { ogMetadata } from "@/lib/og";
import { OptInPageClient } from "./OptInPageClient";

const ogTitle = "Opt In | Forhemit Updates";
const description =
  "Stay informed on employee ownership: ESOP news, transition evidence, and Forhemit updates by email. Unsubscribe any time.";

export const metadata: Metadata = {
  title: "Opt In",
  description,
  ...ogMetadata({
    file: "og-image.png",
    title: ogTitle,
    description,
    path: "/opt-in",
  }),
};

export default function OptInPage() {
  return <OptInPageClient />;
}
