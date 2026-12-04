# Typescript CommonJS and ESM Builder for Node.js

![GitHub license](https://img.shields.io/github/license/fgiova/cjs-esm-ts-builder.svg)
[![NPM version](https://img.shields.io/npm/v/@fgiova/cjs-esm-ts-builder.svg?style=flat)](https://www.npmjs.com/package/@fgiova/cjs-esm-ts-builder)
![CI workflow](https://github.com/fgiova/cjs-esm-ts-builder/actions/workflows/node.js.yml/badge.svg)
[![TypeScript](https://img.shields.io/badge/%3C%2F%3E-TypeScript-%230074c1.svg)](http://www.typescriptlang.org/)


## Description
This module is a Typescript CommonJS and ESM Builder for Node.js. 
It provides a simple way to build your Typescript projects as CommonJS and ESM modules. 
It uses `tsc` and default tsconfig.json to build the project then rewrote import and export of esm files adding .mjs extension and indexes.

## Install
```bash
npm i @fgiova/cjs-esm-ts-builder
```
## CLI usage
```bash
npx @fgiova/cjs-esm-ts-builder
```
or
```bash
npm install --save-dev @fgiova/cjs-esm-ts-builder
esmBuilder
```
### Cli options
- `--target`: The target version of ECMAScript to compile to. Default is `es2020`.
- `--esmFolder`: The folder where the ESM files will be generated. Default is `esm`.
- `--cjsFolder`: The folder where the CommonJS files will be generated. Default is `cjs`.
- `--buildFolder`: The folder where the build files will be generated. Default is `dist`.
- `--help`: Show help message.



## Programmatic usage
```js
const { build } = require("@fgiova/cjs-esm-ts-builder");

const options = {
    target: "es2020",
    esmFolder: "esm",
    cjsFolder: "cjs",
    buildFolder: "dist"
};

build(options)
    .then(() => {
        console.log("Build completed");
    })
    .catch((err) => {
        console.error(err);
    });
```

## Configure package.json
```json
{
    ...
    "main": "./dist/cjs/index.js",
    "types": "./dist/cjs/index.d.ts",
    "module": "./dist/esm/index.mjs",
    "exports": {
        ".": {
            "import": {
                "types": "./dist/esm/index.d.mts",
                "default": "./dist/esm/index.mjs"
            },
            "require": {
                "types": "./dist/cjs/index.d.ts",
                "default": "./dist/cjs/index.js"
            }
        }
    },
    "files": [
        "dist"
    ],
    ...
}
```

## Options
- `target`: The target version of ECMAScript to compile to. Default is `es2020`.
- `esmFolder`: The folder where the ESM files will be generated. Default is `esm`.
- `cjsFolder`: The folder where the CommonJS files will be generated. Default is `cjs`.
- `buildFolder`: The folder where the build files will be generated. Default is `dist`.


## Requirements
- Node.js >= 24
- TypeScript >= 7 (use 1.x for TypeScript 5)
- Works only on *nix systems (Linux, MacOS, etc.)

## Configure tsconfig.json
The builder runs `tsc` twice, overriding these options from the command line:
- CJS: `--module commonjs --moduleResolution bundler --verbatimModuleSyntax false` (dynamic `import()` becomes `require()`, as in 1.x), then rewrites relative `.ts`/`.mts`/`.cts` imports in the declaration files to `.js`/`.mjs`/`.cjs`
- ESM: `--module esnext --moduleResolution bundler`, then rewrites relative imports to `.mjs`

Both builds use `bundler`: TypeScript 7 removed `node10`, and with `nodenext` the output format follows the package.json `type`, so one package cannot emit both CJS and ESM. `bundler` only affects type checking during the build, not the emitted code.

```json
{
    "extends": "@tsconfig/node24/tsconfig.json",
    "compilerOptions": {
        "outDir": "dist",
        "rootDir": "src",
        "declaration": true,
        "module": "esnext",
        "moduleResolution": "bundler",
        "allowImportingTsExtensions": true,
        "rewriteRelativeImportExtensions": true,
        "erasableSyntaxOnly": true,
        "verbatimModuleSyntax": true
    },
    "include": ["src/**/*"]
}
```
- Set `module: esnext` and `moduleResolution: bundler`, as the ESM build: with the `nodenext` of `@tsconfig/node22`/`@tsconfig/node24` and `verbatimModuleSyntax`, a package without `"type": "module"` fails type checking with TS1295.
- Do not set `"type": "module"` in package.json: the CJS output uses `.js` files.
- `verbatimModuleSyntax` is supported: the builder turns it off only for the CJS build, where it would forbid converting `import`/`export` to `require` (TS1295).
- Relative imports may use the `.ts` extension (`import { a } from "./a.ts"`). Imports without extension still work.

## Migrating from 1.x
- Upgrade to `typescript@7` and Node.js 24.
- In tsconfig, set `module`/`moduleResolution` as above and remove options TypeScript 7 dropped (`baseUrl`, `moduleResolution: node`/`node10`, `esModuleInterop: false`).
- Type resolution now follows package.json `exports`: `@ts-expect-error` added for ESM-only packages such as `p-map` may become unused (TS2578), remove them.

## License
Licensed under [MIT](./LICENSE).