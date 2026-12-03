import type { BudgetTier, ModelRoleSpec } from '../types'

/**
 * pstack v0.15.50（# defaults: 3）默认角色到模型路由表
 * 严格对应 skills/setup-pstack/SKILL.md Step 5
 */
export const MODEL_ROLES: ModelRoleSpec[] = [
  {
    id: 'feature-refactor',
    role: 'feature, refactoring',
    zhRole: '功能开发与重构',
    category: 'execution',
    defaultModels: ['claude-opus-5-5-xhigh-fast'],
    purpose: '核心新功能实现与保行为结构重构',
    whyThisFamily: '默认全部主力编码由 Opus 5.5 -fast 承担，兼顾长链路架构推理与迭代速度。',
  },
  {
    id: 'bug-fix',
    role: 'bug-fix',
    zhRole: '缺陷复现与根因修复',
    category: 'execution',
    defaultModels: ['claude-opus-5-5-xhigh-fast'],
    purpose: '先复现、再溯源根因、再验证闭环',
    whyThisFamily: '高推理深度防止模型只打表面补丁（guard），迫使其追踪第一出错点。',
  },
  {
    id: 'perf-issue',
    role: 'perf-issue',
    zhRole: '性能剖析与优化',
    category: 'execution',
    defaultModels: ['claude-opus-5-5-xhigh-fast'],
    purpose: '结合基线测量与 benchmark-checklist 定位瓶颈',
    whyThisFamily: '需要严谨区分真实瓶颈与测量噪音，避免虚假优化。',
  },
  {
    id: 'hillclimb',
    role: 'hillclimb',
    zhRole: '指标持续爬坡实验',
    category: 'execution',
    defaultModels: ['claude-opus-5-5-xhigh-fast'],
    purpose: '针对单一指标进行科学假设循环，一次有效提升一个提交',
    whyThisFamily: '多轮实验需要稳健的假设设计、对照归因与果断回滚能力。',
  },
  {
    id: 'judgment-prose',
    role: 'judgment and prose',
    zhRole: '工程判断与技术写作',
    category: 'execution',
    defaultModels: ['claude-opus-5-5-xhigh-fast'],
    purpose: 'RFC、PR 描述、架构取舍与 unslop 润色',
    whyThisFamily: '文字克制、论证严密且遵循 technical-writing 与 unslop 规范。',
  },
  {
    id: 'arena-runners',
    role: 'arena runners',
    zhRole: 'Arena 多路并行选手（3 路）',
    category: 'panel',
    defaultModels: [
      'claude-fable-5-2-high',
      'claude-opus-5-5-high-fast',
      'gemini-4-neon-xhigh',
    ],
    purpose: '对同一难题并行产出 3 套独立方案，再嫁接各家最强部分',
    whyThisFamily: '覆盖 Fable / Opus / Gemini 三条不同思维路径，显著拓宽设计空间。',
  },
  {
    id: 'arena-judge',
    role: 'arena cross-judge pool',
    zhRole: 'Arena 跨厂商盲评裁判池',
    category: 'judge',
    defaultModels: ['claude-opus-5-5-high-fast', 'gemini-4-neon-xhigh'],
    purpose: '按偏好顺序挑选与主代理“不同厂商”的裁判盲评打分',
    whyThisFamily: '源码硬规：Fable 与 Opus 属同一厂商，因此裁判池绝不重复放 Fable，确保跨厂独立性。',
  },
  {
    id: 'swarm-workers',
    role: 'swarm workers',
    zhRole: 'Swarm 扇出并发执行体',
    category: 'fanout',
    defaultModels: ['claude-opus-5-5-high-fast'],
    purpose: '大规模并行扫描、探索、批量验证或竞速任务',
    whyThisFamily: '比主力降一档到 high-fast，在大规模扇出时平衡吞吐与成本。',
  },
  {
    id: 'interrogate-reviewers',
    role: 'interrogate reviewers',
    zhRole: 'Interrogate 三方对抗评审团',
    category: 'panel',
    defaultModels: [
      'claude-fable-5-2-high',
      'claude-opus-5-5-high-fast',
      'gemini-4-neon-xhigh',
    ],
    purpose: '对争议设计、高风险 PR 进行三极交叉盘问，专找盲区',
    whyThisFamily: '三套模型独立找茬，避免单一模型对自身偏好的盲目迎合。',
  },
]

const EFFORT_LADDER = ['xhigh', 'high', 'medium', 'low'] as const

/**
 * 精准复现 setup-pstack Step 3(b) 的预算阶梯降档算法：
 * - large: 保持默认（主力 xhigh）
 * - medium: 全部角色沿 xhigh > high > medium > low 下移 1 档
 * - small: 全部角色下移 2 档（触底停在 low）
 * 严格保持 Opus -fast 后缀，Fable 与 Gemini 不带 -fast
 */
export function resolveModelForBudget(slug: string, tier: BudgetTier): string {
  const stepDown = tier === 'large' ? 0 : tier === 'medium' ? 1 : 2
  if (stepDown === 0) return slug

  const hasFast = slug.endsWith('-fast')
  const core = hasFast ? slug.slice(0, -5) : slug
  const parts = core.split('-')
  const currentEffort = parts[parts.length - 1]
  const idx = EFFORT_LADDER.indexOf(currentEffort as (typeof EFFORT_LADDER)[number])
  if (idx === -1) return slug

  const nextIdx = Math.min(idx + stepDown, EFFORT_LADDER.length - 1)
  parts[parts.length - 1] = EFFORT_LADDER[nextIdx]
  return `${parts.join('-')}${hasFast ? '-fast' : ''}`
}

/**
 * 动态生成可直接复制的 ~/.cursor/rules/pstack-models.mdc 配置文件
 */
export function generateModelsMdc(tier: BudgetTier): string {
  const tierEffortLabel = tier === 'large' ? 'xhigh' : tier === 'medium' ? 'high' : 'medium'
  const lines = [
    '---',
    'description: pstack per-role model choices (overrides skill defaults)',
    'alwaysApply: true',
    '---',
    '# pstack model configuration. One line per role. Delete a line to fall back to the skill default.',
    '# defaults: 3',
    `# budget: ${tier} (${tierEffortLabel})`,
    ...MODEL_ROLES.map((r) => {
      const resolved = r.defaultModels.map((m) => resolveModelForBudget(m, tier)).join(', ')
      return `${r.role}: ${resolved}`
    }),
  ]
  return lines.join('\n')
}
