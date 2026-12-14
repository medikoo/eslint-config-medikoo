// Node.js v24+

"use strict";

const nodeConfig = require("./index");

module.exports = [
	...nodeConfig,
	{
		name: "medikoo/node/24",
		languageOptions: {
			globals: {
				ErrorEvent: "off",
				QuotaExceededError: "off",
				Storage: "off",
				Temporal: "off",
				localStorage: "off",
				sessionStorage: "off",
			},
		},
	},
];
