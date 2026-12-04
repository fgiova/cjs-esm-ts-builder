## [2.0.1](https://github.com/fgiova/cjs-esm-ts-builder/compare/2.0.0...2.0.1) (2026-12-04)


### Bug Fixes

* rewrite relative .ts specifiers in CJS declarations ([7b325a0](https://github.com/fgiova/cjs-esm-ts-builder/commit/7b325a053e4ee646a0084a8074ba57a938d188f2))

# [2.0.0](https://github.com/fgiova/cjs-esm-ts-builder/compare/1.2.0...2.0.0) (2026-12-04)


* feat!: support TypeScript 7 and Node.js 24 ([896a2cd](https://github.com/fgiova/cjs-esm-ts-builder/commit/896a2cd13cddd8f3930ec0617c1d7980b8d2bb72))


### BREAKING CHANGES

* requires typescript >= 7 and Node.js >= 24. Consumers
should set module esnext and moduleResolution bundler in tsconfig; with
nodenext and verbatimModuleSyntax, type checking fails with TS1295.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

# [1.2.0](https://github.com/fgiova/cjs-esm-ts-builder/compare/1.1.1...1.2.0) (2025-04-08)


### Bug Fixes

* Fix package.json and documentation ([6116fd0](https://github.com/fgiova/cjs-esm-ts-builder/commit/6116fd08d355d828b01760342e298481085fa3a9))


### Features

* Copy type only files (*.d.ts) into build folders ([7b59cdb](https://github.com/fgiova/cjs-esm-ts-builder/commit/7b59cdb98e2789e58078a744666a3e8d1dc45076))

## [1.1.1](https://github.com/fgiova/cjs-esm-ts-builder/compare/1.1.0...1.1.1) (2025-03-21)


### Bug Fixes

* Fix regex for replace ([c3c9970](https://github.com/fgiova/cjs-esm-ts-builder/commit/c3c99700e41c2dd3d4c3539317e504ffa8de95c7))

# [1.1.0](https://github.com/fgiova/cjs-esm-ts-builder/compare/1.0.0...1.1.0) (2025-03-21)


### Features

* Add transform per __dirname and __filename ([976c34a](https://github.com/fgiova/cjs-esm-ts-builder/commit/976c34ae5df966dc89e3d68c984c8f152c70269a))

# 1.0.0 (2025-03-21)


### Features

* First release ([ea1968a](https://github.com/fgiova/cjs-esm-ts-builder/commit/ea1968aebc2270af956b8504e4b38457f0653b09))
