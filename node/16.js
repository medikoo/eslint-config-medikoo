// Node.js v16+

"use strict";

const node18Config = require("./18");

module.exports = [
	...node18Config,
	{
		name: "medikoo/node/16",
		languageOptions: {
			ecmaVersion: 2022,
			globals: {
				Blob: "off",
				BroadcastChannel: "off",
				ByteLengthQueuingStrategy: "off",
				CompressionStream: "off",
				CountQueuingStrategy: "off",
				DOMException: "off",
				DecompressionStream: "off",
				FormData: "off",
				Headers: "off",
				ReadableByteStreamController: "off",
				ReadableStream: "off",
				ReadableStreamBYOBReader: "off",
				ReadableStreamBYOBRequest: "off",
				ReadableStreamDefaultController: "off",
				ReadableStreamDefaultReader: "off",
				Request: "off",
				Response: "off",
				TextDecoderStream: "off",
				TextEncoderStream: "off",
				TransformStream: "off",
				TransformStreamDefaultController: "off",
				WritableStream: "off",
				WritableStreamDefaultController: "off",
				WritableStreamDefaultWriter: "off",
				fetch: "off",
				structuredClone: "off",
			},
		},
	},
];
