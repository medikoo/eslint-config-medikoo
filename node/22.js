// Node.js v22+

"use strict";

const node24Config = require("./24");

module.exports = [
	...node24Config,
	{
		name: "medikoo/node/22",
		languageOptions: {
			ecmaVersion: 2024,
			globals: { CloseEvent: "off", Iterator: "readonly", URLPattern: "off" },
		},
	},
];
