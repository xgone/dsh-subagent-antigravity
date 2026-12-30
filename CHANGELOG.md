# 更新记录（Changelog）

用户指南见 [README](README.md)；实现细节见 [docs/implementation.md](docs/implementation.md)；已实测的内容见 [docs/verification.md](docs/verification.md)。版本号遵循语义化版本，每条只记录对使用者可见的变化。

## 0.4.0 (2026-12-30)

- **支持 DSH 0.4.x**：`engines.dsh` 扩展为 `^0.2.2-rc.1 || ^0.3.0-rc.1 || ^0.4.0-rc.2`，各 `@deepseek-ai/dsh-*` peer 范围同步加入 0.4 系列，DSH 0.4.0 不再因版本要求整包跳过或拒绝安装。
- 适配 DSH 0.4.0 移除的 provider 能力字段：`capabilities` 不再声明 `outputSchema`（DSH 0.3.0-rc.4 起已从子智能体契约中移除）。
- 在 DSH 0.4.0-rc.2 下完成安装、加载与测试验证。

## 0.3.0 (2026-12-14)

- **支持 DSH 0.3.x**：manifest 新增 `engines.dsh`（`^0.2.2-rc.1 || ^0.3.0-rc.1`），0.3.0 系列不再因 peer 版本范围被整包跳过。
- 适配 DSH 0.3.0 的两处破坏性变更：
  - 本地子智能体 provider 改为声明 `continuable = true`（`prepareContinuable()` 已被移除）；
  - `agy_progress` 进度代理改为按 Agent 注册（`ctx.tools.register(tool, { when })` 的 `when` 选项已被移除），只挂在路由为 `agy-stream` 的子会话上，不再对所有 Agent 可见。
- 子会话工作目录校验从 provider 移到进程启动前，仍以不泄露路径的固定消息失败。

## 0.2.6 (2026-12-02)

- **隐藏子会话内部路由 `Antigravity CLI` 于普通模型选择器**：此前 `agy-stream/native` 被适配器的 `listModels()` 广告，意外出现在 DSH 的会话模型列表中。现在它仍供 `subagent_antigravity` 子会话内部使用，但不再作为用户可选的 DSH 模型显示。

## 0.2.5 (2026-12-02)

- **额度来源切换（默认 Gemini）**：账号同时存在 Gemini 与 Claude（及可选「其它」）多套额度时，面板顶栏下方提供分段切换控件；选择写入浏览器 `localStorage`（`xgone.dsh-subagent-antigravity.quota-provider`），跨刷新/会话/Host 重启保持；切换后同时更新面板、桌面/窄屏 pill 文案与低额告警；仅剩单套或所选族缺失时自动回退到现存族且不覆盖已保存偏好；单套账号时切换条自动隐藏。

## 0.2.4 (2026-12-01)

- 额度面板按窗口分区重新设计（宽度 304px，固定顶栏/底栏 + 中间滚动区）：
  - **窗口强区分**：`5 小时窗口` 用内嵌浅卡 + 品牌色实心圆点；`周/月/自定义` 用开放区 + 中性几何标；
  - **紧张度一眼可见**：组内按剩余比例升序（最紧置顶），仅最紧且 <50% 的窗口标「偏紧」/ <20% 标「告急」；告急行用彩色粗体数字 + 粗进度条，健康行柔和，`100%` 满额行降级为次级灰 + 细低透明条；
  - **去重易扫**：去掉行内 chip、顶部「最早重置」与每行「下次重置」，改为左对齐 `↻ 相对倒计时` + 右对齐精确时刻；底栏静默显示「更新于 <相对> <时刻>」；
  - 相对时间每 30 秒刷新；`stale` 时顶栏显示「缓存数据」徽标；空态（loading/未登录/不可用）有精简说明。

## 0.2.3 (2026-11-27)

- 文档：README 的「Agy 账号额度」压缩为简述，并新增「工作原理与账号风险」一节，明确本插件是对官方 `agy` CLI 的薄封装，同时提示自动化驱动 CLI 可能带来的限流/封号风险。仅文档变更，无代码改动。

## 0.2.2 (2026-11-27)

