// Node.js v20+

"use strict";

const node22Config = require("./22");

module.exports = [
	...node22Config,
	{
		name: "medikoo/node/20",
		languageOptions: {
			globals: { Iterator: "off", Navigator: "off", WebSocket: "off", navigator: "off" },
		},
	},
];
