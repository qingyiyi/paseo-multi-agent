# 长任务巡查

用户明确委托巡查时，由原 Codex Sol 或 Antigravity Orchestrator（Neon）主会话调用 `pma_watch_start`。先确认确实启动了作业、已有负责这个作业的 Codex GPT-6.2 Sol 子会话，以及可持续读取的作业回执。传 `taskId`、`workerId`、主会话工作区内的相对 `receipt` 路径、`staleMinutes` 和精简的 `repairScope`。停滞阈值至少 30 分钟，按正常最慢阶段的长度留余量。修复范围沿用已获得的授权和项目限制。

优先复用现有作业状态文件。若格式不兼容，由原执行 Sol 从已有调度器、训练日志或验收程序维护兼容回执。远端任务通过已有的只读状态同步把回执更新到 Paseo 主机的工作区。确保作业在两次检查之间退出时，启动器或外部调度器也能写回最终状态。按任务号使用独立路径，原子替换 JSON，避免把上一个作业的结果当成当前结果。

```json
{"taskId":"T01","state":"running","progress":237,"detail":"训练 step 237"}
```

状态可用 `queued`、`running`、`completed`、`failed`、`cancelled`。`running` 需要有随实际工作推进而增加的整数 `progress`，例如步数或已验收分片数。达到任务约定的验收门槛后写 `completed`。可选 `detail` 最长 400 字符，只写可用于排查的简短事实。对 Linux 本机进程，回执可加 `"localProcess":{"pid":1234,"startTicks":"6789"}`，其中 `startTicks` 是 `/proc/<pid>/stat` 第 22 列的进程启动时钟值。远端进程用调度系统生成的状态和进度字段。

插件复用每个主会话中的一个巡查 Sol。首次异常才创建或唤醒，巡查 Sol 只读核查，确认有授权内的故障才提交 `repair-needed`。等原执行 Sol 空闲后，插件把对应事件交给它。执行 Sol 用 `pma_watch_report` 提交 `repaired` 或 `blocked`，沿用插件交接里的事件号。提交 `repaired` 后，插件从回执独立确认新进展或成功验收，再在主对话回显并恢复 30 分钟节奏。需要授权或超时时，主对话提前提示。

PMA 浮窗可查看下次检查、暂停、继续或结束巡查。停止巡查后，由原任务按已有授权继续运行。Paseo 0.17.4 的服务端插件在收到首次会话或界面请求后恢复已登记的任务，冷启动后打开一次 PMA 浮窗即可。