- **「插件 → 已安装插件 → Antigravity 子智能体 → 配置」现在能改全部配置项**，不必再手写 `cordis.patch.yml`：`command`（agy 可执行文件）、`model`、`effort`、`agent`、`env`（键值行可增删）、`disposeEofGraceMs`、`disposeGraceMs`，与原有的「自动委派」开关和权限模式并列。
- 这些字段在 Config 中改为 `volatile`：保存写入的是 Profile 里同一配置行，并在**下一次**启动 Antigravity 子会话时生效——不重启插件，也不打断正在运行的委派。额度探测和子进程启动都在使用点读取实时值。
- 清空即恢复默认：清空可执行文件、模型、agent 或宽限值会移除对应键，回到 schema 默认（`agy`、6000、3000）。
- `providerName` 与 bundle 的工具行绑定，表单中只做只读展示；确需修改时仍编辑 Profile YAML。
- 新增测试：子进程启动时解析实时 volatile 值、额度读者接受 getter 形式的命令/环境。`npm test` 63 项。
- **按 agy 代码评审修复状态机缺陷**（详见 [docs/code-review-2026-11-27.md](docs/code-review-2026-11-27.md)）：
  - 取消/中断后可恢复：`cancelPrompt()/dispose()` 在进程退出后复位持久化的 `promptInFlight`；`open()` 允许以 `--conversation` 重开，仅对重放被中断的那条消息 fail-closed。修复前取消一次即永久锁死子会话。
  - 工具步之后 `result` 先到时不再误判「already completed」：`promptEndConsumed` 只由真正消费 `prompt-end` 的一方置真。
  - `waitForToolCall()` 中止时先等待进程静默再 reject，取消不会再被当成成功。
  - 空闲/异常退出的 `agy` 进程不再被复用；非 `stop` 结束会释放进程，下一轮按 `--conversation` 重启。
  - 工具失败态现在会投影到 UI（`presentationMeta.status`），失败行自动展开；仅命令类工具解析退出码。
  - 额度探测超时走 `stale` 降级与失败退避缓存，不再因组合信号短路。
  - 中文词典补齐 9 个缺失键；保存失败提示改用 `saveFailed`；新增 en/zh 键集合一致性测试。
  - 空白 `SUCCESS` 响应映射为 error（`AGY_INVALID`），符合既有 `invalid-result` 契约。
  - 宽限值增加 schema/表单上限与使用点钳位；`link-dev-deps` 补 `dsh-llm`、`dsh-storage-domain`。
  - 文档改为「单 Profile 单实例；换模型改配置项即可」。
- **额度读取的耐久缓存与低频轮询**：成功快照写入新的 `xgone_antigravity_quota` 存储域；Host 重启后先返回上次读数（标记 stale / 「缓存数据」）并同时后台探测，客户端 15 秒后补一次读取拿到新值。前端轮询从 60 秒改为 **5 分钟**，且**只在页面可见时**轮询（切走/最小化停止，回到页面立即刷新）。
- `npm test` 84 项。

## 0.2.1 (2026-11-27)

- **委派改为真正的 DSH 子智能体**：DSH 创建子 Agent 与子 Session，插件的 `LlmAdapter` 用 `agy` 原生 stream-json 协议驱动一个常驻 CLI 进程。不使用 ACP，也不引入 ACP SDK 依赖。每个原生工具步骤都会在子会话里成为持久的 `agy_progress` 进度行。
- 子会话工具行信息补齐：命令/目标、类型图标、状态、耗时、退出码、可点击打开的文件路径、原始参数和真实输出。由于 Web 客户端只按自己的内置工具名分类，插件注册了 keyed `tool.call.toolview` 来渲染这一行。
- 子会话可续聊：空闲后可继续对话；CLI 进程已退出时用 `--conversation` 恢复同一个会话（已实测跨进程续聊能记住上一轮上下文）。
- 取消一轮会结束 CLI 进程（会话可恢复，未完成的轮次不保留）；无交互式审批通道；agy 不输出推理文本。
- **移除插件自己的顶部「正在运行」徽标**：委派现在拥有真子会话，会话头部的「N 个子智能体」就是状态入口。
- **窄屏额度条收成单值**：视口小于 480px 时显示 `Agy·99%`（取最紧的额度窗口），完整读数保留在 `aria-label`、悬停标题和展开面板里。
- **额度探测不再弹出登录页**：未登录时 `agy --print /usage` 会自行拉起浏览器走 OAuth。现在探测进程带浏览器启动器空壳、200ms 内识别未登录并结束进程、未登录结果缓存 10 分钟，额度条提示「需在终端登录 agy」。
- 版本 `0.2.0 → 0.2.1`，通过 GitHub OIDC Trusted Publishing 发布到 npm（带 provenance）。

## 0.2.0 (2026-11-26)

- 新增 Agy 账号额度指示：输入框下方显示剩余比例，点击展开面板（下次重置时间、各额度窗口进度条、上次刷新时间）。Host 通过本机 CLI 读取 `/usage` 并缓存 60 秒，浏览器只访问同源路由 `/api/xgone/agy-quota`，不直接请求 Google API。
- 新增 npm 发布工作流 `publish.yml`：由 GitHub Release 或手动 dispatch 触发，使用 `id-token: write` 与 `npm publish --provenance`，不再需要长期 token。
- 版本 `0.1.0 → 0.2.0`。

## 0.1.0

- 首个版本：`agy` 一次性委派提供方，包含权限模式与自动委派开关。
