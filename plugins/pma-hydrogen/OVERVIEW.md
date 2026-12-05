# PMA Hydrogen

通过官方 Antigravity 提供商运行 Hydrogen，在原 Paseo 对话显示成稿。控制模型只接收状态。调用 `pma_hydrogen` 时传入最小交接。通过 `/pma-replay` 或主对话下一轮恢复已保存的展示，不重新生成。

PMA 主控用 `pma_watch_start` 自动登记缺少持续跟进的后台长任务。插件每 30 分钟读取作业回执。异常交给独立巡查 Sol，确认后交回原执行 Sol 处理，验证恢复后在主对话汇报。PMA 浮窗提供巡查状态和开关。
