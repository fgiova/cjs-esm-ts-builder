import * as fs from "node:fs/promises";
import * as path from "node:path";
import { Command } from "../command/index.ts";
import { rewriteSpecifiers, toJsSpecifier } from "../specifiers/index.ts";
import { toDts } from "../type-only-files/index.ts";

const rewriteDeclarations = async (outDir: string) => {
	const files = await fs.readdir(outDir, { recursive: true });
	for (const file of files.filter((f) => /\.d\.[cm]?ts$/.test(f))) {
		const filePath = path.join(outDir, file);
		const content = await fs.readFile(filePath, "utf-8");
		const rewritten = await rewriteSpecifiers(content, toJsSpecifier);
		if (rewritten !== content) {
			await fs.writeFile(filePath, rewritten);
		}
	}
};

export const compile = async (outDir: string, target: string) => {
	const options = [
		`--outDir ${outDir}`,
		`--target ${target}`,
		"--module commonjs",
		"--moduleResolution bundler",
		"--verbatimModuleSyntax false",
		"--declaration",
	].join(" ");

	const commandLine = `npx tsc ${options}`;
	const command = new Command(commandLine);
	await command.getPromise();
	await toDts(outDir);
	await rewriteDeclarations(outDir);
	console.log("Compiling to CJS completed.");
};
