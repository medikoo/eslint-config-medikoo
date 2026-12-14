"use strict";

const es5Config = require("./es5");

module.exports = [
	...es5Config,
	{
		name: "medikoo/es3",
		languageOptions: { ecmaVersion: 3 },
		rules: {
			"dot-notation": ["error", { allowKeywords: false }],
			"no-unused-expressions": ["error", { ignoreDirectives: true }],
			"no-void": "off",
		},
	},
];
