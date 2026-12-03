import type { ComponentType } from 'react'
import {
  Activity,
  BookOpen,
  Compass,
  Cpu,
  ExternalLink,
  GitBranch,
  Layers,
  LayoutDashboard,
  Network,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react'
import type { SectionId } from '../../types'
import { PSTACK_REPO_URL, PSTACK_VERSION } from '../../data/pstackData'

interface NavItem {
  id: SectionId
  label: string
  icon: ComponentType<{ className?: string }>
  badge?: string
  badgeTone?: 'primary' | 'success' | 'purple' | 'warning'
}

interface NavGroup {
  title: string
  items: NavItem[]
}

const NAV_GROUPS: NavGroup[] = [
  {
    title: 'OVERVIEW 总览',
    items: [
      { id: 'overview', label: '学习仪表盘', icon: LayoutDashboard },
      { id: 'philosophy', label: '核心哲学与演进', icon: Sparkles, badge: 'v0.15.50', badgeTone: 'purple' },
    ],
  },
  {
    title: 'ARCHITECTURE 架构图谱',
    items: [
      { id: 'architecture', label: '五层架构与上下文', icon: Layers },
      { id: 'multi-agent', label: '多代理协同拓扑', icon: Network, badge: '4 模式', badgeTone: 'primary' },
      { id: 'verification', label: '双轨验证与门禁', icon: ShieldCheck, badge: '22.2k 行', badgeTone: 'success' },
    ],
  },
  {
    title: 'EXPLORER 知识库索引',
    items: [
      { id: 'skills', label: '技能全景索引', icon: BookOpen, badge: '59', badgeTone: 'primary' },
      { id: 'playbooks', label: 'Playbook 路由引擎', icon: GitBranch, badge: '22', badgeTone: 'success' },
      { id: 'principles', label: '工程原则矩阵', icon: Compass, badge: '24', badgeTone: 'warning' },
    ],
  },
  {
    title: 'MODELS & PRACTICE 实战',
    items: [
      { id: 'models', label: '三模型与预算配置', icon: Cpu, badge: '交互', badgeTone: 'purple' },
      { id: 'practice', label: '提示词实验与落地', icon: Terminal },
    ],
  },
]

const BADGE_STYLES = {
  primary: 'bg-[#ECF2FF] text-[#5D87FF]',
  success: 'bg-[#E6FFFA] text-[#02B3A9]',
  purple: 'bg-[#F3F0FF] text-[#7C5CFC]',
  warning: 'bg-[#FEF5E5] text-[#D98200]',
}

interface SidebarProps {
  activeSection: SectionId
  onSelect: (id: SectionId) => void
  mobileOpen: boolean
  onCloseMobile: () => void
}

/**
 * 精准对齐 Modernize React Dashboard 左侧固定 270px 侧边栏
 */
export function Sidebar({ activeSection, onSelect, mobileOpen, onCloseMobile }: SidebarProps) {
  const navContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#EAEFF4]">
      {/* 品牌 Logo 区 */}
      <div className="h-[70px] px-6 flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={() => {
            onSelect('overview')
            onCloseMobile()
          }}
          className="flex items-center gap-3 cursor-pointer text-left"
        >
          {/* Modernize 几何折叠丝带风格自定义 Logo */}
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#5D87FF] to-[#49BEFF] flex items-center justify-center shadow-[0_6px_14px_rgba(93,135,255,0.32)]">
            <Activity className="w-5 h-5 text-white stroke-[2.4]" />
          </div>
          <div>
            <div className="text-[16px] font-extrabold text-[#2A3547] tracking-tight leading-tight">
              深入浅出 pstack
            </div>
            <div className="text-[11px] font-mono text-[#7C8FAC] font-medium">
              Deep Dive · {PSTACK_VERSION}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="关闭导航栏"
          className="lg:hidden p-1.5 rounded-lg text-[#5A6A85] hover:bg-[#F2F6FA]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* 导航分组列表 */}
      <nav className="flex-1 overflow-y-auto sidebar-scroll px-4 py-2 space-y-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.title}>
            <div className="px-3 mb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#7C8FAC]">
              {group.title}
            </div>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon
                const isActive = activeSection === item.id
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelect(item.id)
                        onCloseMobile()
                      }}
                      className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-[8px] text-[13.5px] font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#5D87FF] text-white shadow-[0_6px_16px_rgba(93,135,255,0.32)]'
                          : 'text-[#2A3547] hover:bg-[#ECF2FF]/70 hover:text-[#5D87FF]'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={`w-[18px] h-[18px] shrink-0 ${
                            isActive ? 'text-white' : 'text-[#5A6A85]'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>

                      {item.badge && (
                        <span
                          className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : BADGE_STYLES[item.badgeTone ?? 'primary']
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* 底部卡片：致敬 Modernize 底部柔和浅蓝卡片，用于快速访问源码与学习指南 */}
      <div className="p-4 shrink-0">
        <div className="rounded-xl bg-[#ECF2FF] p-4 relative overflow-hidden">
          <div className="text-[13.5px] font-bold text-[#2A3547]">一手源码对照学习</div>
          <p className="text-[12px] text-[#5A6A85] mt-1 leading-relaxed">
            全部指标与机制均核验自 <span className="font-mono text-[#5D87FF]">cursor/plugins</span>{' '}
            最新主分支源码。
          </p>
          <a
            href={PSTACK_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold bg-[#5D87FF] hover:bg-[#4570EA] text-white px-3.5 py-1.5 rounded-[7px] transition-colors shadow-[0_4px_12px_rgba(93,135,255,0.28)]"
          >
            打开 pstack 源码
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* 桌面端固定 270px 左侧栏 */}
      <aside className="hidden lg:block fixed top-0 left-0 bottom-0 w-[270px] z-30">
        {navContent}
      </aside>

      {/* 移动端抽屉遮罩与滑出侧栏 */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#2A3547]/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
          />
          <aside className="relative w-[270px] max-w-[82vw] h-full z-10 shadow-2xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  )
}
