import { useState } from 'react'
import {
  ArrowRight,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  GitBranch,
  Github,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import type { SectionId } from '../../types'
import {
  CodeGrowthSparklineCard,
  ContextPurityDonutCard,
  DomainOverviewBarChart,
  EvolutionTimelineCard,
} from '../charts/ModernizeCharts'
import { MODEL_ROLES } from '../../data/modelsData'
import {
  AUTHOR_GITHUB_HANDLE,
  AUTHOR_GITHUB_URL,
  AUTHOR_NAME,
  AUTHOR_WECHAT_QR,
  PROJECT_REPO_URL,
  REFERENCE_REPORT_URL,
} from '../../data/pstackData'
import { OnboardingBanner } from '../layout/OnboardingBanner'

interface OverviewDashboardProps {
  onNavigate: (id: SectionId) => void
  onOpenWeChat: () => void
  showOnboardingBanner: boolean
  quickstartCompletedCount: number
  onDismissOnboarding: () => void
}

const PRIORITY_BADGE_MAP = {
  execution: { label: 'xhigh 主力', bg: '#5D87FF', text: '#FFFFFF' },
  panel: { label: '3-Family 面板', bg: '#7C5CFC', text: '#FFFFFF' },
  judge: { label: '异厂盲评', bg: '#FA896B', text: '#FFFFFF' },
  fanout: { label: '并发扇出', bg: '#13DEB9', text: '#FFFFFF' },
}

const FEATURE_CARDS: {
  section: SectionId
  title: string
  subtitle: string
  metric: string
  tag: string
  gradient: string
  accent: string
  icon: typeof Layers
}[] = [
  {
    section: 'architecture',
    title: '五层认知调度架构图',
    subtitle: '可点击逐层拆解单入口分派、上下文零污染与反馈飞轮。',
    metric: '5 层联动',
    tag: '交互架构图',
    gradient: 'from-[#ECF2FF] via-[#F5F8FF] to-[#E8F7FF]',
    accent: '#5D87FF',
    icon: Layers,
  },
  {
    section: 'playbooks',
    title: 'Playbook 路由模拟器',
    subtitle: '输入真实研发场景，实时推演 /poteto-mode 的调度路线。',
    metric: '22 套流程',
    tag: '交互模拟器',
    gradient: 'from-[#E6FFFA] via-[#F2FFFC] to-[#E8F7FF]',
    accent: '#02B3A9',
    icon: GitBranch,
  },
  {
    section: 'verification',
    title: '双轨验证 × 形式化证明',
    subtitle: '拆解 18,185 行 TLA+/Lean 4 状态图引擎与五级防御阶梯。',
    metric: '22,236 行',
    tag: 'v0.15.50 新演进',
    gradient: 'from-[#F3F0FF] via-[#F8F6FF] to-[#ECF2FF]',
    accent: '#7C5CFC',
    icon: ShieldCheck,
  },
  {
    section: 'models',
    title: '三模型预算配置器',
    subtitle: '动态切换 large/medium/small 档位并生成 pstack-models.mdc。',
    metric: '3 大模型族',
    tag: '实时配置器',
    gradient: 'from-[#FEF5E5] via-[#FFF9EE] to-[#FDEDE8]',
    accent: '#E69100',
    icon: Cpu,
  },
]

const QUICK_CMDS = [
  { key: 'install', label: '安装插件', cmd: '/add-plugin pstack' },
  { key: 'setup', label: '配置模型预算', cmd: '/setup-pstack' },
  { key: 'mode', label: '启动核心模式', cmd: '/poteto-mode 先复现并根因修复空闲滚动漂移，给出实测证据' },
]

/**
 * 首页总览仪表盘 — 精准对齐 Modernize React Free Dashboard 的 8/4 + 4/8 + 4-Card 空间节奏
 */
export function OverviewDashboard({
  onNavigate,
  onOpenWeChat,
  showOnboardingBanner,
  quickstartCompletedCount,
  onDismissOnboarding,
}: OverviewDashboardProps) {
  const [cmdTab, setCmdTab] = useState<'install' | 'setup' | 'mode'>('install')
  const [copied, setCopied] = useState(false)
  const activeCmd = QUICK_CMDS.find((c) => c.key === cmdTab)!

  const copyQuickCmd = () => {
    navigator.clipboard?.writeText(activeCmd.cmd)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="space-y-6 animate-fade-up">
      {/* 首次访问非阻断式新手 5 分钟引导条 */}
      {showOnboardingBanner && (
        <OnboardingBanner
          completedCount={quickstartCompletedCount}
          totalSteps={5}
          onStartQuickstart={() => onNavigate('quickstart')}
          onDismiss={onDismissOnboarding}
        />
      )}
      {/* 顶部精炼欢迎条（融合 inside-pstack-zh 核心名言 + 快速命令体验，保持 Modernize 极简清爽气质） */}
      <div className="modernize-card p-6 bg-gradient-to-r from-[#ECF2FF] via-[#F6F9FF] to-[#E8F7FF] border border-[#5D87FF]/15">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-center">
          <div className="xl:col-span-7 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#5D87FF] bg-white/90 px-3 py-1 rounded-full shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              基于 cursor/plugins/pstack v0.15.50 真实源码二次深研
            </div>
            <h2 className="text-[24px] sm:text-[28px] font-extrabold text-[#2A3547] tracking-tight leading-snug">
              “想要走得快，先把事情挖透。”
            </h2>
            <p className="text-[14px] text-[#475569] leading-relaxed max-w-2xl">
              <strong className="text-[#2A3547]">pstack</strong> 是 React 核心团队成员 Lauren Tan (poteto)
              在 Cursor 打造的工程级 AI 代理工作流。它用{' '}
              <strong className="text-[#5D87FF]">1 个总控入口 + 59 个技能 + 22 套 Playbook + 2.2 万行脚本门禁</strong>
              ，把“写大量 AI Slop 垃圾代码”扭转为“写更少、更稳、经实证或数学证明的高质量代码”。
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('architecture')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#5D87FF] hover:bg-[#4570EA] text-white text-[13px] font-semibold shadow-[0_6px_16px_rgba(93,135,255,0.3)] transition-all cursor-pointer"
              >
                先看五层架构图
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('philosophy')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-white hover:bg-[#F8FAFC] text-[#2A3547] border border-[#DFE5EF] text-[13px] font-semibold transition-colors cursor-pointer"
              >
                对比 v0.15.25 → v0.15.50 演进
              </button>
              <a
                href={REFERENCE_REPORT_URL}
                target="_blank"
                rel="noreferrer"
                className="text-[12.5px] text-[#5A6A85] hover:text-[#5D87FF] underline underline-offset-4"
              >
                原中文报告参考 ↗
              </a>
            </div>
          </div>

          {/* 右侧：快捷命令切换器 */}
          <div className="xl:col-span-5 bg-white/95 rounded-xl p-4 border border-[#EAEFF4] shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-1.5">
                {QUICK_CMDS.map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setCmdTab(c.key as 'install' | 'setup' | 'mode')}
                    className={`px-2.5 py-1 rounded-md text-[12px] font-semibold transition-colors cursor-pointer ${
                      cmdTab === c.key
                        ? 'bg-[#5D87FF] text-white'
                        : 'text-[#5A6A85] hover:bg-[#F2F6FA]'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={copyQuickCmd}
                className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#5D87FF] hover:text-[#4570EA] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? '已复制' : '复制'}
              </button>
            </div>
            <div className="rounded-lg bg-[#2A3547] text-[#E8F7FF] px-3.5 py-3 font-mono text-[12.5px] leading-relaxed overflow-x-auto">
              <span className="text-[#49BEFF] select-none">$ </span>
              {activeCmd.cmd}
            </div>
            <div className="grid grid-cols-4 gap-2 mt-3 pt-3 border-t border-[#EAEFF4] text-center">
              {[
                { v: '59', l: '技能' },
                { v: '22', l: 'Playbook' },
                { v: '24', l: '工程原则' },
                { v: '22.2k', l: '脚本行' },
              ].map((stat) => (
                <div key={stat.l}>
                  <div className="text-[15px] font-extrabold text-[#2A3547] tabular-nums">{stat.v}</div>
                  <div className="text-[11px] text-[#7C8FAC]">{stat.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 1：精准复刻 Modernize 8 cols + 4 cols 堆叠两卡 */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        <div className="xl:col-span-8">
          <DomainOverviewBarChart />
        </div>
        <div className="xl:col-span-4 flex flex-col gap-6 justify-between">
          <ContextPurityDonutCard />
          <CodeGrowthSparklineCard />
        </div>
      </div>

      {/* Row 2：精准复刻 Modernize 4 cols Timeline + 8 cols Performance Table */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        <div className="xl:col-span-4">
          <EvolutionTimelineCard />
        </div>
        <div className="xl:col-span-8">
          <div className="modernize-card p-6 h-full flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-[18px] font-semibold text-[#2A3547]">
                  核心角色模型路由一览（# defaults: 3）
                </h3>
                <p className="text-[13px] text-[#5A6A85] mt-0.5">
                  v0.15.50 最新三模型家族协同策略：主力 Opus 5.5 -fast + Fable / Gemini 跨厂制衡
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('models')}
                className="text-[12.5px] font-semibold text-[#5D87FF] hover:text-[#4570EA] inline-flex items-center gap-1 cursor-pointer"
              >
                打开预算模拟器
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EAEFF4] text-[12px] font-semibold text-[#5A6A85]">
                    <th className="py-3 pr-3">#</th>
                    <th className="py-3 px-3">工程角色</th>
                    <th className="py-3 px-3">默认模型分配（large 预算）</th>
                    <th className="py-3 px-3">调度类型</th>
                    <th className="py-3 pl-3 text-right">核心目标</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAEFF4] text-[13px]">
                  {MODEL_ROLES.slice(0, 6).map((role, idx) => {
                    const badge = PRIORITY_BADGE_MAP[role.category]
                    return (
                      <tr key={role.id} className="hover:bg-[#F6F9FC] transition-colors">
                        <td className="py-3.5 pr-3 font-semibold text-[#2A3547] tabular-nums">
                          {idx + 1}
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="font-semibold text-[#2A3547]">{role.zhRole}</div>
                          <div className="text-[11.5px] font-mono text-[#7C8FAC]">{role.role}</div>
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="flex flex-wrap gap-1">
                            {role.defaultModels.map((m) => (
                              <span
                                key={m}
                                className="font-mono text-[11px] bg-[#F2F6FA] text-[#2A3547] px-2 py-0.5 rounded"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-3.5 px-3">
                          <span
                            className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap"
                            style={{ backgroundColor: badge.bg, color: badge.text }}
                          >
                            {badge.label}
                          </span>
                        </td>
                        <td className="py-3.5 pl-3 text-right text-[12.5px] text-[#5A6A85] max-w-[200px]">
                          {role.purpose}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3：致敬 Modernize 底部 4-Card 网格（带顶部插画氛围区 + 悬浮圆形跳转 FAB） */}
      <div>
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="text-[16px] font-bold text-[#2A3547]">推荐深度学习路径</h3>
          <span className="text-[12.5px] text-[#7C8FAC]">点击任意专题卡片进入交互学习</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {FEATURE_CARDS.map((card) => {
            const Icon = card.icon
            return (
              <button
                key={card.section}
                type="button"
                onClick={() => onNavigate(card.section)}
                className="modernize-card modernize-card-hover overflow-hidden text-left flex flex-col cursor-pointer group"
              >
                {/* 顶部柔和插画视觉头 */}
                <div
                  className={`h-[132px] bg-gradient-to-br ${card.gradient} p-5 relative flex items-center justify-between`}
                >
                  <div>
                    <span
                      className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/90"
                      style={{ color: card.accent }}
                    >
                      {card.tag}
                    </span>
                    <div
                      className="text-[22px] font-extrabold mt-2 tabular-nums tracking-tight whitespace-nowrap"
                      style={{ color: card.accent }}
                    >
                      {card.metric}
                    </div>
                  </div>
                  <div
                    className="w-14 h-14 rounded-2xl bg-white/80 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform"
                    style={{ color: card.accent }}
                  >
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Modernize 标志性底部骑缝圆形悬浮按钮 */}
                  <span
                    className="w-9 h-9 rounded-full text-white flex items-center justify-center shadow-md absolute -bottom-4 right-5 group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: card.accent }}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>

                {/* 底部文字信息 */}
                <div className="p-5 pt-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-[15.5px] font-bold text-[#2A3547] group-hover:text-[#5D87FF] transition-colors">
                      {card.title}
                    </h4>
                    <p className="text-[12.5px] text-[#5A6A85] mt-1.5 leading-relaxed">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
      {/* Row 4：作者交流与开源共建名片（GitHub 主页 + 高清微信二维码） */}
      <div className="modernize-card p-6 bg-gradient-to-r from-white via-[#FAFBFD] to-[#ECF2FF]/55 border border-[#EAEFF4]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 text-center md:text-left max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-[11.5px] font-bold px-2.5 py-1 rounded-full bg-[#E6FFFA] text-[#027A74]">
              <MessageCircle className="w-3.5 h-3.5 text-[#07C160]" />
              开源分享 · 欢迎交流 AI Coding 与工程体系
            </div>
            <h3 className="text-[20px] font-bold text-[#2A3547]">
              由 {AUTHOR_NAME}（@{AUTHOR_GITHUB_HANDLE}）整理与二次开发
            </h3>
            <p className="text-[13.5px] text-[#5A6A85] leading-relaxed">
              如果你也在实践多代理编排、Cursor / Antigravity / Claude Code 技能工程化、或对本学习页有改进建议，欢迎前往 GitHub 点 Star / 提 Issue，或直接扫码加微信交流。
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
              <a
                href={AUTHOR_GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-[8px] bg-[#2A3547] hover:bg-[#1E293B] text-white text-[13px] font-semibold transition-colors shadow-xs"
              >
                <Github className="w-4 h-4" />
                github.com/{AUTHOR_GITHUB_HANDLE}
              </a>
              <a
                href={PROJECT_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#ECF2FF] hover:bg-[#dce7ff] text-[#5D87FF] text-[13px] font-semibold transition-colors"
              >
                本项目仓库 (deep-dive-pstack)
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 右侧：装裱精美的微信二维码画框（点击可放大） */}
          <button
            type="button"
            onClick={onOpenWeChat}
            className="group shrink-0 bg-white rounded-2xl p-3 border border-[#DFE5EF] shadow-[0_10px_26px_rgba(93,135,255,0.12)] hover:border-[#5D87FF]/50 hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col items-center"
          >
            <img
              src={AUTHOR_WECHAT_QR}
              alt={`${AUTHOR_NAME} 的微信二维码`}
              className="w-[148px] h-auto rounded-xl block"
            />
            <span className="mt-2 text-[11.5px] font-semibold text-[#5A6A85] group-hover:text-[#5D87FF] transition-colors">
              微信扫码加好友 · 点击放大
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
