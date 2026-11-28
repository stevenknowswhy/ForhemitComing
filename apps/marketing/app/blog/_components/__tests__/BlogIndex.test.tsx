import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { BlogIndex, type BlogEssay } from "@/app/blog/_components/BlogIndex";

const ESSAYS: BlogEssay[] = [
  {
    href: "/the-exit-crisis",
    sequenceLabel: "Start here · The problem",
    readTime: "8 minute read",
    date: "April 6, 2026",
    title: "The Exit Crisis",
    standfirst: "Standfirst one.",
    audienceLabel: "For Owners",
    audiences: ["owners", "evidence"],
    editorsPick: true,
  },
  {
    href: "/beyond-the-balance-sheet",
    sequenceLabel: "Read next · The philosophy",
    readTime: "7 minute read",
    date: "April 6, 2026",
    title: "Beyond the Balance Sheet",
    standfirst: "Standfirst two.",
    audienceLabel: "For Owners",
    audiences: ["owners"],
  },
  {
    href: "/how-employees-pay-for-the-company",
    sequenceLabel: "Then · The mechanics",
    readTime: "5 minute read",
    date: "November 22, 2026",
    title: "How Do Your Employees Actually Pay for the Company?",
    standfirst: "Standfirst three.",
    audienceLabel: "For Owners",
    audiences: ["owners"],
  },
];

const CPA_ESSAY: BlogEssay = {
  href: "/for-cpas-example",
  sequenceLabel: "For advisors · The mechanism",
  readTime: "6 minute read",
  title: "A CPA Essay",
  standfirst: "Standfirst four.",
  audienceLabel: "For CPAs",
  audiences: ["cpas"],
};

describe("BlogIndex (D1 A Explora-model home)", () => {
  it("renders the All pill plus pills for audiences that have posts", () => {
    render(<BlogIndex essays={ESSAYS} />);
    for (const label of ["All", "For Owners", "Costs & Evidence"]) {
      expect(screen.getByRole("button", { name: label })).toBeTruthy();
    }
  });

  it("renders no pill for a category with zero posts (P2 A gating)", () => {
    render(<BlogIndex essays={ESSAYS} />);
    for (const label of ["For CPAs", "For Attorneys", "For Brokers"]) {
      expect(screen.queryByRole("button", { name: label })).toBeNull();
    }
  });

  it("shows a category's pill once a post for it is added (P2 A gating)", () => {
    render(<BlogIndex essays={[...ESSAYS, CPA_ESSAY]} />);
    const pill = screen.getByRole("button", { name: "For CPAs" });
    expect(pill).toBeTruthy();
    fireEvent.click(pill);
    expect(screen.getByText("A CPA Essay")).toBeTruthy();
    expect(screen.queryByText("The Exit Crisis")).toBeNull();
  });

  it("shows the Editors Pick featured card and the Latest grid by default", () => {
    render(<BlogIndex essays={ESSAYS} />);
    expect(screen.getByRole("heading", { name: "Editors Pick" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Latest" })).toBeTruthy();
    expect(screen.getByText("The Exit Crisis")).toBeTruthy();
    expect(screen.getByText("Beyond the Balance Sheet")).toBeTruthy();
    // Card meta is category • read-time
    expect(screen.getByText(/For Owners • 8 minute read/)).toBeTruthy();
    expect(screen.getByText(/For Owners • 7 minute read/)).toBeTruthy();
  });

  it("filters to Costs & Evidence, keeping only the evidence essay", () => {
    render(<BlogIndex essays={ESSAYS} />);
    fireEvent.click(screen.getByRole("button", { name: "Costs & Evidence" }));
    expect(screen.getByText("The Exit Crisis")).toBeTruthy();
    expect(screen.queryByText("Beyond the Balance Sheet")).toBeNull();
  });

  it("keeps the honest empty state when there are no essays at all", () => {
    render(<BlogIndex essays={[]} />);
    expect(screen.getByText(/No essays for All yet/)).toBeTruthy();
  });

  it("restores all essays when returning to All", () => {
    render(<BlogIndex essays={ESSAYS} />);
    fireEvent.click(screen.getByRole("button", { name: "Costs & Evidence" }));
    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByText("The Exit Crisis")).toBeTruthy();
    expect(screen.getByText("Beyond the Balance Sheet")).toBeTruthy();
    expect(
      screen.getByText("How Do Your Employees Actually Pay for the Company?"),
    ).toBeTruthy();
  });

  it("shows all three essays, including the PR #65 (W13) mechanics essay", () => {
    render(<BlogIndex essays={ESSAYS} />);
    expect(screen.getByText("The Exit Crisis")).toBeTruthy();
    expect(screen.getByText("Beyond the Balance Sheet")).toBeTruthy();
    expect(
      screen.getByText("How Do Your Employees Actually Pay for the Company?"),
    ).toBeTruthy();
    expect(screen.getByText(/For Owners • 5 minute read/)).toBeTruthy();
  });

  it("renders the Published date carried by PR #65's essay data", () => {
    render(<BlogIndex essays={ESSAYS} />);
    expect(screen.getAllByText("Published April 6, 2026")).toHaveLength(2);
    expect(screen.getByText("Published November 22, 2026")).toBeTruthy();
  });

  it("marks the active pill with aria-pressed", () => {
    render(<BlogIndex essays={ESSAYS} />);
    const pill = screen.getByRole("button", { name: "For Owners" });
    fireEvent.click(pill);
    expect(pill.getAttribute("aria-pressed")).toBe("true");
  });
});
