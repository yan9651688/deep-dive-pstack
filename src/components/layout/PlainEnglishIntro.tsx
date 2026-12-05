import { ArrowRight } from 'lucide-react'

interface PlainEnglishIntroProps {
  image: string
  badge: string
  headline: string
  plainText: string
  onGoQuickstart?: () => void
}

/**
 * 30 秒大白话导读卡（配手绘涂鸦图），挂在偏专业的深度专题页顶部，让小白先看懂人话再看原理
 */
export function PlainEnglishIntro({
  image,
  badge,
  headline,
  plainText,
  onGoQuickstart,
}: PlainEnglishIntroProps) {
  return (
    <div className="modernize-card p-5 bg-gradient-to-r from-[#FAFBFD] via-white to-[#ECF2FF]/50 border border-[#EAEFF4]">
      <div className="flex flex-col sm:flex-row items-center gap-5">
        <div className="w-full sm:w-[210px] shrink-0 rounded-xl border border-[#EAEFF4] bg-white p-1.5">
          <img src={image} alt={headline} className="w-full h-auto rounded-lg block" />
        </div>
        <div className="flex-1 min-w-0 space-y-1.5 text-center sm:text-left">
          <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#ECF2FF] text-[#5D87FF]">
            {badge}
          </span>
          <h2 className="text-[17.5px] font-extrabold text-[#2A3547] leading-snug">{headline}</h2>
          <p className="text-[13.5px] text-[#475569] leading-relaxed">{plainText}</p>
          {onGoQuickstart && (
            <div className="pt-1">
              <button
                type="button"
                onClick={onGoQuickstart}
                className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#02B3A9] hover:text-[#027A74] cursor-pointer"
              >
                不想看原理？直接去 5 分钟真机实操
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
