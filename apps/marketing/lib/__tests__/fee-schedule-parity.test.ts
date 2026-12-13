import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { calculateFees as calculateSharedFees } from "@forhemit/shared/lib/feeSchedule";

function loadConvexFeeSchedule(): {
	calculateFees: (ebitda: number) => ReturnType<typeof calculateSharedFees>;
} {
	const currentDir = path.dirname(fileURLToPath(import.meta.url));
	const filePath = path.resolve(
		currentDir,
		"../../../../packages/convex/feeSchedule.ts",
	);
	const source = fs.readFileSync(filePath, "utf8");
	const { outputText } = ts.transpileModule(source, {
		compilerOptions: {
			module: ts.ModuleKind.CommonJS,
			target: ts.ScriptTarget.ES2022,
		},
	});
	const mod = { exports: {} as Record<string, unknown> };
	vm.runInNewContext(outputText, {
		module: mod,
		exports: mod.exports,
		RangeError,
	});
	return mod.exports as {
		calculateFees: (ebitda: number) => ReturnType<typeof calculateSharedFees>;
	};
}

const { calculateFees: calculateConvexFees } = loadConvexFeeSchedule();

const SAMPLE_EBITDAS = [
	0,
	1_000_000,
	4_999_999,
	5_000_000,
	9_999_999,
	10_000_000,
	15_000_000,
	25_000_000,
];

const INVALID_EBITDAS = [
	Number.NaN,
	-1,
	-100_000,
	Number.POSITIVE_INFINITY,
	Number.NEGATIVE_INFINITY,
];

describe("feeSchedule parity (@forhemit/shared vs packages/convex)", () => {
	it.each(SAMPLE_EBITDAS)(
		"produces identical fee breakdowns for EBITDA %i",
		(ebitda) => {
			expect(calculateSharedFees(ebitda)).toEqual(calculateConvexFees(ebitda));
		},
	);

	it.each(INVALID_EBITDAS)(
		"throws RangeError on invalid EBITDA %s in both modules",
		(badEbitda) => {
			expect(() => calculateSharedFees(badEbitda)).toThrow(RangeError);
			expect(() => calculateConvexFees(badEbitda)).toThrow(RangeError);
		},
	);
});
