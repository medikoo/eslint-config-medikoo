// Node.js (also covering old versions)

"use strict";

const globals = require("globals");
const es5Config = require("../es5");

module.exports = [
	...es5Config, { name: "medikoo/node/es5", languageOptions: { globals: globals.node } },
];
