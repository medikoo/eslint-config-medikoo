// Node.js (also covering old versions)

"use strict";

const es5Config = require("../es5");

module.exports = [
	...es5Config,
	{
		name: "medikoo/node/es5",
		languageOptions: {
			globals: {
				Buffer: "readonly",
				__dirname: "readonly",
				__filename: "readonly",
				clearImmediate: "readonly",
				clearInterval: "readonly",
				clearTimeout: "readonly",
				console: "readonly",
				process: "readonly",
				setImmediate: "readonly",
				setInterval: "readonly",
				setTimeout: "readonly",
			},
		},
	},
];
