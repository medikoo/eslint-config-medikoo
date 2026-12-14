// Node.js v18+

"use strict";

const node20Config = require("./20");

module.exports = [
	...node20Config,
	{
		name: "medikoo/node/18",
		languageOptions: {
			ecmaVersion: 2023,
			globals: {
				Crypto: "off",
				CryptoKey: "off",
				CustomEvent: "off",
				File: "off",
				Performance: "off",
				PerformanceEntry: "off",
				PerformanceMark: "off",
				PerformanceMeasure: "off",
				PerformanceObserver: "off",
				PerformanceObserverEntryList: "off",
				PerformanceResourceTiming: "off",
				SubtleCrypto: "off",
				crypto: "off",
			},
		},
	},
];
