import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { calculateFees as calculateSharedFees } from "@forhemit/shared/lib/feeSchedule";

function loadConvexFeeSchedule(): {
	calculateFees: (ebitda: number) => ReturnType<typeof calculateSharedFees>;
} {
	const filePath = path.resolve(
		process.cwd(),
		"../../packages/convex/feeSchedule.ts",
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
	});
	return mod.exports as {
		calculateFees: (ebitda: number) => ReturnType<typeof calculateSharedFees>;
	};
}

const { calculateFees: calculateConvexFees } = loadConvexFeeSchedule();

const SAMPLE_EBITDAS = [
	1_000_000,
	4_999_999,
	5_000_000,
	9_999_999,
	10_000_000,
	15_000_000,
	25_000_000,
];

describe("feeSchedule parity (@forhemit/shared vs packages/convex)", () => {
	it.each(SAMPLE_EBITDAS)(
		"produces identical fee breakdowns for EBITDA %i",
		(ebitda) => {
			expect(calculateSharedFees(ebitda)).toEqual(calculateConvexFees(ebitda));
		},
	);
});
