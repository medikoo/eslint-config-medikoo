// Node.js v18+

"use strict";

const globals = require("globals");
const baseConfig = require("../index");

module.exports = [
	...baseConfig, { name: "medikoo/node", languageOptions: { globals: globals.node } },
];
