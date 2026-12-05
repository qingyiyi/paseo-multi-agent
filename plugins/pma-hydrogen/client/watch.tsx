import type { PluginClientContext, PluginScreenProps, PluginTimelineItemProps } from "@getpaseo/plugin/client";
import { useRpc } from "@getpaseo/plugin/client";
import { useToast } from "@getpaseo/plugin/client/ui";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import type { z } from "zod";
import { watchControl, watchKind, watchList, watchPhase, watchReport } from "../shared/watch";

const phaseLabels: Record<z.output<typeof watchPhase>, string> = {
  watching: "巡查中",
  triage: "Sol 核查中",
  queued: "等待执行 Sol",
  repairing: "修复中",
  verifying: "复查中",
  attention: "待处理",
};
type WatchRows = z.output<typeof watchList.output>;
type Control = z.output<typeof watchControl.input>["action"];

export function WatchTasks({ agentId, theme, openAgent }: {
  agentId: string; theme: PluginScreenProps["theme"]; openAgent?: (id: string) => void;
}) {
  const list = useRpc(watchList);
  const control = useRpc(watchControl);
  const toast = useToast();
  const [rows, setRows] = useState<WatchRows>([]);
  const [revision, setRevision] = useState(0);
  const [busy, setBusy] = useState<string>();
  const [stale, setStale] = useState(false);
  const { foreground, foregroundMuted, border, surface1, accent, statusWarning } = theme.colors;
  useEffect(() => {
    let live = true;
    let loading = false;
    async function refresh() {
      if (!live || loading) return;
      loading = true;
      try {
        const latest = await list({ agentId });
        if (live) {
          setRows(latest);
          setStale(false);
        }
      } catch {
        if (live) setStale(true);
      } finally {
        loading = false;
      }
    }
    void refresh();
    const timer = setInterval(() => { void refresh(); }, 15_000);
    return () => { live = false; clearInterval(timer); };
  }, [agentId, list, revision]);

  async function change(taskId: string, action: Control) {
    setBusy(taskId);
    try {
      if (!await control({ agentId, taskId, action })) toast.error("巡查已结束。");
      setRevision((prior) => prior + 1);
    } catch {
      toast.error("无法更新巡查，请重试。");
    } finally {
      setBusy(undefined);
    }
  }

  if (!rows.length) return stale ? <Text style={{ color: foregroundMuted }}>暂时无法读取巡查状态。</Text> : null;
  return <View style={{ gap: 8 }}>
    <Text style={{ color: foreground, fontWeight: "700" }}>作业巡查</Text>
    {stale && <Text style={{ color: foregroundMuted }}>连接中断，显示最后同步的巡查状态。</Text>}
    {rows.map(({ taskId, phase, paused, nextAt, checkedAt, detail, permission, delegateId }) =>
      <View key={taskId} style={{ gap: 5, padding: 10, borderRadius: 8, borderWidth: 1, borderColor: border, backgroundColor: surface1 }}>
        <Text style={{ color: foreground, fontWeight: "600" }}>
          {taskId} · <Text style={{ color: permission || phase === "attention" ? statusWarning : foreground }}>
            {paused ? "已暂停" : permission ? "待授权" : phaseLabels[phase]}
          </Text>
        </Text>
        <Text style={{ color: foregroundMuted }}>
          {paused
            ? (checkedAt ? `上次检查 ${new Date(checkedAt).toLocaleTimeString()}` : "等待恢复")
            : `${phase === "watching" || phase === "verifying" ? "下次检查" : "下次状态核对"} ${new Date(nextAt).toLocaleTimeString()}`}
        </Text>
        {detail && <Text numberOfLines={3} style={{ color: foregroundMuted }}>{detail}</Text>}
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 14 }}>
          <Pressable accessibilityRole="button" disabled={busy !== undefined}
            onPress={() => { void change(taskId, paused ? "resume" : "pause"); }}>
            <Text style={{ color: accent }}>{paused ? "继续巡查" : "暂停巡查"}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" disabled={busy !== undefined}
            onPress={() => { void change(taskId, "stop"); }}>
            <Text style={{ color: accent }}>结束巡查</Text>
          </Pressable>
          {permission && openAgent && delegateId && <Pressable accessibilityRole="button" onPress={() => openAgent(delegateId)}>
            <Text style={{ color: accent }}>打开子会话授权</Text>
          </Pressable>}
        </View>
      </View>,
    )}
  </View>;
}

function WatchReport({ item, theme }: PluginTimelineItemProps<z.output<typeof watchReport>>) {
  const { foreground, foregroundMuted, surface1, border } = theme.colors;
  return <View style={{ gap: 5, padding: 12, borderRadius: 8, borderWidth: 1, borderColor: border, backgroundColor: surface1 }}>
    <Text style={{ color: foreground, fontWeight: "700" }}>{item.data.title} · {item.data.taskId}</Text>
    <Text selectable style={{ color: foregroundMuted }}>{item.data.detail}</Text>
  </View>;
}

export function registerWatchReport(client: PluginClientContext) {
  client.addTimelineRenderer({ kind: watchKind, version: 1, schema: watchReport, Component: WatchReport });
}
