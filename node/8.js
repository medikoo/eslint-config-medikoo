// Node.js v8+

"use strict";

const node10Config = require("./10");

module.exports = [
	...node10Config,
	{
		name: "medikoo/node/8",
		languageOptions: { ecmaVersion: 2018, globals: { URL: "off", URLSearchParams: "off" } },
		rules: {
			"no-unused-vars": ["error", { argsIgnorePattern: "[iI]gnored", caughtErrors: "none" }],
		},
	},
];
