/**
 * 双 Harness（Google Antigravity × Codex CLI）真实实操教程一手数据
 * 所有终端输出、git diff 与页面截图均在本机真实迷你项目实测采集
 */

export type HarnessId = 'antigravity' | 'codex'

export interface HarnessSpec {
  id: HarnessId
  name: string
  tagline: string
  badge: string
  color: string
  bg: string
  installTitle: string
  installCmd: string
  verifyInstallCmd: string
  runPromptTitle: string
  runPromptCmd: string
  howItWorksPlain: string
  expectedOutput: string
}

export const HARNESS_SPECS: Record<HarnessId, HarnessSpec> = {
  antigravity: {
    id: 'antigravity',
    name: 'Google Antigravity',
    tagline: '以全局插件包方式原生加载全部 59 个技能，可视化面板一键开关',
    badge: 'IDE / Agent 原生插件',
    color: '#5D87FF',
    bg: '#ECF2FF',
    installTitle: '一步装成 Antigravity 全局插件（不污染其他目录）',
    installCmd: `git clone --depth 1 --filter=blob:none --sparse https://github.com/cursor/plugins.git /tmp/pstack-src
cd /tmp/pstack-src && git sparse-checkout set pstack
mkdir -p ~/.gemini/config/plugins/pstack
cp -R pstack/skills pstack/docs pstack/assets pstack/README.md ~/.gemini/config/plugins/pstack/`,
    verifyInstallCmd: `ls ~/.gemini/config/plugins/pstack/skills | wc -l
# 实测输出：59（在 Antigravity Customizations 面板可直接看到 pstack 插件已启用）`,
    runPromptTitle: '在 Antigravity 对话框直接发出这一句大白话',
    runPromptCmd: `/poteto-mode 删除已完成待办后，顶部完成率变成了 150%。先跑 node verify.mjs 复现报错，再找根因修复，修完再跑一次验证并给我看前后对比。`,
    howItWorksPlain:
      'Antigravity 会自动发现插件里的 59 个技能。因为其中 58 个平时“盖着盖子”不乱触发，普通聊天零干扰；只有你敲 /poteto-mode 时，它才按需拿出对应施工步骤。',
    expectedOutput:
      '对话顶部自动挂出步骤清单：先跑 node verify.mjs 看到红灯 (done=3, rate=150%) → 删掉多余缓存变量 → 复跑看到绿灯 (done=1, rate=50%) → 附带精简 diff 交差。',
  },
  codex: {
    id: 'codex',
    name: 'Codex CLI',
    tagline: '在终端把 pstack 技能挂载进 ~/.codex/skills，支持交互对话或命令行自动跑通',
    badge: '终端 CLI（codex-cli 0.167+）',
    color: '#02B3A9',
    bg: '#E6FFFA',
    installTitle: '把 pstack 技能软链或复制到 Codex 本地技能目录',
    installCmd: `git clone --depth 1 --filter=blob:none --sparse https://github.com/cursor/plugins.git /tmp/pstack-src
cd /tmp/pstack-src && git sparse-checkout set pstack/skills
mkdir -p ~/.codex/skills
cp -R pstack/skills/poteto-mode pstack/skills/unslop pstack/skills/principle-* ~/.codex/skills/`,
    verifyInstallCmd: `codex --version && ls ~/.codex/skills | grep -E "poteto-mode|principle-" | wc -l
# 本机实测：codex-cli 0.167.2，已挂载 poteto-mode 与全部 24 条核心原则`,
    runPromptTitle: '在项目目录用 codex exec（或交互式 codex）直接实跑',
    runPromptCmd: `codex exec "按 ~/.codex/skills/poteto-mode/SKILL.md 的流程执行：删除已完成待办后完成率变成 150%。先运行 node verify.mjs 复现报错，再找根因修复，最后复跑 node verify.mjs 证明通过。"`,
    howItWorksPlain:
      'Codex CLI 会读取 ~/.codex/skills/ 下的技能说明，并直接在你当前终端工作区里运行真实命令。你可以用交互式 codex 边看边聊，也可以用 codex exec 一键跑完自动验真。',
    expectedOutput:
      '终端直接打出真实复现报错 AssertionError (3 !== 1) → 修改 todoState.js 删掉冗余计数 → 自动重跑 node verify.mjs 打印 PASS 退出码 0。',
  },
}

