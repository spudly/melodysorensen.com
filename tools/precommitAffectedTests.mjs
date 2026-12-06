import { execFileSync } from "node:child_process";

import { findAffectedTests } from "@spudly/tooling";

function git(args) {
  return execFileSync("git", args, { encoding: "utf8" }).split("\n").filter(Boolean);
}

// Discovery is colocated (a changed file maps to its same-base-name
// test companions), and this repo carries no test runner yet, so the
// runner's whole job is to report what a future runner would run.
const stagedFiles = git(["diff", "--cached", "--name-only"]);
const existingFiles = git(["ls-files"]);
const affectedTests = findAffectedTests(stagedFiles, existingFiles);

if (affectedTests.length === 0) {
  console.log("No affected tests for the staged changes.");
} else {
  console.log(`Affected tests:\n${affectedTests.join("\n")}`);
}
