import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const runGit = (args: string[]) => {
  try {
    return execFileSync("git", args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "";
  }
};

const readShallowBoundaryCommits = () => {
  const shallowFile = runGit(["rev-parse", "--git-path", "shallow"]);
  if (!(shallowFile && existsSync(shallowFile))) {
    return new Set<string>();
  }
  return new Set(readFileSync(shallowFile, "utf8").split("\n").filter(Boolean));
};

let shallowBoundaryCommits: Set<string> | undefined;

/**
 * Returns the date of the latest commit that touched any of the given paths.
 *
 * Shallow clones (Vercel clones the last 10 commits) report the oldest
 * fetched commit as having added every file, which would make untouched
 * pages look freshly modified. Those dates are discarded, so a page gets
 * no lastModified rather than a wrong one.
 */
export const getLastModified = (paths: string[]): Date | undefined => {
  if (paths.length === 0) {
    return;
  }

  const output = runGit(["log", "-1", "--format=%H %cI", "--", ...paths]);
  const [commit, committedAt] = output.split(" ");
  if (!(commit && committedAt)) {
    return;
  }

  shallowBoundaryCommits ??= readShallowBoundaryCommits();
  if (shallowBoundaryCommits.has(commit)) {
    return;
  }

  return new Date(committedAt);
};
