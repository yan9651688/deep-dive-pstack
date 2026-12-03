/**
 * 小白 5 分钟上手交互教程一手数据
 * 改编自本地 pstack v0.15.50 官方指南：
 * docs/guide/01-setup.md, 02-poteto-mode.md, 08-principles.md, 10-recipes-and-pitfalls.md
 */

export type ClientPlatform = 'cursor' | 'claude' | 'antigravity'

export interface PlatformSetupSpec {
  id: ClientPlatform
  label: string
  installCmd: string
  setupCmd: string
  configPath: string
  tip: string
}

export const PLATFORM_SETUPS: PlatformSetupSpec[] = [
  {
    id: 'cursor',
    label: 'Cursor（原生）',
    installCmd: '/add-plugin pstack',
    setupCmd: '/setup-pstack',
    configPath: '~/.cursor/rules/pstack-models.mdc',
    tip: '配置完成后新开一个聊天窗口即可生效。在 `/` 菜单选 /poteto-mode 时按 Option+Enter（Windows 为 Alt+Enter）可设为整轮对话常驻模式。',
  },
  {
    id: 'claude',
    label: 'Claude Code',
    installCmd: '/plugin marketplace add cursor/plugins\n/plugin install pstack@cursor-plugins',
    setupCmd: '/pstack:setup-pstack',
    configPath: '~/.claude/rules/pstack-models.md',
    tip: 'Claude Code 会自动为插件命令加 `pstack:` 前缀（例如 `/pstack:poteto-mode`），模型配置写入 `~/.claude/rules/pstack-models.md`。',
  },
  {
    id: 'antigravity',
    label: 'Google Antigravity',
    installCmd: '克隆 cursor/plugins/pstack/skills 至 ~/.gemini/config/plugins/pstack/',
    setupCmd: '/setup-pstack',
    configPath: '~/.gemini/config/plugins/pstack/plugin.json',
    tip: '作为统一全局插件安装后立即被语言服务器自动发现，可在 Customizations 页面一键开关，下一轮对话直接按名称触发技能。',
  },
]

export interface PromptIngredient {
  id: string
  label: string
  role: string
  fragment: string
  missingRisk: string
  defaultOn: boolean
}

/**
 * Step 2：官方经典 CSV 导出丢行案例的 5 要素交互构建器
 * 原文：/poteto-mode the csv export drops its last row since yesterday's deploy.
 *       failing job id is 4812. repro first, then fix.
 *       done means the 60k-row fixture exports every row. show me the row counts before and after.
 */
export const PROMPT_INGREDIENTS: PromptIngredient[] = [
  {
    id: 'goal',
    label: '1. 明确目标',
    role: '说清坏了什么或要什么',
    fragment: '昨天上线后 CSV 导出会丢掉最后一行。',
    missingRisk: '没有具体症状，代理只能瞎猜排查方向。',
    defaultOn: true,
  },
  {
    id: 'context',
    label: '2. 已知线索',
    role: '替代理省掉盲目搜索时间',
    fragment: '失败的任务 ID 是 4812。',
    missingRisk: '代理可能花大量 token 在日志和代码库里大海捞针。',
    defaultOn: true,
  },
  {
    id: 'constraint',
    label: '3. 硬性约束',
    role: '真实改变代理执行顺序',
    fragment: '先复现，再修复。',
    missingRisk: '代理往往直接凭感觉改代码，从未确认自己复现的是同一个问题。',
    defaultOn: true,
  },
  {
    id: 'doneCheck',
    label: '4. 可判定完成标准',
    role: '能明确通过或失败，不能写“变好点”',
    fragment: '完成标准是 60,000 行测试集每一行都完整导出。',
    missingRisk: '没有明确通过条件，代理跑完一个 3 行小样例就宣布完工。',
    defaultOn: true,
  },
  {
    id: 'proof',
    label: '5. 要求的证据',
    role: '迫使代理出示真实运行产物',
    fragment: '回复里贴出修前和修后的真实导出行数统计。',
    missingRisk: '代理可能只说“我修好了且构建通过”，把人工核验甩回给你。',
    defaultOn: true,
  },
]

export interface SimulationFrame {
  step: number
  phase: string
  tag: string
  color: string
  bg: string
  actionTitle: string
  behindTheScenes: string
  terminalOutput: string
  skillsLoaded: string[]
  whyItMatters: string
}

/**
 * Step 3：/poteto-mode 收到该 Prompt 后的 4 帧内部执行仿真回放
 */
