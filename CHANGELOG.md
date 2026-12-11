# Changelog

## [1.1.2](https://github.com/71zone/ladilala/compare/v1.1.1...v1.1.2) (2026-12-11)


### Bug fixes

* apply settings delay and concurrency as run dialog defaults ([6dbaf18](https://github.com/71zone/ladilala/commit/6dbaf18bab3d78facffc0475f85afe2020063e8f))
* default new run source to the macro linked source ([3647fd5](https://github.com/71zone/ladilala/commit/3647fd56859b5fab9ad905ce4ecb28ba8508d738))
* disable unfinished google sheets tab, mark sắp có ([96ab362](https://github.com/71zone/ladilala/commit/96ab3622790004055e405265a78afc5561e2c1e8))
* drop unsupported chrome flag and reuse launch tab ([cd193da](https://github.com/71zone/ladilala/commit/cd193da18b37fa67666f36dc99db5ddb95fb35f0))
* explain file:// start page is unsupported (rejection is by design) ([1808332](https://github.com/71zone/ladilala/commit/1808332c687f644b4f6bd1abcab948802c011e97))
* fall back to the default update feed when the saved feed is empty ([d98e637](https://github.com/71zone/ladilala/commit/d98e6371dd6f605334cbcc49643be051690508a8))
* reload run ledger at once when all rows are settled ([59270e9](https://github.com/71zone/ladilala/commit/59270e9a86576422a9fd86871b1ec0edd958f003))
* show total profile count in sidebar badge ([0ab7bd3](https://github.com/71zone/ladilala/commit/0ab7bd3c909132814992675778884ebce10a2e07))

## [1.1.1](https://github.com/71zone/ladilala/compare/v1.1.0...v1.1.1) (2026-11-19)


### Bug fixes

* **ui:** do not crash the profile list on an untested proxy ([0c2322f](https://github.com/71zone/ladilala/commit/0c2322fea46e38734a4aecbbb781759b9cc0f2c1))
* **ui:** show a warning for a proxy that is not tested yet ([31da04d](https://github.com/71zone/ladilala/commit/31da04dc9fe22c08f1973061dc5b1e61955e7b28))

## [1.1.0](https://github.com/71zone/ladilala/compare/v1.0.1...v1.1.0) (2026-11-17)


### Features

* **app:** add Wails shell, services, installer and updater ([2cea327](https://github.com/71zone/ladilala/commit/2cea3275f84da58c7332f161c49a7b990228bbb6))
* **core:** add data providers, store, run engine, recorder, player and driver files ([e0cfadc](https://github.com/71zone/ladilala/commit/e0cfadc3551503b660587bab61e9ec9186dc1b44))
* **core:** add macro schema, profiles, proxy relay, browser driver and injector ([999b371](https://github.com/71zone/ladilala/commit/999b371c12bcc9bc0d97fcde8f473907f1cd8f92))
* **engine:** add fingerprint-chromium 148 as a downloadable engine ([d64090d](https://github.com/71zone/ladilala/commit/d64090dd9e8991a5f3e80a3219fdd4606491fcbc))
* **ui:** add Vue interface with Vietnamese default and English ([da7bd17](https://github.com/71zone/ladilala/commit/da7bd1790f5264893cf53e8bd4babb8d96add365))


### Bug fixes

* **recorder:** style the overlay with adoptedStyleSheets so page CSP cannot strip it ([533509f](https://github.com/71zone/ladilala/commit/533509f1e820bb668cb439a8b7e8e9ec69099475))
