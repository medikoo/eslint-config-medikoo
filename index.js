"use strict";

const js = require("@eslint/js");

module.exports = [
	js.configs.all,
	{
		name: "medikoo/base",
		languageOptions: {
			ecmaVersion: 2026,
			globals: {
				// Do not accept accessing Object.prototype properties as globals
				hasOwnProperty: "off",
				isPrototypeOf: "off",
				propertyIsEnumerable: "off",
				toLocaleString: "off",
				toSource: "off",
				valueOf: "off",
			},
		},
		rules: {
			"accessor-pairs": "off",
			"capitalized-comments": "off",
			"class-methods-use-this": "off",
			"complexity": "off", // Reports a perfectly valid scenarios
			"consistent-this": "off",
			"curly": ["error", "multi-line"],
			"func-name-matching": "off",
			"func-names": ["error", "never"],
			"guard-for-in": "off",
			"id-length": ["error", { exceptions: ["_", "a", "d", "e", "i", "j", "k", "t", "T"] }],
			"init-declarations": "off",
			"max-lines": ["error", { max: 185 }],
			"max-lines-per-function": "off",
			"max-params": "off",
			"max-statements": "off",
			"no-continue": "off",
			"no-control-regex": "off",
			"no-empty": ["error", { allowEmptyCatch: true }],
			"no-inline-comments": "off",
			"no-invalid-this": "off",
			"no-labels": "off",
			"no-magic-numbers": "off",
			"no-multi-assign": "off",
			"no-param-reassign": "off",
			"no-plusplus": "off",
			"no-return-assign": "off",
			// "global" is implied by commonjs sourceType, and that's not right
			// (not all CJS envs implement global)
			"no-shadow": ["error", { builtinGlobals: true, allow: ["global"] }],
			"no-ternary": "off",
			"no-undef": ["error", { typeof: false }],
			"no-undefined": "off",
			"no-underscore-dangle": "off",
			"no-unused-vars": [
				"error",
				{ argsIgnorePattern: "[iI]gnored", caughtErrorsIgnorePattern: "[iI]gnored" },
			],
			"no-warning-comments": ["error", { terms: ["fixme", "xxx"], location: "start" }],
			"one-var": "off",
			"require-atomic-updates": "off",
			// Async Function may return promise and async guarantees it'll return a promise in case of
			// eventual initialization programming error.
			"require-await": "off",
			"sort-keys": "off",
			"sort-vars": "off",
			"vars-on-top": "off",
		},
	},
	{ name: "medikoo/commonjs", files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
	{ name: "medikoo/test", files: ["test/**"], rules: { "no-shadow": "off" } },
];
