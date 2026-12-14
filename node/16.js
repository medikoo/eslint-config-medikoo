// Node.js v16+

"use strict";

const { join } = require("path");

module.exports = { extends: join(__dirname, "./index.js"), globals: { fetch: "off" } };
