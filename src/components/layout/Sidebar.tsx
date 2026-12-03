import type { ComponentType } from 'react'
import {
  Activity,
  BookOpen,
  Compass,
  Cpu,
  GitBranch,
  Github,
  Layers,
  LayoutDashboard,
  MessageCircle,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react'
import type { SectionId } from '../../types'
import {
  AUTHOR_GITHUB_HANDLE,
  AUTHOR_GITHUB_URL,
  AUTHOR_NAME,
  AUTHOR_WECHAT_QR,
  PSTACK_VERSION,
} from '../../data/pstackData'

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
      { id: 'quickstart', label: '新手 5 分钟上手', icon: Rocket, badge: '0/5', badgeTone: 'success' },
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
  onOpenWeChat: () => void
  quickstartCompletedCount: number
}

/**
 * 精准对齐 Modernize React Dashboard 左侧固定 270px 侧边栏
 */
export function Sidebar({
  activeSection,
  onSelect,
  mobileOpen,
  onCloseMobile,
  onOpenWeChat,
  quickstartCompletedCount,
}: SidebarProps) {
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
                          className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full shrink-0 tabular-nums ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : BADGE_STYLES[item.badgeTone ?? 'primary']
                          }`}
                        >
                          {item.id === 'quickstart'
                            ? quickstartCompletedCount >= 5
                              ? '✓ 5/5'
                              : `${quickstartCompletedCount}/5`
                            : item.badge}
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

      {/* 底部作者交流卡片：致敬 Modernize 底部柔和浅蓝卡片，整合 GitHub 主页与微信二维码 */}
      <div className="p-4 shrink-0">
        <div className="rounded-xl bg-[#ECF2FF] p-3.5 relative overflow-hidden border border-[#5D87FF]/15">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenWeChat}
              title="点击放大微信二维码"
              className="w-12 h-12 rounded-lg bg-white p-1 border border-[#DFE5EF] shrink-0 shadow-xs hover:scale-105 transition-transform cursor-pointer overflow-hidden"
            >
              <img
                src={AUTHOR_WECHAT_QR}
                alt={`${AUTHOR_NAME} 微信二维码`}
                className="w-full h-full object-cover rounded"
              />
            </button>
            <div className="min-w-0">
              <div className="text-[13.5px] font-bold text-[#2A3547] truncate">
                作者：{AUTHOR_NAME}
              </div>
              <a
                href={AUTHOR_GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="text-[11.5px] font-mono text-[#5D87FF] hover:underline block truncate"
              >
                @{AUTHOR_GITHUB_HANDLE}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-3">
            <a
              href={AUTHOR_GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1 text-[11.5px] font-semibold bg-[#2A3547] hover:bg-[#1E293B] text-white px-2.5 py-1.5 rounded-[7px] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <button
              type="button"
              onClick={onOpenWeChat}
              className="inline-flex items-center justify-center gap-1 text-[11.5px] font-semibold bg-[#5D87FF] hover:bg-[#4570EA] text-white px-2.5 py-1.5 rounded-[7px] transition-colors shadow-[0_4px_12px_rgba(93,135,255,0.28)] cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              加微信
            </button>
          </div>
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
