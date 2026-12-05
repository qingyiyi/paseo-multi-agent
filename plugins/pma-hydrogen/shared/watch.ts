import { defineRpc } from "@getpaseo/plugin";
import { z } from "zod";
import { idSchema } from "./hydrogen";

export const watchKey = "pma-hydrogen.watch";
export const scoutKey = "pma-hydrogen.watch-root";
export const watchKind = "pma-watch-report";
export const watchTaskId = z.string().trim().regex(/^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/);
export const watchPhase = z.enum(["watching", "triage", "queued", "repairing", "verifying", "attention"]);

const watchRow = z.object({
  taskId: watchTaskId,
  phase: watchPhase,
  paused: z.boolean(),
  nextAt: z.number(),
  checkedAt: z.number().optional(),
  detail: z.string().optional(),
  permission: z.boolean().optional(),
  delegateId: idSchema.optional(),
});

export const watchList = defineRpc({
  name: "watch.list",
  input: z.object({ agentId: idSchema }),
  output: z.array(watchRow),
});

export const watchControl = defineRpc({
  name: "watch.control",
  input: z.object({ agentId: idSchema, taskId: watchTaskId, action: z.enum(["pause", "resume", "stop"]) }),
  output: z.boolean(),
});

export const watchReport = z.object({
  taskId: watchTaskId,
  title: z.string(),
  detail: z.string(),
});
