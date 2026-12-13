import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { X } from 'lucide-react'
import './ui.css'

export interface DetailPayload {
  title: string
  subtitle?: string
  tag?: string
  body: string
  meta?: { label: string; value: string }[]
  actionLabel?: string
  onAction?: () => void
}

export type TodoTabId = 'all' | 'alert' | 'workorder' | 'audit'

export type VersionId = 'v1' | 'v2'

export type ViewState =
  | { name: 'noticeList' }
  | { name: 'noticeDetail'; id: string }
  | { name: 'todoList'; tab: TodoTabId }
  | { name: 'todoDetail'; id: string }
  | { name: 'entranceGuard' }
  | { name: 'smartPass'; module: 'visitor' | 'parking' | 'elevator'; page: string }
  | { name: 'hardware'; page: string }
  | { name: 'spaceManage'; page: string }
  | { name: 'smartCanteen'; page: string }
  | { name: 'security'; page: string }
  | { name: 'carbon'; page: string }
  | { name: 'attendance'; page: string }
  | { name: 'environment'; page: string }
  | { name: 'vehicle'; page: string }
  | { name: 'dorm'; page: string }
  | { name: 'media'; page: string }
  | { name: 'charging'; page: string }
  | { name: 'serviceSimple'; module: 'conference' | 'broadcast' | 'toilet' }
  | { name: 'pda' }
  | { name: 'cockpit'; page: string }
  | { name: 'workorder'; page: string }
  | { name: 'face'; page: string }
  | { name: 'iot'; page: string }
  | { name: 'screen' }
  | { name: 'asset' }
  | { name: 'parkAdmin' }
  | { name: 'bigScreen' }
  | { name: 'login' }

interface UiApi {
  notify: (msg: string) => void
  openDetail: (detail: DetailPayload) => void
  closeDetail: () => void
  view: ViewState | null
  navigate: (view: ViewState) => void
  closeView: () => void
  version: VersionId
  toggleVersion: () => void
}

const UiContext = createContext<UiApi>({
  notify: () => undefined,
  openDetail: () => undefined,
  closeDetail: () => undefined,
  view: null,
  navigate: () => undefined,
  closeView: () => undefined,
  version: 'v1',
  toggleVersion: () => undefined
})

export const useUi = () => useContext(UiContext)

