// Node.js v12+

"use strict";

const node14Config = require("./14");

module.exports = [
	...node14Config,
	{
		name: "medikoo/node/12",
		languageOptions: { ecmaVersion: 2019 },
		rules: { "no-shadow-restricted-names": ["error", { reportGlobalThis: false }] },
	},
];
