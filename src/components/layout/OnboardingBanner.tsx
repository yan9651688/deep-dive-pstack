import { ArrowRight, CheckCircle2, Rocket, X } from 'lucide-react'

interface OnboardingBannerProps {
  completedCount: number
  totalSteps: number
  onStartQuickstart: () => void
  onDismiss: () => void
}

/**
 * 首屏非阻断式新手引导条（Modernize 柔和渐变卡片风格，替代烦人的全屏弹窗）
 */
export function OnboardingBanner({
  completedCount,
  totalSteps,
  onStartQuickstart,
  onDismiss,
}: OnboardingBannerProps) {
  const pct = Math.round((completedCount / totalSteps) * 100)
  const isStarted = completedCount > 0 && completedCount < totalSteps

  return (
    <div className="modernize-card px-5 py-4 bg-gradient-to-r from-[#E6FFFA] via-[#F2FAFF] to-[#ECF2FF] border border-[#13DEB9]/35 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#02B3A9] text-white flex items-center justify-center shrink-0 shadow-[0_6px_14px_rgba(2,179,169,0.28)]">
            <Rocket className="w-5 h-5" />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white text-[#027A74] border border-[#13DEB9]/30">
                第一次来？新手引导
              </span>
              <span className="text-[14.5px] font-bold text-[#2A3547]">
                {isStarted
                  ? `你已完成 ${completedCount}/${totalSteps} 步，继续跑通第一个真实 pstack 案例`
                  : '5 分钟跑通 1 个真实故障案例，不用背 59 个技能就能上手 pstack'}
              </span>
            </div>

            {/* 5 段式微进度条 */}
            <div className="flex items-center gap-2.5 mt-2">
              <div className="flex items-center gap-1 w-[160px] sm:w-[200px]">
                {Array.from({ length: totalSteps }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 flex-1 rounded-full transition-colors ${
                      i < completedCount ? 'bg-[#02B3A9]' : 'bg-[#CBD5E1]/70'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11.5px] font-mono text-[#5A6A85] tabular-nums">
                进度 {completedCount}/{totalSteps} ({pct}%)
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 self-end md:self-center">
          <button
            type="button"
            onClick={onStartQuickstart}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#02B3A9] hover:bg-[#02968E] text-white text-[13px] font-semibold shadow-[0_6px_14px_rgba(2,179,169,0.28)] transition-all cursor-pointer"
          >
            {isStarted ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                继续第 {Math.min(completedCount + 1, totalSteps)} 步
              </>
            ) : (
              <>
                开始 5 分钟上手
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onDismiss}
            title="暂不显示（随时可在左侧菜单进入）"
            className="p-2 rounded-lg text-[#5A6A85] hover:bg-white/80 hover:text-[#2A3547] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
