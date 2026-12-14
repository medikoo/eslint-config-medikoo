// Node.js v6+

"use strict";

const node8Config = require("./8");

module.exports = [
	...node8Config,
	{
		name: "medikoo/node/6",
		languageOptions: { ecmaVersion: 2015, globals: { WebAssembly: "off" } },
		rules: {
			"prefer-exponentiation-operator": "off",
			"prefer-named-capture-group": "off",
			"prefer-object-spread": "off",
		},
	},
];
