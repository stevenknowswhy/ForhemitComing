import type { Metadata } from "next";
import { ogMetadata } from "@/lib/og";
import { FAQPageClient } from "./FAQPageClient";

const ogTitle = "Frequently Asked Questions | ESOP Succession";
const description =
  "Common questions about selling your business to your employees, Section 1042 tax deferral, and how Forhemit works with founders, brokers, and advisors.";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description,
  ...ogMetadata({
    file: "og-image.png",
    title: ogTitle,
    description,
    path: "/faq",
  }),
};

export default function FAQPage() {
  return <FAQPageClient />;
}
