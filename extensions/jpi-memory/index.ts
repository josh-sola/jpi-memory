import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

import { createMemoryExtension } from "./extension.ts";

export default function jpiMemory(pi: ExtensionAPI) {
  const extension = createMemoryExtension();

  pi.on("session_start", extension.onSessionStart);
  pi.on("before_agent_start", extension.onBeforeAgentStart);
  pi.registerCommand("jpi-memory", {
    description: "Show the memory directory, index, and capacity status",
    handler: extension.onCommand,
  });
}
