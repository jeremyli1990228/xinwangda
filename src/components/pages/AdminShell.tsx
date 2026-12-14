import { useEffect, useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { useUi, type ViewState } from '../../ui/UiProvider'
import { BizHomeBtn, BizUserMenu } from './BizHeader'
import './entranceGuard.css'
import './adminModules.css'

export type AdminTab = '智慧运营' | '智慧办公' | '智慧服务' | '数智安全' | '绿色低碳' | '智慧通行' | '人脸识别'

export const adminTabs: AdminTab[] = ['智慧运营', '智慧办公', '智慧服务', '数智安全', '绿色低碳', '智慧通行', '人脸识别']

export function goAdminTab(t: AdminTab, navigate: (v: ViewState) => void) {
  if (t === '智慧运营') navigate({ name: 'hardware', page: 'dashboard' })
  else if (t === '智慧办公') navigate({ name: 'spaceManage', page: 'dashboard' })
  else if (t === '智慧服务') navigate({ name: 'smartCanteen', page: 'dashboard' })
  else if (t === '数智安全') navigate({ name: 'security', page: 'dashboard' })
  else if (t === '绿色低碳') navigate({ name: 'carbon', page: 'dashboard' })
  else if (t === '智慧通行') navigate({ name: 'entranceGuard' })
  else if (t === '人脸识别') navigate({ name: 'face', page: 'overview' })
}

export type SideItem = { key: string; label: string; expandable?: boolean; char?: string; level?: number }

export function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(t)
  }, [])
  const p = (n: number) => String(n).padStart(2, '0')
  const week = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'][now.getDay()]
  return {
    date: `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())} ${week}`,
    time: `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())} ${p(now.getHours())}:${p(
      now.getMinutes()
    )}:${p(now.getSeconds())}`,
    cn: `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 ${week} 农历初二`
  }
}

export function AdminShell({
  tab,
  menu,
  active,
  onMenu,
  rail,
  lightNav,
  wideNav,
  children
}: {
  tab: AdminTab
  menu: SideItem[]
  active: string
  onMenu?: (key: string) => void
  rail?: boolean
  lightNav?: boolean
  wideNav?: boolean
  children: ReactNode
}) {
  const { closeView, navigate } = useUi()
  const clock = useClock()
  const [openGroups, setOpenGroups] = useState<string[]>(() => {
    const keys: string[] = []
    let parent = ''
    for (const m of menu) {
      if (!m.level) {
        if (m.expandable) parent = m.key
      } else if (m.key === active && parent) keys.push(parent)
    }
    return keys
  })

  useEffect(() => {
    let parent = ''
    for (const m of menu) {
      if (!m.level) {
        if (m.expandable) parent = m.key
      } else if (m.key === active && parent) {
        setOpenGroups((prev) => (prev.includes(parent) ? prev : [...prev, parent]))
        return
      }
    }
  }, [active, menu])

  const clickItem = (m: SideItem) => {
    if (m.expandable) {
      setOpenGroups((prev) => (prev.includes(m.key) ? prev.filter((k) => k !== m.key) : [...prev, m.key]))
    }
    onMenu?.(m.key)
  }

  const openTab = (t: AdminTab) => {
    if (t === tab) return
    goAdminTab(t, navigate)
  }

  return (
    <div className="eg adm">
      <header className="eg-head">
        <div className="eg-brand" onClick={closeView} title="返回门户首页">
          <span className="eg-brand__logo">
            SUNWODA
            <i>欣旺达</i>
          </span>
          <span className="eg-brand__name">智慧园区综合管理平台</span>
        </div>
        <BizHomeBtn />
        <nav className="eg-tabs">
          {adminTabs.map((t) => (
            <button key={t} className={`eg-tab${t === tab ? ' is-active' : ''}`} onClick={() => openTab(t)}>
              {t}
            </button>
          ))}
        </nav>
        <div className="eg-meta">
          <span>{clock.cn}</span>
          <span className="eg-meta__dot" />
          <BizUserMenu />
        </div>
      </header>

      <div className="eg-body">
        <aside className={`eg-side adm-side${rail ? ' adm-rail' : ''}${lightNav ? ' adm-nav-light' : ''}${wideNav ? ' adm-nav-wide' : ''}`}>
          {rail && <span className="adm-rail__collapse">‹</span>}
          {lightNav && <span className="adm-nav-collapse">‹</span>}
          {menu.map((m, idx) => {
            if (m.level) {
              let parentOpen = true
              for (let i = idx - 1; i >= 0; i -= 1) {
                if (!menu[i].level) {
                  parentOpen = openGroups.includes(menu[i].key)
                  break
                }
              }
              if (!parentOpen) return null
            }
            const folded = m.expandable && !openGroups.includes(m.key)
            return (
              <button
                key={m.key}
                className={`eg-side__item${m.key === active ? ' is-active' : ''}${m.level ? ' is-sub' : ''}`}
                title={m.label}
                onClick={() => clickItem(m)}
              >
                <span>{rail ? m.char ?? m.label.slice(0, 1) : m.label}</span>
                {!rail && m.expandable && <ChevronDown size={12} strokeWidth={2} className={folded ? 'is-folded' : ''} />}
              </button>
            )
          })}
        </aside>
        {children}
      </div>
    </div>
  )
}

