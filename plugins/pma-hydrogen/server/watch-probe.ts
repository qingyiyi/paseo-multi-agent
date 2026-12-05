import { constants } from "node:fs";
import { open, readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { watchTaskId } from "../shared/watch";

export const receiptPath = z.string().trim().max(400).refine((value) =>
  value.endsWith(".json") && !value.includes("\0") && !path.isAbsolute(value) && !value.split("/").includes(".."),
  "请填写工作区内的相对 JSON 回执路径。",
);

const receipt = z.object({
  taskId: watchTaskId,
  state: z.enum(["queued", "running", "completed", "failed", "cancelled"]),
  progress: z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER).optional(),
  detail: z.string().trim().max(400).optional(),
  localProcess: z.object({ pid: z.number().int().positive().max(4_194_304), startTicks: z.string().regex(/^\d{1,20}$/) }).optional(),
}).refine(({ state, progress }) => state !== "running" || progress !== undefined);

type Receipt = z.output<typeof receipt>;
export type Observation =
  | (Omit<Receipt, "localProcess" | "taskId"> & { modifiedAt: number })
  | { state: "unknown"; detail: string };

const maxReceiptBytes = 4096;

export async function observe(cwd: string, file: string, taskId: string): Promise<Observation> {
  try {
    const root = await realpath(cwd);
    const resolved = await realpath(path.resolve(root, receiptPath.parse(file)));
    const relative = path.relative(root, resolved);
    if (!relative || relative === ".." || relative.startsWith(".." + path.sep) || path.isAbsolute(relative)) {
      return { state: "unknown", detail: "回执路径超出主会话工作区。" };
    }

    const source = await open(resolved, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    const { parsed, modifiedAt } = await (async () => {
      try {
        const info = await source.stat();
        if (!info.isFile() || info.size > maxReceiptBytes) throw new Error("Invalid receipt size");
        const buffer = Buffer.alloc(maxReceiptBytes + 1);
        const { bytesRead } = await source.read(buffer, 0, buffer.length, 0);
        if (bytesRead > maxReceiptBytes) throw new Error("Invalid receipt size");
        return { parsed: receipt.parse(JSON.parse(buffer.toString("utf8", 0, bytesRead))), modifiedAt: info.mtimeMs };
      } finally {
        await source.close();
      }
    })();
    if (parsed.taskId !== taskId) return { state: "unknown", detail: "回执的任务号与登记不符。" };

    const { localProcess, state, progress, detail } = parsed;
    if (state === "running" && localProcess && process.platform === "linux") {
      const proc = await readFile(`/proc/${localProcess.pid}/stat`, "utf8").catch((error: NodeJS.ErrnoException) => {
        if (error.code === "ENOENT" || error.code === "ESRCH") return null;
        throw error;
      });
      const fields = proc?.slice(proc.lastIndexOf(")") + 2).split(" ");
      if (!fields || fields[19] !== localProcess.startTicks || ["Z", "X"].includes(fields[0])) {
        return { state: "failed", modifiedAt, progress, detail: "回执绑定的本机进程已退出或 PID 已被复用。" };
      }
    }
    return { state, progress, detail, modifiedAt };
  } catch {
    return { state: "unknown", detail: "暂时无法读取或验证作业回执。" };
  }
}
