# Changelog

## [2.2.31](https://github.com/agilecustoms/publish-s3/compare/v2.2.30...v2.2.31) (2026-12-31)

### Build System

* enable noImplicitOverride and noFallthroughCasesInSwitch in tsconfig ([b083209](https://github.com/agilecustoms/publish-s3/commit/b083209f30f70866a7a0875a0da6b974fcd6a376))


## [2.2.30](https://github.com/agilecustoms/publish-s3/compare/v2.2.29...v2.2.30) (2026-12-26)

### Miscellaneous

* release@v7 instead of the beta channel ([4bcb65c](https://github.com/agilecustoms/publish-s3/commit/4bcb65cbddc850514aab7b0c296fadc3bf65d72d))


## [2.2.29](https://github.com/agilecustoms/publish-s3/compare/v2.2.28...v2.2.29) (2026-12-21)

### Build System

* lefthook.yml maps changed files to lint and test targets ([d32871a](https://github.com/agilecustoms/publish-s3/commit/d32871a98fc36b64b31c88e939a628814f677c1b))
* lint target renamed to lint-app [skip ci] ([e7dddee](https://github.com/agilecustoms/publish-s3/commit/e7dddee6f57853391dd3fbf8d506d47b112ef9d2))


## [2.2.28](https://github.com/agilecustoms/publish-s3/compare/v2.2.27...v2.2.28) (2026-12-20)

### Build System

* **deps:** update dependencies ([9eea0a5](https://github.com/agilecustoms/publish-s3/commit/9eea0a54621c385a59ac2dcb0fb76a2a0659e6bb))


## [2.2.27](https://github.com/agilecustoms/publish-s3/compare/v2.2.26...v2.2.27) (2026-12-20)

### Miscellaneous

* list files with explicit encoding instead of a cast ([4ffed54](https://github.com/agilecustoms/publish-s3/commit/4ffed549ea170959721308de311c36375d242d24))


## [2.2.26](https://github.com/agilecustoms/publish-s3/compare/v2.2.25...v2.2.26) (2026-12-19)

### Miscellaneous

* release@beta to test release v7 ([ac46634](https://github.com/agilecustoms/publish-s3/commit/ac46634a1a753e372d07ca533c17f0594f43f2c5))


## [2.2.25](https://github.com/agilecustoms/publish-s3/compare/v2.2.24...v2.2.25) (2026-12-19)

### Build System

* release@v6 instead of the beta channel ([e64479f](https://github.com/agilecustoms/publish-s3/commit/e64479f696d44169b01867ade6690a76814848b5))


## [2.2.24](https://github.com/agilecustoms/publish-s3/compare/v2.2.23...v2.2.24) (2026-12-18)

### Build System

* .release.yml replaces .releaserc.json, release@beta ([1844277](https://github.com/agilecustoms/publish-s3/commit/184427759c15d421f283e69634d46262e37f3a45))
* drop the comment on contents: read [skip ci] ([c3d63e6](https://github.com/agilecustoms/publish-s3/commit/c3d63e6c6109880ce674bc7e66e440c23901d3d9))


## [2.2.23](https://github.com/agilecustoms/publish-s3/compare/v2.2.22...v2.2.23) (2026-12-17)

### Dependencies update

* alias createRequire in the esbuild banner, a dependency may import the same name ([481cf91](https://github.com/agilecustoms/publish-s3/commit/481cf91cb6838994fe69439d151e7aa153d1b190))


## [2.2.22](https://github.com/agilecustoms/publish-s3/compare/v2.2.21...v2.2.22) (2026-12-17)

### Dependencies update

* Node version in .node-version, workflow reads it via node-version-file ([eae8a0e](https://github.com/agilecustoms/publish-s3/commit/eae8a0ee5d14414a7958df3921b7672a13e29e7d))


## [2.2.21](https://github.com/agilecustoms/publish-s3/compare/v2.2.20...v2.2.21) (2026-12-16)

### Miscellaneous

* update dependencies ([2beddaf](https://github.com/agilecustoms/publish-s3/commit/2beddafa28f75cc2ba3492910d0aee4d346f6322))


## [2.2.20](https://github.com/agilecustoms/publish-s3/compare/v2.2.19...v2.2.20) (2026-12-16)

### Dependencies update

* LocalStack health check without grep -q in a pipe (shellcheck SC2337) ([8d8b8ca](https://github.com/agilecustoms/publish-s3/commit/8d8b8ca1fcf96ab5474ba40e977066e437dd3fb6))
* release with GitHub App instead of PAT GH_PUBLIC_RELEASES_TOKEN ([9776116](https://github.com/agilecustoms/publish-s3/commit/977611687493a27455d27ba81e8277679ce7167d))


## [2.2.19](https://github.com/agilecustoms/publish-s3/compare/v2.2.18...v2.2.19) (2026-12-16)

### Dependencies update

* distinct CI job summary titles per test kind ([8cd436c](https://github.com/agilecustoms/publish-s3/commit/8cd436c57e0c7be6d572e197b5ca2adb8eddd132))


## [2.2.18](https://github.com/agilecustoms/publish-s3/compare/v2.2.17...v2.2.18) (2026-12-15)

### Miscellaneous

* update dependencies ([01ddfa2](https://github.com/agilecustoms/publish-s3/commit/01ddfa24177e228e3385a6bb6c32c509732dac0d))


## [2.2.17](https://github.com/agilecustoms/publish-s3/compare/v2.2.16...v2.2.17) (2026-12-14)

### Dependencies update

* bundle with esbuild instead of ncc (faster build, ~13% smaller dist/index.js) ([939c6f8](https://github.com/agilecustoms/publish-s3/commit/939c6f88fd2ac7cd84be0ad192949a19d4ddc73c))


## [2.2.16](https://github.com/agilecustoms/publish-s3/compare/v2.2.15...v2.2.16) (2026-12-03)

### Bug Fixes

* dev-release does not delete old files, its role has no permission to ([8305b7b](https://github.com/agilecustoms/publish-s3/commit/8305b7b6a154b7140f67914bbc6a28e282089018))


## [2.2.15](https://github.com/agilecustoms/publish-s3/compare/v2.2.14...v2.2.15) (2026-12-03)

### Bug Fixes

* delete old files from all list pages, split versions by any whitespace, file name in error message ([cdc50c9](https://github.com/agilecustoms/publish-s3/commit/cdc50c909d53c7f14c18d88a5367fe0a19ab1351))


## [2.2.14](https://github.com/agilecustoms/publish-s3/compare/v2.2.13...v2.2.14) (2026-12-03)

### Documentation

* AGENTS.md sections in rule 003 order [skip ci] ([dc62635](https://github.com/agilecustoms/publish-s3/commit/dc626352ed495525a2888e365e7687335134d857))
* AGENTS.md with how changes reach users [skip ci] ([ffc77dd](https://github.com/agilecustoms/publish-s3/commit/ffc77dd1543f93df98565bc7488018544f2fcf40))

### Miscellaneous

* @types/mime-types is a dev dependency ([c8f5ae3](https://github.com/agilecustoms/publish-s3/commit/c8f5ae3548e830c87486993a23178a62694a7ea0))


## [2.2.13](https://github.com/agilecustoms/publish-s3/compare/v2.2.12...v2.2.13) (2026-11-27)

### Dependencies update

* ESLint max-len 120 ([f60244e](https://github.com/agilecustoms/publish-s3/commit/f60244e7ce98e99d478adbf873e3d6e9cefb3c6f))
* ESLint preserve-caught-error, rethrown error keeps the caught one as cause ([5a6356e](https://github.com/agilecustoms/publish-s3/commit/5a6356e3e28ee4b8db06c493affdeb0d552e7f4d))

### Miscellaneous

* action inputs keys in order description, required, default [skip ci] ([9c13c33](https://github.com/agilecustoms/publish-s3/commit/9c13c33e219706ff8cd123a4abc5d48727d6685a))


## [2.2.12](https://github.com/agilecustoms/publish-s3/compare/v2.2.11...v2.2.12) (2026-11-26)

### Documentation

* README follows repo-standards rule 002, fix dev-release input description ([7034c7a](https://github.com/agilecustoms/publish-s3/commit/7034c7a0caa63af125f6a72aac634765fae92d61))


## [2.2.11](https://github.com/agilecustoms/publish-s3/compare/v2.2.10...v2.2.11) (2026-11-19)

### Dependencies update

* .releaserc.json same as gha-release: build: releases a patch, 'Dependencies update' section ([46eb23f](https://github.com/agilecustoms/publish-s3/commit/46eb23f69be0edd68e19ffa5ac3d0891bf202e01))


## [2.2.10](https://github.com/agilecustoms/publish-s3/compare/v2.2.9...v2.2.10) (2026-11-19)

### Dependencies update

* lint runs type check (tsc --noEmit) after eslint ([825ac05](https://github.com/agilecustoms/publish-s3/commit/825ac05b4613bc434940a28bde202c68c9946d0a))


## [2.2.9](https://github.com/agilecustoms/publish-s3/compare/v2.2.8...v2.2.9) (2026-11-19)

### Dependencies update

* make targets lint, test-app, test-it, build, deps-*; unit tests apart from integration (LocalStack) ([0528304](https://github.com/agilecustoms/publish-s3/commit/052830455cbb20eb0a674e0d28f607fd98ea4f35))


## [2.2.8](https://github.com/agilecustoms/publish-s3/compare/v2.2.7...v2.2.8) (2026-11-15)

### Miscellaneous

* eslint 9 -> 10, eslint-plugin-import -> eslint-plugin-import-x (eslint-plugin-import doesn't support eslint 10) ([dc9e336](https://github.com/agilecustoms/publish-s3/commit/dc9e336731b27e291dce1454e95ab825403a33da))


## [2.2.7](https://github.com/agilecustoms/publish-s3/compare/v2.2.6...v2.2.7) (2026-11-15)

### Miscellaneous

* update deps, @stylistic/eslint-plugin 5 -> 6 (list-style rule off: several short items per line are fine) ([d3eb5a7](https://github.com/agilecustoms/publish-s3/commit/d3eb5a72413f948e5229203d1599646909fa26c9))

### Dependencies update

* git hooks in .githooks (core.hooksPath), drop x-install-git-hooks [skip ci] ([30fb23d](https://github.com/agilecustoms/publish-s3/commit/30fb23dc664d674c29c979ba04fe252b4daec872))
* mark Makefile targets not called by CI [skip ci] ([03e8ae5](https://github.com/agilecustoms/publish-s3/commit/03e8ae5165c976c351e2f9b3c13cd71842483f5e))
* sort action inputs alphabetically [skip ci] ([7b4c61d](https://github.com/agilecustoms/publish-s3/commit/7b4c61d33cd293bcbb28ecf68cedafefb5157212))


## [2.2.6](https://github.com/agilecustoms/publish-s3/compare/v2.2.5...v2.2.6) (2026-10-30)

### Miscellaneous

* add e2e Test job, runs built action (dist/) against S3 in LocalStack ([1fdbf53](https://github.com/agilecustoms/publish-s3/commit/1fdbf530f5d21eecd92d2834ca36190843fe6e7e))
* normalize package.json key order [skip ci] ([31b9880](https://github.com/agilecustoms/publish-s3/commit/31b9880a805ef9512c13b659ffd975d060292252))


## [2.2.5](https://github.com/agilecustoms/publish-s3/compare/v2.2.4...v2.2.5) (2026-10-12)

### Miscellaneous

* unify .gitignore sections [skip ci] ([cc7483f](https://github.com/agilecustoms/publish-s3/commit/cc7483f46abf4b6e6aee8c16bf0b0c4817fc4f83))
* use make targets in build pipeline ([6ec7144](https://github.com/agilecustoms/publish-s3/commit/6ec71445255aad9ac144470107806df48bab4165))


## [2.2.4](https://github.com/agilecustoms/publish-s3/compare/v2.2.3...v2.2.4) (2026-10-09)

### Miscellaneous

* update deps ([66181d6](https://github.com/agilecustoms/publish-s3/commit/66181d61d903839b2ea421e9b66f6c2b8b6e2d3f))


## [2.2.3](https://github.com/agilecustoms/publish-s3/compare/v2.2.2...v2.2.3) (2026-10-09)

### Miscellaneous

* update GitHub actions to latest versions ([2aa2261](https://github.com/agilecustoms/publish-s3/commit/2aa2261ba3248fbc2cc12d79917b27cb14ccad86))


## [2.2.2](https://github.com/agilecustoms/publish-s3/compare/v2.2.1...v2.2.2) (2026-06-24)

### Miscellaneous

* update deps ([2d06048](https://github.com/agilecustoms/publish-s3/commit/2d060485d04709c993590e117b8fd9eb703c6146))


## [2.2.1](https://github.com/agilecustoms/publish-s3/compare/v2.2.0...v2.2.1) (2026-05-28)

### Miscellaneous

* update deps (including security one) ([1e56d9a](https://github.com/agilecustoms/publish-s3/commit/1e56d9a6a1474d787b9cfb835f4372c8d633fd55))


## [2.2.0](https://github.com/agilecustoms/publish-s3/compare/v2.1.15...v2.2.0) (2026-05-14)

### Features

* ability to specify aws region ([cf6d3bd](https://github.com/agilecustoms/publish-s3/commit/cf6d3bd36664f75e3695c59b0cff1813accedc31))

### Miscellaneous

* update deps ([ae518ad](https://github.com/agilecustoms/publish-s3/commit/ae518adc89bd5f19fb42f8614d5f5de5e52e0341))


## [2.1.15](https://github.com/agilecustoms/publish-s3/compare/v2.1.14...v2.1.15) (2026-05-04)

### Miscellaneous

* update deps, do not use husky for pre-commit hooks ([1bfcca1](https://github.com/agilecustoms/publish-s3/commit/1bfcca182f3e9294bf4cd8783616935a273e80c5))


## [2.1.14](https://github.com/agilecustoms/publish-s3/compare/v2.1.13...v2.1.14) (2026-04-20)

### Miscellaneous

* update deps ([d680471](https://github.com/agilecustoms/publish-s3/commit/d680471b3a5892740f6a4396c63e48dac8a1afec))


## [2.1.13](https://github.com/agilecustoms/publish-s3/compare/v2.1.12...v2.1.13) (2026-04-02)

### Miscellaneous

* update to TypeScript 6 ([0dbe6de](https://github.com/agilecustoms/publish-s3/commit/0dbe6de928b694f7ca23728c1dd816591572c295))


## [2.1.12](https://github.com/agilecustoms/publish-s3/compare/v2.1.11...v2.1.12) (2026-03-25)

### Bug Fixes

* use LOCALSTACK_AUTH_TOKEN ([8ed3b4a](https://github.com/agilecustoms/publish-s3/commit/8ed3b4aa2239c5ca99de2529ea4b231ac614274b))

### Miscellaneous

* update deps ([a52820d](https://github.com/agilecustoms/publish-s3/commit/a52820d541dbbb618434bc2de86165307e8d627a))


## [2.1.11](https://github.com/agilecustoms/publish-s3/compare/v2.1.10...v2.1.11) (2026-03-17)

### Miscellaneous

* update deps ([f02381f](https://github.com/agilecustoms/publish-s3/commit/f02381f14db5b02e7a0671d7bb185795a05ca5f2))


## [2.1.10](https://github.com/agilecustoms/publish-s3/compare/v2.1.9...v2.1.10) (2026-03-15)

### Miscellaneous

* update deps ([9b2575e](https://github.com/agilecustoms/publish-s3/commit/9b2575e0f26bbc32e10617d3e2568d5ac7f509e5))


## [2.1.9](https://github.com/agilecustoms/publish-s3/compare/v2.1.8...v2.1.9) (2026-02-18)

### Miscellaneous

* update deps ([f7ef1e2](https://github.com/agilecustoms/publish-s3/commit/f7ef1e2a85a15b167d0994ba76288c2dae554de3))


## [2.1.8](https://github.com/agilecustoms/publish-s3/compare/v2.1.7...v2.1.8) (2026-02-01)

### Miscellaneous

* get rid of npm-extra-deps ([73722ed](https://github.com/agilecustoms/publish-s3/commit/73722ed2412ebc6bd495f1cd666ad4b8f8bb31ac))


## [2.1.7](https://github.com/agilecustoms/publish-s3/compare/v2.1.6...v2.1.7) (2026-01-31)

### Miscellaneous

* update deps ([5c65416](https://github.com/agilecustoms/publish-s3/commit/5c654166887a0e885595727f8f2ca77eaf777372))


## [2.1.6](https://github.com/agilecustoms/publish-s3/compare/v2.1.5...v2.1.6) (2026-01-20)

### Miscellaneous

* update deps ([08771df](https://github.com/agilecustoms/publish-s3/commit/08771dfb8fe6167f680405ca6fe225ac37f52541))


## [2.1.5](https://github.com/agilecustoms/publish-s3/compare/v2.1.4...v2.1.5) (2026-01-19)

### Miscellaneous

* use new GH actions ([1288bce](https://github.com/agilecustoms/publish-s3/commit/1288bce81b95e70ef8e101bd4ab62457d5109f49))

### Dependencies update

* use stable version of release action ([8dd1b43](https://github.com/agilecustoms/publish-s3/commit/8dd1b43c6523c0f685479961f486428cb0ac87f0))


## [2.1.4](https://github.com/agilecustoms/publish-s3/compare/v2.1.3...v2.1.4) (2026-01-13)

### Miscellaneous

* update deps ([dd3de74](https://github.com/agilecustoms/publish-s3/commit/dd3de742082fe565bf88e00430bf10fb95a26997))


## [2.1.3](https://github.com/agilecustoms/publish-s3/compare/v2.1.2...v2.1.3) (2026-01-10)

### Dependencies update

* **deps:** bump the all group with 3 updates ([#35](https://github.com/agilecustoms/publish-s3/issues/35)) ([bc4d8f3](https://github.com/agilecustoms/publish-s3/commit/bc4d8f3cc366582a59b93a5f58121c742d5919ca))


## [2.1.2](https://github.com/agilecustoms/publish-s3/compare/v2.1.1...v2.1.2) (2026-01-09)

### Miscellaneous

* update deps ([327cab8](https://github.com/agilecustoms/publish-s3/commit/327cab8693caa857743f9740c497ed7c523103e6))


## [2.1.1](https://github.com/agilecustoms/publish-s3/compare/v2.1.0...v2.1.1) (2025-12-31)

### Miscellaneous

* update deps ([20b03cc](https://github.com/agilecustoms/publish-s3/commit/20b03cc55f80d0fd5243bb03a1471898967bbaef))


## [2.1.0](https://github.com/agilecustoms/publish-s3/compare/v2.0.7...v2.1.0) (2025-12-15)

### Features

* update deps, including actions-core - which was updated to support Node 24 ([b4f0e38](https://github.com/agilecustoms/publish-s3/commit/b4f0e3860d35eadb9ac57e3f9bf6dda01d03a691))


## [2.0.7](https://github.com/agilecustoms/publish-s3/compare/v2.0.6...v2.0.7) (2025-12-08)

### Dependencies update

* **deps:** bump @aws-sdk/client-s3 in the all group ([#31](https://github.com/agilecustoms/publish-s3/issues/31)) ([258d8ba](https://github.com/agilecustoms/publish-s3/commit/258d8ba876f3d829c118cee2af400d90494339f0))


## [2.0.6](https://github.com/agilecustoms/publish-s3/compare/v2.0.5...v2.0.6) (2025-12-02)

### Dependencies update

* use ubuntu-slim and update deps ([7df2f9e](https://github.com/agilecustoms/publish-s3/commit/7df2f9ea5e96c472a55c20304f8f4bf119e21a4c))


## [2.0.5](https://github.com/agilecustoms/publish-s3/compare/v2.0.4...v2.0.5) (2025-11-09)

### Miscellaneous

* add release rule build ([0946c73](https://github.com/agilecustoms/publish-s3/commit/0946c737b94e6431b130332ba387704190850f4c))

### Dependencies update

* **deps:** bump the all group with 4 updates ([#29](https://github.com/agilecustoms/publish-s3/issues/29)) ([5161efb](https://github.com/agilecustoms/publish-s3/commit/5161efb6b0f5974fd46ce95a873835f72fe50a73))


## [2.0.4](https://github.com/agilecustoms/publish-s3/compare/v2.0.3...v2.0.4) (2025-11-04)

### Miscellaneous

* use upload-artifact@v5 ([4a8f346](https://github.com/agilecustoms/publish-s3/commit/4a8f346f0e4715d50f62d7a84772b626fb8142de))


## [2.0.3](https://github.com/agilecustoms/publish-s3/compare/v2.0.2...v2.0.3) (2025-11-04)

### Bug Fixes

* adopt integration tests to new vitest which runs tests in parallel by default ([09ada22](https://github.com/agilecustoms/publish-s3/commit/09ada2284b9dcd11ada698c4c0b9f714a2851e4a))

### Miscellaneous

* update deps ([0847849](https://github.com/agilecustoms/publish-s3/commit/084784914c923983a52c78b6e1329b29c977a54a))


## [2.0.2](https://github.com/agilecustoms/publish-s3/compare/v2.0.1...v2.0.2) (2025-09-27)

### Miscellaneous

* update deps, unify build workflow ([490ab92](https://github.com/agilecustoms/publish-s3/commit/490ab92934efc1219c19fcec3112564dff4e609e))


## [2.0.1](https://github.com/agilecustoms/publish-s3/compare/v2.0.0...v2.0.1) (2025-09-21)

### Miscellaneous

* use node24 types ([2774f88](https://github.com/agilecustoms/publish-s3/commit/2774f88573f069a9ce047b5572be040a18f33b81))


## [2.0.0](https://github.com/agilecustoms/publish-s3/compare/v1.0.2...v2.0.0) (2025-09-21)

### ⚠ BREAKING CHANGES

* upgrade to Node24

### Features

* upgrade to Node24 ([7b1844e](https://github.com/agilecustoms/publish-s3/commit/7b1844e2ccc25da6de379feee52bc95a515ba924))


## [1.0.2](https://github.com/agilecustoms/publish-s3/compare/v1.0.1...v1.0.2) (2025-09-20)

### Miscellaneous

* update deps, use new GH actions ([d61ba0e](https://github.com/agilecustoms/publish-s3/commit/d61ba0e9be91f645edc7f2461ed39397960b9bcd))


## [1.0.1](https://github.com/agilecustoms/publish-s3/compare/v1.0.0...v1.0.1) (2025-08-20)

### Bug Fixes

* Gracefully handle dev-release input ([#17](https://github.com/agilecustoms/publish-s3/issues/17)) ([c5330d9](https://github.com/agilecustoms/publish-s3/commit/c5330d9dc67bd1b31d15c256a3581faa5284aa76))


## [1.0.1-next.2](https://github.com/agilecustoms/publish-s3/compare/v1.0.1-next.1...v1.0.1-next.2) (2025-08-20)

### Miscellaneous

* restore minify ([7118339](https://github.com/agilecustoms/publish-s3/commit/7118339469ab87d6e481ec1dc10ce89b5e96f53d))


## [1.0.1-next.1](https://github.com/agilecustoms/publish-s3/compare/v1.0.0...v1.0.1-next.1) (2025-08-20)

### Bug Fixes

* get dev-release as string and compare to 'true' ([12cca40](https://github.com/agilecustoms/publish-s3/commit/12cca40debf4cc24e8beead073ce13dfe56e2639))

### Miscellaneous

* use token from release env ([2d426a4](https://github.com/agilecustoms/publish-s3/commit/2d426a42859a2c2d642df65a75680f16f917f18e))


## [1.0.0](https://github.com/agilecustoms/publish-s3/compare/v0.1.18...v1.0.0) (2025-08-12)

### ⚠ BREAKING CHANGES

* release v1.0.0 (update deps, name, keywords)

### Features

* release v1.0.0 (update deps, name, keywords) ([d056b56](https://github.com/agilecustoms/publish-s3/commit/d056b56de53616494da35b30bc979644ded9b3a8))


## [0.1.18](https://github.com/agilecustoms/publish-s3/compare/v0.1.17...v0.1.18) (2025-07-26)

### Bug Fixes

* add Inputs section and mark to inputs as not required ([9db1cc1](https://github.com/agilecustoms/publish-s3/commit/9db1cc16f531e2ab4f3f21d7ae44486742545d11))


## [0.1.17](https://github.com/agilecustoms/publish-s3/compare/v0.1.16...v0.1.17) (2025-07-26)

### Bug Fixes

* minor change to test re-build ([0a4d9b5](https://github.com/agilecustoms/publish-s3/commit/0a4d9b59269a40221e87145efd2c9f26c78d0ac0))


## [0.1.16](https://github.com/agilecustoms/publish-s3/compare/v0.1.15...v0.1.16) (2025-07-26)

### Bug Fixes

* rename agilecustoms/publish -> release ([1ea44f6](https://github.com/agilecustoms/publish-s3/commit/1ea44f6b89d8b70dfbab632e837b91c528dfee93))


## [0.1.15](https://github.com/agilecustoms/publish-s3/compare/v0.1.14...v0.1.15) (2025-07-25)

### Bug Fixes

* use new publish version ([b1b63db](https://github.com/agilecustoms/publish-s3/commit/b1b63dbdad55c7e1d513eff7cb8518edcc1d5889))


## [0.1.14](https://github.com/agilecustoms/publish-s3/compare/v0.1.13...v0.1.14) (2025-07-25)

### Bug Fixes

* additional fields in package.json ([74d2990](https://github.com/agilecustoms/publish-s3/commit/74d2990b192f204f97a4cc8766aafea77ea27f40))


## [0.1.13](https://github.com/agilecustoms/publish-s3/compare/v0.1.12...v0.1.13) (2025-07-25)

### Bug Fixes

* update documentation ([9cf92c1](https://github.com/agilecustoms/publish-s3/commit/9cf92c1202ce510e8fd3666fdab7560a0aec6eab))


## [0.1.12](https://github.com/agilecustoms/publish-s3/compare/v0.1.11...v0.1.12) (2025-07-20)

### Bug Fixes

* update deps ([6956e82](https://github.com/agilecustoms/publish-s3/commit/6956e82921907571386f45407a0aad137baee7a0))


### Reverts

* Revert "fix: try to omit changelog update" ([60a2439](https://github.com/agilecustoms/publish-s3/commit/60a24397c7b454a934baba4c963155fd189e6905))


## [0.1.10](https://github.com/agilecustoms/publish-s3/compare/v0.1.9...v0.1.10) (2025-07-20)

### Bug Fixes

* use readonly keyword to simplify code a bit ([e29d080](https://github.com/agilecustoms/publish-s3/commit/e29d0809a6e6c50b31d4c2e3a8204b1622b4b664))


## [0.1.9](https://github.com/agilecustoms/publish-s3/compare/v0.1.8...v0.1.9) (2025-07-19)

### Bug Fixes

* remove summary step, now it will be generated by publish action ([281bcd7](https://github.com/agilecustoms/publish-s3/commit/281bcd7bb36a557ede8b63842412a9c5f8ce6fb1))


## [0.1.8](https://github.com/agilecustoms/publish-s3/compare/v0.1.7...v0.1.8) (2025-07-19)

### Bug Fixes

* test summary generation ([8e6012e](https://github.com/agilecustoms/publish-s3/commit/8e6012e8bdbe45436b4a459848cb83eed969dc38))


## [0.1.7](https://github.com/agilecustoms/publish-s3/compare/v0.1.6...v0.1.7) (2025-07-19)

### Bug Fixes

* minor updates, test summary generation ([7447a12](https://github.com/agilecustoms/publish-s3/commit/7447a12d941896960888f04295cd297c0528b9c8))


## [0.1.6](https://github.com/agilecustoms/publish-s3/compare/v0.1.5...v0.1.6) (2025-07-16)

### Bug Fixes

* pre-commit behavior ([4d4d719](https://github.com/agilecustoms/publish-s3/commit/4d4d71962b7f284b0b3d6903e7c41ab9e70e016d))


## [0.1.5](https://github.com/agilecustoms/publish-s3/compare/v0.1.4...v0.1.5) (2025-07-16)

### Bug Fixes

* add pre-commit hooks ([fe4d4c7](https://github.com/agilecustoms/publish-s3/commit/fe4d4c71298b0e23b910ceb229c8329eda13c61e))