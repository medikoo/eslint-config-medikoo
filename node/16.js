// Node.js v16+

"use strict";

const nodeConfig = require("./index");

module.exports = [
	...nodeConfig, { name: "medikoo/node/16", languageOptions: { globals: { fetch: "off" } } },
];
