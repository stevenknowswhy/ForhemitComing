/**
 * Canonical Managed Fee Schedule helpers for client UI components.
 *
 * Kept in parity with packages/convex/feeSchedule.ts (verified by unit tests):
 * - Tier 1 (< $5M EBITDA): $75,000
 * - Tier 2 ($5M–<$10M EBITDA): $100,000
 * - Tier 3 ($10M+ EBITDA): $125,000
 * - Milestones: 20% retainer / 15% validation (Gate 1) / 15% commitment (Gate 2) / 50% closing
 */

export interface FeeBreakdown {
	tier: 1 | 2 | 3;
	totalFee: number;
	retainer: number;
	validation: number;
	commitment: number;
	success: number;
	stewardshipAnnual: number;
	stewardshipQuarterly: number;
}

export const FEE_TIERS = [
	{
		tier: 1 as const,
		maxEbitda: 5_000_000,
		totalFee: 75_000,
		rangeLabel: "EBITDA under $5M",
	},
	{
		tier: 2 as const,
		maxEbitda: 10_000_000,
		totalFee: 100_000,
		rangeLabel: "EBITDA $5M to under $10M",
	},
	{
		tier: 3 as const,
		maxEbitda: Number.POSITIVE_INFINITY,
		totalFee: 125_000,
		rangeLabel: "EBITDA $10M and above",
	},
] as const;

export const FEE_MILESTONES = {
	retainerPct: 0.2,
	validationPct: 0.15,
	commitmentPct: 0.15,
	successPct: 0.5,
	stewardshipRate: 0.025,
} as const;

export function getTier(ebitda: number): 1 | 2 | 3 {
	if (!Number.isFinite(ebitda) || ebitda < 0) {
		throw new RangeError(
			`EBITDA must be a finite non-negative number, received: ${ebitda}`,
		);
	}
	for (const t of FEE_TIERS) {
		if (ebitda < t.maxEbitda) return t.tier;
	}
	return 3;
}

export function getTotalFee(tier: 1 | 2 | 3): number {
	return FEE_TIERS.find((t) => t.tier === tier)!.totalFee;
}

export function getTierRangeLabel(tier: 1 | 2 | 3): string {
	return FEE_TIERS.find((t) => t.tier === tier)!.rangeLabel;
}

export function calculateFees(ebitda: number): FeeBreakdown {
	const tier = getTier(ebitda);
	const totalFee = getTotalFee(tier);

	return {
		tier,
		totalFee,
		retainer: Math.round(totalFee * FEE_MILESTONES.retainerPct),
		validation: Math.round(totalFee * FEE_MILESTONES.validationPct),
		commitment: Math.round(totalFee * FEE_MILESTONES.commitmentPct),
		success: Math.round(totalFee * FEE_MILESTONES.successPct),
		stewardshipAnnual: Math.round(ebitda * FEE_MILESTONES.stewardshipRate),
		stewardshipQuarterly: Math.round(
			(ebitda * FEE_MILESTONES.stewardshipRate) / 4,
		),
	};
}
