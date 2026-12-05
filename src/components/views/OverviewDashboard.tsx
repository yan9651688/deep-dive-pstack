import {
  ArrowRight,
  ExternalLink,
  Github,
  MessageCircle,
  Rocket,
  Sparkles,
  Terminal,
} from 'lucide-react'
import type { SectionId } from '../../types'
import {
  CodeGrowthSparklineCard,
  ContextPurityDonutCard,
  DomainOverviewBarChart,
} from '../charts/ModernizeCharts'
import {
  AUTHOR_GITHUB_HANDLE,
  AUTHOR_GITHUB_URL,
  AUTHOR_NAME,
  AUTHOR_WECHAT_QR,
  PROJECT_REPO_URL,
} from '../../data/pstackData'
import { DOODLE_CONCEPTS, type HarnessId } from '../../data/quickstartData'
import { OnboardingBanner } from '../layout/OnboardingBanner'

interface OverviewDashboardProps {
  onNavigate: (id: SectionId) => void
  onStartHarnessLab: (harness: HarnessId) => void
  onOpenWeChat: () => void
  showOnboardingBanner: boolean
  quickstartCompletedCount: number
  onDismissOnboarding: () => void
}

/**
 * 降噪通俗版首页仪表盘：
 * 1. 非阻断式新手引导条（未通关时展示）
 * 2. 一句话大白话定位 + Google Antigravity / Codex CLI 等权重实操直达 + 真实修前/修后一眼对比图
 * 3. 4 张手绘白板涂鸦速懂卡（30 秒看懂 pstack 核心机制）
 * 4. 精简降噪版 Modernize 8/4 核心数据图表
 * 5. 作者交流与微信二维码名片
 */
