import { useEffect, useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  GitBranch,
  Layers,
  LifeBuoy,
  RotateCcw,
  Sparkles,
  Terminal,
  XCircle,
} from 'lucide-react'
import type { SectionId } from '../../types'
import {
  HARNESS_SPECS,
  PLAIN_PROMPT_PARTS,
  PLAIN_RESCUE_LIST,
  QUICKSTART_STEPS,
  REAL_AFTER_TERMINAL,
  REAL_BEFORE_TERMINAL,
  REAL_GIT_DIFF,
  type HarnessId,
} from '../../data/quickstartData'

interface QuickstartViewProps {
  completedSteps: number[]
  initialHarness?: HarnessId
  onToggleStepComplete: (step: number, forceComplete?: boolean) => void
  onResetProgress: () => void
  onNavigate: (section: SectionId) => void
}

/**
 * 独立菜单视图：小白 5 分钟真机实操（Google Antigravity × Codex CLI 等权重实操课）
 * 严格遵循：1 句人话目标 + 1 张清晰配图/真实对比图 + 1 条可复制命令 + 1 句可见结果
 */
export function QuickstartView({
  completedSteps,
  initialHarness = 'antigravity',
  onToggleStepComplete,
  onResetProgress,
  onNavigate,
}: QuickstartViewProps) {
  const [harness, setHarness] = useState<HarnessId>(initialHarness)
  const [currentStep, setCurrentStep] = useState<number>(() => {
    const firstIncomplete = QUICKSTART_STEPS.find((s) => !completedSteps.includes(s.id))
    return firstIncomplete ? firstIncomplete.id : 1
  })
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [enabledParts, setEnabledParts] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(PLAIN_PROMPT_PARTS.map((p) => [p.id, true])),
  )
  const [rescueId, setRescueId] = useState<string>('bro')

  useEffect(() => {
    setHarness(initialHarness)
  }, [initialHarness])

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 1600)
  }

  const activeHarness = HARNESS_SPECS[harness]
  const activeParts = PLAIN_PROMPT_PARTS.filter((p) => enabledParts[p.id])
  const missingParts = PLAIN_PROMPT_PARTS.filter((p) => !enabledParts[p.id])
  const assembledPrompt =
    activeParts.length > 0
      ? harness === 'antigravity'
        ? `/poteto-mode ${activeParts.map((p) => p.fragment).join(' ')}`
        : `codex exec "按 ~/.codex/skills/poteto-mode/SKILL.md 流程执行：${activeParts.map((p) => p.fragment).join(' ')}"`
      : harness === 'antigravity'
        ? '/poteto-mode 帮我把待办统计不对的问题修一下。'
        : 'codex exec "帮我把待办统计不对的问题修一下"'

  const activeRescue = PLAIN_RESCUE_LIST.find((r) => r.id === rescueId) ?? PLAIN_RESCUE_LIST[0]
  const isCurrentDone = completedSteps.includes(currentStep)
  const allDone = completedSteps.length === QUICKSTART_STEPS.length

  const handleCompleteAndNext = () => {
    onToggleStepComplete(currentStep, true)
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1)
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }

  return (
    <div className="space-y-6 animate-fade-up">
      {/* 顶部通俗导言 + Google Antigravity / Codex CLI 等权重双切换卡 */}
      <div className="modernize-card p-6 bg-gradient-to-r from-[#ECF2FF]/75 via-white to-[#E6FFFA]/75 border border-[#5D87FF]/15">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold px-2.5 py-1 rounded-full bg-white text-[#5D87FF] border border-[#5D87FF]/20">
              <Sparkles className="w-3.5 h-3.5" />
              零黑话真机实操课 · 5 步照着跑通
            </span>
            <h2 className="text-[22px] sm:text-[25px] font-extrabold text-[#2A3547] mt-2 leading-snug">
              别背概念，直接挑一个你顺手的工具跑通这 1 个真实小 Bug
            </h2>
            <p className="text-[13.5px] text-[#475569] mt-1 leading-relaxed">
              下面展示的所有命令、报错日志、网页截图与代码改动，都在本机真实跑过一遍。先选你平时用的工具，两条路线完全平等：
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="text-right">
              <div className="text-[11.5px] text-[#5A6A85]">实操进度</div>
              <div className="text-[20px] font-extrabold text-[#5D87FF] font-mono tabular-nums">
                {completedSteps.length} / 5
              </div>
            </div>
            {completedSteps.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onResetProgress()
                  setCurrentStep(1)
                }}
                title="重置实操进度"
                className="p-2 rounded-lg border border-[#DFE5EF] bg-white text-[#5A6A85] hover:text-[#2A3547] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* 等权重双 Harness 选择卡 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-5">
          {(['antigravity', 'codex'] as HarnessId[]).map((id) => {
            const spec = HARNESS_SPECS[id]
            const isSel = harness === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => setHarness(id)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                  isSel
                    ? 'bg-white shadow-[0_8px_22px_rgba(93,135,255,0.16)]'
                    : 'bg-white/75 border-[#EAEFF4] hover:bg-white'
                }`}
                style={{
                  borderColor: isSel ? spec.color : undefined,
                  borderWidth: isSel ? '2px' : '1px',
                }}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[15.5px] font-extrabold text-[#2A3547]">{spec.name}</span>
                    <span
                      className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: spec.bg, color: spec.color }}
                    >
                      {spec.badge}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#5A6A85] mt-1 leading-relaxed">
                    {spec.tagline}
                  </p>
                </div>
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border ${
                    isSel ? 'text-white' : 'border-[#CBD5E1] bg-white'
                  }`}
                  style={isSel ? { backgroundColor: spec.color, borderColor: spec.color } : undefined}
                >
                  {isSel && <Check className="w-3.5 h-3.5" />}
                </span>
              </button>
            )
          })}
        </div>

        {/* 5 步横向进度条 */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mt-5">
          {QUICKSTART_STEPS.map((st) => {
            const done = completedSteps.includes(st.id)
            const active = currentStep === st.id
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setCurrentStep(st.id)}
                className={`text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#5D87FF] text-white border-[#5D87FF] shadow-[0_6px_16px_rgba(93,135,255,0.28)]'
                    : done
                      ? 'bg-[#E6FFFA] text-[#027A74] border-[#13DEB9]/45 hover:bg-[#d8fcf5]'
                      : 'bg-white text-[#5A6A85] border-[#EAEFF4] hover:border-[#5D87FF]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] font-mono font-bold opacity-85">第 {st.id} 步</span>
                  {done ? (
                    <CheckCircle2
                      className={`w-4 h-4 ${active ? 'text-white' : 'text-[#02B3A9]'}`}
                    />
                  ) : (
                    <span className="text-[10.5px] opacity-75">{st.duration}</span>
                  )}
                </div>
                <div className="text-[13px] font-bold mt-1 truncate">{st.shortTitle}</div>
              </button>
            )
          })}
        </div>
      </div>

      {/* ================== 第 1 步：把 pstack 装进你的工具 ================== */}
      {currentStep === 1 && (
        <div className="modernize-card p-6 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#EAEFF4] bg-white p-2 overflow-hidden">
                <img
                  src="./images/doodle-toolbox.jpg"
                  alt="涂鸦图解：平时工具箱盖着，需要才拿对应工具"
                  className="w-full h-auto rounded-lg block"
                />
              </div>
              <p className="text-[12px] text-[#5A6A85] text-center mt-2">
                图解：装 59 个技能不会让 AI 变笨，因为平时工具箱是盖着的，干活时才拿需要的那一把。
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div>
                <span
                  className="text-[11.5px] font-bold px-2.5 py-0.5 rounded-full"
                  style={{ backgroundColor: activeHarness.bg, color: activeHarness.color }}
                >
                  当前实操路线：{activeHarness.name}
                </span>
                <h3 className="text-[20px] font-bold text-[#2A3547] mt-2">
                  {activeHarness.installTitle}
                </h3>
                <p className="text-[13.5px] text-[#475569] mt-1 leading-relaxed">
                  {activeHarness.howItWorksPlain}
                </p>
              </div>

              <div className="rounded-xl bg-[#2A3547] p-4 text-[#E8F7FF]">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[12px] font-semibold text-[#49BEFF]">
                    复制这组命令安装到本机
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText('step1-install', activeHarness.installCmd)}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-white/85 hover:text-white cursor-pointer"
                  >
                    {copiedKey === 'step1-install' ? (
                      <Check className="w-3.5 h-3.5 text-[#13DEB9]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedKey === 'step1-install' ? '已复制' : '复制命令'}
                  </button>
                </div>
                <pre className="font-mono text-[12px] leading-relaxed overflow-x-auto whitespace-pre-wrap">
                  {activeHarness.installCmd}
                </pre>
              </div>

              <div className="rounded-xl bg-[#FAFBFD] border border-[#EAEFF4] p-3.5">
                <div className="text-[12px] font-bold text-[#02B3A9] mb-1">
                  怎么确认装好了？（你会看到的结果）
                </div>
                <pre className="font-mono text-[12px] text-[#2A3547] whitespace-pre-wrap">
                  {activeHarness.verifyInstallCmd}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================== 第 2 步：亲眼看见真实小故障 ================== */}
      {currentStep === 2 && (
        <div className="modernize-card p-6 space-y-5">
          <div>
            <span className="text-[11.5px] font-bold text-[#FA896B] bg-[#FDEDE8] px-2.5 py-0.5 rounded-full">
              第 2 步 · 真实故障现场
            </span>
            <h3 className="text-[20px] font-bold text-[#2A3547] mt-2">
              一个一眼能看懂的真 Bug：删了任务，完成率居然飙到 150%！
            </h3>
            <p className="text-[13.5px] text-[#475569] mt-1 leading-relaxed">
              我们在一个迷你待办小网页里故意埋了个经典坑：代码用额外变量 `doneCount` 记完成数，但删除已完成任务时漏减了 1。结果删掉两条已完成任务后，页面瞬间闹笑话：
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* 左侧真实网页修前截图 */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border-2 border-[#FA896B]/45 bg-[#FFFDFC] p-2 shadow-sm">
                <img
                  src="./images/lab-before-bug.png"
                  alt="真实修前页面截图：总任务 2，已完成 3，完成率 150%"
                  className="w-full h-auto rounded-lg block"
                />
              </div>
              <p className="text-[12px] text-[#D95334] font-semibold text-center mt-2">
                本机真实浏览器实拍：总任务只剩 2 个，已完成却显示 3 个（150%）
              </p>
            </div>

            {/* 右侧真实终端红灯复现 */}
            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-xl bg-[#2A3547] p-4 text-[#E8F7FF]">
                <div className="flex items-center gap-2 text-[12px] font-mono text-[#FA896B] mb-2">
                  <Terminal className="w-4 h-4" />
                  本机真实复现命令与红灯输出
                </div>
                <pre className="font-mono text-[12px] leading-relaxed whitespace-pre-wrap overflow-x-auto text-[#FED7CC]">
                  {REAL_BEFORE_TERMINAL}
                </pre>
              </div>

              <div className="rounded-xl bg-[#FEF5E5]/70 border border-[#FFAE1F]/35 p-4 text-[13px] text-[#7A5100] space-y-1.5">
                <div className="font-bold text-[#9A6700]">为什么这一步必须先做？</div>
                <p className="leading-relaxed">
                  就像修水管前要先打开水龙头亲眼看见哪儿在漏水。只要有一条能稳定报错的命令（`node verify.mjs`），AI 就没法靠嘴糊弄过关。
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================== 第 3 步：发一句大白话指令（裸 AI vs pstack 对比） ================== */}
      {currentStep === 3 && (
        <div className="space-y-6">
          {/* 上半部分：涂鸦图 + 一句大白话 5 要素拼装 */}
          <div className="modernize-card p-6 space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-[#EAEFF4] bg-white p-2">
                  <img
                    src="./images/doodle-dispatcher.jpg"
                    alt="涂鸦图解：只跟一个总管说清目标，它自己选路线"
                    className="w-full h-auto rounded-lg block"
                  />
                </div>
                <p className="text-[12px] text-[#5A6A85] text-center mt-2">
                  图解：你只管说人话定标准，总管自己分步打勾干活。
                </p>
              </div>

              <div className="lg:col-span-7 space-y-3">
                <span className="text-[11.5px] font-bold text-[#5D87FF] bg-[#ECF2FF] px-2.5 py-0.5 rounded-full">
                  第 3 步 · 像对同事说话一样下指令
                </span>
                <h3 className="text-[20px] font-bold text-[#2A3547]">
                  点一点下面 5 个开关，看一句好指令由什么组成
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {PLAIN_PROMPT_PARTS.map((item) => {
                    const on = enabledParts[item.id]
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          setEnabledParts((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                        }
                        className={`text-left p-2.5 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5 ${
                          on
                            ? 'bg-[#ECF2FF]/65 border-[#5D87FF]/45'
                            : 'bg-white border-[#EAEFF4] hover:bg-[#FAFBFD]'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5 border ${
                            on
                              ? 'bg-[#5D87FF] border-[#5D87FF] text-white'
                              : 'bg-white border-[#CBD5E1]'
                          }`}
                        >
                          {on && <Check className="w-3 h-3" />}
                        </span>
                        <div className="min-w-0">
                          <div className="text-[12.5px] font-bold text-[#2A3547]">{item.label}</div>
                          <div className="text-[11.5px] text-[#5A6A85]">{item.plainHint}</div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* 实时生成的双 Harness 指令框 */}
            <div className="rounded-xl bg-[#2A3547] p-4 text-[#E8F7FF]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-[12px] font-semibold text-[#49BEFF]">
                  {activeHarness.name} 直接发送这一句（已包含 {activeParts.length}/5 要素）
                </span>
                <button
                  type="button"
                  onClick={() => copyText('step3-prompt', assembledPrompt)}
                  className="inline-flex items-center gap-1 text-[12px] font-semibold text-white/85 hover:text-white cursor-pointer"
                >
                  {copiedKey === 'step3-prompt' ? (
                    <Check className="w-3.5 h-3.5 text-[#13DEB9]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedKey === 'step3-prompt' ? '已复制' : '复制指令'}
                </button>
              </div>
              <div className="font-mono text-[12.5px] leading-relaxed text-[#E6FFFA]">
                {assembledPrompt}
              </div>
            </div>

            {missingParts.length > 0 && (
              <div className="rounded-xl bg-[#FDEDE8]/70 border border-[#FA896B]/40 p-3.5 text-[12.5px] text-[#7A3524] space-y-1">
                <div className="font-bold text-[#D95334] flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  少了这 {missingParts.length} 项，AI 容易偷懒或跑偏：
                </div>
                {missingParts.map((m) => (
                  <div key={m.id}>
                    • <strong>{m.label}：</strong>
                    {m.missingRisk}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 下半部分：左右对照（普通裸 AI 翻车 vs pstack 怎么干） */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="modernize-card p-5 border border-[#FA896B]/35 bg-[#FFFDFC] space-y-2.5">
              <div className="flex items-center gap-2 text-[#D95334] font-bold text-[14.5px]">
                <XCircle className="w-4 h-4" />
                普通裸 AI 常见的“打补丁式”改法
              </div>
              <p className="text-[13px] text-[#5A2D22] leading-relaxed">
                直接加一句 <code className="font-mono bg-[#FDEDE8] px-1.5 py-0.5 rounded">Math.min(100, rate)</code> 把 150% 硬压成 100%，或者在 `remove()` 里再补一行 `if (target.done) doneCount--`。
              </p>
              <p className="text-[12.5px] text-[#7A3524] pt-2 border-t border-[#FA896B]/20">
                <strong>隐患：</strong>多余变量 `doneCount` 还在，下次加个“一键清空已完成”按钮，150% 的老毛病又会复发。
              </p>
            </div>

            <div className="modernize-card p-5 border border-[#13DEB9]/45 bg-[#FAFFFE] space-y-2.5">
              <div className="flex items-center gap-2 text-[#027A74] font-bold text-[14.5px]">
                <CheckCircle2 className="w-4 h-4" />
                装了 pstack 后的“拔根式”改法
              </div>
              <p className="text-[13px] text-[#164E4A] leading-relaxed">
                先跑复现看到 150% 红灯，再读 <code className="font-mono bg-[#E6FFFA] px-1.5 py-0.5 rounded">Fix Root Causes</code>（从源头修）和 <code className="font-mono bg-[#E6FFFA] px-1.5 py-0.5 rounded">Laziness Protocol</code>（能删就不加），直接<strong>删掉 `doneCount` 变量</strong>，每次由列表实时算。
              </p>
              <p className="text-[12.5px] text-[#027A74] pt-2 border-t border-[#13DEB9]/25">
                <strong>结果：</strong>代码反而变短了，而且以后不管加多少种删除/导入功能，统计数字永远不可能再错！
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================== 第 4 步：真机修前/修后对比图 + 真实 Diff ================== */}
      {currentStep === 4 && (
        <div className="space-y-6">
          <div className="modernize-card p-6 space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-[#EAEFF4] bg-white p-2">
                  <img
                    src="./images/doodle-proof.jpg"
                    alt="涂鸦图解：不听嘴上说修好，必须拍照验收"
                    className="w-full h-auto rounded-lg block"
                  />
                </div>
              </div>
              <div className="lg:col-span-7 space-y-2">
                <span className="text-[11.5px] font-bold text-[#02B3A9] bg-[#E6FFFA] px-2.5 py-0.5 rounded-full">
                  第 4 步 · 眼见为实的验收对比
                </span>
                <h3 className="text-[20px] font-bold text-[#2A3547]">
                  修前 150% 红灯 vs 修后 50% 绿灯，代码反而净删 3 行
                </h3>
                <p className="text-[13.5px] text-[#475569] leading-relaxed">
                  这就是 pstack 最让人上瘾的体验：你不用自己一点点猜代码改对没，先看两张真实前后对比图和绿灯输出，再 10 秒扫一眼干净的改动即可放心合并。
                </p>
                <div className="rounded-xl bg-[#2A3547] p-3.5 text-[#E6FFFA] font-mono text-[12px] leading-relaxed">
                  {REAL_AFTER_TERMINAL}
                </div>
              </div>
            </div>

            {/* 真实网页修前 vs 修后并排实拍对比 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              <div className="space-y-2">
                <div className="text-[12.5px] font-bold text-[#D95334]">修前真实截图（红灯：150%）</div>
                <div className="rounded-xl border-2 border-[#FA896B]/40 p-1.5 bg-white">
                  <img
                    src="./images/lab-before-bug.png"
                    alt="修前真实截图 150%"
                    className="w-full h-auto rounded-lg block"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[12.5px] font-bold text-[#027A74]">修后真实截图（绿灯：50%）</div>
                <div className="rounded-xl border-2 border-[#13DEB9]/55 p-1.5 bg-white">
                  <img
                    src="./images/lab-after-fixed.png"
                    alt="修后真实截图 50%"
                    className="w-full h-auto rounded-lg block"
                  />
                </div>
              </div>
            </div>

            {/* 真实 git diff */}
            <div className="rounded-xl bg-[#2A3547] p-4 text-[#E8F7FF]">
              <div className="text-[12px] font-mono text-[#49BEFF] mb-2">
                本机实测真实 git diff（删除冗余状态，根治失步）
              </div>
              <pre className="font-mono text-[12px] leading-relaxed overflow-x-auto whitespace-pre">
                {REAL_GIT_DIFF}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* ================== 第 5 步：4 句大白话救场口令 + 进阶入口 ================== */}
      {currentStep === 5 && (
        <div className="modernize-card p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#EAEFF4] bg-white p-2">
                <img
                  src="./images/doodle-reviewers.jpg"
                  alt="涂鸦图解：遇到重要改动让三位不同大师互相挑刺"
                  className="w-full h-auto rounded-lg block"
                />
              </div>
              <p className="text-[12px] text-[#5A6A85] text-center mt-2">
                进阶彩蛋：改完核心模块不放心？敲一句 <code className="font-mono text-[#5D87FF]">/interrogate</code> 请三个不同 AI 互相挑刺。
              </p>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <span className="text-[11.5px] font-bold text-[#D98200] bg-[#FEF5E5] px-2.5 py-0.5 rounded-full">
                第 5 步 · 随身 4 句大白话救场口令
              </span>
              <h3 className="text-[20px] font-bold text-[#2A3547]">
                以后实战卡壳时，记住这 4 句话就够了
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PLAIN_RESCUE_LIST.map((item) => {
                  const isSel = item.id === rescueId
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setRescueId(item.id)}
                      className={`text-left p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-2 ${
                        isSel
                          ? 'bg-[#ECF2FF]/80 border-[#5D87FF]/50 text-[#2A3547]'
                          : 'bg-white border-[#EAEFF4] text-[#5A6A85] hover:bg-[#FAFBFD]'
                      }`}
                    >
                      <LifeBuoy
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isSel ? 'text-[#5D87FF]' : 'text-[#7C8FAC]'
                        }`}
                      />
                      <span className="text-[12.5px] font-semibold leading-snug">
                        {item.situation}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="rounded-xl bg-[#2A3547] p-4 text-[#E6FFFA]">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11.5px] font-semibold text-[#49BEFF]">直接发这一句</span>
                  <button
                    type="button"
                    onClick={() => copyText(`r-${activeRescue.id}`, activeRescue.sayThis)}
                    className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-white/85 hover:text-white cursor-pointer"
                  >
                    {copiedKey === `r-${activeRescue.id}` ? (
                      <Check className="w-3.5 h-3.5 text-[#13DEB9]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedKey === `r-${activeRescue.id}` ? '已复制' : '复制'}
                  </button>
                </div>
                <div className="font-mono text-[12.5px] leading-relaxed">{activeRescue.sayThis}</div>
                <div className="text-[12px] text-[#CBD5E1] mt-2 pt-2 border-t border-white/10">
                  效果：{activeRescue.result}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#EAEFF4]">
            <div className="text-[14px] font-bold text-[#2A3547] mb-3">
              恭喜跑通！想继续深挖原理，可以点下面任意一个专题：
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {[
                {
                  id: 'playbooks' as SectionId,
                  title: '场景路由模拟器',
                  desc: '输入你的需求，看总管会选 22 套流程里的哪一套',
                  icon: GitBranch,
                  color: '#02B3A9',
                },
                {
                  id: 'models' as SectionId,
                  title: '三模型预算配置',
                  desc: '自由切换省钱/均衡/高深档位，一键抄配置文件',
                  icon: Cpu,
                  color: '#7C5CFC',
                },
                {
                  id: 'architecture' as SectionId,
                  title: '五层架构全景图',
                  desc: '点开每一层，看懂 pstack 背后的工程设计巧思',
                  icon: Layers,
                  color: '#5D87FF',
                },
                {
                  id: 'skills' as SectionId,
                  title: '59 技能全景词典',
                  desc: '用到哪个查哪个，每个都带现成中文大白话说明',
                  icon: BookOpen,
                  color: '#FFAE1F',
                },
              ].map((nav) => {
                const Icon = nav.icon
                return (
                  <button
                    key={nav.id}
                    type="button"
                    onClick={() => onNavigate(nav.id)}
                    className="text-left p-4 rounded-xl border border-[#EAEFF4] bg-white hover:border-[#5D87FF]/50 hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <Icon className="w-5 h-5 mb-2" style={{ color: nav.color }} />
                    <div className="text-[14px] font-bold text-[#2A3547]">{nav.title}</div>
                    <p className="text-[12px] text-[#5A6A85] mt-1 leading-relaxed">{nav.desc}</p>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* 底部翻步控制栏 */}
      <div className="modernize-card px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={currentStep === 1}
          onClick={() => setCurrentStep((s) => Math.max(1, s - 1))}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] text-[13px] font-semibold border transition-colors ${
            currentStep === 1
              ? 'border-[#EAEFF4] text-[#CBD5E1] cursor-not-allowed'
              : 'border-[#DFE5EF] text-[#2A3547] hover:bg-[#F2F6FA] cursor-pointer'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          上一步
        </button>

        <div className="text-[12.5px] text-[#5A6A85] hidden sm:block">
          {allDone
            ? '已全部走通 5/5 步！你可以随时切换顶部 Antigravity / Codex 对比两条路线。'
            : `当前第 ${currentStep} / 5 步 · 进度自动保存在本机`}
        </div>

        <button
          type="button"
          onClick={handleCompleteAndNext}
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-[8px] bg-[#5D87FF] hover:bg-[#4570EA] text-white text-[13px] font-semibold shadow-[0_6px_14px_rgba(93,135,255,0.28)] transition-all cursor-pointer"
        >
          {currentStep < 5 ? (
            <>
              {isCurrentDone ? '进入下一步' : '看懂了，下一步'}
              <ArrowRight className="w-4 h-4" />
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4" />
              {isCurrentDone ? '已完成全部实操' : '标记通关（5/5）'}
            </>
          )}
        </button>
      </div>
    </div>
  )
}
