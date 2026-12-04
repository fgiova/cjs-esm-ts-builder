import * as fs from "node:fs/promises";
import * as path from "node:path";
import { rewriteSpecifiers, toJsSpecifier } from "../specifiers/index.ts";

const relativePath = async (sourceFile: string, targetFile: string) => {
	const sourceDir = path.dirname(sourceFile);
	const targetElement = path.resolve(sourceDir, `${targetFile}`);
	try {
		const stat = await fs.stat(targetElement);
		if (stat.isDirectory()) {
			return `${targetFile}/index`;
		}
		return null;
	} catch (_e) {}
	try {
		const stat = await fs.stat(`${targetElement}.js`);
		if (stat.isFile()) {
			return targetFile;
		}
		return null;
	} catch (_e) {}
	try {
		const stat = await fs.stat(`${targetElement}.mjs`);
		if (stat.isFile()) {
			return targetFile;
		}
		return null;
	} catch (_e) {
		return null;
	}
};

const toEsmSpecifier = async (specifier: string, sourceFile: string) => {
	const explicit = toJsSpecifier(specifier) ?? specifier;
	if (/\.[cm]js$/.test(explicit)) {
		return explicit === specifier ? null : explicit;
	}
	if (explicit.endsWith(".js")) {
		return `${explicit.slice(0, -3)}.mjs`;
	}
	const target = await relativePath(sourceFile, explicit);
	return target ? `${target}.mjs` : null;
};

const replaceDirname = (content: string): string => {
	return content
		.replaceAll(/(?<!\))__dirname(?!\()/g, "import.meta.dirname")
		.replaceAll(/(?<!\))__filename(?!\()/g, "import.meta.filename");
};

const replaceDeclarations = (content: string, sourceFile: string) =>
	rewriteSpecifiers(replaceDirname(content), (specifier) =>
		toEsmSpecifier(specifier, sourceFile),
	);

const fileIsProcessable = (sourcepath: string) => {
	const extname = path.extname(sourcepath);
	return [".js", ".ts"].includes(extname);
};

const esmExtension = (extension: string) => {
	return extension === ".js"
		? ".mjs"
		: extension === ".ts"
			? ".mts"
			: extension;
};

const processFile = async (sourceFile: string) => {
	if (!fileIsProcessable(sourceFile)) {
		return;
	}

	const extname = path.extname(sourceFile);
	const dirname = path.dirname(sourceFile);
	const basename = path.basename(sourceFile, extname);

	const newExtname = esmExtension(extname);
	const sourceContent = await fs.readFile(sourceFile, "utf-8");
	const newContent = replaceDeclarations(sourceContent, sourceFile);

	const newFile = `${path.join(dirname, basename)}${newExtname}`;

	await fs.writeFile(newFile, await newContent);
	await fs.unlink(sourceFile);
};

const processDirectory = async (directory: string) => {
	const files = await fs.readdir(directory);
	for (const file of files) {
		const elementPath = path.join(directory, file);
		await processElement(elementPath);
	}
};

const processElement = async (sourcePath: string) => {
	const element = await fs.stat(sourcePath);

	if (element.isDirectory()) {
		return await processDirectory(sourcePath);
	}
	if (element.isFile()) {
		return await processFile(sourcePath);
	}
};

export const toEsm = async (sourceDirectory: string) => {
	await processElement(sourceDirectory);
};
