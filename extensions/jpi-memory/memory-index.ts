import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const INDEX_FILENAME = "MEMORY.md";

export type ReadTextFile = (path: string) => Promise<string>;

export type MemoryIndexResult = { missing: true } | { missing: false; content: string };

export type CapacityStatus = "ok" | "warn" | "over";

export const WARN_BYTES = 20 * 1024;
export const OVER_BYTES = 25 * 1024;

export function getMemoryIndexPath(memoryDir: string): string {
  return join(memoryDir, INDEX_FILENAME);
}

function isEnoent(error: unknown): boolean {
  return (
    Boolean(error) &&
    typeof error === "object" &&
    (error as NodeJS.ErrnoException).code === "ENOENT"
  );
}

export async function readMemoryIndex(
  memoryDir: string,
  readTextFile: ReadTextFile = (path) => readFile(path, "utf8"),
): Promise<MemoryIndexResult> {
  try {
    const content = await readTextFile(getMemoryIndexPath(memoryDir));
    return { missing: false, content };
  } catch (error) {
    if (isEnoent(error)) return { missing: true };
    throw error;
  }
}

export function entryCount(content: string): number {
  return content.split("\n").filter((line) => line.startsWith("- [")).length;
}

export function capacityStatus(byteSize: number): CapacityStatus {
  if (byteSize > OVER_BYTES) return "over";
  if (byteSize > WARN_BYTES) return "warn";
  return "ok";
}
