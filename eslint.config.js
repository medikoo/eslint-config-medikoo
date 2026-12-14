"use strict";

const { join } = require("path");
const { includeIgnoreFile } = require("eslint/config");
const nodeConfig = require("./node");

module.exports = [includeIgnoreFile(join(__dirname, ".gitignore")), ...nodeConfig];