export const SIMULATION_FRAMES: SimulationFrame[] = [
  {
    step: 1,
    phase: '帧 1 · 路由与挂载',
    tag: '命中 bug-fix Playbook',
    color: '#5D87FF',
    bg: '#ECF2FF',
    actionTitle: '复述目标，并将 bug-fix 步骤原样写入 Todo 清单',
    behindTheScenes:
      '你没有手写任何技能清单，仅靠“丢最后一行 + 先复现再修”这两个信号，/poteto-mode 就精准匹配了 playbooks/bug-fix.md，并锁定最小改动边界。',
    terminalOutput: `[poteto-mode] 目标复述：修复上线后 CSV 导出丢失最后一行（job #4812），验收为 60k 样本全量导出。
[router]      匹配流程 → playbooks/bug-fix.md (367 词)
[todo-list]   1. 复现 job #4812 丢行并记录修前行计数
              2. 追踪调用链定位第一出错根因
              3. 实施最小必要修复并核查 blast-radius
              4. 复跑 60k 测试集输出修前/修后实测对比`,
    skillsLoaded: ['poteto-mode', 'playbooks/bug-fix.md'],
    whyItMatters: '小白最常踩的坑是手写一长串技能顺序。让中枢自动挂载 Todo，能防止代理跳步。',
  },
  {
    step: 2,
    phase: '帧 2 · 复现取证',
    tag: '红灯证明缺陷存在',
    color: '#FA896B',
    bg: '#FDEDE8',
    actionTitle: '不动业务代码，先跑 60,000 行测试集坐实缺陷',
    behindTheScenes:
      '遵守你的“先复现”硬约束，代理先加载 job #4812 对应参数并运行真实导出脚本，拿到可重复的修前基线数字。',
    terminalOutput: `$ bun run scripts/export-csv.ts --fixture=60k --job=4812
input_rows  : 60000
output_rows : 59999   <-- 缺失最后 1 行 (row_id=60000)
exit_code   : 1 (FAILED: row count mismatch)`,
    skillsLoaded: ['principle-prove-it-works'],
    whyItMatters: '如果修之前没有红灯复现，修完之后即使看到绿灯，你也不知道是修好了还是本来就没触发。',
  },
  {
    step: 3,
    phase: '帧 3 · 读原则找根因',
    tag: '拒绝表面兜底补丁',
    color: '#FFAE1F',
    bg: '#FEF5E5',
    actionTitle: '读取叶节点 principle-fix-root-causes，追溯第一出错点',
    behindTheScenes:
      '代理发现昨天提交把流式分块边界从 `<=` 改成了 `<` 且末尾 buffer 未 flush。按原则直接修正分块终止条件，而不是在外层硬追加一条兜底逻辑。',
    terminalOutput: `[read-skill]  principle-fix-root-causes/SKILL.md
[read-skill]  principle-laziness-protocol/SKILL.md
[root-cause]  src/export/streamWriter.ts:84 提前在 EOF 丢弃未满 batch 的尾缓冲区
[patch]       1 file changed, 4 insertions(+), 2 deletions(-)  # 最小根因修复`,
    skillsLoaded: ['principle-fix-root-causes', 'principle-laziness-protocol', 'blast-radius'],
    whyItMatters: '普通 AI 喜欢在结果数组末尾“强行补一行”打补丁；pstack 逼迫它修在源头且把 diff 压到最小。',
  },
  {
    step: 4,
    phase: '帧 4 · 实测与清洗',
    tag: '60,000 / 60,000 绿灯交付',
    color: '#02B3A9',
    bg: '#E6FFFA',
    actionTitle: '同口径复跑验证，过 /unslop 与 /no-comments 后产出简报',
    behindTheScenes:
      '重新跑 60k 样本拿到修后数字，删掉多余注释与 AI 套话，并在最终回复里显式列出“读过哪条原则、改变了哪个决策”。',
    terminalOutput: `$ bun run scripts/export-csv.ts --fixture=60k --job=4812
input_rows  : 60000
output_rows : 60000   <-- PASS (修前 59,999 → 修后 60,000)
[cleanup]     /no-comments: 0 redundant comments | /unslop: verified
[principles]  Fix Root Causes → 修复 streamWriter.ts:84 flush 边界而非外层兜底`,
    skillsLoaded: ['no-comments', 'unslop', 'opening-a-pr'],
    whyItMatters: '你不用先读完几百行 diff 再祈祷没问题——先看修前/修后实测证据，再 30 秒扫完 4 行精准改动。',
  },
]

export interface RescueScenario {
  id: string
  symptom: string
  command: string
  whatHappens: string
  whenToUse: string
}

/**
 * Step 4：小白最实用的 4 句“中途救场口令”
 */
export const RESCUE_SCENARIOS: RescueScenario[] = [
  {
    id: 'prove',
    symptom: '代理只说“tsc 编译通过，应该修好了”，没贴运行结果',
    command: 'apply prove it works. 真实跑一遍 60k CSV 导出并给我看修前修后行数。',
    whatHappens: '点名原则后，代理立刻停止口头汇报，启动真实命令执行并返回原始输出证据。',
    whenToUse: '任何时候怀疑代理在“云修复”或用静态检查冒充功能验收。',
  },
  {
    id: 'bro',
    symptom: '代理回复满屏“幂等收敛 / 状态机不变量 / 反压”听晕了',
    command: '/bro',
    whatHappens: '全库最短技能（仅 40 词），把上一条回复用零行话的大白话重新讲一遍。',
    whenToUse: '读完一段技术解释觉得“每个字都认识但连起来看不懂”时。',
  },
  {
    id: 'help',
    symptom: '手里有个新任务，完全不知道该用 59 个技能里的哪一个',
    command: '/poteto-help 我想把当前分支提交前做一次彻底挑刺审查，该怎么写提示词？',
    whatHappens: '只回答建议并给你一条可直接发送的 Prompt，绝不私自开工烧你的 Token。',
    whenToUse: '拿不准该用哪个技能、或担心一出手就跑偏烧额度时。',
  },
  {
    id: 'restate',
    symptom: '需求很绕或聊天记录很长，怕代理理解偏了直接乱改代码',
    command: '/in-your-own-words 用你自己的话复述我的目标和边界，先别改任何代码。',
    whatHappens: '代理先用白话复述它理解的问题；如果理解错了，只花 1 轮对话就能纠偏，避免 3 小时返工。',
    whenToUse: '接手模糊需求、长工单或跨模块改造动工之前。',
  },
]

export const QUICKSTART_STEPS = [
  { id: 1, shortTitle: '安装与定档', duration: '1 分钟' },
  { id: 2, shortTitle: '拼出好 Prompt', duration: '1 分钟' },
  { id: 3, shortTitle: '看懂后台回放', duration: '1.5 分钟' },
  { id: 4, shortTitle: '学会 4 句救场', duration: '1 分钟' },
  { id: 5, shortTitle: '验收与进阶', duration: '0.5 分钟' },
] as const
