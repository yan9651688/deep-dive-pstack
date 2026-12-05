import { useState } from 'react'
import { Check, Copy, Github, Menu, MessageCircle, Search } from 'lucide-react'
import type { SectionId } from '../../types'
import { AUTHOR_GITHUB_HANDLE, AUTHOR_GITHUB_URL } from '../../data/pstackData'

const SECTION_TITLES: Record<SectionId, { title: string; subtitle: string }> = {
  overview: {
    title: '首页总览',
    subtitle: '30 秒用涂鸦图看懂 pstack，选 Antigravity 或 Codex 5 分钟跑通真实案例',
  },
  quickstart: {
    title: '新手 5 分钟实操',
    subtitle: 'Google Antigravity × Codex CLI 等权重真机实操：从安装、复现 150% Bug 到根治验真',
  },
  philosophy: {
    title: '核心哲学与版本演进',
    subtitle: '六大第一性原理洞察 + v0.15.25 → v0.15.50 深度代际对比',
  },
  architecture: {
    title: '五层架构与上下文经济学',
    subtitle: '交互拆解单入口路由、58/59 静默披露机制与端到端门禁流',
  },
  'multi-agent': {
    title: '多代理协同拓扑',
    subtitle: 'architect · arena · swarm · interrogate 四大拓扑与 worker.md 透传协议',
  },
  verification: {
    title: '双轨验证与结构化防御',
    subtitle: '五级错误消灭阶梯 + 实机取证 × TLA+/Lean 4 形式化证明（22,236 行脚本）',
  },
  skills: {
    title: '59 技能全景库',
    subtitle: '按 7 大能力域检索全部 35 功能技能与 24 条工程原则源码解析',
  },
  playbooks: {
    title: '22 套 Playbook 路由引擎',
    subtitle: '输入你的工程场景，实时推演 /poteto-mode 路由路径与证据要求',
  },
  principles: {
    title: '24 条工程原则矩阵',
    subtitle: '五大象限叶节点法则：触发时机、反模式对照与可审计引用纪律',
  },
  models: {
    title: '三模型调度与预算配置器',
    subtitle: '实时演练 large / medium / small 档位并一键导出 pstack-models.mdc',
  },
  practice: {
    title: '提示词实验室与落地路线',
    subtitle: 'Bad vs Good 提示词对照、10 步渐进落地清单、客观利弊与多工具迁移',
  },
}

interface TopHeaderProps {
  activeSection: SectionId
  onOpenMobileMenu: () => void
  onOpenSearch: () => void
  onOpenWeChat: () => void
}

/**
 * 精准对齐 Modernize 70px 吸顶纯白顶栏
 */
export function TopHeader({
  activeSection,
  onOpenMobileMenu,
  onOpenSearch,
  onOpenWeChat,
}: TopHeaderProps) {
  const [copied, setCopied] = useState(false)
  const meta = SECTION_TITLES[activeSection]

  const handleCopyInstall = () => {
    navigator.clipboard?.writeText('/add-plugin pstack')
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <header className="sticky top-0 z-20 h-[70px] bg-white/95 backdrop-blur-md border-b border-[#EAEFF4] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="打开菜单"
          className="lg:hidden p-2 rounded-lg text-[#2A3547] hover:bg-[#F2F6FA] cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <h1 className="text-[16px] sm:text-[18px] font-bold text-[#2A3547] truncate leading-tight">
            {meta.title}
          </h1>
          <p className="hidden md:block text-[12.5px] text-[#5A6A85] truncate">{meta.subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        {/* 全局检索触发按钮 */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] border border-[#DFE5EF] bg-[#F8FAFC] hover:bg-[#ECF2FF]/60 hover:border-[#5D87FF]/50 text-[13px] text-[#5A6A85] transition-colors cursor-pointer"
        >
          <Search className="w-4 h-4 text-[#5D87FF]" />
          <span className="hidden sm:inline">速查技能 / 原则 / Playbook</span>
          <kbd className="hidden md:inline-block text-[10.5px] font-mono bg-white border border-[#DFE5EF] rounded px-1.5 py-0.5 text-[#7C8FAC]">
            ⌘K
          </kbd>
        </button>

        {/* Modernize 标志性主蓝按钮：一键复制安装指令 */}
        <button
          type="button"
          onClick={handleCopyInstall}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[7px] bg-[#5D87FF] hover:bg-[#4570EA] text-white text-[12.5px] font-semibold shadow-[0_6px_14px_rgba(93,135,255,0.28)] transition-all cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{copied ? '已复制命令' : '/add-plugin pstack'}</span>
          <span className="sm:hidden">{copied ? '已复制' : '安装'}</span>
        </button>

        {/* 作者微信二维码弹窗入口 */}
        <button
          type="button"
          onClick={onOpenWeChat}
          title="扫码添加作者微信交流"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[7px] bg-[#E6FFFA] hover:bg-[#d2fbf3] text-[#027A74] text-[12.5px] font-semibold transition-colors cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 text-[#07C160]" />
          <span className="hidden xl:inline">微信交流</span>
        </button>

        {/* 作者 GitHub 主页直达 */}
        <a
          href={AUTHOR_GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          title={`访问作者 GitHub (@${AUTHOR_GITHUB_HANDLE})`}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[7px] bg-[#F2F6FA] hover:bg-[#E5EAEF] text-[#2A3547] text-[12.5px] font-mono font-semibold transition-colors"
        >
          <Github className="w-4 h-4" />
          <span className="hidden xl:inline">@{AUTHOR_GITHUB_HANDLE}</span>
        </a>
      </div>
    </header>
  )
}
