# 深入浅出 pstack

面向工程师的交互式 [cursor/plugins/pstack](https://github.com/cursor/plugins/tree/main/pstack) 源码剖析与学习面板，数据基于 `pstack v0.15.50` 实测统计。

- 在线访问：[https://yan9651688.github.io/deep-dive-pstack/](https://yan9651688.github.io/deep-dive-pstack/)
- 源码仓库：[https://github.com/yan9651688/deep-dive-pstack](https://github.com/yan9651688/deep-dive-pstack)
- 参考起点：[inside-pstack-zh](https://johnny-zbb.github.io/inside-pstack-zh/#top)（对应上游 `v0.15.25` 静态文章）

[![深入浅出 pstack 首页仪表盘](docs/assets/overview-dashboard.png)](https://yan9651688.github.io/deep-dive-pstack/)

## 与原中文报告的差异

[inside-pstack-zh](https://johnny-zbb.github.io/inside-pstack-zh/#top) 拆解了 2026 年 10 月的 `pstack v0.15.25`。本项目直接读取 `v0.15.50` 源码，补齐此后 25 个小版本的结构变化，并将静态说明转为可检索、可推演的交互视图。

| 对比维度 | inside-pstack-zh (`v0.15.25`) | 本项目 (`v0.15.50`) |
| :--- | :--- | :--- |
| 技能总数 (`SKILL.md`) | 54 个（53 个禁用自动调用） | 59 个（58 个设置 `disable-model-invocation: true`，仅 `setup-pstack` 自动触发） |
| 路由流程 (`playbooks/`) | 23 套 | 22 套（收束为 `autopilot-full` 与 `autopilot-stack` 两类自治终态） |
| 可执行脚本代码量 | 约 7,000 行 | 22,236 行（含 18,185 行 `statechart` TLA+ 与 Lean 4 管线、3,810 行 `watch-pr`） |
| 默认模型路由 | Grok 4.7 与 Opus 5.5 | `# defaults: 3`：Opus 5.5 `-fast` 主力，Fable 5.2 / Opus 5.5 / Gemini 4 Neon 三族评审 |
| 验证方式 | 真机实测 (`verify-<app>`) | 双轨验证：实机行为验证与 TLA+ / Lean 4 形式化模型检验 |
| 交互能力 | 静态长文、技能与流程索引 | 11 个视图（含新手 5 分钟交互实战）、6 张交互式 SVG 图表、Playbook 路由模拟器、三档预算配置器与 `Cmd+K` 全局检索 |

<details>
<summary>展开更多线上实拍图：五层架构图与三模型预算配置器</summary>

![五层认知调度架构图](docs/assets/five-layer-architecture.png)

![三模型调度与预算配置器](docs/assets/models-budget.png)

</details>

## pstack 核心调度结构

`pstack` 通过单一路由入口 `/poteto-mode` 按需加载规则，避免把全部 59 个技能文件塞进普通对话上下文。子代理启动时在首行读取 `worker.md`，以同步主线程的操作约束。

```mermaid
flowchart TD
    U["用户短提示 + 验收标准"] --> L1["L1 分派层: /poteto-mode 单入口 (58/59 技能静默)"]
    L1 --> L2["L2 编排层: 22 套 Playbooks 写入 Todo 清单"]
    L2 --> L3["L3 协同层: architect / arena / swarm / interrogate + worker.md 注入"]
    L3 --> L4["L4 约束层: 24 条叶节点原则 + unslop / no-comments 清洗"]
    L4 --> L5["L5 验证与交付: verify-app + statechart (18,185 行) + watch-pr (3,810 行)"]
    L5 -. "/correct 与 /reflect 结构化回写" .-> L1
```

## 交互模块地图

页面分为 11 个路由视图（位于 `src/components/views/`）与 6 张自定义 SVG 图表（位于 `src/components/diagrams/`）。

| 路由锚点 | 视图文件 | 解决的问题 |
| :--- | :--- | :--- |
| `#overview` | `OverviewDashboard.tsx` | 展示首次访问新手引导条、7 大能力域分布柱状图、58/59 上下文保护率环形图、脚本增长曲线、演进时间线与模型路由表 |
| `#quickstart` | `QuickstartView.tsx` | 通过 1 个真实 CSV 导出丢行故障案例，分 5 步完成三端安装、5 要素 Prompt 拼装、后台 4 帧仿真回放与 4 句救场口令演练（进度持久化至 `localStorage`） |
| `#philosophy` | `PhilosophyView.tsx` | 拆解 6 条核心机制、`v0.15.25` 与 `v0.15.50` 版本差异表、`SKILL.md` 文件结构解剖 |
| `#architecture` | `ArchitectureView.tsx` | 提供可点击的五层架构图、上下文经济学对比图与 5 阶段 PR 门禁流水线 |
| `#multi-agent` | `MultiAgentView.tsx` | 动态切换 `architect`、`arena`、`swarm`、`interrogate` 拓扑图，说明 `worker.md` 注入协议与 6 种协同模式 |
| `#verification` | `VerificationView.tsx` | 展示双轨验证闭环图、`/correct` 五级防御阶梯图与 22,236 行脚本资产分布 |
| `#skills` | `SkillsExplorerView.tsx` | 按 7 大分类、关键词与 `v0.15.50` 新增标签检索全部 59 个技能（35 个功能技能与 24 条原则），支持复制示例提示词 |
| `#playbooks` | `PlaybooksView.tsx` | 输入研发场景推演命中的 Playbook，查阅全部 22 套流程的执行步骤、联动技能与验收证据 |
| `#principles` | `PrinciplesView.tsx` | 按 5 大象限筛选 24 条工程原则，列出每条原则的触发时机、反例与正确做法 |
| `#models` | `ModelsBudgetView.tsx` | 切换 `large`、`medium`、`small` 三档推理预算，按 `setup-pstack` 降档规则实时生成可复制的 `pstack-models.mdc` |
| `#practice` | `PracticeGuideView.tsx` | 提供 Bad 与 Good 提示词对照、10 步落地路线图、成本与边界评估、以及 Cursor / Antigravity / Claude Code 迁移表 |

## 数据溯源与边界

本仓库的所有指标均来自代码静态数据文件，并可与上游源码对照核验。

- 技能与原则数据：`src/data/skillsCatalog.ts`（35 个功能技能与 24 条原则，共 59 项，含每份 `SKILL.md` 精确词数）
- 流程与路由关键词：`src/data/playbooksData.ts`（22 套 Playbooks 词数与步骤）
- 模型角色与降档算法：`src/data/modelsData.ts`（9 个默认角色，复现 `setup-pstack` 的 `xhigh > high > medium > low` 降档规则）
- 脚本统计与演进数据：`src/data/pstackData.ts`（5 组脚本资产共计 22,236 行）

当前边界如下。

- 本站呈现的是 `pstack v0.15.50` 的静态源码快照，不会在运行时动态拉取 GitHub 上游提交。
- Playbook 路由模拟器基于关键词权重做前端本地匹配，用于帮助理解路由逻辑，不等同于真实大模型的语义判断。

## 本地运行与构建

需要 Node.js 20 及以上版本与 npm。仓库使用 React 19、TypeScript 5.8、Vite 6 与 Tailwind CSS 4，采用相对路径构建配置（`vite.config.ts` 中 `base: './'`）。

```bash
git clone https://github.com/yan9651688/deep-dive-pstack.git
cd deep-dive-pstack
npm ci
npm run dev
```

执行生产类型检查与打包：

```bash
npm run build
npm run preview
```

仓库通过 `.github/workflows/deploy.yml` 在每次推送 `main` 分支时自动构建并发布到 GitHub Pages。

### 同步上游新版本 pstack

上游 `cursor/plugins/pstack` 发布新版本后，按以下步骤更新数据文件：

1. 拉取最新的 `cursor/plugins` 仓库并查看 `pstack/plugin.json` 中的版本号。
2. 统计 `pstack/skills/` 下的技能目录、词数、`disable-model-invocation` 标记与脚本行数，同步至 `src/data/pstackData.ts` 与 `src/data/skillsCatalog.ts`。
3. 核对 `pstack/skills/poteto-mode/playbooks/` 与 `pstack/skills/setup-pstack/SKILL.md`，更新 `src/data/playbooksData.ts` 与 `src/data/modelsData.ts`。
4. 运行 `npm run build` 验证零类型错误后推送 `main`。

## 项目结构

```text
deep-dive-pstack/
├── .github/workflows/deploy.yml   # GitHub Pages 自动构建与发布流程
├── docs/assets/                   # README 使用的 1440x900 实拍截图
├── public/wechat-qr.jpg           # 作者微信交流二维码
└── src/
    ├── App.tsx                    # 主布局壳、Hash 路由与全局搜索/弹窗状态
    ├── data/                      # 5 个一手数据模块 (skills / playbooks / models / pstack / quickstart)
    └── components/
        ├── charts/                # 柱状图、环形图、面积迷你图与时间线
        ├── diagrams/              # 6 张定制交互式 SVG 架构与理解图
        ├── layout/                # 270px 侧栏、70px 顶栏、新手引导条、全局搜索与微信弹窗
        └── views/                 # 11 个核心学习视图
```

## 致谢与作者

- 上游源码与理念：[cursor/plugins/pstack](https://github.com/cursor/plugins/tree/main/pstack)（作者 Lauren Tan / poteto）
- 中文解析参考：[johnny-zbb/inside-pstack-zh](https://johnny-zbb.github.io/inside-pstack-zh/#top)
- 仪表盘视觉体系参考：[Modernize React Free Dashboard](https://modernize-react-free.netlify.app/dashboard)
- 整理与二次开发：**颜** · GitHub [@yan9651688](https://github.com/yan9651688)

<details>
<summary>展开作者微信二维码（探讨 pstack、AI Coding 与工程实践）</summary>

<br />

<img src="public/wechat-qr.jpg" alt="作者 颜 的微信二维码" width="240" />

</details>
