import type { Metadata } from "next";
import { ogMetadata } from "@/lib/og";
import { EmployeesPayPageClient } from "./EmployeesPayPageClient";

const title = "How Do Your Employees Actually Pay for the Company?";
const description =
  "Employees don't pay out of pocket: an ESOP trust buys the company — a bank lends part, you carry a note for the rest, and the company repays both from its own profits.";

export const metadata: Metadata = {
  title,
  description,
  ...ogMetadata({
    file: "og-image.png",
    title: `${title} — Forhemit`,
    description,
    path: "/how-employees-pay-for-the-company",
  }),
};

export default function EmployeesPayPage() {
  return <EmployeesPayPageClient />;
}
