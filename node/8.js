// Node.js v8+

"use strict";

const node12Config = require("./12");

module.exports = [
	...node12Config,
	{
		name: "medikoo/node/8",
		languageOptions: {
			ecmaVersion: 2018,
			globals: {
				TextDecoder: "off",
				TextEncoder: "off",
				URL: "off",
				URLSearchParams: "off",
				queueMicrotask: "off",
			},
		},
		rules: {
			"no-unused-vars": ["error", { argsIgnorePattern: "[iI]gnored", caughtErrors: "none" }],
		},
	},
];