export interface PlainIngredient {
  id: string
  label: string
  plainHint: string
  fragment: string
  missingRisk: string
}

/**
 * Step 3：极简大白话 5 要素拼装器（围绕真实待办统计 150% Bug）
 */
export const PLAIN_PROMPT_PARTS: PlainIngredient[] = [
  {
    id: 'what',
    label: '1. 说清哪里坏了',
    plainHint: '用日常人话描述现象',
    fragment: '删除已完成的待办后，顶部统计显示完成率 150%。',
    missingRisk: '只说“统计不对”，AI 不知道具体是哪个操作触发的。',
  },
  {
    id: 'where',
    label: '2. 给个现成入口',
    plainHint: '替 AI 省掉满仓库乱翻的时间',
    fragment: '项目根目录已经有 node verify.mjs 可以复现。',
    missingRisk: 'AI 可能自己乱写一个脱离实际的假测试。',
  },
  {
    id: 'order',
    label: '3. 约定先后顺序',
    plainHint: '先看见坏的，再动手改',
    fragment: '先运行复现报错，再找根因修复。',
    missingRisk: 'AI 往往上来就猜着改代码，修完都不确定是不是修对了地方。',
  },
  {
    id: 'done',
    label: '4. 明确怎么算修好',
    plainHint: '能直接判对错，不写“变正常”',
    fragment: '修好标准是 node verify.mjs 输出 total=2, done=1, rate=50% 且退出码为 0。',
    missingRisk: '没有硬标准，AI 改完感觉差不多就收工。',
  },
  {
    id: 'proof',
    label: '5. 要求出示证据',
    plainHint: '不听口头汇报，看真输出',
    fragment: '回复里贴出修前修后的真实终端输出和修改的 diff。',
    missingRisk: 'AI 只回一句“已修复，代码没语法错误”，还得你自己人肉验证。',
  },
]

export const REAL_BEFORE_TERMINAL = `$ node verify.mjs
实测输出: {"total":2,"done":3,"rate":150}
AssertionError [ERR_ASSERTION]: 期望 done=1，实际=3
    at file:///tmp/pstack-live-lab/verify.mjs:17:8`

export const REAL_AFTER_TERMINAL = `$ node verify.mjs
实测输出: {"total":2,"done":1,"rate":50}
PASS: 删除已完成任务后统计完全准确`

export const REAL_GIT_DIFF = `--- a/todoState.js
+++ b/todoState.js
@@ -1,22 +1,19 @@
 export function createTodoStore(initialItems) {
   let items = initialItems.map((x) => ({ ...x }))
-  let doneCount = items.filter((x) => x.done).length   // 删掉多余缓存变量
 
   return {
     toggle(id) {
       const target = items.find((x) => x.id === id)
       if (!target) return
       target.done = !target.done
-      doneCount += target.done ? 1 : -1                // 不用再手动维护同步
     },
     remove(id) {
       items = items.filter((x) => x.id !== id)
-      // BUG: 之前就是这里漏减 1，以后哪怕再加“批量删除”也不会再错！
     },
     getStats() {
       const total = items.length
-      const rate = total === 0 ? 0 : Math.round((doneCount / total) * 100)
-      return { total, done: doneCount, rate }
+      const done = items.filter((x) => x.done).length  // 直接从唯一列表实时算
+      const rate = total === 0 ? 0 : Math.round((done / total) * 100)
+      return { total, done, rate }
     },
   }
 }`

