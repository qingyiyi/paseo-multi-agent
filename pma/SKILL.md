---
name: pma
description: PMA 是 Paseo 的多模型工作流。用于用户点名 PMA 或明确要求这套协作的任务。按主会话模型分为 Codex Sol、Codex GPT-6.3 Astra 和 Antigravity Orchestrator（Neon）三条主控路线。
---

# PMA

先确认当前顶层 Paseo 会话的提供商、模型和 agent ID。用会话的现有身份或 `PASEO_AGENT_ID` 配合 Paseo 状态工具核对。保留原会话，按实际主控模型选择一路，再读对应参考。

- **Codex Sol**（`gpt-6.2-sol`）走 [Sol 主控流程](references/codex-workflow.md)。默认由 Hydrogen 交付。
- **Codex GPT-6.3 Astra**（`gpt-6.3-astra`）走 [Astra 主控流程](references/astra-workflow.md)。Astra 直接出计划，派发给独立的 Sol 或 Terra，并在主对话直接交付验收结果。
- **Antigravity**。主控使用 **Orchestrator（Neon）**（`gemini-pro-orchestrator-neon`），走 [Antigravity 主控流程](references/antigravity.md)。主控直接交付，用户明确要求 Hydrogen 时才调用。
- 当前模型与该提供商的主控设置不符时，说明应在原会话选择哪个模型。PMA 按会话路由，不自动切换提供商或修改设置。

使用官方 Codex 与 Antigravity `agy acp`。严禁自建或第三方模型反代理、模型中转和消费订阅 API 转接。只发送用户授权范围内的材料，遵守项目的专门分工和确认点。相关任务按原主会话 ID 复用工作者，只传当前阶段需要的增量。

需要委派 Astra 审核时，计划审核、修订复审和终审都使用 `codex/gpt-6.3-astra`，推理档 `high`。新一轮派发前核对实际模型，复用同一主会话下已是 6.3 Astra 的审核者。只有旧版审核会话时，创建 6.3 Astra，并交接已审计划、未决项与证据定位。模型不可用时说明阻塞。

用户点名 Opus 讨论或起草时，先按[项目简报规则](references/opus.md)准备交接。

PMA 主控在派发后台长任务时主动判断是否有人持续盯守。作业会脱离当前轮次继续运行且缺少持续跟进时，按[长任务巡查](references/watch.md)自动登记。每 30 分钟静默检查，异常交回原执行 Sol，验证恢复后在主对话汇报。

## 继承主控的权限档位

- 每次派发前用 `get_agent_status` 的 `snapshot.currentModeId` 或 `paseo inspect` 读取原顶层主会话当前的权限档位。多层委派也以原主会话为准。
- 对 Skill 直接派发的工作者，新建时明确填写 `create_agent.settings.modeId`，复用空闲工作者时传入 `send_agent_prompt.sessionMode`，让 Paseo 在执行前对齐。用 CLI 时，新建用 `paseo run --mode`，复用时先用 `paseo agent mode` 设置并核对，再发送任务。主控为 `auto` 时，支持该档的工作者用 `auto`。主控为 `full-access` 时，支持该档的工作者用 `full-access`。已在运行的任务等下一次派发再对齐。
- 跨提供商先用 `inspect_provider` 核对目标所支持的档位及其含义。缺少对应档位或无法核对时，先说明受影响角色及可用档位，等用户确认后再派发该角色。任务自身的操作授权和项目确认点仍适用。通过插件工具 `pma_hydrogen` 创建的会话由插件设置权限。Hydrogen 仅写作，查证与工具操作交给负责的工作者。

普通正文使用段落、列表和独立成行的粗体小节。一级和二级标题留给用户要求的长文或正式文档。引用工作区文件时使用 Markdown 文件链接，标签写短文件名，目标写绝对路径，含空格时用尖括号包住目标。中文说明放在公式外，双美元定界符各占一行。
