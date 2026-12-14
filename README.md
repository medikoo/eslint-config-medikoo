# eslint-config-medikoo

## [ESLint](https://eslint.org/docs/latest/extend/shareable-configs) shareable flat config used in my projects

Derives from `@eslint/js` `configs.all`.

### Installation

```sh
npm install --save-dev eslint eslint-config-medikoo
```

### Configuration

Create an `eslint.config.js` in your project root.

Following expresses configuration variant for environment agnostic ES2026+ projects:

```js
"use strict";

const medikooConfig = require("eslint-config-medikoo");

module.exports = [...medikooConfig];
```

Or using ESM (`eslint.config.mjs`) with `defineConfig`:

```js
import { defineConfig } from "eslint/config";
import medikooConfig from "eslint-config-medikoo";

export default defineConfig([medikooConfig]);
```

For more specific needs, use other config variants:

- `eslint-config-medikoo/es5` - environment agnostic ES5+ projects
- `eslint-config-medikoo/es3` - environment agnostic ES3+ projects
- `eslint-config-medikoo/node` - Node.js v26+ projects
- `eslint-config-medikoo/node/24` - Node.js v24+ projects
- `eslint-config-medikoo/node/22` - Node.js v22+ projects
- `eslint-config-medikoo/node/20` - Node.js v20+ projects
- `eslint-config-medikoo/node/18` - Node.js v18+ projects
- `eslint-config-medikoo/node/16` - Node.js v16+ projects
- `eslint-config-medikoo/node/14` - Node.js v14+ projects
- `eslint-config-medikoo/node/12` - Node.js v12+ projects
- `eslint-config-medikoo/node/10` - Node.js v10+ projects
- `eslint-config-medikoo/node/8` - Node.js v8+ projects
- `eslint-config-medikoo/node/6` - Node.js v6+ projects
- `eslint-config-medikoo/node/es5` - Node.js ES5+ projects

> Note: In ESLint v10, `/* eslint-env */` comments are reported as errors (use `languageOptions.globals` instead). When using `es5` or `es3` variants with modern syntax in `eslint.config.js`, add a file-scoped override for the config file itself: `{ files: ["eslint.config.js"], languageOptions: { ecmaVersion: "latest" } }`.
