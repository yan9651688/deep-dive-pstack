import { useState } from 'react'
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
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react'
import type { SectionId } from '../../types'
import {
  PLATFORM_SETUPS,
  PROMPT_INGREDIENTS,
  QUICKSTART_STEPS,
  RESCUE_SCENARIOS,
  SIMULATION_FRAMES,
  type ClientPlatform,
} from '../../data/quickstartData'

interface QuickstartViewProps {
  completedSteps: number[]
  onToggleStepComplete: (step: number, forceComplete?: boolean) => void
  onResetProgress: () => void
  onNavigate: (section: SectionId) => void
}

/**
 * 独立菜单视图：小白 5 分钟上手（基于 pstack 官方指南 CSV 导出丢行真实案例的交互式做中学教程）
 */
export function QuickstartView({
  completedSteps,
  onToggleStepComplete,
  onResetProgress,
  onNavigate,
}: QuickstartViewProps) {
  const [currentStep, setCurrentStep] = useState<number>(() => {
    const firstIncomplete = QUICKSTART_STEPS.find((s) => !completedSteps.includes(s.id))
    return firstIncomplete ? firstIncomplete.id : 1
  })

  // Step 1: 跨平台安装切换
  const [platform, setPlatform] = useState<ClientPlatform>('cursor')
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  // Step 2: 5 要素 Prompt 拼装器
  const [enabledParts, setEnabledParts] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(PROMPT_INGREDIENTS.map((p) => [p.id, p.defaultOn])),
  )

  // Step 3: 4 帧仿真回放
  const [frameIdx, setFrameIdx] = useState<number>(0)

  // Step 4: 救场口令选择
  const [rescueId, setRescueId] = useState<string>('prove')

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 1600)
  }

  const activePlatform = PLATFORM_SETUPS.find((p) => p.id === platform)!
  const activeParts = PROMPT_INGREDIENTS.filter((p) => enabledParts[p.id])
  const missingParts = PROMPT_INGREDIENTS.filter((p) => !enabledParts[p.id])
  const assembledPrompt =
    activeParts.length > 0
      ? `/poteto-mode ${activeParts.map((p) => p.fragment).join(' ')}`
      : '/poteto-mode 帮我看看导出接口有点问题，修一下。'

  const activeFrame = SIMULATION_FRAMES[frameIdx]
  const activeRescue = RESCUE_SCENARIOS.find((r) => r.id === rescueId) ?? RESCUE_SCENARIOS[0]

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
      {/* 顶部任务背景卡 + 5 步横向进度导航 */}
      <div className="modernize-card p-6 bg-gradient-to-r from-[#ECF2FF]/80 via-white to-[#E6FFFA]/75 border border-[#5D87FF]/15">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[11.5px] font-bold px-2.5 py-1 rounded-full bg-white text-[#5D87FF] border border-[#5D87FF]/20">
              小白 5 分钟通关实战 · 改编自 pstack 官方指南
            </div>
            <h2 className="text-[22px] sm:text-[24px] font-extrabold text-[#2A3547] mt-2">
              只用 1 个真实故障案例，跑通 pstack 完整闭环
            </h2>
            <p className="text-[13.5px] text-[#475569] mt-1 leading-relaxed">
              忘掉 59 个技能清单和 24 条原则名。假设你刚接到一个常见线上故障：
              <strong className="text-[#2A3547]">
                “昨天上线后 CSV 导出会丢掉最后一行（任务 ID 4812）”
              </strong>
              。跟着下面 5 步走一遍，你就彻底明白 pstack 怎么用。
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right">
              <div className="text-[12px] text-[#5A6A85]">通关进度</div>
              <div className="text-[20px] font-extrabold text-[#5D87FF] font-mono tabular-nums">
                {completedSteps.length} / {QUICKSTART_STEPS.length}
              </div>
            </div>
            {completedSteps.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onResetProgress()
                  setCurrentStep(1)
                }}
                title="重置学习进度"
                className="p-2 rounded-lg border border-[#DFE5EF] bg-white text-[#5A6A85] hover:text-[#2A3547] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* 5 步可点击步进器 */}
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
                  <span className="text-[11px] font-mono font-bold opacity-85">STEP {st.id}</span>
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

      {/* ================== STEP 1：安装与预算定档 ================== */}
      {currentStep === 1 && (
        <div className="modernize-card p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAEFF4]">
            <div>
              <span className="text-[11.5px] font-bold text-[#5D87FF] bg-[#ECF2FF] px-2.5 py-0.5 rounded-full">
                Step 1 · 准备工作
              </span>
              <h3 className="text-[20px] font-bold text-[#2A3547] mt-2">
                安装插件，并运行 /setup-pstack 选定预算档位
              </h3>
            </div>

            {/* 三端平台切换 */}
            <div className="flex flex-wrap gap-1.5 bg-[#F2F6FA] p-1 rounded-lg">
              {PLATFORM_SETUPS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlatform(p.id)}
                  className={`px-3 py-1.5 rounded-md text-[12px] font-semibold transition-colors cursor-pointer ${
                    platform === p.id
                      ? 'bg-white text-[#5D87FF] shadow-xs'
                      : 'text-[#5A6A85] hover:text-[#2A3547]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* 动作 1 */}
            <div className="rounded-xl border border-[#EAEFF4] bg-[#FAFBFD] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold text-[#2A3547]">1）安装 pstack 插件</span>
                <button
                  type="button"
                  onClick={() => copyText('install', activePlatform.installCmd)}
                  className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#5D87FF] hover:text-[#4570EA] cursor-pointer"
                >
                  {copiedKey === 'install' ? (
                    <Check className="w-3.5 h-3.5 text-[#02B3A9]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedKey === 'install' ? '已复制' : '复制'}
                </button>
              </div>
              <pre className="rounded-lg bg-[#2A3547] text-[#E8F7FF] p-3.5 font-mono text-[12.5px] leading-relaxed overflow-x-auto">
                {activePlatform.installCmd}
              </pre>
              <p className="text-[12.5px] text-[#5A6A85] leading-relaxed">
                <strong className="text-[#2A3547]">可见结果：</strong>
                插件安装后 58/59 个技能保持静默，不会干扰普通闲聊。
              </p>
            </div>

            {/* 动作 2 */}
            <div className="rounded-xl border border-[#EAEFF4] bg-[#FAFBFD] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold text-[#2A3547]">
                  2）配置模型与推理预算（新手推荐选 medium）
                </span>
                <button
                  type="button"
                  onClick={() => copyText('setup', activePlatform.setupCmd)}
                  className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#5D87FF] hover:text-[#4570EA] cursor-pointer"
                >
                  {copiedKey === 'setup' ? (
                    <Check className="w-3.5 h-3.5 text-[#02B3A9]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedKey === 'setup' ? '已复制' : '复制'}
                </button>
              </div>
              <pre className="rounded-lg bg-[#2A3547] text-[#E8F7FF] p-3.5 font-mono text-[12.5px] leading-relaxed overflow-x-auto">
                {activePlatform.setupCmd}
              </pre>
              <p className="text-[12.5px] text-[#5A6A85] leading-relaxed">
                <strong className="text-[#2A3547]">可见结果：</strong>
                自动探测可用模型并写入{' '}
                <code className="font-mono text-[#5D87FF]">{activePlatform.configPath}</code>。
              </p>
            </div>
          </div>

          {/* 新手关键提醒 */}
          <div className="rounded-xl bg-[#E6FFFA]/65 border border-[#13DEB9]/40 p-4 space-y-1.5 text-[13px] text-[#164E4A]">
            <div className="font-bold text-[#027A74]">
              小白必看：/setup-pstack 最后会问你“要不要生成 verify-&lt;app&gt; 验证技能”，建议选 Yes
            </div>
            <p className="leading-relaxed">
              这是官方指南里投资回报比最高的一步：有了项目本地验证技能，代理改完代码就能像真人一样自己跑应用核验，而不是每次都丢回来让你手工点测。{activePlatform.tip}
            </p>
          </div>
        </div>
      )}

      {/* ================== STEP 2：拼装第一条 5 要素 Prompt ================== */}
      {currentStep === 2 && (
        <div className="modernize-card p-6 space-y-5">
          <div className="pb-4 border-b border-[#EAEFF4]">
            <span className="text-[11.5px] font-bold text-[#02B3A9] bg-[#E6FFFA] px-2.5 py-0.5 rounded-full">
              Step 2 · 互动拼装器
            </span>
            <h3 className="text-[20px] font-bold text-[#2A3547] mt-2">
              记住这 5 个要素，你不需要背任何技能名
            </h3>
            <p className="text-[13.5px] text-[#5A6A85] mt-1">
              试着点击开关下面的 5 个要素，观察 Prompt 如何变化、缺了哪一项会让代理踩坑：
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            {/* 左侧 5 要素交互开关 */}
            <div className="xl:col-span-6 space-y-2.5">
              {PROMPT_INGREDIENTS.map((item) => {
                const on = enabledParts[item.id]
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setEnabledParts((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                      on
                        ? 'bg-[#ECF2FF]/60 border-[#5D87FF]/45'
                        : 'bg-white border-[#EAEFF4] hover:bg-[#FAFBFD]'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                        on
                          ? 'bg-[#5D87FF] border-[#5D87FF] text-white'
                          : 'bg-white border-[#CBD5E1]'
                      }`}
                    >
                      {on && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <span className="text-[13.5px] font-bold text-[#2A3547]">{item.label}</span>
                        <span className="text-[11.5px] text-[#5A6A85]">{item.role}</span>
                      </div>
                      <div className="text-[12.5px] text-[#3B5BDB] font-mono mt-1">
                        “{item.fragment}”
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* 右侧实时生成的 Prompt 预览与风险诊断 */}
            <div className="xl:col-span-6 space-y-4">
              <div className="rounded-xl bg-[#2A3547] p-4 text-[#E8F7FF]">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[12px] font-semibold text-[#49BEFF]">
                    实时拼装结果（已选 {activeParts.length}/5 要素）
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText('prompt', assembledPrompt)}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-white/85 hover:text-white cursor-pointer"
                  >
                    {copiedKey === 'prompt' ? (
                      <Check className="w-3.5 h-3.5 text-[#13DEB9]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedKey === 'prompt' ? '已复制' : '复制发送'}
                  </button>
                </div>
                <div className="font-mono text-[13px] leading-relaxed text-[#E6FFFA]">
                  {assembledPrompt}
                </div>
              </div>

              {missingParts.length === 0 ? (
                <div className="rounded-xl bg-[#E6FFFA] border border-[#13DEB9]/45 p-4 text-[13px] text-[#027A74]">
                  <div className="font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    满分 5 要素提示词！
                  </div>
                  <p className="mt-1 text-[#164E4A] leading-relaxed">
                    注意你<strong>刻意省略了两个东西</strong>：没有指定“应该怎么改（how）”，也没有一上来塞入你的“猜测原因”。把诊断空间留给代理，往往能挖出比猜测更深的根因。
                  </p>
                </div>
              ) : (
                <div className="rounded-xl bg-[#FDEDE8]/70 border border-[#FA896B]/40 p-4 space-y-2">
                  <div className="text-[13px] font-bold text-[#D95334] flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" />
                    当前缺失 {missingParts.length} 项要素，可能导致的踩坑：
                  </div>
                  <ul className="space-y-1 text-[12.5px] text-[#7A3524]">
                    {missingParts.map((m) => (
                      <li key={m.id}>
                        • <strong>缺{m.label.slice(3)}：</strong>
                        {m.missingRisk}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================== STEP 3：后台黑盒 4 帧仿真回放 ================== */}
      {currentStep === 3 && (
        <div className="modernize-card p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAEFF4]">
            <div>
              <span className="text-[11.5px] font-bold text-[#7C5CFC] bg-[#F3F0FF] px-2.5 py-0.5 rounded-full">
                Step 3 · 拆开黑盒
              </span>
              <h3 className="text-[20px] font-bold text-[#2A3547] mt-2">
                发出 Prompt 后，/poteto-mode 在后台依次发生了什么？
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setFrameIdx((i) => (i + 1) % SIMULATION_FRAMES.length)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#5D87FF] hover:bg-[#4570EA] text-white text-[12.5px] font-semibold cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              播放下一帧 ({frameIdx + 1}/{SIMULATION_FRAMES.length})
            </button>
          </div>

          {/* 4 帧切换胶囊 */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {SIMULATION_FRAMES.map((fr, idx) => {
              const isSel = idx === frameIdx
              return (
                <button
                  key={fr.step}
                  type="button"
                  onClick={() => setFrameIdx(idx)}
                  className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                    isSel
                      ? 'bg-white shadow-[0_8px_20px_rgba(93,135,255,0.14)]'
                      : 'bg-[#FAFBFD] border-[#EAEFF4] hover:bg-white'
                  }`}
                  style={{
                    borderColor: isSel ? fr.color : undefined,
                    borderWidth: isSel ? '2px' : '1px',
                  }}
                >
                  <div className="text-[12px] font-bold" style={{ color: fr.color }}>
                    {fr.phase}
                  </div>
                  <div className="text-[12.5px] font-semibold text-[#2A3547] mt-1">{fr.tag}</div>
                </button>
              )
            })}
          </div>

          {/* 当前帧主舞台 */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
            <div className="xl:col-span-7 rounded-xl bg-[#2A3547] p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[12px] font-mono text-[#49BEFF] mb-3">
                  <Terminal className="w-4 h-4" />
                  模拟运行态输出 · {activeFrame.phase}
                </div>
                <pre className="font-mono text-[12.5px] text-[#E8F7FF] leading-relaxed whitespace-pre-wrap overflow-x-auto">
                  {activeFrame.terminalOutput}
                </pre>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center gap-2">
                <span className="text-[11px] text-[#94A3B8]">本帧实际读取文件：</span>
                {activeFrame.skillsLoaded.map((s) => (
                  <span
                    key={s}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/10 text-[#E6FFFA]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="xl:col-span-5 rounded-xl border border-[#EAEFF4] bg-[#FAFBFD] p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span
                  className="inline-block text-[11.5px] font-bold px-2.5 py-0.5 rounded-full"
                  style={{ backgroundColor: activeFrame.bg, color: activeFrame.color }}
                >
                  {activeFrame.tag}
                </span>
                <h4 className="text-[17px] font-bold text-[#2A3547]">{activeFrame.actionTitle}</h4>
                <p className="text-[13.5px] text-[#475569] leading-relaxed">
                  {activeFrame.behindTheScenes}
                </p>
              </div>
              <div className="rounded-lg bg-white border border-[#EAEFF4] p-3.5 text-[12.5px] text-[#2A3547]">
                <strong className="text-[#5D87FF]">为什么这一步关键：</strong>
                {activeFrame.whyItMatters}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================== STEP 4：中途救场 4 招 ================== */}
      {currentStep === 4 && (
        <div className="modernize-card p-6 space-y-5">
          <div className="pb-4 border-b border-[#EAEFF4]">
            <span className="text-[11.5px] font-bold text-[#D98200] bg-[#FEF5E5] px-2.5 py-0.5 rounded-full">
              Step 4 · 新手安全网
            </span>
            <h3 className="text-[20px] font-bold text-[#2A3547] mt-2">
              中途卡住或代理跑偏？只需这 4 句救场口令
            </h3>
            <p className="text-[13.5px] text-[#5A6A85] mt-1">
              不用从头重开对话。点选你最可能遇到的窘境，直接看对应的一句话纠偏法：
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-5 space-y-2.5">
              {RESCUE_SCENARIOS.map((item) => {
                const isSel = item.id === rescueId
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRescueId(item.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isSel
                        ? 'bg-[#ECF2FF]/80 border-[#5D87FF]/50 text-[#2A3547]'
                        : 'bg-white border-[#EAEFF4] text-[#5A6A85] hover:bg-[#FAFBFD]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <LifeBuoy
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isSel ? 'text-[#5D87FF]' : 'text-[#7C8FAC]'
                        }`}
                      />
                      <span className="text-[13px] font-semibold leading-snug">{item.symptom}</span>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="lg:col-span-7 rounded-xl border border-[#EAEFF4] bg-[#FAFBFD] p-5 space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[12px] font-bold uppercase tracking-wider text-[#5D87FF]">
                    直接发送这一句
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(`rescue-${activeRescue.id}`, activeRescue.command)}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#5D87FF] cursor-pointer"
                  >
                    {copiedKey === `rescue-${activeRescue.id}` ? (
                      <Check className="w-3.5 h-3.5 text-[#02B3A9]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedKey === `rescue-${activeRescue.id}` ? '已复制' : '复制口令'}
                  </button>
                </div>
                <div className="rounded-xl bg-[#2A3547] text-[#E6FFFA] p-4 font-mono text-[13px] leading-relaxed">
                  {activeRescue.command}
                </div>
              </div>

              <div className="rounded-xl bg-white border border-[#EAEFF4] p-4 space-y-2.5 text-[13px]">
                <p className="text-[#2A3547] leading-relaxed">
                  <strong className="text-[#02B3A9]">发送后会发生什么：</strong>
                  {activeRescue.whatHappens}
                </p>
                <p className="text-[#5A6A85] leading-relaxed pt-2 border-t border-[#EAEFF4]">
                  <strong className="text-[#2A3547]">适用时机：</strong>
                  {activeRescue.whenToUse}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================== STEP 5：验收成果与解锁进阶 ================== */}
      {currentStep === 5 && (
        <div className="modernize-card p-6 space-y-5">
          <div className="pb-4 border-b border-[#EAEFF4]">
            <span className="text-[11.5px] font-bold text-[#02B3A9] bg-[#E6FFFA] px-2.5 py-0.5 rounded-full">
              Step 5 · 验收与进阶地图
            </span>
            <h3 className="text-[20px] font-bold text-[#2A3547] mt-2">
              这就是 pstack 最终交到你手上的“可审计交付简报”
            </h3>
          </div>

          <div className="rounded-xl border border-[#13DEB9]/45 bg-[#FAFFFE] p-5 space-y-3">
            <div className="font-mono text-[13px] font-bold text-[#2A3547]">
              PR: fix(export): flush trailing CSV chunk on EOF (#4812)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[12.5px]">
              <div className="rounded-lg bg-white border border-[#EAEFF4] p-3.5">
                <div className="font-bold text-[#5D87FF] mb-1">1. Why &amp; 根因</div>
                <p className="text-[#475569] leading-relaxed">
                  `streamWriter.ts:84` 在 EOF 前未刷新尾部不足一个 batch 的记录，导致 60k 导出稳定丢失最后 1 行。
                </p>
              </div>
              <div className="rounded-lg bg-white border border-[#EAEFF4] p-3.5">
                <div className="font-bold text-[#02B3A9] mb-1">2. 真实运行证据</div>
                <p className="text-[#475569] font-mono leading-relaxed">
                  修前：59,999 / 60,000 (FAIL)
                  <br />
                  修后：60,000 / 60,000 (PASS)
                  <br />
                  改动：1 file (+4 / -2)
                </p>
              </div>
              <div className="rounded-lg bg-white border border-[#EAEFF4] p-3.5">
                <div className="font-bold text-[#FFAE1F] mb-1">3. 引用的原则与决策</div>
                <p className="text-[#475569] leading-relaxed">
                  已读 `Fix Root Causes` 与 `Laziness Protocol`：直接在写入器边界修复 flush，不新增外层兼容补丁。
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="text-[14px] font-bold text-[#2A3547] mb-3">
              恭喜跑通核心闭环！接下来推荐继续探索这 4 个模块：
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {[
                {
                  id: 'playbooks' as SectionId,
                  title: 'Playbook 路由模拟器',
                  desc: '输入你手头真实需求，看看命中的是 22 套里的哪一套',
                  icon: GitBranch,
                  color: '#02B3A9',
                },
                {
                  id: 'models' as SectionId,
                  title: '三模型预算配置器',
                  desc: '导出专属 large / medium / small 模型路由规则',
                  icon: Cpu,
                  color: '#7C5CFC',
                },
                {
                  id: 'architecture' as SectionId,
                  title: '五层架构与上下文',
                  desc: '看懂 58/59 技能静默与 worker.md 注入的底层原理',
                  icon: Layers,
                  color: '#5D87FF',
                },
                {
                  id: 'skills' as SectionId,
                  title: '59 技能全景库',
                  desc: '按需查阅全部 35 功能技能与 24 条工程原则源码',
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

      {/* 底部统一翻步与完成确认栏 */}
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
          {allDone ? '已全部通关 5/5 步！进度已保存在本机浏览器。' : `当前第 ${currentStep} / 5 步 · 进度自动保存`}
        </div>

        <button
          type="button"
          onClick={handleCompleteAndNext}
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-[8px] bg-[#5D87FF] hover:bg-[#4570EA] text-white text-[13px] font-semibold shadow-[0_6px_14px_rgba(93,135,255,0.28)] transition-all cursor-pointer"
        >
          {currentStep < 5 ? (
            <>
              {isCurrentDone ? '进入下一步' : '已掌握，进入下一步'}
              <ArrowRight className="w-4 h-4" />
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4" />
              {isCurrentDone ? '已完成全部上手步骤' : '标记通关（5/5）'}
            </>
          )}
        </button>
      </div>
    </div>
  )
}