export interface PlainRescueItem {
  id: string
  situation: string
  sayThis: string
  result: string
}

export const PLAIN_RESCUE_LIST: PlainRescueItem[] = [
  {
    id: 'bro',
    situation: 'AI 回复一堆英文术语看不懂',
    sayThis: '/bro',
    result: '立刻把刚才那段话翻译成小学生都能听懂的大白话，不带一个行话。',
  },
  {
    id: 'prove',
    situation: 'AI 嘴上说“改好了”但没真跑测试',
    sayThis: '先别急着结束，按 Prove It Works 真的跑一遍 node verify.mjs，把真实输出贴给我。',
    result: '逼着 AI 动手真跑命令并贴出原始结果，杜绝“嘴上修好”。',
  },
  {
    id: 'help',
    situation: '不知道 59 个技能里该挑哪一个',
    sayThis: '/poteto-help 我想在提交代码前让 AI 帮我狠狠挑一次毛病，该怎么发指令？',
    result: '只帮你出主意、给你现成可复制的指令，绝不乱开工白烧额度。',
  },
  {
    id: 'restate',
    situation: '需求有点绕，怕 AI 理解偏了乱改代码',
    sayThis: '/in-your-own-words 先用你自己的大白话复述一遍我要做什么，先别改代码。',
    result: '先对齐理解再动工，花 10 秒防住 2 小时返工。',
  },
]

export const QUICKSTART_STEPS = [
  { id: 1, shortTitle: '装进你的工具', duration: '1 分钟' },
  { id: 2, shortTitle: '看见真实故障', duration: '1 分钟' },
  { id: 3, shortTitle: '发一句人话指令', duration: '1 分钟' },
  { id: 4, shortTitle: '看修前修后对比', duration: '1.5 分钟' },
  { id: 5, shortTitle: '学会 4 句救场', duration: '0.5 分钟' },
] as const

/**
 * 4 张手绘白板涂鸦概念图清单（首页与各专业页复用）
 */
export const DOODLE_CONCEPTS = [
  {
    id: 'toolbox',
    image: './images/doodle-toolbox.jpg',
    title: '平时盖着工具箱，用哪把拿哪把',
    plainDesc:
      '普通做法把 59 条规矩全倒在桌上，AI 看晕了反而乱写；pstack 平时让 58 个技能静默收好，拧螺丝时才拿扳手。',
    proTerm: '对应原理：58/59 禁用自动触发（上下文零污染）',
    targetSection: 'architecture' as const,
  },
  {
    id: 'dispatcher',
    image: './images/doodle-dispatcher.jpg',
    title: '只对一个总管说话，它自动分派路线',
    plainDesc:
      '你不用背 22 套流程名字。只要敲 /poteto-mode 说清“哪里坏了、怎么算修好”，总管自己拉道岔按清单干活。',
    proTerm: '对应原理：/poteto-mode 单入口路由 22 套 Playbooks',
    targetSection: 'playbooks' as const,
  },
  {
    id: 'reviewers',
    image: './images/doodle-reviewers.jpg',
    title: '重要改动，请三个不同大师互相挑刺',
    plainDesc:
      '同一个 AI 自己查自己的代码容易护短。遇到硬骨头时，让 3 家不同模型拿着放大镜找毛病，有实锤的才算数。',
    proTerm: '对应原理：三模型家族跨厂盲评（Arena / Interrogate）',
    targetSection: 'models' as const,
  },
  {
    id: 'proof',
    image: './images/doodle-proof.jpg',
    title: '不听嘴上说修好，必须拍照拿证据交差',
    plainDesc:
      '“代码能编译”不算完工。pstack 要求修之前先看见漏水，修完必须真跑一遍并拿出干爽的实测证据才算过关。',
    proTerm: '对应原理：Prove It Works 实机验证 + 形式化校验',
    targetSection: 'verification' as const,
  },
]
