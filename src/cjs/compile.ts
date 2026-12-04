import { Command } from "../command/index.ts";
import { toDts } from "../type-only-files/index.ts";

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
	console.log("Compiling to CJS completed.");
};
