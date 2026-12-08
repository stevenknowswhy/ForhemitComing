const PT = "America/Los_Angeles";

export function formatIntakeDate(ms?: number): string {
  if (!ms) return "—";
  return new Intl.DateTimeFormat("en-US", {
    timeZone: PT,
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(ms));
}

export function formatPaymentAmount(amountCents?: number): string {
  if (amountCents === undefined) return "$3,000.00";
  return `$${(amountCents / 100).toFixed(2)}`;
}
