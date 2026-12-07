import { base } from "@spudly/eslint-config";

// This site is plain HTML with one small browser script, so only
// the shared base set is composed: it covers the JavaScript the
// repo carries now (index.js, tooling scripts, this config) and
// any added later, with no app framework or TypeScript surface to
// scope extra sets to. The index.js scope adds the browser globals
// that script runs with. The tools scope adds the Node globals the
// command-line tooling scripts run with, and lets them report to
// the console.
export default [
  { ignores: ["**/node_modules/**"] },
  ...base,
  {
    files: ["index.js"],
    languageOptions: { globals: { document: "readonly", setInterval: "readonly" } },
  },
  {
    files: ["tools/**/*.mjs"],
    languageOptions: { globals: { console: "readonly" } },
    rules: { "no-console": "off" },
  },
];
