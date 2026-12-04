import assert from "node:assert/strict";
import { test } from "node:test";
import { rewriteSpecifiers, toJsSpecifier } from "../src/specifiers/index.ts";

test("rewrites relative .ts specifiers in every declaration form", async () => {
	const input = [
		'/// <reference path="./globals.d.ts" />',
		'import type { A } from "./a.ts";',
		"import { type B } from '../b.mts';",
		'import "./side.cts";',
		'export * from "./c.ts";',
		'export * as ns from "./d/index.ts";',
		'export { e } from "./e.d.ts";',
		'export declare const f: () => import("./f.ts").F;',
		'import type { G } from "pkg.ts";',
		'const s = "./not-a-specifier.ts";',
	].join("\n");
	const expected = [
		'/// <reference path="./globals.d.ts" />',
		'import type { A } from "./a.js";',
		"import { type B } from '../b.mjs';",
		'import "./side.cjs";',
		'export * from "./c.js";',
		'export * as ns from "./d/index.js";',
		'export { e } from "./e.d.ts";',
		'export declare const f: () => import("./f.js").F;',
		'import type { G } from "pkg.ts";',
		'const s = "./not-a-specifier.ts";',
	].join("\n");
	assert.equal(await rewriteSpecifiers(input, toJsSpecifier), expected);
});
