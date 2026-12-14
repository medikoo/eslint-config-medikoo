// Node.js v14+

"use strict";

const node16Config = require("./16");

module.exports = [
	...node16Config,
	{
		name: "medikoo/node/14",
		languageOptions: {
			ecmaVersion: 2020,
			globals: {
				AbortController: "off",
				AbortSignal: "off",
				Event: "off",
				EventTarget: "off",
				MessageChannel: "off",
				MessageEvent: "off",
				MessagePort: "off",
				atob: "off",
				btoa: "off",
				performance: "off",
			},
		},
		rules: {
			"logical-assignment-operators": "off",
			"prefer-object-has-own": "off",
			"preserve-caught-error": "off",
		},
	},
];