export function Crumb({ items }: { items: { label: string; onClick?: () => void }[] }) {
  return (
    <div className="eg2-crumb">
      {items.map((it, i) => (
        <span className="adm-crumb__seg" key={it.label + i}>
          {i > 0 && <em>/</em>}
          {it.onClick ? (
            <button onClick={it.onClick}>{it.label}</button>
          ) : i === items.length - 1 ? (
            <b>{it.label}</b>
          ) : (
            <span>{it.label}</span>
          )}
        </span>
      ))}
    </div>
  )
}

export function Table({
  cols,
  rows,
  empty = '暂无数据',
  minWidth
}: {
  cols: { label: ReactNode; width?: string }[]
  rows: ReactNode[][]
  empty?: string
  minWidth?: number
}) {
  const tpl = cols.map((c) => c.width || 'minmax(0,1fr)').join(' ')
  const table = (
    <div className="eg2-table adm-table" style={{ minWidth }}>
      <div className="eg2-thead" style={{ gridTemplateColumns: tpl }}>
        {cols.map((c, i) => (
          <span key={i}>{c.label}</span>
        ))}
      </div>
      {rows.length === 0 ? (
        <div className="eg2-empty">{empty}</div>
      ) : (
        rows.map((r, i) => (
          <div className="eg2-tr" style={{ gridTemplateColumns: tpl }} key={i}>
            {r.map((cell, j) => (
              <div className="eg2-cell" key={j}>
                {cell}
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  )
  return minWidth ? <div className="adm-scroll">{table}</div> : table
}

export function Pager({ total, pageSize = 10, pages }: { total: number; pageSize?: number; pages?: number }) {
  const n = pages ?? Math.max(1, Math.ceil(total / pageSize))
  return (
    <div className="eg2-pager adm-pager">
      <span>
        第 1-{Math.min(pageSize, total)} 条/总共 {total} 条
      </span>
      <span className="adm-pager__nums">
        {Array.from({ length: Math.min(n, 5) }).map((_, i) => (
          <button key={i} className={i === 0 ? 'is-active' : ''}>
            {i + 1}
          </button>
        ))}
        {n > 5 && <em>•••</em>}
        {n > 5 && <button>{n}</button>}
      </span>
      <span className="adm-pager__size">{pageSize} 条/页</span>
    </div>
  )
}

export function EmptyArt({ text = '暂无数据', tone = 'light' }: { text?: string; tone?: 'light' | 'dark' }) {
  if (tone === 'dark') {
    return (
      <div className="adm-empty adm-empty--dark">
        <svg viewBox="0 0 140 96" width="118" height="82" aria-hidden="true">
          <ellipse cx="70" cy="86" rx="50" ry="7" fill="rgba(120,180,255,.10)" />
          <rect x="44" y="16" width="44" height="56" rx="4" fill="none" stroke="rgba(140,195,255,.5)" strokeWidth="2" />
          <path d="M54 32h24M54 42h24M54 52h16" stroke="rgba(140,195,255,.42)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="94" cy="58" r="15" fill="rgba(10,40,80,.8)" stroke="rgba(140,195,255,.55)" strokeWidth="2" />
          <path d="M105 70l10 9" stroke="rgba(140,195,255,.55)" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span>{text}</span>
      </div>
    )
  }
  return (
    <div className="adm-empty">
      <svg viewBox="0 0 160 110" width="140" height="96" aria-hidden="true">
        <ellipse cx="80" cy="98" rx="58" ry="8" fill="#eef3fa" />
        <rect x="36" y="30" width="62" height="58" rx="6" fill="#f7fafd" stroke="#dbe6f3" strokeWidth="2" />
        <path d="M48 52h30M48 63h30M48 74h20" stroke="#c7d7ea" strokeWidth="3" strokeLinecap="round" />
        <path d="M128 16v14M121 23h14" stroke="#dbe6f3" strokeWidth="3" strokeLinecap="round" />
        <circle cx="106" cy="66" r="21" fill="#eef4fd" stroke="#b9cde6" strokeWidth="3" />
        <path d="M122 82l12 11" stroke="#b9cde6" strokeWidth="5" strokeLinecap="round" />
        <path d="M98 66h16M106 58v16" stroke="#93b4da" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span>{text}</span>
    </div>
  )
}

export const link = (text: string, onClick?: () => void, danger?: boolean) => (
  <button className={`eg2-link${danger ? ' adm-link--danger' : ''}`} onClick={onClick}>
    {text}
  </button>
)

export function StatDot({ text, tone }: { text: string; tone: 'on' | 'off' }) {
  return (
    <span className="eg2-state">
      <i className={`eg2-dot eg2-dot--${tone}`} />
      {text}
    </span>
  )
}
