import { Command } from "../command/index.ts";
import { toDts } from "../type-only-files/index.ts";
import { toEsm } from "./cjs-to-esm.ts";

export const compile = async (outDir: string, target: string) => {
	const options = [
		`--outDir ${outDir}`,
		`--target ${target}`,
		"--module esnext",
		"--declaration",
		"--moduleResolution bundler",
	].join(" ");

	const commandLine = `npx tsc ${options}`;
	const command = new Command(commandLine);
	await command.getPromise();
	await toDts(outDir);
	console.log("Compiling to ESM completed.");
	await toEsm(outDir);
	console.log("Converting to ESM completed.");
};
