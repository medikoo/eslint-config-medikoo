// Node.js v10+

"use strict";

const node12Config = require("./12");

module.exports = [
	...node12Config,
	{
		name: "medikoo/node/10",
		languageOptions: {
			globals: { TextDecoder: "off", TextEncoder: "off", queueMicrotask: "off" },
		},
	},
];
