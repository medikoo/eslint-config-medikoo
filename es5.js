"use strict";

const baseConfig = require("./index");

module.exports = [
	...baseConfig,
	{
		name: "medikoo/es5",
		languageOptions: { ecmaVersion: 5 },
		rules: {
			// Turned off, to allow block scope usage (as with let & const)
			// While such approach can be error-prone, ability to use same approach as with
			// let & const is valued higher
			"block-scoped-var": "off",
			"logical-assignment-operators": "off",
			"no-shadow-restricted-names": ["error", { reportGlobalThis: false }],
			"no-template-curly-in-string": "off",
			"no-unused-vars": ["error", { argsIgnorePattern: "[iI]gnored", caughtErrors: "none" }],
			"no-var": "off",
			"object-shorthand": "off",
			"prefer-arrow-callback": "off",
			"prefer-destructuring": "off",
			"prefer-exponentiation-operator": "off",
			"prefer-named-capture-group": "off",
			"prefer-numeric-literals": "off",
			"prefer-object-has-own": "off",
			"prefer-object-spread": "off",
			"prefer-rest-params": "off",
			"prefer-spread": "off",
			"prefer-template": "off",
			"preserve-caught-error": "off",
			"require-unicode-regexp": "off",
		},
	},
];