function parseHash(h: string): ViewState | null {
  if (h.indexOf('#/entrance-guard') === 0) return { name: 'entranceGuard' }
  if (h === '#/pda') return { name: 'pda' }
  if (h === '#/screen') return { name: 'bigScreen' }
  if (h === '#/asset') return { name: 'asset' }
  if (h.startsWith('#/parkadmin')) return { name: 'parkAdmin' }
  if (h === '#/bigscreen') return { name: 'bigScreen' }
  if (h === '#/login') return { name: 'login' }
  const ck = h.match(/^#\/cockpit\/(training\/[ltws]|logistics|manage|hr|audit)$/)
  if (ck) return { name: 'cockpit', page: ck[1] }
  const wo = h.match(/^#\/workorder\/(typeManagement|statisticalAnalysis|foundWorkOrder|handleWorkOrder|superviseWorkOrder)$/)
  if (wo) return { name: 'workorder', page: wo[1] }
  const fc = h.match(/^#\/face\/([a-zA-Z]+)$/)
  if (fc) return { name: 'face', page: fc[1] }
  const it = h.match(/^#\/iot\/([a-zA-Z]+)$/)
  if (it) return { name: 'iot', page: it[1] }
  const m = h.match(/^#\/smartpass\/(visitor|parking|elevator)(?:\/([a-zA-Z]+))?$/)
  if (m) return { name: 'smartPass', module: m[1] as 'visitor' | 'parking' | 'elevator', page: m[2] || 'dashboard' }
  const hw = h.match(/^#\/hardware(?:\/([a-zA-Z]+))?$/)
  if (hw) return { name: 'hardware', page: hw[1] || 'dashboard' }
  const sp = h.match(/^#\/spacemanage(?:\/([a-zA-Z]+))?$/)
  if (sp) return { name: 'spaceManage', page: sp[1] || 'dashboard' }
  const sc = h.match(/^#\/smartcanteen(?:\/([a-zA-Z]+))?$/)
  if (sc) return { name: 'smartCanteen', page: sc[1] || 'dashboard' }
  const se = h.match(/^#\/security(?:\/([a-zA-Z]+))?$/)
  if (se) return { name: 'security', page: se[1] || 'dashboard' }
  const cb = h.match(/^#\/carbon(?:\/([a-zA-Z]+))?$/)
  if (cb) return { name: 'carbon', page: cb[1] || 'dashboard' }
  const at = h.match(/^#\/attendance(?:\/([a-zA-Z]+))?$/)
  if (at) return { name: 'attendance', page: at[1] || 'dashboard' }
  const ev = h.match(/^#\/environment(?:\/([a-zA-Z]+))?$/)
  if (ev) return { name: 'environment', page: ev[1] || 'dashboard' }
  const vh = h.match(/^#\/vehicle(?:\/([a-zA-Z]+))?$/)
  if (vh) return { name: 'vehicle', page: vh[1] || 'dashboard' }
  const dm = h.match(/^#\/dorm(?:\/([a-zA-Z]+))?$/)
  if (dm) return { name: 'dorm', page: dm[1] || 'dashboard' }
  const md = h.match(/^#\/media(?:\/([a-zA-Z]+))?$/)
  if (md) return { name: 'media', page: md[1] || 'dashboard' }
  const cg = h.match(/^#\/charging(?:\/([a-zA-Z]+))?$/)
  if (cg) return { name: 'charging', page: cg[1] || 'dashboard' }
  const ss = h.match(/^#\/service\/(conference|broadcast|toilet)$/)
  if (ss) return { name: 'serviceSimple', module: ss[1] as 'conference' | 'broadcast' | 'toilet' }
  const tl = h.match(/^#\/todo\/(all|alert|workorder|audit)$/)
  if (tl) return { name: 'todoList', tab: tl[1] as 'all' | 'alert' | 'workorder' | 'audit' }
  const td = h.match(/^#\/todoDetail\/([a-zA-Z0-9_-]+)$/)
  if (td) return { name: 'todoDetail', id: td[1] }
  return null
}

export function UiProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ id: number; msg: string } | null>(null)
  const [detail, setDetail] = useState<DetailPayload | null>(null)
  const [view, setView] = useState<ViewState | null>(() => {
    if (typeof window === 'undefined') return null
    return parseHash(window.location.hash)
  })
  const [version, setVersion] = useState<VersionId>('v1')
  const versionRef = useRef<VersionId>('v1')
  const timer = useRef<number>()

  const notify = useCallback((msg: string) => {
    window.clearTimeout(timer.current)
    setToast({ id: Date.now(), msg })
    timer.current = window.setTimeout(() => setToast(null), 2600)
  }, [])

  const openDetail = useCallback((d: DetailPayload) => setDetail(d), [])
  const closeDetail = useCallback(() => setDetail(null), [])

  const navigate = useCallback((next: ViewState) => {
    setDetail(null)
    setView(next)
    if (next.name === 'entranceGuard') window.location.hash = '#/entrance-guard'
    else if (next.name === 'smartPass') window.location.hash = `#/smartpass/${next.module}/${next.page}`
    else if (next.name === 'hardware') window.location.hash = `#/hardware/${next.page}`
    else if (next.name === 'spaceManage') window.location.hash = `#/spacemanage/${next.page}`
    else if (next.name === 'smartCanteen') window.location.hash = `#/smartcanteen/${next.page}`
    else if (next.name === 'security') window.location.hash = `#/security/${next.page}`
    else if (next.name === 'carbon') window.location.hash = `#/carbon/${next.page}`
    else if (next.name === 'attendance') window.location.hash = `#/attendance/${next.page}`
    else if (next.name === 'environment') window.location.hash = `#/environment/${next.page}`
    else if (next.name === 'vehicle') window.location.hash = `#/vehicle/${next.page}`
    else if (next.name === 'dorm') window.location.hash = `#/dorm/${next.page}`
    else if (next.name === 'media') window.location.hash = `#/media/${next.page}`
    else if (next.name === 'charging') window.location.hash = `#/charging/${next.page}`
    else if (next.name === 'serviceSimple') window.location.hash = `#/service/${next.module}`
    else if (next.name === 'pda') window.location.hash = '#/pda'
    else if (next.name === 'cockpit') window.location.hash = `#/cockpit/${next.page}`
    else if (next.name === 'workorder') window.location.hash = `#/workorder/${next.page}`
    else if (next.name === 'face') window.location.hash = `#/face/${next.page}`
    else if (next.name === 'iot') window.location.hash = `#/iot/${next.page}`
    else if (next.name === 'screen') window.location.hash = '#/bigscreen'
    else if (next.name === 'asset') window.location.hash = '#/asset'
    else if (next.name === 'parkAdmin') window.location.hash = '#/parkadmin'
    else if (next.name === 'bigScreen') window.location.hash = '#/bigscreen'
    else if (next.name === 'login') window.location.hash = '#/login'
    else if (next.name === 'todoList') window.location.hash = `#/todo/${next.tab}`
    else if (next.name === 'todoDetail') window.location.hash = `#/todoDetail/${next.id}`
  }, [])
  const closeView = useCallback(() => {
    setView(null)
    if (window.location.hash) window.location.hash = ''
  }, [])

  // 演示用版本切换：V1.0 标准版 / V2.0 结构版（仅前端呈现不同，逻辑完全共用）
  const toggleVersion = useCallback(() => {
    const next: VersionId = versionRef.current === 'v1' ? 'v2' : 'v1'
    versionRef.current = next
    setVersion(next)
    notify(next === 'v2' ? '已切换到 V2.0 方案版本' : '已切回 V1.0 标准版本')
  }, [notify])

  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === '#/screen') {
        window.location.replace(window.location.pathname + window.location.search + '#/bigscreen')
        return
      }
      setView(parseHash(window.location.hash))
      setDetail(null)
    }
    if (window.location.hash === '#/screen') {
      window.location.replace(window.location.pathname + window.location.search + '#/bigscreen')
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.ver = version
  }, [version])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetail(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <UiContext.Provider
      value={{ notify, openDetail, closeDetail, view, navigate, closeView, version, toggleVersion }}
    >
      {children}

      {toast && (
        <div className="toast" key={toast.id}>
          <span className="toast__dot" />
          {toast.msg}
        </div>
      )}

      {detail && (
        <div className="dialog-mask" onClick={closeDetail}>
          <div className="dialog" onClick={(e) => e.stopPropagation()}>
            <header className="dialog__head">
              <h3>{detail.title}</h3>
              <button className="dialog__close" onClick={closeDetail} aria-label="关闭">
                <X size={18} />
              </button>
            </header>
            <div className="dialog__body">
              {detail.subtitle && (
                <div className="dialog__sub">
                  {detail.tag && <em className="dialog__tag">{detail.tag}</em>}
                  <span>{detail.subtitle}</span>
                </div>
              )}
              <p className="dialog__text">{detail.body}</p>
              {detail.meta && (
                <dl className="dialog__meta">
                  {detail.meta.map((m) => (
                    <div key={m.label}>
                      <dt>{m.label}</dt>
                      <dd>{m.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
            <footer className="dialog__foot">
              <button className="btn btn--ghost" onClick={closeDetail}>
                关闭
              </button>
              {detail.actionLabel && (
                <button
                  className="btn btn--primary"
                  onClick={() => {
                    detail.onAction?.()
                    setDetail(null)
                  }}
                >
                  {detail.actionLabel}
                </button>
              )}
            </footer>
          </div>
        </div>
      )}
    </UiContext.Provider>
  )
}
