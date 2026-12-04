// import/export ... from "x", import "x", import("x"), /// <reference path="x" />
const SPECIFIER =
	/((?<![\w$.])(?:import|export)\b[^"'\n;]*?\bfrom\s*|(?<![\w$.])import\s*\(?\s*|\/\/\/\s*<reference\s+path\s*=\s*)(["'])([^"'\n]+)\2/g;

type Rewrite = (specifier: string) => string | null | Promise<string | null>;

export const rewriteSpecifiers = async (
	content: string,
	rewrite: Rewrite,
): Promise<string> => {
	let result = "";
	let last = 0;
	for (const match of content.matchAll(SPECIFIER)) {
		const specifier = match[3];
		if (!/^\.\.?\//.test(specifier)) {
			continue;
		}
		const replacement = await rewrite(specifier);
		if (replacement === null) {
			continue;
		}
		const start = match.index + match[1].length + 1;
		result += content.slice(last, start) + replacement;
		last = start + specifier.length;
	}
	return result + content.slice(last);
};

// .ts -> .js, .mts -> .mjs, .cts -> .cjs; declaration files are left alone
export const toJsSpecifier = (specifier: string): string | null =>
	/\.d\.[cm]?ts$/.test(specifier) || !/\.[cm]?ts$/.test(specifier)
		? null
		: specifier.replace(/\.([cm]?)ts$/, ".$1js");