export function OverviewDashboard({
  onNavigate,
  onStartHarnessLab,
  onOpenWeChat,
  showOnboardingBanner,
  quickstartCompletedCount,
  onDismissOnboarding,
}: OverviewDashboardProps) {
  return (
    <div className="space-y-6 animate-fade-up">
      {/* 首次访问非阻断式新手引导条 */}
      {showOnboardingBanner && (
        <OnboardingBanner
          completedCount={quickstartCompletedCount}
          totalSteps={5}
          onStartQuickstart={() => onStartHarnessLab('antigravity')}
          onDismiss={onDismissOnboarding}
        />
      )}

      {/* 1. 降噪首屏 Hero：大白话定调 + 双 Harness 等权重入口 + 真实实操对比预览 */}
      <div className="modernize-card p-6 bg-gradient-to-r from-[#ECF2FF]/85 via-white to-[#E6FFFA]/75 border border-[#5D87FF]/15">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-center">
          <div className="xl:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#5D87FF] bg-white px-3 py-1 rounded-full shadow-xs border border-[#5D87FF]/15">
              <Sparkles className="w-3.5 h-3.5" />
              30 秒看懂 · 5 分钟跑通 · pstack v0.15.50
            </div>
            <h2 className="text-[24px] sm:text-[30px] font-extrabold text-[#2A3547] tracking-tight leading-snug">
              给 AI 配一套靠谱的施工手册，少写垃圾代码
            </h2>
            <p className="text-[14.5px] text-[#475569] leading-relaxed max-w-2xl">
              用 AI 写代码最烦什么？一上来不看上下文就乱改、改完嘴上说“好了”实际一跑就崩。
              <strong className="text-[#2A3547]">pstack</strong> 把资深工程师的习惯做成了一套规矩：
              <strong className="text-[#5D87FF]">先复现报错、再找根因、修完拿实测证据交差</strong>。
            </p>

            {/* Google Antigravity 与 Codex CLI 等权重双按钮 */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onStartHarnessLab('antigravity')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[9px] bg-[#5D87FF] hover:bg-[#4570EA] text-white text-[13.5px] font-semibold shadow-[0_6px_16px_rgba(93,135,255,0.3)] transition-all cursor-pointer"
              >
                <Rocket className="w-4 h-4" />
                用 Google Antigravity 实操
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onStartHarnessLab('codex')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[9px] bg-[#02B3A9] hover:bg-[#02968E] text-white text-[13.5px] font-semibold shadow-[0_6px_16px_rgba(2,179,169,0.28)] transition-all cursor-pointer"
              >
                <Terminal className="w-4 h-4" />
                用 Codex CLI 实操
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 右侧：一眼看懂的真实实操前后对比小预览 */}
          <div className="xl:col-span-5 bg-white rounded-xl p-4 border border-[#EAEFF4] shadow-xs space-y-3">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-bold text-[#2A3547]">站内真实实操效果预览</span>
              <span className="text-[#02B3A9] font-semibold">代码反而净删 3 行</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-[#FA896B]/40 p-1 bg-[#FFFDFC]">
                <img
                  src="./images/lab-before-bug.png"
                  alt="修前真实故障：完成率 150%"
                  className="w-full h-auto rounded block"
                />
                <div className="text-[11px] font-semibold text-[#D95334] text-center py-1">
                  修前：完成率飙到 150%
                </div>
              </div>
              <div className="rounded-lg border border-[#13DEB9]/50 p-1 bg-[#FAFFFE]">
                <img
                  src="./images/lab-after-fixed.png"
                  alt="修后真实绿灯：完成率 50%"
                  className="w-full h-auto rounded block"
                />
                <div className="text-[11px] font-semibold text-[#027A74] text-center py-1">
                  修后：根治并实测 50%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 四张手绘白板涂鸦速懂卡（30 秒看懂 pstack 核心思想） */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <div>
            <h3 className="text-[17px] font-bold text-[#2A3547]">4 张涂鸦图，30 秒看懂 pstack</h3>
            <p className="text-[12.5px] text-[#5A6A85]">不讲晦涩黑话，点任意一张图可以继续深挖背后原理</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {DOODLE_CONCEPTS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.targetSection)}
              className="modernize-card modernize-card-hover overflow-hidden text-left flex flex-col cursor-pointer group"
            >
              <div className="bg-white border-b border-[#EAEFF4] p-3">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-[180px] sm:h-[200px] object-contain rounded-lg block"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h4 className="text-[16px] font-bold text-[#2A3547] group-hover:text-[#5D87FF] transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-[13px] text-[#475569] mt-1.5 leading-relaxed">
                    {card.plainDesc}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[#EAEFF4] text-[12px]">
                  <span className="text-[#7C8FAC] truncate">{card.proTerm}</span>
                  <span className="text-[#5D87FF] font-semibold inline-flex items-center gap-1 shrink-0">
                    看详情 <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 3. 精简降噪后的 Modernize 8/4 核心数据面板 */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        <div className="xl:col-span-8">
          <DomainOverviewBarChart />
        </div>
        <div className="xl:col-span-4 flex flex-col gap-6 justify-between">
          <ContextPurityDonutCard />
          <CodeGrowthSparklineCard />
        </div>
      </div>

      {/* 4. 作者交流与开源共建名片（GitHub 主页 + 高清微信二维码） */}
      <div className="modernize-card p-6 bg-gradient-to-r from-white via-[#FAFBFD] to-[#ECF2FF]/55 border border-[#EAEFF4]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 text-center md:text-left max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-[11.5px] font-bold px-2.5 py-1 rounded-full bg-[#E6FFFA] text-[#027A74]">
              <MessageCircle className="w-3.5 h-3.5 text-[#07C160]" />
              开源分享 · 欢迎交流 AI Coding 与工程体系
            </div>
            <h3 className="text-[20px] font-bold text-[#2A3547]">
              由 {AUTHOR_NAME}（@{AUTHOR_GITHUB_HANDLE}）原创设计与持续维护
            </h3>
            <p className="text-[13.5px] text-[#5A6A85] leading-relaxed">
              如果你也在用 Google Antigravity、Codex 或 Cursor 做 AI 写代码实践，欢迎前往 GitHub 点 Star / 提 Issue，或直接扫码加微信交流。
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
