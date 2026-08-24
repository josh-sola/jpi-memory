import { join } from "node:path";

import { getAgentDirectory } from "jpi-base";

// Matches Claude Code's ~/.claude/projects/-Users-... naming so a leading "/"
// becomes a leading "-" rather than being dropped.
export function projectSlug(cwd: string): string {
  return cwd.replace(/\//g, "-");
}

export function getMemoryDirectory(
  cwd: string,
  env: NodeJS.ProcessEnv = process.env,
  homeDirectory?: string,
): string {
  return join(getAgentDirectory(env, homeDirectory), "jpi", "memories", projectSlug(cwd));
}
