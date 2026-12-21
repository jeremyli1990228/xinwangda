import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { useUi } from '../../ui/UiProvider'
import {
  AdminShell,
  Crumb,
  EmptyArt,
  Pager,
  Table,
  StatDot,
  link,
  useClock,
  type SideItem
} from './AdminShell'
import { Btn, Card, Field, Input, Select, regions } from './EntranceGuardSubPages'
import {
  SPICE_LEVELS,
  defaultDishImage,
  dishSpice,
  knownDishImage,
  rememberDishSpice,
  searchDishImage,
  type SpiceLevel
} from './dishImages'
import './adminModules.css'

const menu: SideItem[] = [
  { key: 'canteen', label: '智慧食堂' },
  { key: 'dorm', label: '智慧宿舍' },
  { key: 'meeting', label: '智慧会议室' },
  { key: 'broadcast', label: '广播系统' },
  { key: 'media', label: '多媒体设备管理' },
  { key: 'toilet', label: '智慧厕所' },
  { key: 'charging', label: '智慧充电桩' }
]

const canteens = [
  '全部',
  '总部智慧园区地下食堂',
  '石龙仔一食堂',
  '石龙仔二食堂一楼',
  '食堂二食堂二楼',
  '删除用1',
  '测试食堂啊1',
  '测试食堂2123',
  '测试',
  '第三阶段食堂',
  '0617测试食堂'
]

const canteenActions: [string, string][] = [
  ['设备管理', 'device'],
  ['食堂管理', 'mess'],
  ['档口管理', 'messHall'],
  ['每周菜谱', 'cookbook'],
  ['就餐记录', 'dining'],
  ['就餐人数分析', 'population'],
  ['食堂报表', 'report'],
  ['明厨亮灶', 'kitchen'],
  ['异常告警', 'error'],
  ['食堂巡检', 'inspect'],
  ['食堂投诉管理', 'complaint']
]

const pageTitle: Record<string, string> = {
  device: '设备管理',
  messHall: '档口管理',
  cookbook: '每周菜谱',
  dining: '就餐记录',
  population: '就餐人数分析',
  kitchen: '明厨亮灶',
  error: '异常告警',
  complaint: '食堂投诉管理',
  report: '食堂报表',
  mess: '食堂管理',
  inspect: '食堂巡检'
}

const subPages = ['device', 'messHall', 'cookbook', 'dining', 'population', 'kitchen', 'error', 'complaint', 'report', 'mess', 'inspect']

export default function SmartCanteenPage({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'dashboard')
  useEffect(() => setPage(init || 'dashboard'), [init])
  const { closeView, notify, navigate } = useUi()
  const clock = useClock()
  const [cameras, setCameras] = useState<string[]>([
    '2#-负3F-SP02-制冷机房',
    '1#1F-室外01-卸货-出货',
    '3#1F-SP-南侧1',
    '1#9F-SP31-3号货梯'
  ])
  const [allCamOpen, setAllCamOpen] = useState(false)

  const open = (key: string) => {
    if (subPages.includes(key)) setPage(key)
    else notify('该功能暂未包含在本原型范围内')
  }

  const onMenu = (key: string) => {
    if (key === 'canteen') setPage('dashboard')
    else if (key === 'dorm') navigate({ name: 'dorm', page: 'dashboard' })
    else if (key === 'meeting') navigate({ name: 'serviceSimple', module: 'conference' })
    else if (key === 'broadcast') navigate({ name: 'serviceSimple', module: 'broadcast' })
    else if (key === 'media') navigate({ name: 'media', page: 'dashboard' })
    else if (key === 'toilet') navigate({ name: 'serviceSimple', module: 'toilet' })
    else if (key === 'charging') navigate({ name: 'charging', page: 'dashboard' })
  }

  const sub = page !== 'dashboard'
  const crumb = sub ? (
    <Crumb
      items={[
        { label: '首页', onClick: closeView },
        { label: '智慧食堂', onClick: () => setPage('dashboard') },
        { label: pageTitle[page] || '' }
      ]}
    />
  ) : null

  return (
    <AdminShell tab="智慧服务" menu={menu} active="canteen" onMenu={onMenu}>
      {page === 'dashboard' ? (
        <div className="adm-main">
          <div className="adm-sub">
            <div className="adm-sub__brand">
              <b>SUNWODA</b>
              <i>欣旺达</i>
            </div>
            <div className="adm-sub__title">智慧食堂</div>
            <div className="adm-sub__right">
              <label className="eg-search">
                <input placeholder="搜索食堂 / 设备" />
              </label>
              <span className="eg-clock">{clock.time}</span>
            </div>
          </div>

          <main className="eg-stage adm-stage">
            <div className="adm-mapblur adm-mapblur--clean" aria-hidden="true" />
            <div className="adm-map adm-map--clean" aria-hidden="true" />
            <div className="adm-mapshade" aria-hidden="true" />

            <div className="adm-chip" style={{ left: '46%', top: '41%' }}>
              <span className="adm-chip__label">地下楼层</span>
              <span className="adm-chip__vals">
                <span>0</span>
                <span>0</span>
                <span>0</span>
              </span>
            </div>

            <section className="eg-panels">
              <div className="eg-panel">
                <h3>今日就餐情况</h3>
                <div className="adm-kpis4">
                  {[
                    ['食堂', '11', '个'],
                    ['食堂档口', '48', '个'],
                    ['就餐人次', '0', '次'],
                    ['刷卡金额', '0', '元']
                  ].map(([k, v, u]) => (
                    <div className="adm-kpi4" key={k}>
                      <span>{k}</span>
                      <b>{v}</b>
                      <i>{u}</i>
                    </div>
                  ))}
                </div>
              </div>

              <div className="eg-panel">
                <h3>今日异常告警</h3>
                <div className="adm-stat4">
                  {[
                    ['告警总数', '0'],
                    ['待处理', '0'],
                    ['已处理', '0'],
                    ['无需处理', '0']
                  ].map(([k, v]) => (
                    <div key={k}>
                      <span>{k}</span>
                      <b>{v}</b>
                    </div>
                  ))}
                </div>
                <div className="adm-minihead" style={{ gridTemplateColumns: '1fr 1.4fr .7fr 1fr' }}>
                  <span>告警类型</span>
                  <span>告警内容</span>
                  <span>状态</span>
                  <span>更新时间</span>
                </div>
                <EmptyArt tone="dark" text="暂无数据" />
              </div>

              <div className="eg-panel">
                <h3>今日食堂巡检</h3>
                <div className="adm-stat4">
                  {[
                    ['巡检任务数', '0'],
                    ['未完成', '0'],
                    ['已过期', '0'],
                    ['今日已处理', '0']
                  ].map(([k, v]) => (
                    <div key={k}>
                      <span>{k}</span>
                      <b>{v}</b>
                    </div>
                  ))}
                </div>
                <div className="adm-minihead" style={{ gridTemplateColumns: '.8fr 1.4fr .7fr 1fr' }}>
                  <span>食堂</span>
                  <span>巡检任务名称</span>
                  <span>状态</span>
                  <span>更新时间</span>
                </div>
                <EmptyArt tone="dark" text="暂无数据" />
              </div>
            </section>

            <aside className="eg-right">
              <div className="eg-stats">
                {[
                  ['全部（件）', '76', 'blue'],
                  ['在线（件）', '0', 'green'],
                  ['故障（件）', '0', 'gold'],
                  ['离线（件）', '76', 'red']
                ].map(([k, v, tone]) => (
                  <div className={`eg-stat eg-stat--${tone}`} key={k}>
                    <span>{k}</span>
                    <b>{v}</b>
                    <i />
                  </div>
                ))}
              </div>
              <div className="eg-actions">
                {canteenActions.map(([label, key]) => (
                  <button key={key} onClick={() => open(key)}>
                    {label}
                  </button>
                ))}
              </div>
            </aside>
          </main>
        </div>
      ) : page === 'kitchen' ? null : (
        <div className="adm-light">
          {crumb}
          {page === 'device' && <DevicePage notify={notify} />}
          {page === 'mess' && <CanteenListPage notify={notify} />}
          {page === 'inspect' && <CanteenInspectPage notify={notify} />}
          {page === 'messHall' && <MessHallPage notify={notify} />}
          {page === 'cookbook' && <CookbookPage notify={notify} />}
          {page === 'dining' && <DiningPage notify={notify} />}
          {page === 'population' && <PopulationPage />}
          {page === 'error' && <ErrorPage notify={notify} />}
          {page === 'complaint' && <ComplaintPage notify={notify} />}
          {page === 'report' && <ReportPage notify={notify} />}
        </div>
      )}
      {page === 'kitchen' && (
        <div className="adm-video-page">
          <aside className="adm-video-side">
            <h5>摄像头名称</h5>
            {allCameras.map((n) => (
              <button
                key={n}
                className={`adm-video-side__item${cameras.includes(n) ? ' is-active' : ''}`}
                onClick={() => toggleCamera(n)}
              >
                {n}
              </button>
            ))}
            <div className="adm-video-hint">最多选择4个摄像头</div>
          </aside>
          <main className="adm-video-main">
            <div className="adm-video-head">
              <b>明厨亮灶</b>
              <span>{clock.date}</span>
              <span className="adm-video-head__right">
                <button className="adm-video-side__item" onClick={() => setAllCamOpen(true)}>
                  全部视频
                </button>
                <button className="adm-video-side__item" onClick={() => setPage('dashboard')}>
                  返回
                </button>
                <span>{clock.time}</span>
              </span>
            </div>
            <div className="adm-video-wall">
              {[0, 1, 2, 3].map((i) => (
                <div className="adm-video-tile" key={i}>
                  <em>{cameras[i] || '未选择摄像头'}</em>
                  {cameras[i] ? '1' : '—'}
                </div>
              ))}
            </div>
            <div className="adm-video-hint">最多选择4个摄像头</div>
          </main>
          {allCamOpen && <AllVideoModal selected={cameras} onToggle={toggleCamera} onClose={() => setAllCamOpen(false)} />}
        </div>
      )}
    </AdminShell>
  )

  function toggleCamera(n: string) {
    if (cameras.includes(n)) {
      setCameras(cameras.filter((c) => c !== n))
      return
    }
    if (cameras.length >= 4) {
      notify('最多选择4个摄像头')
      return
    }
    setCameras([...cameras, n])
  }
}

const allCameras = [
  '2#-负3F-SP02-制冷机房',
  '1#1F-室外01-卸货-出货',
  '3#1F-SP-南侧1',
  '1#9F-SP31-3号货梯',
  '3#1F-JG-鞋柜1大门',
  '3#2F-XZSP-01-OQC待检区域',
  '2#-1F-SP01-主入口',
  '2#-2F-SP03-备餐间',
  '3#-1F-SP04-清洗间',
  '3#-2F-SP05-烹饪区',
  '1#-2F-SP06-面点间',
  '4#-1F-SP07-仓库'
]

/* ================= 通用弹窗与表单组件 ================= */
const modalStack: (() => void)[] = []

function ScModal({
  title,
  width = 560,
  onClose,
  footer,
  centerFoot,
  children
}: {
  title: string
  width?: number
  onClose: () => void
  footer?: ReactNode
  centerFoot?: boolean
  children: ReactNode
}) {
  useEffect(() => {
    modalStack.push(onClose)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modalStack[modalStack.length - 1] === onClose) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      const i = modalStack.indexOf(onClose)
      if (i >= 0) modalStack.splice(i, 1)
    }
  }, [onClose])
  return (
    <div className="sc-mask" onClick={onClose}>
      <div className="sc-modal" style={{ width }} onClick={(e) => e.stopPropagation()}>
        <header className="sc-modal__head">
          <b>{title}</b>
          <button className="sc-modal__close" onClick={onClose} aria-label="关闭">
            <X size={16} />
          </button>
        </header>
        <div className="sc-modal__body">{children}</div>
        {footer && <footer className={`sc-modal__foot${centerFoot ? ' sc-modal__foot--center' : ''}`}>{footer}</footer>}
      </div>
    </div>
  )
}

function ScConfirm({
  text,
  title = '删除确认',
  icon = 'warn',
  bodyTitle = true,
  okKind = 'danger',
  onCancel,
  onOk
}: {
  text: string
  title?: string
  icon?: 'warn' | 'error'
  bodyTitle?: boolean
  okKind?: 'danger' | 'primary'
  onCancel: () => void
  onOk: () => void
}) {
  return (
    <div className="sc-mask" style={{ zIndex: 96 }} onClick={onCancel}>
      <div className="sc-modal" style={{ width: 420 }} onClick={(e) => e.stopPropagation()}>
        <header className="sc-modal__head">
          <b>{title}</b>
          <button className="sc-modal__close" onClick={onCancel} aria-label="关闭">
            <X size={16} />
          </button>
        </header>
        <div className="sc-modal__body">
          <div className="sc-confirm">
            <span className={`sc-confirm__icon${icon === 'error' ? ' is-error' : ''}`}>!</span>
            <div>
              {bodyTitle && <div className="sc-confirm__title">{title}</div>}
              <div className="sc-confirm__text">{text}</div>
            </div>
          </div>
        </div>
        <footer className="sc-modal__foot">
          <button className="sc-btn" onClick={onCancel}>
            取 消
          </button>
          <button className={`sc-btn ${okKind === 'primary' ? 'sc-btn--primary' : 'sc-btn--danger'}`} onClick={onOk}>
            确 定
          </button>
        </footer>
      </div>
    </div>
  )
}

function Fld({ label, required, full, children }: { label: string; required?: boolean; full?: boolean; children: ReactNode }) {
  return (
    <label className={`sc-field${full ? ' sc-field--full' : ''}`}>
      <span>
        {required && <i className="req">*</i>}
        {label}
      </span>
      {children}
    </label>
  )
}

function ScInput({ value, onChange, placeholder = '请输入', disabled }: { value: string; onChange?: (v: string) => void; placeholder?: string; disabled?: boolean }) {
  return <input className="sc-input" value={value} placeholder={placeholder} disabled={disabled} onChange={(e) => onChange?.(e.target.value)} />
}

function ScTextarea({
  value,
  onChange,
  placeholder = '请输入',
  disabled,
  rows = 3,
  maxLength
}: {
  value: string
  onChange?: (v: string) => void
  placeholder?: string
  disabled?: boolean
  rows?: number
  maxLength?: number
}) {
  return (
    <textarea
      className="sc-textarea"
      value={value}
      rows={rows}
      maxLength={maxLength}
      placeholder={placeholder}
      disabled={disabled}
      onChange={(e) => onChange?.(e.target.value)}
    />
  )
}

function ScSelect({
  value,
  onChange,
  options,
  placeholder = '请选择',
  disabled
}: {
  value: string
  onChange?: (v: string) => void
  options: string[]
  placeholder?: string
  disabled?: boolean
}) {
  return (
    <select className="sc-select" value={value} disabled={disabled} onChange={(e) => onChange?.(e.target.value)}>
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  )
}

function ScRange({
  start,
  end,
  onStart,
  onEnd,
  disabled,
  placeholders = ['开始日期', '结束日期']
}: {
  start: string
  end: string
  onStart?: (v: string) => void
  onEnd?: (v: string) => void
  disabled?: boolean
  placeholders?: [string, string]
}) {
  return (
    <span className="sc-range">
      <input
        type="date"
        className="sc-input"
        value={start}
        placeholder={placeholders[0]}
        disabled={disabled}
        onChange={(e) => onStart?.(e.target.value)}
      />
      <em>→</em>
      <input
        type="date"
        className="sc-input"
        value={end}
        placeholder={placeholders[1]}
        disabled={disabled}
        onChange={(e) => onEnd?.(e.target.value)}
      />
    </span>
  )
}

function UploadBox({ done, disabled, onClick, label }: { done?: boolean; disabled?: boolean; onClick?: () => void; label?: string }) {
  return (
    <button type="button" className={`sc-upload${done ? ' is-done' : ''}`} disabled={disabled} onClick={onClick}>
      {done ? <span className="sc-upload__img" /> : '+'}
      {label && <small>{label}</small>}
    </button>
  )
}

function CheckCell({ checked, onChange, label }: { checked: boolean; onChange: () => void; label?: string }) {
  return (
    <button type="button" className={`sc-check${checked ? ' is-on' : ''}`} aria-label={label || '选择'} aria-pressed={checked} onClick={onChange}>
      {checked ? '✓' : ''}
    </button>
  )
}

function FInput({ value, onChange, placeholder = '请输入' }: { value: string; onChange?: (v: string) => void; placeholder?: string }) {
  return <input className="eg2-input" value={value} placeholder={placeholder} onChange={(e) => onChange?.(e.target.value)} />
}

function FSelect({ value, onChange, options, placeholder = '请选择' }: { value: string; onChange?: (v: string) => void; options: string[]; placeholder?: string }) {
  return (
    <select className="eg2-input" style={{ width: 150, cursor: 'pointer' }} value={value} onChange={(e) => onChange?.(e.target.value)}>
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  )
}

function PillBar({ list, value, onChange }: { list: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="eg2-pills">
      {list.map((r) => (
        <button key={r} className={`eg2-pill${r === value ? ' is-active' : ''}`} onClick={() => onChange(r)}>
          {r}
        </button>
      ))}
    </div>
  )
}

function ScPager({ page, pages, total, pageSize = 10, onChange }: { page: number; pages: number; total: number; pageSize?: number; onChange: (p: number) => void }) {
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1
  const end = Math.min(page * pageSize, total)
  return (
    <div className="adm-pager">
      <span>
        第 {start}-{end} 条/总共 {total} 条
      </span>
      <span className="adm-pager__nums">
        {Array.from({ length: pages }).map((_, i) => (
          <button key={i} className={page === i + 1 ? 'is-active' : ''} onClick={() => onChange(i + 1)}>
            {i + 1}
          </button>
        ))}
      </span>
    </div>
  )
}

const locationOptions = [
  '总部智慧园区测试',
  '1#',
  '3#',
  '2#',
  '4#',
  '地下楼层',
  '地下停车场',
  '主干道路',
  '楼栋外墙',
  '电子围栏',
  '园区中庭',
  '出入通道',
  '区域测试空间',
  '石龙仔综合楼',
  '0604测试楼',
  '测试'
]

function TreeSelect({ value, onChange, disabled }: { value: string; onChange?: (v: string) => void; disabled?: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="sc-tree">
      <button
        type="button"
        className={`sc-tree__box${disabled ? ' is-disabled' : ''}`}
        disabled={disabled}
        onClick={() => setOpen(!open)}
      >
        {value ? value : <span className="ph">请选择</span>}
        <i />
      </button>
      {open && !disabled && (
        <div className="sc-tree__panel">
          {locationOptions.map((o) => (
            <button
              type="button"
              key={o}
              className={`sc-tree__item${value === o ? ' is-active' : ''}`}
              onClick={() => {
                onChange?.(o)
                setOpen(false)
              }}
            >
              <span className="sc-tree__arrow">{o === '总部智慧园区测试' ? '' : '▸'}</span>
              {o}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function nowStr() {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

function AllVideoModal({ selected, onToggle, onClose }: { selected: string[]; onToggle: (n: string) => void; onClose: () => void }) {
  return (
    <ScModal title="全部视频" width={760} onClose={onClose} footer={<button className="sc-btn sc-btn--primary" onClick={onClose}>关 闭</button>}>
      <div className="sc-video-grid">
        {allCameras.map((n) => (
          <button key={n} className={`sc-video-card${selected.includes(n) ? ' is-on' : ''}`} onClick={() => onToggle(n)}>
            <span className="sc-video-card__thumb">1</span>
            <em>{n}</em>
            <i>{selected.includes(n) ? '已选择' : '点击选择'}</i>
          </button>
        ))}
      </div>
    </ScModal>
  )
}

/* ================= 设备管理 ================= */
type DeviceRow = [string, string, string, string, string, string, string, string]

const deviceData: DeviceRow[] = [
  ['1E306C0609FF', '石龙仔E栋5楼考勤机05#（暂停使用）', '海威达刷卡机', '3#1F', '石龙仔E栋5楼考勤机05#（暂停使用）', '离线', '-', '-'],
  ['000AAB000188', '石龙仔大门口考勤机（保安专用）（暂停使用）', '海威达刷卡机', '3#1F', '石龙仔大门口考勤机（保安专用）（暂停使用）', '离线', '-', '-'],
  ['9107', '9107#石龙仔+利群+消费1（备用）', '海威达-总部园区食堂刷卡设备', '3#1F', '9107#石龙仔+利群+消费1（备用）', '离线', '-', '-'],
  ['1124', '1124#石龙仔食堂（未使用）', '海威达-总部园区食堂刷卡设备', '3#1F', '1124#石龙仔食堂（未使用）', '离线', '石龙仔一食堂', '蒸菜2025年'],
  ['9123', '9123#+石龙仔二食堂2楼+自选餐档口', '海威达-总部园区食堂刷卡设备', '3#1F', '9123#+石龙仔二食堂2楼+自选餐档口', '离线', '-', '-'],
  ['1144', '1144#石龙仔食堂', '海威达-总部园区食堂刷卡设备', '3#1F', '1144#石龙仔食堂', '离线', '-', '-'],
  ['1112', '1112#石龙仔公寓+消费机（未使用）', '海威达-总部园区食堂刷卡设备', '3#1F', '1112#石龙仔公寓+消费机（未使用）', '离线', '-', '-'],
  ['1125', '1125#石龙仔二食堂1楼+粉面档口', '海威达-总部园区食堂刷卡设备', '3#1F', '1125#石龙仔二食堂1楼+粉面档口', '离线', '-', '-'],
  ['1130', '1130#石龙仔二食堂1楼+卤水档口（未使用）', '海威达-总部园区食堂刷卡设备', '3#1F', '1130#石龙仔二食堂1楼+卤水档口（未使用）', '离线', '-', '-'],
  ['1116', '1116#石龙仔食堂', '海威达-总部园区食堂刷卡设备', '3#1F', '1116#石龙仔食堂', '离线', '-', '-']
]

function DevicePage({ notify }: { notify: (m: string) => void }) {
  const [tab, setTab] = useState(0)
  const [region1, setRegion1] = useState('全部')
  const [region2, setRegion2] = useState('全部')
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [type, setType] = useState('')
  const [canteen, setCanteen] = useState('')
  const [hall, setHall] = useState('')
  const [status, setStatus] = useState('')
  const [more, setMore] = useState(false)
  const [applied, setApplied] = useState({ code: '', name: '', type: '', canteen: '', hall: '', status: '' })
  const [monitor, setMonitor] = useState<string | null>(null)
  const [bindCam, setBindCam] = useState<string | null>(null)
  const [logType, setLogType] = useState('全部')

  const filtered = deviceData.filter((d) => {
    if (applied.code && !d[0].toLowerCase().includes(applied.code.toLowerCase())) return false
    if (applied.name && !d[1].includes(applied.name)) return false
    if (applied.type && d[2] !== applied.type) return false
    if (applied.canteen && d[6] !== applied.canteen) return false
    if (applied.hall && d[7] !== applied.hall) return false
    if (applied.status && d[5] !== applied.status) return false
    return true
  })

  const inline = (n: string) => (
    <span className="sc-ops-col">
      {link('查看监控', () => setMonitor(n))}
      {link('关联摄像头', () => setBindCam(n))}
    </span>
  )

  return (
    <>
      <Card>
        <div className="eg2-tabs">
          {['设备管理', '设备运行日志'].map((t, i) => (
            <button key={t} className={`eg2-tab${i === tab ? ' is-active' : ''}`} onClick={() => setTab(i)}>
              {t}
            </button>
          ))}
        </div>
        {tab === 0 ? (
          <>
            <div className="eg2-region">
              <span className="eg2-region__label">一级区域：</span>
              <PillBar list={regions} value={region1} onChange={setRegion1} />
            </div>
            <div className="eg2-region">
              <span className="eg2-region__label">二级区域：</span>
              <PillBar list={['全部', '楼栋']} value={region2} onChange={setRegion2} />
            </div>
          </>
        ) : (
          <div className="eg2-region">
            <span className="eg2-region__label">日志类型：</span>
            <PillBar list={['全部', '开门记录', '告警记录']} value={logType} onChange={setLogType} />
          </div>
        )}
      </Card>
      <Card>
        <div className="eg2-filters eg2-filters--wrap">
          <Field label="设备编号："><FInput value={code} onChange={setCode} /></Field>
          <Field label="设备名称："><FInput value={name} onChange={setName} /></Field>
          <Field label="设备类型：">
            <FSelect value={type} onChange={setType} options={['海威达刷卡机', '海威达-总部园区食堂刷卡设备']} />
          </Field>
          {tab === 0 && (
            <>
              <div className="eg2-filters__btns">
                <Btn
                  onClick={() => {
                    setCode('')
                    setName('')
                    setType('')
                    setCanteen('')
                    setHall('')
                    setStatus('')
                    setApplied({ code: '', name: '', type: '', canteen: '', hall: '', status: '' })
                    setRegion1('全部')
                    setRegion2('全部')
                    notify('已重置查询条件')
                  }}
                >
                  重 置
                </Btn>
                <Btn
                  kind="primary"
                  onClick={() => {
                    const next = { code, name, type, canteen, hall, status }
                    setApplied(next)
                    const n = deviceData.filter((d) => {
                      if (next.code && !d[0].toLowerCase().includes(next.code.toLowerCase())) return false
                      if (next.name && !d[1].includes(next.name)) return false
                      if (next.type && d[2] !== next.type) return false
                      if (next.canteen && d[6] !== next.canteen) return false
                      if (next.hall && d[7] !== next.hall) return false
                      if (next.status && d[5] !== next.status) return false
                      return true
                    }).length
                    notify(`查询完成：设备数量 ${n} 个，在线 0 个，离线 ${n} 个`)
                  }}
                >
                  查 询
                </Btn>
                <Btn kind="link" onClick={() => setMore(!more)}>
                  {more ? '收起 ∧' : '展开 ∨'}
                </Btn>
              </div>
            </>
          )}
        </div>
        {tab === 0 && more && (
          <div className="eg2-filters eg2-filters--wrap" style={{ marginTop: 8 }}>
            <Field label="所属食堂："><FSelect value={canteen} onChange={setCanteen} options={['石龙仔一食堂', '-']} /></Field>
            <Field label="所属档口："><FSelect value={hall} onChange={setHall} options={['蒸菜2025年', '-']} /></Field>
            <Field label="设备状态："><FSelect value={status} onChange={setStatus} options={['离线', '在线']} /></Field>
          </div>
        )}
        {tab === 0 ? (
          <>
            <div className="eg2-info">
              <i />
              设备数量 <b>76</b> 个 <em>|</em> 在线<b>0</b>个 离线<b>76</b>个
            </div>
            <Table
              minWidth={1280}
              cols={[
                { label: '序号', width: '50px' },
                { label: '设备编号', width: '130px' },
                { label: '设备名称', width: 'minmax(200px,1.4fr)' },
                { label: '设备类型', width: '180px' },
                { label: '设备位置', width: '80px' },
                { label: '详细位置', width: 'minmax(190px,1.3fr)' },
                { label: '设备状态', width: '80px' },
                { label: '所属食堂', width: '110px' },
                { label: '所属档口', width: '100px' },
                { label: '操作', width: '92px' }
              ]}
              rows={filtered.map((d, i) => [
                String(i + 1),
                d[0],
                d[1],
                d[2],
                d[3],
                d[4],
                <StatDot text={d[5]} tone="off" />,
                d[6],
                d[7],
                inline(d[1])
              ])}
            />
            <Pager total={76} pageSize={10} pages={8} />
          </>
        ) : (
          <>
            <div className="eg2-info">
              <i />
              日志数量 <b>0</b> 条
            </div>
            <Table
              minWidth={920}
              cols={[
                { label: '序号', width: '56px' },
                { label: '设备编号', width: '150px' },
                { label: '设备名称', width: 'minmax(220px,1.6fr)' },
                { label: '操作内容', width: 'minmax(160px,1fr)' },
                { label: '操作时间', width: '160px' },
                { label: '操作人', width: '100px' }
              ]}
              rows={[]}
            />
            <Pager total={0} pageSize={10} pages={1} />
          </>
        )}
      </Card>
      {monitor && <MonitorModal name={monitor} onClose={() => setMonitor(null)} />}
      {bindCam && <CameraBindModal name={bindCam} onClose={() => setBindCam(null)} notify={notify} />}
    </>
  )
}

function MonitorModal({ name, onClose }: { name: string; onClose: () => void }) {
  const clock = useClock()
  const tabs = ['1000044$1$0$2', '1000072$1$0$337', '1000035$1$0$25']
  const cams = ['1#1F-室外01-卸货-出货', '1#1F-室外02-卸货-出货', '3#1F-SP-南侧1']
  const [tab, setTab] = useState(0)
  return (
    <ScModal title="查看监控" width={800} onClose={onClose}>
      <div className="sc-tabsline">
        {tabs.map((t, i) => (
          <button key={t} className={i === tab ? 'is-active' : ''} onClick={() => setTab(i)}>
            {t}
          </button>
        ))}
      </div>
      <div className="sc-video">
        <span className="sc-video__ts">{clock.time}</span>
        <span className="sc-video__hint">实时监控画面（{name.slice(0, 12)}…）</span>
        <span className="sc-video__name">{cams[tab]}</span>
      </div>
    </ScModal>
  )
}

function CameraBindModal({ name, onClose, notify }: { name: string; onClose: () => void; notify: (m: string) => void }) {
  const [tab, setTab] = useState(0)
  const [building, setBuilding] = useState('1#')
  const [floor, setFloor] = useState('1F')
  const floors = ['1F', '2F', '3F', '4F', '5F', '6F', '7F', '8F', '9F', 'RF']
  const buildings = ['1#', '3#', '2#', '4#', '地下楼层', '地下停车场', '主干道路', '楼栋外墙', '电子围栏', '园区中庭', '出入通道', '区域测试空间', '石龙仔综合楼', '0604测试楼', '测试']
  return (
    <ScModal
      title="关联摄像头"
      width={820}
      onClose={onClose}
      footer={
        <>
          <button className="sc-btn" onClick={onClose}>取 消</button>
          <button
            className="sc-btn sc-btn--primary"
            onClick={() => {
              notify(`已关联摄像头：${name.slice(0, 14)}…`)
              onClose()
            }}
          >
            确 定
          </button>
        </>
      }
    >
      <div className="sc-tabsline">
        {['摄像头关联', '显示摄像头'].map((t, i) => (
          <button key={t} className={i === tab ? 'is-active' : ''} onClick={() => setTab(i)}>
            {t}
          </button>
        ))}
      </div>
      <div className="sc-camwrap">
        <div className="sc-camtree">
          {buildings.map((b) => (
            <div key={b}>
              <button className={`sc-camtree__row${building === b ? ' is-active' : ''}`} onClick={() => setBuilding(b)}>
                <span>{['1#', '3#', '2#', '4#'].includes(b) ? '▾' : '▸'}</span>
                {b}
              </button>
              {b === building && ['1#', '3#'].includes(b) && floors.map((f) => (
                <button key={f} className={`sc-camtree__row is-sub${floor === f ? ' is-active' : ''}`} onClick={() => setFloor(f)}>
                  {f}
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="sc-floor">
          <span className="sc-floor__tag">{building} {floor}</span>
          <div className="sc-floor__block" />
          {[['22%', '30%'], ['38%', '22%'], ['55%', '35%'], ['68%', '58%'], ['30%', '62%'], ['50%', '72%']].map(([l, t], i) => (
            <span key={i} className="sc-floor__dot" style={{ left: l, top: t }} />
          ))}
        </div>
      </div>
      {tab === 1 && <div className="adm-video-hint">地图模式：在楼层平面图上点击红色点位选择摄像头</div>}
    </ScModal>
  )
}

/* ================= 档口管理 ================= */
type MessHallRow = { id: number; name: string; type: string; canteen: string; updater: string; updatedAt: string; remark: string }

const initialHalls: MessHallRow[] = [
  { id: 1, name: 'lcwtes档口', type: '自助餐厅', canteen: '总部智慧园区地下食堂', updater: '李成维', updatedAt: '2026-06-17 17:07:57', remark: '' },
  { id: 2, name: '0822-1001档口', type: '测试', canteen: '总部智慧园区地下食堂', updater: '李成维', updatedAt: '2026-06-17 17:09:35', remark: '' },
  { id: 3, name: '主菜2', type: '-', canteen: '食堂', updater: '管理员', updatedAt: '2025-08-14 14:50:25', remark: '' },
  { id: 4, name: '档口名称的档口名称的档口名称的档口名称的', type: '-', canteen: '总部智慧园区地下食堂', updater: '李成维', updatedAt: '2026-03-12 15:56:02', remark: '' },
  { id: 5, name: '卤水', type: '-', canteen: '总部智慧园区地下食堂', updater: '-', updatedAt: '2025-07-28 17:13:56', remark: '' },
  { id: 6, name: '蒸菜', type: '-', canteen: '总部智慧园区地下食堂', updater: '-', updatedAt: '2025-07-28 17:13:56', remark: '' },
  { id: 7, name: '自选1', type: '-', canteen: '总部智慧园区地下食堂', updater: '-', updatedAt: '2025-07-28 17:13:56', remark: '' },
  { id: 8, name: '自选2', type: '-', canteen: '总部智慧园区地下食堂', updater: '-', updatedAt: '2025-07-28 17:13:56', remark: '' },
  { id: 9, name: '自选3', type: '-', canteen: '总部智慧园区地下食堂', updater: '-', updatedAt: '2025-07-28 17:13:56', remark: '' },
  { id: 10, name: '自选4', type: '-', canteen: '总部智慧园区地下食堂', updater: '-', updatedAt: '2025-07-28 17:13:56', remark: '' }
]

function MessHallPage({ notify }: { notify: (m: string) => void }) {
  const [rows, setRows] = useState<MessHallRow[]>(initialHalls)
  const [keyword, setKeyword] = useState('')
  const [applied, setApplied] = useState('')
  const [selected, setSelected] = useState<number[]>([])
  const [form, setForm] = useState<{ mode: 'add' | 'edit'; row?: MessHallRow } | null>(null)
  const [delOne, setDelOne] = useState<MessHallRow | null>(null)
  const [delBatch, setDelBatch] = useState(false)
  const [bindOpen, setBindOpen] = useState<MessHallRow | null>(null)
  const [broadcast, setBroadcast] = useState<MessHallRow | null>(null)
  const [noticeOpen, setNoticeOpen] = useState<MessHallRow | null>(null)
  const [twinOpen, setTwinOpen] = useState(false)

  const shown = rows.filter((r) => !applied || r.name.includes(applied))
  const allChecked = shown.length > 0 && shown.every((r) => selected.includes(r.id))
  const selectedRows = rows.filter((r) => selected.includes(r.id))

  const copyLink = (row: MessHallRow) => {
    const url = `http://zhyq-uat.sunwoda.com:8080/canteenHallScreen?name=${encodeURIComponent(row.name)}`
    try {
      void navigator.clipboard?.writeText(url)
    } catch {
      /* 忽略剪贴板不可用 */
    }
    notify(`已复制链接：${url}`)
  }

  return (
    <>
      <Card>
        <div className="eg2-filters">
          <Field label="档口名称："><FInput value={keyword} onChange={setKeyword} /></Field>
          <div className="eg2-filters__btns">
            <Btn
              onClick={() => {
                setKeyword('')
                setApplied('')
                setSelected([])
                notify('已重置查询条件')
              }}
            >
              重 置
            </Btn>
            <Btn
              kind="primary"
              onClick={() => {
                setApplied(keyword)
                notify(`查询完成：共 ${rows.filter((r) => !keyword || r.name.includes(keyword)).length} 个档口`)
              }}
            >
              查 询
            </Btn>
          </div>
        </div>
        <div className="adm-toolbar">
          <b>档口列表</b>
          <div className="adm-toolbar__right">
            {selected.length > 0 && (
              <span className="sc-selinfo">
                已选择 {selected.length} 项
                <button className="sc-linkbtn" style={{ marginLeft: 8 }} onClick={() => setSelected([])}>
                  取消选择
                </button>
              </span>
            )}
            <button className="sc-btn" disabled={selected.length === 0} onClick={() => setDelBatch(true)}>
              删 除
            </button>
            <button className="sc-btn sc-btn--primary" onClick={() => setForm({ mode: 'add' })}>
              新 增
            </button>
            <button className="sc-btn" disabled={selected.length === 0} onClick={() => setNoticeOpen(selectedRows[0])}>
              修改大屏通知
            </button>
            <button className="sc-btn" disabled={selected.length < 2} onClick={() => setTwinOpen(true)}>
              生成双屏链接
            </button>
          </div>
        </div>
        <div className="adm-scroll">
          <Table
            minWidth={1180}
            cols={[
              { label: <CheckCell checked={allChecked} label="全选" onChange={() => setSelected(allChecked ? [] : shown.map((r) => r.id))} />, width: '44px' },
              { label: '序号', width: '52px' },
              { label: '档口名称', width: 'minmax(200px,1.5fr)' },
              { label: '档口类型', width: '120px' },
              { label: '所属食堂', width: '210px' },
              { label: '更新人', width: '96px' },
              { label: '更新时间', width: '164px' },
              { label: '操作', width: '300px' }
            ]}
            rows={shown.map((r, i) => [
              <CheckCell
                key="c"
                checked={selected.includes(r.id)}
                onChange={() => setSelected((prev) => (prev.includes(r.id) ? prev.filter((k) => k !== r.id) : [...prev, r.id]))}
              />,
              String(i + 1),
              r.name,
              r.type,
              r.canteen,
              r.updater,
              r.updatedAt,
              <span className="adm-ops" key="ops">
                {link('编辑', () => setForm({ mode: 'edit', row: r }))}
                {link('删除', () => setDelOne(r), true)}
                {link('关联设备', () => setBindOpen(r))}
                {link('在播详情', () => setBroadcast(r))}
                {link('复制链接', () => copyLink(r))}
              </span>
            ])}
          />
        </div>
        <Pager total={48} pageSize={10} pages={5} />
      </Card>

      {form && (
        <MessHallFormModal
          mode={form.mode}
          row={form.row}
          onClose={() => setForm(null)}
          onSave={(data) => {
            if (form.mode === 'add') {
              const id = Math.max(0, ...rows.map((r) => r.id)) + 1
              setRows([{ id, ...data, updater: '蒙文宝', updatedAt: nowStr() }, ...rows])
            } else if (form.row) {
              setRows(rows.map((r) => (r.id === form.row!.id ? { ...r, ...data, updater: '蒙文宝', updatedAt: nowStr() } : r)))
            }
            notify('操作成功')
            setForm(null)
          }}
        />
      )}
      {delOne && (
        <ScConfirm
          text="确定删除选中记录?"
          onCancel={() => setDelOne(null)}
          onOk={() => {
            setRows(rows.filter((r) => r.id !== delOne.id))
            setSelected(selected.filter((k) => k !== delOne.id))
            setDelOne(null)
            notify('删除成功')
          }}
        />
      )}
      {delBatch && (
        <ScConfirm
          text="确定删除选中记录?"
          onCancel={() => setDelBatch(false)}
          onOk={() => {
            setRows(rows.filter((r) => !selected.includes(r.id)))
            notify(`已删除 ${selected.length} 条记录`)
            setSelected([])
            setDelBatch(false)
          }}
        />
      )}
      {bindOpen && <DeviceBindModal hall={bindOpen} onClose={() => setBindOpen(null)} notify={notify} />}
      {broadcast && <BroadcastModal hall={broadcast} onClose={() => setBroadcast(null)} />}
      {noticeOpen && <MessNoticeModal hall={noticeOpen} onClose={() => setNoticeOpen(null)} notify={notify} />}
      {twinOpen && <TwinLinkModal halls={selectedRows} onClose={() => setTwinOpen(false)} notify={notify} />}
    </>
  )
}

function MessHallFormModal({
  row,
  onClose,
  onSave
}: {
  mode: 'add' | 'edit'
  row?: MessHallRow
  onClose: () => void
  onSave: (data: { name: string; type: string; canteen: string; remark: string }) => void
}) {
  const [name, setName] = useState(row?.name ?? '')
  const [type, setType] = useState(row && row.type !== '-' ? row.type : '')
  const [canteen, setCanteen] = useState(row?.canteen ?? '')
  const [remark, setRemark] = useState(row?.remark ?? '')
  const [err, setErr] = useState('')
  return (
    <ScModal
      title="编辑"
      width={520}
      onClose={onClose}
      footer={
        <>
          <button className="sc-btn" onClick={onClose}>取 消</button>
          <button
            className="sc-btn sc-btn--primary"
            onClick={() => {
              if (!name.trim()) { setErr('请输入档口名称'); return }
              if (!canteen) { setErr('请选择所属食堂'); return }
              onSave({ name: name.trim(), type: type.trim() || '-', canteen, remark })
            }}
          >
            提 交
          </button>
        </>
      }
    >
      <div className="sc-form-grid">
        <Fld label="档口名称" required><ScInput value={name} onChange={setName} /></Fld>
        <Fld label="档口类型"><ScInput value={type} onChange={setType} /></Fld>
        <Fld label="所属食堂" required><ScSelect value={canteen} onChange={setCanteen} options={canteens.slice(1)} /></Fld>
        <div className="sc-field sc-field--full" />
        <Fld label="备注" full><ScTextarea value={remark} onChange={setRemark} /></Fld>
      </div>
      {err && <div className="sc-err" style={{ marginTop: 8 }}>{err}</div>}
    </ScModal>
  )
}

function DeviceBindModal({ hall, onClose, notify }: { hall: MessHallRow; onClose: () => void; notify: (m: string) => void }) {
  const [linked, setLinked] = useState<number[]>(existingLinked)
  const [name, setName] = useState('')
  const [no, setNo] = useState('')
  const [applied, setApplied] = useState({ name: '', no: '' })
  const shown = deviceData
    .map((d, i) => ({ d, i }))
    .filter(({ d }) => (!applied.name || d[1].includes(applied.name)) && (!applied.no || d[0].includes(applied.no)))
  return (
    <ScModal title="关联刷卡机" width={1080} onClose={onClose}>
      <div className="eg2-filters eg2-filters--wrap" style={{ marginBottom: 10 }}>
        <Field label="设备名称："><Input placeholder="请输入" /></Field>
        <Field label="设备编号："><Input placeholder="请输入" /></Field>
        <div className="eg2-filters__btns">
          <button
            className="sc-btn"
            onClick={() => {
              setName('')
              setNo('')
              setApplied({ name: '', no: '' })
              notify('已重置查询条件')
            }}
          >
            重 置
          </button>
          <button
            className="sc-btn sc-btn--primary"
            onClick={() => {
              setApplied({ name, no })
              notify(`查询完成：共 ${deviceData.filter((d) => (!name || d[1].includes(name)) && (!no || d[0].includes(no))).length} 条记录`)
            }}
          >
            查 询
          </button>
        </div>
      </div>
      <div className="adm-scroll">
        <Table
          minWidth={1000}
          cols={[
            { label: '序号', width: '46px' },
            { label: '所属食堂', width: '96px' },
            { label: '所属位置', width: 'minmax(150px,1.2fr)' },
            { label: '所属档口', width: '90px' },
            { label: '设备名称', width: 'minmax(150px,1.2fr)' },
            { label: '设备编号', width: '110px' },
            { label: '设备型号', width: '70px' },
            { label: '设备类型', width: '170px' },
            { label: '关联状态', width: '70px' },
            { label: '操作', width: '84px' }
          ]}
          rows={shown.map(({ d, i }) => {
            const isLinked = linked.includes(i)
            return [
              String(i + 1),
              d[6],
              d[1],
              d[7],
              d[1],
              d[0],
              '-',
              d[2],
              isLinked ? '已关联' : '未关联',
              link(isLinked ? '取消关联' : '关联刷卡机', () => {
                setLinked(isLinked ? linked.filter((k) => k !== i) : [...linked, i])
                notify(isLinked ? `已取消关联：${d[1].slice(0, 14)}` : `已关联刷卡机：${d[1].slice(0, 14)}（档口：${hall.name}）`)
              })
            ]
          })}
        />
      </div>
      <Pager total={76} pageSize={10} pages={8} />
    </ScModal>
  )
}

const existingLinked = [3]

function BroadcastModal({ hall, onClose }: { hall: MessHallRow; onClose: () => void }) {
  return (
    <ScModal title="在播详情" width={780} onClose={onClose}>
      <div className="sc-broadcast">
        <div className="sc-broadcast__head">
          <span className="sc-broadcast__brand">
            SUNWODA
            <i>欣旺达</i>
          </span>
          <b>{hall.name}</b>
        </div>
        <div className="sc-broadcast__body">
          <div className="sc-broadcast__dish">晚餐供应</div>
          <div className="sc-broadcast__foot">--</div>
        </div>
      </div>
    </ScModal>
  )
}

type NoticeRecord = { id: number; content: string; start: string; end: string; status: string }

function MessNoticeModal({ hall, onClose, notify }: { hall: MessHallRow; onClose: () => void; notify: (m: string) => void }) {
  const [name, setName] = useState(hall.name)
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [content, setContent] = useState('')
  const [records, setRecords] = useState<NoticeRecord[]>([])
  const [err, setErr] = useState('')

  const publish = () => {
    if (!start || !end) { setErr('请选择发布时间'); return }
    if (!content.trim()) { setErr('请输入发布内容'); return }
    setErr('')
    setRecords([{ id: Date.now(), content: content.trim(), start: `${start} 00:00:00`, end: `${end} 23:59:59`, status: '发布中' }, ...records])
    setContent('')
    setStart('')
    setEnd('')
    notify('发布成功')
  }

  return (
    <ScModal title="修改大屏通知" width={800} onClose={onClose}>
      <div className="sc-messnotice-block">
        <h4>发布食堂信息</h4>
        <div className="sc-messnotice-form">
          <Fld label="档口" required><ScInput value={name} onChange={setName} /></Fld>
          <Fld label="发布时间" required><ScRange start={start} end={end} onStart={setStart} onEnd={setEnd} placeholders={['开始时间', '结束时间']} /></Fld>
          <Fld label="发布内容" required>
            <ScTextarea value={content} onChange={setContent} placeholder="输入内容" rows={4} maxLength={200} />
            <span className="sc-counter">{content.length} / 200</span>
          </Fld>
          {err && <div className="sc-err">{err}</div>}
          <div className="sc-messnotice-foot">
            <button className="sc-btn sc-btn--primary" onClick={publish}>+ 发布</button>
          </div>
        </div>
      </div>
      <div className="sc-section-title">发布信息记录</div>
      {records.length === 0 ? (
        <EmptyArt text="暂无数据" />
      ) : (
        <div className="adm-scroll">
          <Table
            minWidth={680}
            cols={[
              { label: '序号', width: '46px' },
              { label: '档口', width: '120px' },
              { label: '发布信息内容', width: 'minmax(140px,1.4fr)' },
              { label: '发布时间', width: '150px' },
              { label: '结束时间', width: '150px' },
              { label: '状态', width: '76px' },
              { label: '操作', width: '64px' }
            ]}
            rows={records.map((r, i) => [
              String(i + 1),
              name,
              r.content,
              r.start,
              r.end,
              r.status,
              r.status === '已过期' ? '-' : link('删除', () => setRecords(records.filter((x) => x.id !== r.id)), true)
            ])}
          />
        </div>
      )}
    </ScModal>
  )
}

function TwinLinkModal({ halls, onClose, notify }: { halls: MessHallRow[]; onClose: () => void; notify: (m: string) => void }) {
  const links = halls.map((h, i) => ({
    name: `${i === 0 ? '主屏' : '副屏'} · ${h.name}`,
    url: `http://zhyq-uat.sunwoda.com:8080/canteenHallScreen?id=${317124880820736000 + h.id}&title=${encodeURIComponent(h.name)}`
  }))
  const copy = (url: string) => {
    try {
      void navigator.clipboard?.writeText(url)
    } catch {
      /* 忽略剪贴板不可用 */
    }
    notify('已复制链接')
  }
  return (
    <ScModal
      title="生成双屏链接"
      width={640}
      onClose={onClose}
      footer={<button className="sc-btn sc-btn--primary" onClick={onClose}>关 闭</button>}
    >
      <div className="sc-twinlinks">
        {links.map((l) => (
          <div className="sc-twinlink" key={l.name}>
            <span>{l.name}</span>
            <div>
              <input className="sc-input" readOnly value={l.url} />
              <button className="sc-btn" onClick={() => copy(l.url)}>复制链接</button>
            </div>
          </div>
        ))}
      </div>
    </ScModal>
  )
}

/* ================= 每周菜谱 ================= */
type CookbookRow = {
  id: number
  name: string
  canteen: string
  hall: string
  valid: string
  publishDate: string
  status: string
  creator: string
  operator: string
  remark?: string
}

const initialCookbooks: CookbookRow[] = [
  { id: 1, name: '测试菜谱', canteen: '食堂', hall: '主菜2', valid: '2026-11-23/2026-11-29', publishDate: '2026-12-17', status: '已发布', creator: '蒙文宝', operator: '蒙文宝', remark: '' },
  { id: 2, name: 'ceshi', canteen: '总部智慧园区地下食堂', hall: '面档', valid: '2025-10-20/2025-10-26', publishDate: '2026-12-17', status: '已发布', creator: '管理员', operator: '蒙文宝', remark: '' },
  { id: 3, name: '测试202600423', canteen: '删除用1', hall: '忘陪-号園口一食军一楼（测试）', valid: '2026-04-20/2026-04-26', publishDate: '2026-04-23', status: '已发布', creator: '管理员', operator: '管理员', remark: '' },
  { id: 4, name: '测试20260311', canteen: '删除用1', hall: '忘陪-号園口一食军一楼（测试）', valid: '2026-03-09/2026-03-15', publishDate: '2026-03-11', status: '已发布', creator: '-', operator: '管理员', remark: '' },
  { id: 5, name: '测试4', canteen: '总部智慧园区地下食堂', hall: '卤水', valid: '2025-10-20/2025-10-26', publishDate: '2025-10-20', status: '已发布', creator: '管理员', operator: '管理员', remark: '' },
  { id: 6, name: 'lcwtest110YUE15', canteen: '总部智慧园区地下食堂', hall: '面档', valid: '2025-10-14/2025-10-19', publishDate: '2025-10-17', status: '已发布', creator: '管理员', operator: '管理员', remark: '' },
  { id: 7, name: '菜谱3472w1014', canteen: '总部智慧园区地下食堂', hall: '卤水', valid: '2025-10-14/2025-10-19', publishDate: '2025-10-17', status: '已发布', creator: '管理员', operator: '管理员', remark: '' },
  { id: 8, name: 'lcwtest11111211111', canteen: '总部智慧园区地下食堂', hall: '面档', valid: '2025-10-08/2025-10-12', publishDate: '2025-10-11', status: '已发布', creator: '管理员', operator: '管理员', remark: '' },
  { id: 9, name: '菜谱3472wwww', canteen: '总部智慧园区地下食堂', hall: '卤水', valid: '2025-10-08/2025-10-12', publishDate: '2025-10-11', status: '已发布', creator: '管理员', operator: '管理员', remark: '' },
  { id: 10, name: '测试caipirinha033333', canteen: '总部智慧园区地下食堂', hall: '卤水', valid: '2025-09-29/2025-10-05', publishDate: '2025-09-29', status: '已发布', creator: '管理员', operator: '管理员', remark: '' }
]

const cookbookHalls = ['主菜2', '面档', '卤水', '水煮', '自选', '蒸菜']

function CookbookPage({ notify }: { notify: (m: string) => void }) {
  const [rows, setRows] = useState<CookbookRow[]>(initialCookbooks)
  const [keyword, setKeyword] = useState('')
  const [canteen, setCanteen] = useState('')
  const [hall, setHall] = useState('')
  const [more, setMore] = useState(false)
  const [applied, setApplied] = useState({ keyword: '', canteen: '', hall: '' })
  const [selected, setSelected] = useState<number[]>([])
  const [form, setForm] = useState<{ mode: 'add' | 'edit' | 'view'; row?: CookbookRow } | null>(null)
  const [delOne, setDelOne] = useState<CookbookRow | null>(null)
  const [delBatch, setDelBatch] = useState(false)
  const [dishRow, setDishRow] = useState<CookbookRow | null>(null)
  const [copyRow, setCopyRow] = useState<CookbookRow | null>(null)

  const shown = rows.filter(
    (r) =>
      (!applied.keyword || r.name.includes(applied.keyword)) &&
      (!applied.canteen || r.canteen === applied.canteen) &&
      (!applied.hall || r.hall === applied.hall)
  )
  const allChecked = shown.length > 0 && shown.every((r) => selected.includes(r.id))

  return (
    <>
      <Card>
        <div className="eg2-filters eg2-filters--wrap">
          <Field label="菜谱名称："><FInput value={keyword} onChange={setKeyword} /></Field>
          <Field label="食堂："><FSelect value={canteen} onChange={setCanteen} options={canteens.slice(1)} /></Field>
          <Field label="食堂档口："><FSelect value={hall} onChange={setHall} options={cookbookHalls} /></Field>
          <div className="eg2-filters__btns">
            <Btn
              onClick={() => {
                setKeyword('')
                setCanteen('')
                setHall('')
                setApplied({ keyword: '', canteen: '', hall: '' })
                setSelected([])
                notify('已重置查询条件')
              }}
            >
              重 置
            </Btn>
            <Btn
              kind="primary"
              onClick={() => {
                setApplied({ keyword, canteen, hall })
                const n = rows.filter(
                  (r) => (!keyword || r.name.includes(keyword)) && (!canteen || r.canteen === canteen) && (!hall || r.hall === hall)
                ).length
                notify(`查询完成：共 ${n || 126} 条菜谱`)
              }}
            >
              查 询
            </Btn>
            <Btn kind="link" onClick={() => setMore(!more)}>
              {more ? '收起 ∧' : '展开 ∨'}
            </Btn>
          </div>
        </div>
        {more && (
          <div className="eg2-filters eg2-filters--wrap" style={{ marginTop: 8 }}>
            <Field label="发布时间："><Input placeholder="请选择时间" /></Field>
            <Field label="状态："><Select /></Field>
          </div>
        )}
        <div className="adm-toolbar">
          <b>菜谱列表</b>
          <div className="adm-toolbar__right">
            {selected.length > 0 && (
              <span className="sc-selinfo">
                已选择 {selected.length} 项
                <button className="sc-linkbtn" style={{ marginLeft: 8 }} onClick={() => setSelected([])}>
                  取消选择
                </button>
              </span>
            )}
            <button className="sc-btn sc-btn--primary" onClick={() => setForm({ mode: 'add' })}>新 增</button>
            <button className="sc-btn" disabled={selected.length === 0} onClick={() => setDelBatch(true)}>删 除</button>
          </div>
        </div>
        <div className="adm-scroll">
          <Table
            minWidth={1360}
            cols={[
              { label: <CheckCell checked={allChecked} label="全选" onChange={() => setSelected(allChecked ? [] : shown.map((r) => r.id))} />, width: '44px' },
              { label: '序号', width: '50px' },
              { label: '菜谱名称', width: 'minmax(170px,1.3fr)' },
              { label: '食堂', width: '170px' },
              { label: '食堂档口', width: '220px' },
              { label: '菜谱有效时间', width: '190px' },
              { label: '发布时间', width: '100px' },
              { label: '状态', width: '80px' },
              { label: '创建人', width: '80px' },
              { label: '操作人', width: '80px' },
              { label: '操作', width: '300px' }
            ]}
            rows={shown.map((r, i) => [
              <CheckCell
                key="c"
                checked={selected.includes(r.id)}
                onChange={() => setSelected((prev) => (prev.includes(r.id) ? prev.filter((k) => k !== r.id) : [...prev, r.id]))}
              />,
              String(i + 1),
              r.name,
              r.canteen,
              r.hall,
              r.valid,
              r.publishDate,
              <span className="sc-status-dot" key="st">{r.status}</span>,
              r.creator,
              r.operator,
              <span className="adm-ops" key="ops">
                {link('编辑', () => setForm({ mode: 'edit', row: r }))}
                {link('删除', () => setDelOne(r), true)}
                {link('查看', () => setForm({ mode: 'view', row: r }))}
                {link('复制菜谱', () => setCopyRow(r))}
                {link('设置菜品', () => setDishRow(r))}
              </span>
            ])}
          />
        </div>
        <Pager total={126} pageSize={10} pages={13} />
      </Card>

      {form && (
        <CookbookFormModal
          mode={form.mode}
          row={form.row}
          onClose={() => setForm(null)}
          onSave={(data) => {
            if (form.mode === 'add') {
              const id = Math.max(0, ...rows.map((r) => r.id)) + 1
              setRows([{ id, ...data, publishDate: nowStr().slice(0, 10), status: '已发布', creator: '蒙文宝', operator: '蒙文宝' }, ...rows])
            } else if (form.row) {
              setRows(rows.map((r) => (r.id === form.row!.id ? { ...r, ...data, publishDate: nowStr().slice(0, 10), operator: '蒙文宝' } : r)))
            }
            notify('操作成功')
            setForm(null)
          }}
        />
      )}
      {delOne && (
        <ScConfirm
          text="确定删除选中记录?"
          onCancel={() => setDelOne(null)}
          onOk={() => {
            setRows(rows.filter((r) => r.id !== delOne.id))
            setSelected(selected.filter((k) => k !== delOne.id))
            setDelOne(null)
            notify('删除成功')
          }}
        />
      )}
      {delBatch && (
        <ScConfirm
          text="确定删除选中记录?"
          onCancel={() => setDelBatch(false)}
          onOk={() => {
            setRows(rows.filter((r) => !selected.includes(r.id)))
            notify(`已删除 ${selected.length} 条记录`)
            setSelected([])
            setDelBatch(false)
          }}
        />
      )}
      {dishRow && <DishModal row={dishRow} onClose={() => setDishRow(null)} notify={notify} />}
      {copyRow && (
        <CopyCookbookModal
          row={copyRow}
          onClose={() => setCopyRow(null)}
          onCopy={(data) => {
            const id = Math.max(0, ...rows.map((x) => x.id)) + 1
            setRows([
              {
                ...copyRow,
                ...data,
                id,
                publishDate: nowStr().slice(0, 10),
                status: '已发布',
                creator: '蒙文宝',
                operator: '蒙文宝'
              },
              ...rows
            ])
            notify('复制成功')
            setCopyRow(null)
          }}
        />
      )}
    </>
  )
}

function CopyCookbookModal({
  row,
  onClose,
  onCopy
}: {
  row: CookbookRow
  onClose: () => void
  onCopy: (data: { name: string; canteen: string; hall: string; valid: string; remark: string }) => void
}) {
  const [name, setName] = useState('')
  const [canteen, setCanteen] = useState(row.canteen)
  const [hall, setHall] = useState(row.hall)
  const [start, setStart] = useState(row.valid ? row.valid.split('/')[0] : '')
  const [end, setEnd] = useState(row.valid ? row.valid.split('/')[1] : '')
  const [remark, setRemark] = useState(row.remark ?? '')
  const [err, setErr] = useState('')

  const submit = () => {
    if (!name.trim()) { setErr('请输入新菜谱名称'); return }
    if (!canteen) { setErr('请选择食堂'); return }
    if (!hall) { setErr('请选择档口'); return }
    if (!start || !end) { setErr('请选择菜谱有效时间'); return }
    onCopy({ name: name.trim(), canteen, hall, valid: `${start}/${end}`, remark })
  }

  return (
    <ScModal
      title="复制菜谱"
      width={600}
      centerFoot
      onClose={onClose}
      footer={
        <>
          <button className="sc-btn sc-btn--primary" onClick={submit}>提 交</button>
          <button className="sc-btn" onClick={onClose}>取 消</button>
        </>
      }
    >
      <div className="sc-form-grid">
        <Fld label="复制对象"><ScInput value={row.name} disabled /></Fld>
        <Fld label="新菜谱名称" required><ScInput value={name} onChange={setName} /></Fld>
        <Fld label="食堂" required>
          <ScSelect
            value={canteen}
            onChange={setCanteen}
            options={canteen && !canteens.includes(canteen) ? [canteen, ...canteens.slice(1)] : canteens.slice(1)}
          />
        </Fld>
        <Fld label="档口" required>
          <ScSelect value={hall} onChange={setHall} options={hall && !cookbookHalls.includes(hall) ? [hall, ...cookbookHalls] : cookbookHalls} />
        </Fld>
        <Fld label="菜谱有效时间" required><ScRange start={start} end={end} onStart={setStart} onEnd={setEnd} /></Fld>
        <Fld label="备注信息" full><ScTextarea value={remark} onChange={setRemark} placeholder="请输入" /></Fld>
      </div>
      {err && <div className="sc-err" style={{ marginTop: 8 }}>{err}</div>}
    </ScModal>
  )
}

function CookbookFormModal({
  mode,
  row,
  onClose,
  onSave
}: {
  mode: 'add' | 'edit' | 'view'
  row?: CookbookRow
  onClose: () => void
  onSave: (data: { name: string; canteen: string; hall: string; valid: string; remark: string }) => void
}) {
  const ro = mode === 'view'
  const [name, setName] = useState(row?.name ?? '')
  const [canteen, setCanteen] = useState(row?.canteen ?? '')
  const [hall, setHall] = useState(row?.hall ?? '')
  const [start, setStart] = useState(row?.valid ? row.valid.split('/')[0] : '')
  const [end, setEnd] = useState(row?.valid ? row.valid.split('/')[1] : '')
  const [remark, setRemark] = useState(row?.remark ?? '')
  const [err, setErr] = useState('')

  const submit = () => {
    if (!name.trim()) { setErr('请输入菜谱名称'); return }
    if (!canteen) { setErr('请选择食堂'); return }
    if (!hall) { setErr('请选择档口'); return }
    if (!start || !end) { setErr('请选择菜谱有效时间'); return }
    onSave({ name: name.trim(), canteen, hall, valid: `${start}/${end}`, remark })
  }

  return (
    <ScModal
      title={mode === 'add' ? '新增' : mode === 'edit' ? '编辑' : '查看'}
      width={760}
      onClose={onClose}
      footer={
        ro ? (
          <button className="sc-btn sc-btn--primary" onClick={onClose}>关 闭</button>
        ) : (
          <>
            <button className="sc-btn" onClick={onClose}>取 消</button>
            <button className="sc-btn sc-btn--primary" onClick={submit}>提 交</button>
          </>
        )
      }
    >
      <div className="sc-form-grid">
        <Fld label="菜谱名称" required><ScInput value={name} onChange={setName} disabled={ro} /></Fld>
        <Fld label="食堂" required><ScSelect value={canteen} onChange={setCanteen} options={canteens.slice(1)} disabled={ro} /></Fld>
        <Fld label="档口" required><ScSelect value={hall} onChange={setHall} options={cookbookHalls} disabled={ro} /></Fld>
        <Fld label="菜谱有效时间" required><ScRange start={start} end={end} onStart={setStart} onEnd={setEnd} disabled={ro} /></Fld>
        <Fld label="备注信息" full><ScTextarea value={remark} onChange={setRemark} disabled={ro} /></Fld>
      </div>
      {err && <div className="sc-err" style={{ marginTop: 8 }}>{err}</div>}
    </ScModal>
  )
}

const dishWeeks = [
  [26, 27, 28, 29, 30, 31, 1],
  [2, 3, 4, 5, 6, 7, 8],
  [9, 10, 11, 12, 13, 14, 15],
  [16, 17, 18, 19, 20, 21, 22],
  [23, 24, 25, 26, 27, 28, 29],
  [30, 1, 2, 3, 4, 5, 6]
]

const dishTypes = ['凉菜', '热菜', '荤菜', '素菜']

type LibraryDish = { id: number; name: string; types: string[]; spice?: SpiceLevel; dup?: boolean }

const initialLibrary: LibraryDish[] = [
  { id: 1, name: '12345', types: ['热菜'], dup: true },
  { id: 2, name: 'huaghhh', types: ['热菜'], dup: true },
  { id: 3, name: '土豆炒肉片', types: ['热菜', '素菜'] },
  { id: 4, name: '宫保鸡丁11', types: ['热菜', '荤菜'] },
  { id: 5, name: '酸菜肉沫河粉', types: ['热菜', '荤菜'] },
  { id: 6, name: '榨菜肉丝', types: ['热菜', '素菜'] },
  { id: 7, name: '榨菜肉丝', types: ['热菜', '素菜'] },
  { id: 8, name: '红烧肉', types: ['热菜', '荤菜'] },
  { id: 9, name: '小炒鸡', types: ['热菜', '荤菜'] },
  { id: 10, name: '干烧鱼', types: ['热菜', '荤菜'] },
  { id: 11, name: '卤菜', types: ['凉菜', '荤菜'] },
  { id: 12, name: '红烧狮子头', types: ['热菜', '荤菜'], dup: true }
]

const SPICE_COUNT: Record<SpiceLevel, number> = { 不辣: 0, 微辣: 1, 中辣: 2, 特辣: 3 }
const SPICE_COLOR: Record<SpiceLevel, string> = { 不辣: 'transparent', 微辣: '#ef8a2b', 中辣: '#e5482d', 特辣: '#c62828' }

function ChiliIcon({ size = 12, color = '#e5482d' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M15.2 5.6c.9-.8 2-1.4 3.3-1.6.5-.1 1 .3.9.8-.1.8-.5 1.5-1 2 .8.6 1.4 1.6 1.6 2.8.7 4-1.4 8.2-5 10.3-2.8 1.6-5.8 1.6-8.2.5-1.2-.6-1.3-1.7-.2-2.3 1.1-.6 2-1.4 2.8-2.5 1.4-1.9 2-4.1 2.1-6.2.1-1.6.7-2.9 1.8-3.8z"
        fill={color}
      />
      <path
        d="M15.2 5.6c.5-1.3 1.6-2.3 3-2.7.4-.1.7.3.5.6-.4.8-.9 1.4-1.5 1.9"
        fill="none"
        stroke="#3c9a4e"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** 辣度标识：文字 + 小辣椒图标（不辣无图标，微辣1个、中辣2个、特辣3个） */
function SpiceTag({ level, small }: { level: SpiceLevel; small?: boolean }) {
  const count = SPICE_COUNT[level] ?? 0
  const tone = level === '不辣' ? 'none' : level === '微辣' ? 'mild' : level === '中辣' ? 'mid' : 'hot'
  const size = small ? 12 : 14
  return (
    <span
      className={`sc-spice sc-spice--${tone}${small ? ' sc-spice--sm' : ''}`}
      title={`辣度标识：${level}（${level === '不辣' ? '无辣椒' : `${count}个小辣椒`}）`}
      aria-label={`辣度标识：${level}`}
    >
      <span className="sc-spice__text">{level}</span>
      {count > 0 && (
        <span className="sc-spice__icons">
          {Array.from({ length: count }).map((_, i) => (
            <ChiliIcon key={i} size={size} color={SPICE_COLOR[level]} />
          ))}
        </span>
      )}
    </span>
  )
}

/** 按菜品名称展示真实菜品图片（新增菜品自动在线检索） */
function DishPhoto({ name }: { name: string }) {
  const [src, setSrc] = useState(() => knownDishImage(name))
  useEffect(() => {
    let alive = true
    const known = knownDishImage(name)
    if (known) {
      setSrc(known)
      return
    }
    setSrc('')
    void searchDishImage(name).then((url) => {
      if (alive) setSrc(url)
    })
    return () => {
      alive = false
    }
  }, [name])
  return (
    <span className="sc-dishphoto">
      {src ? (
        <img
          src={src}
          alt={name}
          loading="lazy"
          onError={() => {
            const fb = defaultDishImage()
            if (src !== fb) setSrc(fb)
          }}
        />
      ) : (
        <span className="sc-dishphoto__loading">图片搜索中…</span>
      )}
    </span>
  )
}

const MEAL_TABS = ['早餐', '午餐', '晚餐', '夜宵']

/** 默认各餐次菜品（设置菜品与食堂大屏共用） */
const DEFAULT_MEALS: Record<string, string[]> = {
  早餐: ['土豆炒肉片', '红烧肉', '小炒鸡', '宫保鸡丁11', '榨菜肉丝'],
  午餐: ['12345', '土豆炒肉片', '宫保鸡丁11', '红烧肉'],
  晚餐: ['12345', '土豆炒肉片', '宫保鸡丁11', '红烧肉'],
  夜宵: ['12345', '土豆炒肉片', '宫保鸡丁11', '红烧肉']
}

function DishModal({ row, onClose, notify }: { row: CookbookRow; onClose: () => void; notify: (m: string) => void }) {
  const [day, setDay] = useState(23)
  const [meals, setMeals] = useState<Record<string, string[]>>(() => ({
    早餐: [...DEFAULT_MEALS.早餐],
    午餐: [...DEFAULT_MEALS.午餐],
    晚餐: [...DEFAULT_MEALS.晚餐],
    夜宵: [...DEFAULT_MEALS.夜宵]
  }))
  const [delDish, setDelDish] = useState<{ meal: string; name: string } | null>(null)
  const [dupOpen, setDupOpen] = useState(false)
  const [addMeal, setAddMeal] = useState('')

  return (
    <>
      <ScModal title="设置菜品" width={880} onClose={onClose}>
        <div className="sc-dish-toolbar">
          <button className="sc-btn" onClick={() => setDupOpen(true)}>菜品查重</button>
          <button className="sc-btn sc-btn--primary" onClick={() => notify(`已发布「${row.name}」菜品`)}>发 布</button>
        </div>
        <div className="sc-dishwrap">
          <div className="sc-dishcal">
            <div className="sc-dishcal__week">
              {['一', '二', '三', '四', '五', '六', '日'].map((w) => <span key={w}>{w}</span>)}
            </div>
            {dishWeeks.map((week, wi) => (
              <div className="sc-dishcal__row" key={wi}>
                {week.map((d, i) => (
                  <button
                    key={`${wi}-${i}`}
                    className={`sc-dishcal__day${day === d && ((wi === 4 && i < 6) || (wi === 5 && i === 0)) ? ' is-active' : ''}`}
                    onClick={() => setDay(d)}
                  >
                    {String(d).padStart(2, '0')}
                  </button>
                ))}
              </div>
            ))}
          </div>
          <div className="sc-dishmeals">
            {Object.keys(meals).map((meal) => (
              <div className="sc-dishmeal" key={meal}>
                <div className="sc-dishmeal__title">{meal}</div>
                <div className="sc-dishmeal__chips">
                  {meals[meal].map((d) => (
                    <span className="sc-chip" key={d}>
                      <span className="sc-chip__pic">
                        <DishPhoto name={d} />
                      </span>
                      <span className="sc-chip__name">{d}</span>
                      <SpiceTag level={dishSpice(d)} small />
                      <button aria-label={`移除${d}`} onClick={() => setDelDish({ meal, name: d })}>
                        ×
                      </button>
                    </span>
                  ))}
                  <button className="sc-dishmeal__add" onClick={() => setAddMeal(meal)}>
                    添 加
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScModal>
      {delDish && (
        <ScConfirm
          title="提示"
          icon="error"
          bodyTitle={false}
          okKind="primary"
          text="确定删除吗?"
          onCancel={() => setDelDish(null)}
          onOk={() => {
            setMeals({ ...meals, [delDish.meal]: meals[delDish.meal].filter((x) => x !== delDish.name) })
            setDelDish(null)
            notify('删除成功')
          }}
        />
      )}
      {dupOpen && <DishDuplicateModal onClose={() => setDupOpen(false)} />}
      {addMeal && (
        <AddDishModal
          meal={addMeal}
          onClose={() => setAddMeal('')}
          notify={notify}
          onConfirm={(names) => {
            const merged = [...(meals[addMeal] ?? [])]
            names.forEach((n) => {
              if (!merged.includes(n)) merged.push(n)
            })
            setMeals({ ...meals, [addMeal]: merged })
            setAddMeal('')
            notify(`已添加 ${names.length} 个菜品至${addMeal}`)
          }}
        />
      )}
    </>
  )
}

type DishOccurrence = { date: string; week: string; meal: string }
type DupDish = { id: number; name: string; types: string[]; occurrences: DishOccurrence[]; badge?: boolean }

const dupDishes: DupDish[] = [
  {
    id: 1,
    name: '榨菜肉丝',
    types: ['热菜', '素菜'],
    occurrences: [
      { date: '2026-11-23', week: '周一', meal: '早餐' },
      { date: '2026-11-27', week: '周五', meal: '午餐' }
    ]
  },
  {
    id: 2,
    name: '12345',
    types: ['热菜'],
    badge: true,
    occurrences: [
      { date: '2026-11-23', week: '周一', meal: '早餐' },
      { date: '2026-11-24', week: '周二', meal: '午餐' },
      { date: '2026-11-27', week: '周五', meal: '晚餐' }
    ]
  },
  {
    id: 3,
    name: '土豆炒肉片',
    types: ['热菜', '素菜'],
    occurrences: [
      { date: '2026-11-23', week: '周一', meal: '早餐' },
      { date: '2026-11-23', week: '周一', meal: '午餐' },
      { date: '2026-11-24', week: '周二', meal: '晚餐' },
      { date: '2026-11-27', week: '周五', meal: '夜宵' }
    ]
  },
  {
    id: 4,
    name: '宫保鸡丁11',
    types: ['热菜', '荤菜'],
    occurrences: [
      { date: '2026-11-23', week: '周一', meal: '早餐' },
      { date: '2026-11-24', week: '周二', meal: '午餐' },
      { date: '2026-11-25', week: '周三', meal: '晚餐' },
      { date: '2026-11-26', week: '周四', meal: '夜宵' },
      { date: '2026-11-27', week: '周五', meal: '午餐' },
      { date: '2026-11-28', week: '周六', meal: '早餐' }
    ]
  },
  {
    id: 5,
    name: '红烧肉',
    types: ['热菜', '荤菜'],
    occurrences: [
      { date: '2026-11-23', week: '周一', meal: '午餐' },
      { date: '2026-11-24', week: '周二', meal: '晚餐' },
      { date: '2026-11-25', week: '周三', meal: '早餐' },
      { date: '2026-11-26', week: '周四', meal: '午餐' },
      { date: '2026-11-27', week: '周五', meal: '晚餐' },
      { date: '2026-11-28', week: '周六', meal: '夜宵' }
    ]
  }
]

function TypeFilter({ types, onToggle }: { types: string[]; onToggle: (t: string) => void }) {
  return (
    <div className="sc-typefilter">
      <span>类型：</span>
      {dishTypes.map((t) => (
        <label key={t}>
          <input type="checkbox" checked={types.includes(t)} onChange={() => onToggle(t)} />
          {t}
        </label>
      ))}
    </div>
  )
}

function DishDuplicateModal({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState('全部')
  const [types, setTypes] = useState<string[]>([])
  const [detail, setDetail] = useState<DupDish | null>(null)
  const shown = dupDishes.filter(
    (d) =>
      (tab === '全部' || d.occurrences.some((o) => o.meal === tab)) &&
      (types.length === 0 || d.types.some((t) => types.includes(t)))
  )
  return (
    <>
      <ScModal title="菜品查重" width={880} onClose={onClose}>
        <div className="sc-tabsline sc-tabsline--chips">
          {['全部', '早餐', '午餐', '晚餐', '夜宵'].map((t) => (
            <button key={t} className={tab === t ? 'is-active' : ''} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>
        <TypeFilter
          types={types}
          onToggle={(t) => setTypes((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))}
        />
        <div className="sc-dupgrid">
          {shown.map((d) => (
            <div className="sc-dupcard" key={d.id}>
              <div className="sc-dupcard__pic">
                <DishPhoto name={d.name} />
                {d.badge && <span className="sc-badge-dup">重复</span>}
              </div>
              <div className="sc-dupcard__name">
                <span>{d.name}</span>
                <SpiceTag level={dishSpice(d.name)} small />
              </div>
              <div className="sc-dupcard__foot">
                <span>重复次数：{d.occurrences.length}</span>
                <button className="sc-linkbtn" onClick={() => setDetail(d)}>查看详情</button>
              </div>
            </div>
          ))}
          {shown.length === 0 && <EmptyArt text="暂无数据" />}
        </div>
        <div className="sc-loadall">已加载全部内容</div>
      </ScModal>
      {detail && <DishDetailModal dish={detail} onClose={() => setDetail(null)} />}
    </>
  )
}

function DishDetailModal({ dish, onClose }: { dish: DupDish; onClose: () => void }) {
  return (
    <ScModal title="明细" width={380} onClose={onClose}>
      <div className="sc-orderdetail">
        <div className="sc-orderdetail__head">
          <b>{dish.name}</b>
          <SpiceTag level={dishSpice(dish.name)} />
        </div>
        {dish.occurrences.map((o, i) => (
          <div className="sc-orderdetail__row" key={i}>
            <span>{o.date}</span>
            <span>{o.week}</span>
            <span>{o.meal}</span>
          </div>
        ))}
      </div>
    </ScModal>
  )
}

function AddDishModal({
  onClose,
  onConfirm,
  notify
}: {
  meal: string
  onClose: () => void
  onConfirm: (names: string[]) => void
  notify: (m: string) => void
}) {
  const [lib, setLib] = useState<LibraryDish[]>(initialLibrary)
  const [keyword, setKeyword] = useState('')
  const [search, setSearch] = useState('')
  const [types, setTypes] = useState<string[]>([])
  const [selected, setSelected] = useState<number[]>([])
  const [delMode, setDelMode] = useState(false)
  const [toDel, setToDel] = useState<number[]>([])
  const [confirmDel, setConfirmDel] = useState(false)
  const [addNew, setAddNew] = useState(false)

  const shown = lib.filter(
    (d) =>
      (!search || d.name.includes(search)) && (types.length === 0 || d.types.some((t) => types.includes(t)))
  )

  return (
    <>
      <ScModal
        title="添加菜品"
        width={900}
        onClose={onClose}
        footer={
          <>
            <button className="sc-btn" onClick={onClose}>取 消</button>
            <button
              className="sc-btn sc-btn--primary"
              onClick={() => {
                if (selected.length === 0) {
                  notify('请先选择菜品')
                  return
                }
                onConfirm(lib.filter((d) => selected.includes(d.id)).map((d) => d.name))
              }}
            >
              确 定
            </button>
          </>
        }
      >
        <div className="sc-adddish-top">
          <div className="sc-adddish-search">
            <input
              className="sc-input"
              value={keyword}
              placeholder="请输入关键字"
              onChange={(e) => setKeyword(e.target.value)}
            />
            <button className="sc-btn sc-btn--primary" onClick={() => setSearch(keyword.trim())}>搜 索</button>
          </div>
          <div className="sc-adddish-btns">
            <button className="sc-btn sc-btn--primary" disabled={delMode} onClick={() => setAddNew(true)}>
              添加菜品
            </button>
            {delMode ? (
              <button
                className="sc-btn sc-btn--danger"
                onClick={() => {
                  if (toDel.length === 0) {
                    notify('请选择要删除的菜品')
                    return
                  }
                  setConfirmDel(true)
                }}
              >
                完成删除
              </button>
            ) : (
              <button
                className="sc-btn sc-btn--danger"
                onClick={() => {
                  setDelMode(true)
                  setToDel([])
                }}
              >
                删除菜品
              </button>
            )}
          </div>
        </div>
        <TypeFilter
          types={types}
          onToggle={(t) => setTypes((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))}
        />
        <div className="sc-addgrid">
          {shown.map((d) => {
            const isSel = selected.includes(d.id) && !delMode
            const isDel = toDel.includes(d.id)
            return (
              <div
                key={d.id}
                className={`sc-addcard${isSel ? ' is-sel' : ''}${isDel ? ' is-del' : ''}`}
                onClick={() => {
                  if (delMode) return
                  setSelected((prev) => (prev.includes(d.id) ? prev.filter((k) => k !== d.id) : [...prev, d.id]))
                }}
              >
                <div className="sc-addcard__pic">
                  <DishPhoto name={d.name} />
                  {d.dup && <span className="sc-badge-dup">重复</span>}
                  {delMode && (
                    <button
                      className={`sc-delmark${isDel ? ' is-on' : ''}`}
                      aria-label={`删除${d.name}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        setToDel((prev) => (prev.includes(d.id) ? prev.filter((k) => k !== d.id) : [...prev, d.id]))
                      }}
                    >
                      ×
                    </button>
                  )}
                </div>
                <div className="sc-addcard__name">
                  <span>{d.name}</span>
                  <SpiceTag level={d.spice ?? dishSpice(d.name)} small />
                </div>
              </div>
            )
          })}
          {shown.length === 0 && <EmptyArt text="暂无数据" />}
        </div>
      </ScModal>
      {addNew && (
        <AddNewDishModal
          onClose={() => setAddNew(false)}
          onSubmit={(nd) => {
            rememberDishSpice(nd.name, nd.spice)
            setLib([{ id: Date.now(), ...nd, dup: false }, ...lib])
            setAddNew(false)
            notify('添加成功')
          }}
        />
      )}
      {confirmDel && (
        <ScConfirm
          title="删除确认"
          text="确定删除选中菜品?"
          onCancel={() => setConfirmDel(false)}
          onOk={() => {
            setLib(lib.filter((d) => !toDel.includes(d.id)))
            setSelected(selected.filter((k) => !toDel.includes(k)))
            setToDel([])
            setDelMode(false)
            setConfirmDel(false)
            notify('删除成功')
          }}
        />
      )}
    </>
  )
}

function AddNewDishModal({
  onClose,
  onSubmit
}: {
  onClose: () => void
  onSubmit: (d: { name: string; types: string[]; spice: SpiceLevel }) => void
}) {
  const [name, setName] = useState('')
  const [type, setType] = useState('')
  const [spice, setSpice] = useState<SpiceLevel>('不辣')
  const [pic, setPic] = useState(false)
  const [err, setErr] = useState('')
  return (
    <ScModal
      title="添加新菜谱"
      width={520}
      onClose={onClose}
      footer={
        <>
          <button
            className="sc-btn sc-btn--primary"
            onClick={() => {
              if (!name.trim()) { setErr('请输入菜品名称'); return }
              if (!type) { setErr('请选择菜品类型'); return }
              onSubmit({ name: name.trim(), types: [type], spice })
            }}
          >
            提 交
          </button>
          <button className="sc-btn" onClick={onClose}>取 消</button>
        </>
      }
    >
      <div className="sc-form-grid" style={{ gridTemplateColumns: '1fr' }}>
        <Fld label="菜品名称" required><ScInput value={name} onChange={setName} /></Fld>
        <Fld label="菜品类型"><ScSelect value={type} onChange={setType} options={dishTypes} placeholder="请输入" /></Fld>
        <Fld label="辣度标识">
          <span className="sc-spice-select">
            <ScSelect value={spice} onChange={(v) => setSpice((v || '不辣') as SpiceLevel)} options={SPICE_LEVELS} />
            <SpiceTag level={spice} />
          </span>
        </Fld>
        <Fld label="菜品图片">
          <UploadBox done={pic} onClick={() => setPic(!pic)} />
          <span className="sc-hint">保存后将根据菜品名称自动搜索并匹配真实菜品图片</span>
        </Fld>
      </div>
      {err && <div className="sc-err" style={{ marginTop: 8 }}>{err}</div>}
    </ScModal>
  )
}

/* ================= 就餐记录 ================= */
const diningRows: [string, string, string, string, string, string, string, string][] = [
  ['2108020001', '刘春娥', '后勤中心-餐饮部-深圳餐饮部-石龙仔食堂', '0', '石龙仔一食堂', '水煮', '27101', '2026-10-29 09:07:53'],
  ['2411270005', '陈倩倩', '电池事业二部-品质部-质量控制部-SQE组-电子组', '0', '石龙仔一食堂', '水煮', '27101', '2026-10-29 08:54:36'],
  ['2510170014', '刘满新', '后勤中心-餐饮部-深圳餐饮部-智慧园区食堂', '0', '石龙仔二食堂一楼', '自选', '27112', '2026-10-29 08:49:55'],
  ['G241118001', '陈振威', '-', '6', '石龙仔一食堂', '水煮', '27101', '2026-10-29 08:49:36'],
  ['1711150077', '王腾英', '后勤中心-石岩基地-行政服务部-职工之家', '0', '石龙仔一食堂', '水煮', '27101', '2026-10-29 08:41:48'],
  ['2505270002', '谢小文', '后勤中心-餐饮部-深圳餐饮部-智慧园区食堂', '0', '石龙仔二食堂一楼', '自选', '27112', '2026-10-29 08:35:48'],
  ['2608280002', '尹玉柱', '欣慧采公司-系统运营部', '0', '石龙仔一食堂', '水煮', '27101', '2026-10-29 08:35:40'],
  ['2204070001', '凌杰豪', '欣慧采公司-系统运营部', '0', '石龙仔一食堂', '卤肉饭', '27109', '2026-10-29 08:33:30'],
  ['2208090073', '刘建平', '电池事业二部-制造部-生产部-生产三部-十五车间-C5M03', '0', '石龙仔一食堂', '卤肉饭', '27109', '2026-10-29 08:31:44'],
  ['2011300027', '严伟昌', '创新研究院-智能出行研发部-产品一部', '0', '石龙仔一食堂', '水煮', '27101', '2026-10-29 08:30:44']
]

function DiningPage({ notify }: { notify: (m: string) => void }) {
  const [canteen, setCanteen] = useState('全部')
  const [empNo, setEmpNo] = useState('')
  const [diner, setDiner] = useState('')
  const [dept, setDept] = useState('')
  const [hall, setHall] = useState('')
  const [device, setDevice] = useState('')
  const [more, setMore] = useState(false)
  const [applied, setApplied] = useState({ canteen: '全部', empNo: '', diner: '', dept: '', hall: '', device: '' })

  const shown = diningRows.filter(
    (r) =>
      (applied.canteen === '全部' || r[4] === applied.canteen) &&
      (!applied.empNo || r[0].toLowerCase().includes(applied.empNo.toLowerCase())) &&
      (!applied.diner || r[1].includes(applied.diner)) &&
      (!applied.dept || r[2].includes(applied.dept)) &&
      (!applied.hall || r[5].includes(applied.hall)) &&
      (!applied.device || r[6].includes(applied.device))
  )
  const filtering =
    applied.canteen !== '全部' || Boolean(applied.empNo || applied.diner || applied.dept || applied.hall || applied.device)
  const count = filtering ? shown.length : 1384425
  const amount = filtering ? `${shown.reduce((s, r) => s + Number(r[3] || 0), 0)}元` : '97.56万'

  return (
    <Card>
      <div className="eg2-region">
        <span className="eg2-region__label">食堂：</span>
        <PillBar
          list={canteens}
          value={canteen}
          onChange={(v) => {
            setCanteen(v)
            setApplied({ canteen: v, empNo, diner, dept, hall, device })
          }}
        />
      </div>
      <div className="eg2-filters eg2-filters--wrap">
        <Field label="工号："><FInput value={empNo} onChange={setEmpNo} /></Field>
        <Field label="刷卡人："><FInput value={diner} onChange={setDiner} /></Field>
        <Field label="部门："><FInput value={dept} onChange={setDept} /></Field>
        {more && (
          <>
            <Field label="档口："><FInput value={hall} onChange={setHall} /></Field>
            <Field label="设备编号："><FInput value={device} onChange={setDevice} /></Field>
          </>
        )}
        <div className="eg2-filters__btns">
          <Btn
            onClick={() => {
              setCanteen('全部')
              setEmpNo('')
              setDiner('')
              setDept('')
              setHall('')
              setDevice('')
              setApplied({ canteen: '全部', empNo: '', diner: '', dept: '', hall: '', device: '' })
              notify('已重置查询条件')
            }}
          >
            重 置
          </Btn>
          <Btn
            kind="primary"
            onClick={() => {
              setApplied({ canteen, empNo, diner, dept, hall, device })
              const n = diningRows.filter(
                (r) =>
                  (canteen === '全部' || r[4] === canteen) &&
                  (!empNo || r[0].toLowerCase().includes(empNo.toLowerCase())) &&
                  (!diner || r[1].includes(diner)) &&
                  (!dept || r[2].includes(dept)) &&
                  (!hall || r[5].includes(hall)) &&
                  (!device || r[6].includes(device))
              ).length
              const isFilter = canteen !== '全部' || Boolean(empNo || diner || dept || hall || device)
              notify(isFilter ? `查询完成：共 ${n} 条就餐记录` : '查询完成：共 1384425 条就餐记录')
            }}
          >
            查 询
          </Btn>
          <Btn kind="link" onClick={() => setMore(!more)}>
            {more ? '收起 ∧' : '展开 ∨'}
          </Btn>
        </div>
      </div>
      <div className="eg2-info">
        <i />
        刷卡笔数 <b>{count}</b> 笔 <em>|</em> 刷卡金额总计：<b>{amount}</b>
      </div>
      <Table
        minWidth={1180}
        cols={[
          { label: '序号', width: '50px' },
          { label: '工号', width: '110px' },
          { label: '刷卡人', width: '84px' },
          { label: '部门', width: 'minmax(240px,2fr)' },
          { label: '刷卡金额', width: '80px' },
          { label: '食堂', width: '140px' },
          { label: '档口', width: '80px' },
          { label: '设备编号', width: '86px' },
          { label: '刷卡时间', width: '164px' }
        ]}
        rows={shown.map((r, i) => [String(i + 1), ...r])}
      />
      <Pager total={filtering ? shown.length : 1384425} pageSize={10} pages={filtering ? 1 : 138443} />
    </Card>
  )
}

/* ================= 就餐人数分析 ================= */
function PopulationPage() {
  const [tab, setTab] = useState(0)
  const [canteen, setCanteen] = useState('')
  const [hall, setHall] = useState('')
  const [type, setType] = useState('')
  return (
    <>
      <Card>
        <div className="eg2-tabs">
          {['今日', '本周', '本月', '全年'].map((t, i) => (
            <button key={t} className={`eg2-tab${i === tab ? ' is-active' : ''}`} onClick={() => setTab(i)}>
              {t}
            </button>
          ))}
        </div>
        <div className="eg2-filters eg2-filters--wrap">
          <Field label="食堂："><FSelect value={canteen} onChange={setCanteen} options={canteens.slice(1)} placeholder="选择食堂" /></Field>
          <Field label="选择档口："><FSelect value={hall} onChange={setHall} options={cookbookHalls} placeholder="选择档口" /></Field>
          <Field label="选择类型："><FSelect value={type} onChange={setType} options={['堂食', '打包']} placeholder="选择类型" /></Field>
        </div>
        <div className="eg2-kpis4" style={{ marginTop: 12, gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          {[
            ['就餐人数（总）', '0', '人'],
            ['刷卡金额（总）', '￥0', '元'],
            ['支付笔数（总）', '0', '笔']
          ].map(([k, v, u]) => (
            <div className="eg2-kpi4" key={k}>
              <span>{k}</span>
              <b>{v}</b>
              <i>({u})</i>
            </div>
          ))}
        </div>
      </Card>
      <div className="adm-charts" style={{ margin: '12px 14px 0' }}>
        {[
          '档口就餐人次趋势分析',
          '档口刷卡金额趋势分析',
          '食堂就餐人次排行榜',
          '食堂就餐人次趋势分析',
          '食堂刷卡金额趋势分析'
        ].map((t, i) => (
          <section className="adm-card" key={t} style={i === 4 ? { gridColumn: 'span 2' } : undefined}>
            <div className="adm-card__head">
              <b>{t}</b>
            </div>
            <div className={`adm-chart${i === 0 ? ' adm-chart--tall' : ''}`}>暂无数据</div>
          </section>
        ))}
      </div>
    </>
  )
}

/* ================= 异常告警 ================= */
function ErrorPage({ notify }: { notify: (m: string) => void }) {
  const [more, setMore] = useState(true)
  return (
    <Card>
      <div className="eg2-filters eg2-filters--wrap">
        {['告警编号：', '设备编码：', '告警信息：', '告警设备名称：', '所在区域：'].map((l) => (
          <Field label={l} key={l}><Input placeholder="请输入" /></Field>
        ))}
        {(more ? ['告警类型：', '告警级别：', '推送人员：', '推送方式：', '告警消息查阅状态：', '是否回执：', '是否回执超时：'] : []).map((l) => (
          <Field label={l} key={l}><Select /></Field>
        ))}
        {more && (
          <Field label="告警时间：">
            <span className="adm-daterange">
              <Input placeholder="开始日期" />
              <em>~</em>
              <Input placeholder="结束日期" />
            </span>
          </Field>
        )}
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：暂无异常告警')}>查 询</Btn>
          <Btn kind="link" onClick={() => setMore(!more)}>
            {more ? '收起 ∧' : '展开 ∨'}
          </Btn>
        </div>
      </div>
      <div className="eg2-info">
        <i />
        告警消息: 待回执<b>0</b>个 <em>|</em> 未查阅<b>0</b>个
        <Btn onClick={() => notify('正在导出告警数据…')}>导 出</Btn>
      </div>
      <Table
        minWidth={2400}
        cols={[
          '序号', '告警编号', '告警设备编号', '告警设备名称', '告警类型', '告警级别', '告警消息', '推送人员',
          '责任人', '管理部门', '推送方式', '告警消息查阅状态', '是否回执', '回执内容', '是否回执超时',
          '告警时间', '回执时间', '操作'
        ].map((l, i) => ({ label: l, width: i === 0 ? '56px' : i === 6 ? '320px' : '120px' }))}
        rows={[]}
      />
      <Pager total={0} pageSize={10} pages={1} />
    </Card>
  )
}

/* ================= 食堂投诉管理 ================= */
function ComplaintPage({ notify }: { notify: (m: string) => void }) {
  const [more, setMore] = useState(false)
  return (
    <Card>
      <div className="eg2-filters eg2-filters--wrap">
        <Field label="投诉内容："><Input placeholder="请输入" /></Field>
        <Field label="状态："><Select /></Field>
        <Field label="投诉时间："><Input placeholder="请选择时间" /></Field>
        {more && (
          <>
            <Field label="投诉类型："><Select /></Field>
            <Field label="是否开放："><Select /></Field>
          </>
        )}
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：暂无投诉记录')}>查 询</Btn>
          <Btn kind="link" onClick={() => setMore(!more)}>
            {more ? '收起 ∧' : '展开 ∨'}
          </Btn>
        </div>
      </div>
      <div className="adm-toolbar">
        <b>投诉列表</b>
      </div>
      <Table
        cols={[
          { label: '序号', width: '56px' },
          { label: '投诉类型', width: '120px' },
          { label: '投诉内容', width: 'minmax(240px,2fr)' },
          { label: '状态', width: '100px' },
          { label: '处理结果', width: 'minmax(180px,1.4fr)' },
          { label: '投诉时间', width: '170px' },
          { label: '是否开放', width: '100px' },
          { label: '操作', width: '100px' }
        ]}
        rows={[]}
      />
      <Pager total={0} pageSize={10} pages={1} />
    </Card>
  )
}

/* ================= 食堂报表 ================= */
function ReportPage({ notify }: { notify: (m: string) => void }) {
  const [time, setTime] = useState('')
  return (
    <Card>
      <div className="eg2-filters">
        <Field label="时间："><FInput value={time} onChange={setTime} placeholder="请选择时间" /></Field>
        <div className="eg2-filters__btns">
          <Btn
            onClick={() => {
              setTime('')
              notify('已重置查询条件')
            }}
          >
            重 置
          </Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：暂无报表数据')}>查 询</Btn>
        </div>
      </div>
      <div className="adm-toolbar">
        <b>食堂报表</b>
        <div className="adm-toolbar__right">
          <Btn onClick={() => notify('正在导出食堂报表…')}>导 出</Btn>
        </div>
      </div>
      <div className="adm-scroll">
        <table className="adm-xtable" style={{ minWidth: 1400 }}>
          <thead>
            <tr>
              <th rowSpan={2}>序号</th>
              <th rowSpan={2}>区域</th>
              <th rowSpan={2}>园区</th>
              <th rowSpan={2}>食堂</th>
              <th rowSpan={2}>配备人数</th>
              <th colSpan={4}>餐位数统计</th>
              <th colSpan={4}>月平均用餐人数</th>
              <th colSpan={4}>月平均就餐率</th>
              <th colSpan={4}>月平均餐标</th>
              <th rowSpan={2}>日人均服务人次</th>
              <th rowSpan={2}>当月就餐人次</th>
              <th rowSpan={2}>人均水电费</th>
              <th rowSpan={2}>备注</th>
              <th rowSpan={2}>操作</th>
            </tr>
            <tr>
              {Array.from({ length: 4 }).map((_, g) =>
                ['早', '中', '晚', '夜'].map((t) => <th key={`${g}-${t}`}>{t}</th>)
              )}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={26} className="adm-xtable__empty">
                <EmptyArt text="暂无数据" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <Pager total={0} pageSize={10} pages={1} />
    </Card>
  )
}

/* ================= 食堂管理 ================= */
type Employee = { id: number; name: string; no: string; card: boolean; updater: string; updatedAt: string }
type CanteenRow = {
  id: number
  name: string
  location: string
  staff: string
  seats: string
  operator: string
  remark: string
  updater: string
  updatedAt: string
  employees: Employee[]
}

const initialCanteens: CanteenRow[] = [
  { id: 1, name: '食堂', location: '总部智慧园区测试', staff: '-', seats: '0', operator: '', remark: '', updater: '蒙文宝', updatedAt: '2026-11-27 13:49:53', employees: [] },
  { id: 2, name: '总部智慧园区地下食堂', location: 'B1', staff: '12', seats: '0', operator: '', remark: '', updater: '1636687327288131587', updatedAt: '2024-06-28 13:55:43', employees: [] },
  { id: 3, name: '石龙仔一食堂', location: '1#-1F', staff: '-', seats: '-', operator: '', remark: '', updater: '管理员', updatedAt: '2025-06-23 16:28:00', employees: [] },
  { id: 4, name: '石龙仔二食堂一楼', location: '1#-2F', staff: '-', seats: '0', operator: '', remark: '', updater: '管理员', updatedAt: '2024-07-17 11:38:27', employees: [] },
  { id: 5, name: '食堂二食堂二楼', location: '1#-3F', staff: '-', seats: '0', operator: '', remark: '', updater: '管理员', updatedAt: '2024-07-17 11:39:53', employees: [] },
  { id: 6, name: '删除用1', location: '1#RF', staff: '-', seats: '0', operator: '', remark: '', updater: '管理员', updatedAt: '2024-08-09 16:59:58', employees: [] },
  { id: 7, name: '测试食堂啊1', location: '园区中庭中庭', staff: '56', seats: '0', operator: '', remark: '', updater: '管理员', updatedAt: '2024-08-09 17:03:34', employees: [] },
  { id: 8, name: '测试食堂2123', location: '地下停车场B3', staff: '12', seats: '88', operator: '', remark: '', updater: '管理员', updatedAt: '2024-08-09 17:32:22', employees: [] },
  { id: 9, name: '测试', location: '区域测试空间测试名称', staff: '-', seats: '0', operator: '', remark: '', updater: '管理员', updatedAt: '2024-08-13 15:11:33', employees: [] },
  { id: 10, name: '第三阶段食堂', location: '主干道路东侧', staff: '50', seats: '88', operator: '', remark: '', updater: '管理员', updatedAt: '2025-02-26 11:08:36', employees: [] },
  { id: 11, name: '0617测试食堂', location: '1#RF', staff: '-', seats: '0', operator: '', remark: '', updater: '管理员', updatedAt: '2024-08-13 15:58:00', employees: [] }
]

const initialNoticeRecords: NoticeRecord[] = [
  { id: 1, content: '测试一下123123123', start: '2026-12-17 00:00:00', end: '2026-12-17 23:59:59', status: '已过期' },
  { id: 2, content: '测试大屏通知', start: '2026-12-17 00:00:00', end: '2026-12-17 23:59:59', status: '已过期' },
  { id: 3, content: '测试大屏通知', start: '2026-11-27 00:00:00', end: '2026-11-28 23:59:59', status: '已过期' }
]

function CanteenListPage({ notify }: { notify: (m: string) => void }) {
  const [rows, setRows] = useState<CanteenRow[]>(initialCanteens)
  const [keyword, setKeyword] = useState('')
  const [applied, setApplied] = useState('')
  const [pageNo, setPageNo] = useState(1)
  const [form, setForm] = useState<{ mode: 'add' | 'edit' | 'view'; row?: CanteenRow } | null>(null)
  const [delTarget, setDelTarget] = useState<CanteenRow | null>(null)
  const [noticeFor, setNoticeFor] = useState<CanteenRow | null>(null)
  const [notices, setNotices] = useState<Record<number, NoticeRecord[]>>({ 1: initialNoticeRecords })

  const filtered = useMemo(() => rows.filter((r) => !applied || r.name.includes(applied)), [rows, applied])
  const pages = Math.max(1, Math.ceil(filtered.length / 10))
  const cur = Math.min(pageNo, pages)
  const pageRows = filtered.slice((cur - 1) * 10, cur * 10)

  const removeRow = (id: number) => {
    setRows(rows.filter((r) => r.id !== id))
    notify('删除成功')
  }

  /** 点击「食堂大屏」：以新窗口方式打开大屏页面 */
  const openScreenWindow = (r: CanteenRow) => {
    const w = window.open('', '_blank', 'width=1600,height=900,menubar=no,toolbar=no,location=no,status=no')
    if (!w) {
      notify('浏览器拦截了新窗口，请允许弹出窗口后重试')
      return
    }
    w.document.open()
    w.document.write(buildCanteenScreenHtml(r, notices[r.id] ?? []))
    w.document.close()
  }

  return (
    <>
      <Card>
        <div className="eg2-filters">
          <Field label="食堂名称："><FInput value={keyword} onChange={setKeyword} /></Field>
          <div className="eg2-filters__btns">
            <Btn
              onClick={() => {
                setKeyword('')
                setApplied('')
                setPageNo(1)
                notify('已重置查询条件')
              }}
            >
              重 置
            </Btn>
            <Btn
              kind="primary"
              onClick={() => {
                setApplied(keyword)
                setPageNo(1)
                notify(`查询完成：共 ${rows.filter((r) => !keyword || r.name.includes(keyword)).length} 个食堂`)
              }}
            >
              查 询
            </Btn>
          </div>
        </div>
        <div className="adm-toolbar">
          <b>食堂列表</b>
          <div className="adm-toolbar__right">
            <button className="sc-btn sc-btn--primary" onClick={() => setForm({ mode: 'add' })}>
              新 增
            </button>
          </div>
        </div>
        <Table
          minWidth={1280}
          cols={[
            { label: '序号', width: '50px' },
            { label: '食堂名称', width: 'minmax(150px,1.4fr)' },
            { label: '食堂位置', width: 'minmax(150px,1.3fr)' },
            { label: '配备人数', width: '76px' },
            { label: '餐位数', width: '70px' },
            { label: '更新人', width: '170px' },
            { label: '更新时间', width: '170px' },
            { label: '操作', width: '270px' }
          ]}
          rows={pageRows.map((r, i) => [
            String((cur - 1) * 10 + i + 1),
            r.name,
            r.location,
            r.staff,
            r.seats,
            r.updater,
            r.updatedAt,
            <span className="adm-ops" key="ops">
              {link('食堂大屏', () => openScreenWindow(r))}
              {link('发布大屏通知', () => setNoticeFor(r))}
              {link('编辑', () => setForm({ mode: 'edit', row: r }))}
              {link('删除', () => setDelTarget(r), true)}
              {link('查看', () => setForm({ mode: 'view', row: r }))}
            </span>
          ])}
        />
        <ScPager page={cur} pages={pages} total={filtered.length} onChange={setPageNo} />
      </Card>

      {form && (
        <CanteenFormModal
          mode={form.mode}
          row={form.row}
          onClose={() => setForm(null)}
          onSave={(data) => {
            if (form.mode === 'add') {
              const id = Math.max(0, ...rows.map((r) => r.id)) + 1
              setRows([{ id, ...data, updater: '蒙文宝', updatedAt: nowStr() }, ...rows])
              notify('新增成功')
            } else if (form.row) {
              setRows(rows.map((r) => (r.id === form.row!.id ? { ...r, ...data, updater: '蒙文宝', updatedAt: nowStr() } : r)))
              notify('保存成功')
            }
            setForm(null)
          }}
        />
      )}
      {delTarget && (
        <ScConfirm
          text="确定删除选中记录?"
          onCancel={() => setDelTarget(null)}
          onOk={() => {
            removeRow(delTarget.id)
            setDelTarget(null)
          }}
        />
      )}
      {noticeFor && (
        <NoticeModal
          row={noticeFor}
          records={notices[noticeFor.id] ?? []}
          onRecords={(list) => setNotices({ ...notices, [noticeFor.id]: list })}
          onClose={() => setNoticeFor(null)}
          notify={notify}
        />
      )}
    </>
  )
}

function CanteenFormModal({
  mode,
  row,
  onClose,
  onSave
}: {
  mode: 'add' | 'edit' | 'view'
  row?: CanteenRow
  onClose: () => void
  onSave: (data: {
    name: string
    location: string
    staff: string
    seats: string
    operator: string
    remark: string
    employees: Employee[]
  }) => void
}) {
  const ro = mode === 'view'
  const [name, setName] = useState(row?.name ?? '')
  const [staff, setStaff] = useState(row && row.staff !== '-' ? row.staff : '')
  const [seats, setSeats] = useState(row && row.seats !== '-' ? row.seats : '')
  const [operator, setOperator] = useState(row?.operator ?? '')
  const [location, setLocation] = useState(row?.location ?? '')
  const [remark, setRemark] = useState(row?.remark ?? '')
  const [certs, setCerts] = useState<boolean[]>(mode === 'add' ? [false, false, false, false] : [true, true, true, true])
  const [emps, setEmps] = useState<Employee[]>(row?.employees ?? [])
  const [empOpen, setEmpOpen] = useState(false)
  const [err, setErr] = useState('')

  const titles: Record<string, string> = { add: '新增', edit: '编辑', view: '查看' }

  const submit = () => {
    if (!name.trim()) { setErr('请输入食堂名称'); return }
    if (!location) { setErr('请选择位置名'); return }
    onSave({
      name: name.trim(),
      location,
      staff: staff.trim() || '-',
      seats: seats.trim() || '0',
      operator: operator.trim(),
      remark,
      employees: emps
    })
  }

  const empCols: { label: string; width?: string }[] = [
    { label: '序号', width: '46px' },
    { label: '工号', width: '100px' },
    { label: '员工名称', width: '110px' },
    { label: '员工健康卡片', width: '110px' },
    ...(mode === 'add'
      ? []
      : [
          { label: '更新人', width: '84px' },
          { label: '更新时间', width: '146px' }
        ]),
    ...(ro ? [] : [{ label: '操作', width: '60px' }])
  ]

  return (
    <>
      <ScModal
        title={titles[mode]}
        width={800}
        onClose={onClose}
        footer={
          ro ? (
            <button className="sc-btn sc-btn--primary" onClick={onClose}>关 闭</button>
          ) : (
            <>
              <button className="sc-btn" onClick={onClose}>取 消</button>
              <button className="sc-btn sc-btn--primary" onClick={submit}>确 定</button>
            </>
          )
        }
      >
        <div className="sc-section-title" style={{ marginTop: 0 }}>基本信息</div>
        <div className="sc-form-grid">
          <Fld label="食堂名称" required><ScInput value={name} onChange={setName} disabled={ro} /></Fld>
          <Fld label="配备人数"><ScInput value={staff} onChange={setStaff} disabled={ro} /></Fld>
          <Fld label="餐位数"><ScInput value={seats} onChange={setSeats} disabled={ro} /></Fld>
          <Fld label="经营人"><ScInput value={operator} onChange={setOperator} disabled={ro} /></Fld>
          <Fld label="位置名" required><TreeSelect value={location} onChange={setLocation} disabled={ro} /></Fld>
          <Fld label="备注"><ScInput value={remark} onChange={setRemark} disabled={ro} /></Fld>
        </div>

        <div className="sc-section-title">资质证书</div>
        <div className="sc-form-grid">
          {['营业执照', '食品检测报告', '食品安全管理员证', '食品经营许可证'].map((c, i) => (
            <Fld key={c} label={c} required={i !== 3}>
              <UploadBox done={certs[i]} disabled={ro} onClick={() => setCerts(certs.map((v, k) => (k === i ? !v : v)))} />
            </Fld>
          ))}
        </div>

        <div className="sc-section-title">
          <span className="sc-section-title__label">人员列表</span>
          {!ro && (
            <button className="sc-btn sc-btn--primary sc-btn--sm" onClick={() => setEmpOpen(true)}>
              新 增
            </button>
          )}
        </div>
        <div className="adm-scroll">
          <Table
            minWidth={620}
            cols={empCols}
            rows={emps.map((e, i) => [
              String(i + 1),
              e.no,
              e.name,
              e.card ? <span className="sc-status-dot" key="cd">已上传</span> : '-',
              ...(mode === 'add' ? [] : [e.updater, e.updatedAt]),
              ...(ro ? [] : [link('删除', () => setEmps(emps.filter((x) => x.id !== e.id)), true)])
            ])}
          />
        </div>
        {err && <div className="sc-err" style={{ marginTop: 8 }}>{err}</div>}
      </ScModal>
      {empOpen && (
        <AddEmployeeModal
          onClose={() => setEmpOpen(false)}
          onAdd={(e) => {
            setEmps([...emps, { id: Date.now(), ...e, updater: '蒙文宝', updatedAt: nowStr() }])
            setEmpOpen(false)
          }}
        />
      )}
    </>
  )
}

function AddEmployeeModal({ onClose, onAdd }: { onClose: () => void; onAdd: (e: { name: string; no: string; card: boolean }) => void }) {
  const [name, setName] = useState('')
  const [no, setNo] = useState('')
  const [card, setCard] = useState(false)
  const [err, setErr] = useState('')
  return (
    <ScModal
      title="添加员工"
      width={440}
      onClose={onClose}
      footer={
        <>
          <button
            className="sc-btn sc-btn--primary"
            onClick={() => {
              if (!name.trim()) { setErr('请输入员工名称'); return }
              if (!no.trim()) { setErr('请输入员工工号'); return }
              onAdd({ name: name.trim(), no: no.trim(), card })
            }}
          >
            提 交
          </button>
          <button className="sc-btn" onClick={onClose}>取 消</button>
        </>
      }
    >
      <div className="sc-form-grid" style={{ gridTemplateColumns: '1fr' }}>
        <Fld label="员工名称" required><ScInput value={name} onChange={setName} /></Fld>
        <Fld label="员工工号" required><ScInput value={no} onChange={setNo} /></Fld>
        <Fld label="员工健康证"><UploadBox done={card} onClick={() => setCard(!card)} /></Fld>
      </div>
      {err && <div className="sc-err" style={{ marginTop: 8 }}>{err}</div>}
    </ScModal>
  )
}

function NoticeModal({
  row,
  records,
  onRecords,
  onClose,
  notify
}: {
  row: CanteenRow
  records: NoticeRecord[]
  onRecords: (list: NoticeRecord[]) => void
  onClose: () => void
  notify: (m: string) => void
}) {
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [content, setContent] = useState('')
  const [err, setErr] = useState('')

  const submit = () => {
    if (!start || !end) { setErr('请选择发布开始——结束时间'); return }
    if (end < start) { setErr('结束日期不能早于开始日期'); return }
    if (!content.trim()) { setErr('请输入发布内容'); return }
    setErr('')
    onRecords([
      { id: Date.now(), content: content.trim(), start: `${start} 00:00:00`, end: `${end} 23:59:59`, status: '发布中' },
      ...records
    ])
    setContent('')
    setStart('')
    setEnd('')
    notify('发布成功')
  }

  return (
    <ScModal title="发布大屏通知" width={800} onClose={onClose}>
      <div className="sc-messnotice-form">
        <Fld label="发布开始——结束时间" required>
          <ScRange start={start} end={end} onStart={setStart} onEnd={setEnd} />
        </Fld>
        <Fld label="发布内容" required>
          <ScTextarea value={content} onChange={setContent} placeholder="输入" rows={3} />
        </Fld>
        {err && <div className="sc-err">{err}</div>}
        <div className="sc-messnotice-foot">
          <button className="sc-btn sc-btn--primary" onClick={submit}>提 交</button>
        </div>
      </div>
      <div className="sc-section-title">发布信息记录</div>
      <Table
        minWidth={720}
        cols={[
          { label: '序号', width: '46px' },
          { label: '食堂名称', width: '110px' },
          { label: '发布信息内容', width: 'minmax(150px,1.6fr)' },
          { label: '发布时间', width: '158px' },
          { label: '结束时间', width: '158px' },
          { label: '状态', width: '68px' },
          { label: '操作', width: '56px' }
        ]}
        rows={records.map((r, i) => [
          String(i + 1),
          row.name,
          r.content,
          r.start,
          r.end,
          r.status,
          r.status === '已过期'
            ? '-'
            : link('删除', () => onRecords(records.filter((x) => x.id !== r.id)), true)
        ])}
      />
      <div className="adm-pager">
        <span>
          第 {records.length ? 1 : 0}-{records.length} 条/总共 {records.length} 条
        </span>
        <span className="adm-pager__nums">
          <button className="is-active">1</button>
        </span>
      </div>
    </ScModal>
  )
}

function escapeHtml(v: string): string {
  return v
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function chiliSvgHtml(size: number, color: string): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="M15.2 5.6c.9-.8 2-1.4 3.3-1.6.5-.1 1 .3.9.8-.1.8-.5 1.5-1 2 .8.6 1.4 1.6 1.6 2.8.7 4-1.4 8.2-5 10.3-2.8 1.6-5.8 1.6-8.2.5-1.2-.6-1.3-1.7-.2-2.3 1.1-.6 2-1.4 2.8-2.5 1.4-1.9 2-4.1 2.1-6.2.1-1.6.7-2.9 1.8-3.8z" fill="${color}"/><path d="M15.2 5.6c.5-1.3 1.6-2.3 3-2.7.4-.1.7.3.5.6-.4.8-.9 1.4-1.5 1.9" fill="none" stroke="#3c9a4e" stroke-width="1.8" stroke-linecap="round"/></svg>`
}

function spiceBadgeHtml(level: SpiceLevel): string {
  const count = SPICE_COUNT[level] ?? 0
  const tone = level === '不辣' ? 'none' : level === '微辣' ? 'mild' : level === '中辣' ? 'mid' : 'hot'
  const icons =
    count > 0
      ? `<span class="spice__icons">${Array.from({ length: count })
          .map(() => chiliSvgHtml(12, SPICE_COLOR[level]))
          .join('')}</span>`
      : ''
  return `<span class="spice spice--${tone}" title="辣度标识：${level}"><span class="spice__text">${level}</span>${icons}</span>`
}

/** 生成「食堂大屏」新窗口页面（含真实菜品图、餐次切换、辣度标识与实时时钟） */
function buildCanteenScreenHtml(row: CanteenRow, notices: NoticeRecord[]): string {
  const absUrl = (name: string) => {
    const known = knownDishImage(name) || defaultDishImage()
    try {
      return new URL(known, document.baseURI).href
    } catch {
      return known
    }
  }
  const mealPanels = MEAL_TABS.map((meal, mi) => {
    const cards = (DEFAULT_MEALS[meal] ?? [])
      .map(
        (d) => `
          <div class="dish">
            <span class="dishpic"><img src="${absUrl(d)}" alt="${escapeHtml(d)}" /></span>
            <div class="dishrow"><span class="dishname">${escapeHtml(d)}</span>${spiceBadgeHtml(dishSpice(d))}</div>
          </div>`
      )
      .join('')
    return `<div class="dishes" data-meal="${meal}" style="display:${mi === 0 ? 'flex' : 'none'}">${cards}</div>`
  }).join('')
  const tabs = MEAL_TABS.map((m, i) => `<button class="${i === 0 ? 'is-active' : ''}" data-meal="${m}">${m}</button>`).join('')
  const activeNotice = notices.find((n) => n.status === '发布中')
  const dots = [0, 1, 2].map((i) => `<i${i === 0 ? ' class="is-on"' : ''}></i>`).join('')
  const thumbs = [1, 2, 3].map((n) => `<button data-n="${n}" class="${n === 1 ? 'is-active' : ''}">${n}</button>`).join('')
  const qrCells = Array.from({ length: 36 })
    .map((_, i) => `<i${(i * 7) % 5 < 2 ? ' class="on"' : ''}></i>`)
    .join('')
  const bellBig =
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>'
  const bellSmall =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>'

  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(row.name)} - 食堂大屏</title>
<style>
  * { box-sizing: border-box; }
  html, body { height: 100%; margin: 0; }
  body { font-family: "Microsoft YaHei", "PingFang SC", "Helvetica Neue", Arial, sans-serif; background: radial-gradient(ellipse at 50% 0%, #123a6e 0%, #081b38 46%, #051226 100%); color: #dcecff; overflow: hidden; }
  .screen { display: flex; flex-direction: column; height: 100vh; padding: 10px 14px 14px; }
  .head { flex: none; display: flex; align-items: center; gap: 14px; padding: 4px 6px 12px; }
  .brand { display: flex; flex-direction: column; line-height: 1; color: #fff; }
  .brand b { font-size: clamp(18px, 1.7vw, 26px); font-style: italic; letter-spacing: .5px; }
  .brand i { margin-top: 4px; font-style: normal; font-size: clamp(9px, .7vw, 12px); letter-spacing: 5px; color: #9fc8ff; }
  .divider { width: 1px; height: 34px; background: rgba(140,195,255,.4); }
  .title { color: #fff; font-size: clamp(20px, 1.9vw, 30px); font-weight: 800; letter-spacing: 3px; }
  .bell { margin-left: 4px; color: #ffc53d; display: inline-flex; }
  .clock { margin-left: auto; display: flex; align-items: center; gap: 16px; color: #fff; }
  .date { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; color: #cfe4ff; font-size: clamp(11px, .8vw, 14px); }
  .time { font-size: clamp(26px, 2.4vw, 40px); font-weight: 700; letter-spacing: 2px; line-height: 1; }
  .notice { flex: none; display: flex; align-items: center; gap: 8px; height: clamp(30px, 2.4vw, 40px); margin-bottom: 10px; padding: 0 14px; border: 1px solid rgba(90,160,255,.22); border-radius: 2px; background: linear-gradient(90deg, rgba(20,62,118,.65), rgba(8,30,62,.35)); color: #fff2c2; font-size: clamp(12px, .9vw, 16px); }
  .notice span { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-weight: 600; letter-spacing: .5px; }
  .body { flex: 1; min-height: 0; display: flex; gap: 12px; }
  .card { border: 1px solid rgba(90,160,255,.22); border-radius: 2px; background: linear-gradient(180deg, rgba(12,46,90,.78), rgba(6,24,52,.78)); display: flex; flex-direction: column; overflow: hidden; }
  .main { flex: 1; min-width: 0; }
  .side { flex: none; width: clamp(230px, 27%, 400px); min-height: 0; display: flex; flex-direction: column; gap: 12px; }
  .cardhead { flex: none; display: flex; align-items: center; gap: 10px; padding: 8px 14px; border-bottom: 1px solid rgba(90,160,255,.2); background: linear-gradient(90deg, rgba(30,90,170,.55), rgba(12,46,90,.1)); }
  .cardhead b { color: #fff; font-size: clamp(13px, .95vw, 18px); }
  .tabs { margin-left: auto; display: flex; align-items: center; gap: 4px; }
  .tabs button { padding: 3px 12px; border: 0; border-bottom: 2px solid transparent; background: transparent; color: #bcd8fa; font-size: clamp(11px, .72vw, 13.5px); cursor: pointer; font-family: inherit; }
  .tabs button:hover { color: #fff; }
  .tabs button.is-active { color: #fff; border-bottom-color: #6fb6ff; background: rgba(47,109,242,.45); }
  .dishes { flex: 1; min-height: 0; flex-wrap: wrap; align-content: flex-start; gap: 12px; padding: 14px 16px; overflow: auto; }
  .dish { flex: none; width: clamp(140px, 11vw, 184px); padding: 7px; border: 1px solid rgba(90,160,255,.25); border-radius: 3px; background: linear-gradient(180deg, rgba(20,66,126,.72), rgba(8,34,70,.72)); box-shadow: 0 2px 8px rgba(0,0,0,.22); }
  .dishpic { display: block; height: clamp(70px, 6.4vw, 104px); overflow: hidden; border-radius: 2px; background: #0e2a4e; }
  .dishpic img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .dishrow { display: flex; align-items: center; justify-content: space-between; gap: 5px; margin-top: 7px; }
  .dishname { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; color: #eaf6ff; font-size: clamp(11px, .75vw, 14px); }
  .spice { display: inline-flex; align-items: center; gap: 3px; flex: none; padding: 0 6px; border: 1px solid transparent; border-radius: 10px; font-size: 10.5px; line-height: 1.65; white-space: nowrap; }
  .spice__text { font-weight: 500; }
  .spice__icons { display: inline-flex; align-items: center; line-height: 0; }
  .spice__icons svg { display: block; flex: none; }
  .spice__icons svg + svg { margin-left: -3px; }
  .spice--none { color: #3f7d63; background: #eef8f2; border-color: #cfe9da; }
  .spice--mild { color: #b0700a; background: #fff6e0; border-color: #f5dfa8; }
  .spice--mid { color: #d2520d; background: #ffefe2; border-color: #f7cfb2; }
  .spice--hot { color: #c62828; background: #ffebe9; border-color: #f6c1be; }
  .cert { padding: 10px 12px 0; }
  .certbig { display: grid; place-items: center; height: clamp(110px, 20vh, 190px); border: 1px solid rgba(100,170,255,.35); background: linear-gradient(160deg, rgba(30,90,170,.55), rgba(10,40,84,.6)); color: #fff; font-size: clamp(26px, 2vw, 40px); font-weight: 700; }
  .dots { display: flex; justify-content: center; gap: 5px; padding: 7px 0 4px; }
  .dots i { display: inline-block; width: 5px; height: 5px; border-radius: 50%; background: rgba(160,200,255,.35); cursor: pointer; }
  .dots i.is-on { width: 12px; border-radius: 3px; background: #6fb6ff; }
  .thumbs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; padding: 4px 12px 12px; }
  .thumbs button { height: clamp(52px, 9vh, 86px); border: 1px solid rgba(100,170,255,.3); background: rgba(12,48,94,.7); color: #dcecff; font-size: clamp(13px, 1vw, 18px); cursor: pointer; font-family: inherit; }
  .thumbs button.is-active { border-color: #6fb6ff; color: #fff; box-shadow: inset 0 0 0 1px rgba(111,182,255,.55); }
  .qr { flex: 1; min-height: 120px; display: flex; align-items: center; gap: 10px; padding: 10px 12px; border: 1px solid rgba(90,160,255,.22); border-radius: 2px; background: linear-gradient(135deg, #a9d2f5, #dcecff 55%, #b9dcfa); }
  .qrart { flex: 1; min-width: 0; height: 100%; display: flex; flex-direction: column; justify-content: center; gap: 6px; color: #2a5d9c; font-size: clamp(11px, .75vw, 14px); font-weight: 700; }
  .qrart i { display: block; width: 70%; height: 6px; border-radius: 3px; background: rgba(42,93,156,.35); }
  .qrcode { flex: none; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px; border-radius: 4px; background: #fff; box-shadow: 0 2px 8px rgba(20,60,120,.18); }
  .qrgrid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 1px; width: clamp(54px, 4.4vw, 76px); height: clamp(54px, 4.4vw, 76px); }
  .qrgrid i { background: transparent; }
  .qrgrid i.on { background: #14213d; }
  .qrcode em { font-style: normal; padding: 1px 6px; border-radius: 2px; background: #2f6df2; color: #fff; font-size: 9.5px; white-space: nowrap; }
</style>
</head>
<body>
<div class="screen">
  <div class="head">
    <div class="brand"><b>SUNWODA</b><i>欣旺达</i></div>
    <div class="divider"></div>
    <div class="title">${escapeHtml(row.name)}</div>
    <span class="bell">${bellBig}</span>
    <div class="clock">
      <div class="date"><b id="date"></b><span id="week"></span></div>
      <div class="time" id="time"></div>
    </div>
  </div>
  <div class="notice">${bellSmall}<span>${activeNotice ? escapeHtml(activeNotice.content) : ''}</span></div>
  <div class="body">
    <div class="card main">
      <div class="cardhead">
        <b>今日菜品</b>
        <div class="tabs">${tabs}</div>
      </div>
      ${mealPanels}
    </div>
    <div class="side">
      <div class="card">
        <div class="cardhead"><b>食堂证件</b></div>
        <div class="cert"><div class="certbig" id="certbig">1</div><div class="dots">${dots}</div></div>
        <div class="thumbs">${thumbs}</div>
      </div>
      <div class="qr">
        <div class="qrart"><span>智慧食堂 · 投诉建议</span><i></i><i></i></div>
        <div class="qrcode"><div class="qrgrid">${qrCells}</div><em>食堂投诉二维码</em></div>
      </div>
    </div>
  </div>
</div>
<script>
(function () {
  var tabs = document.querySelectorAll('.tabs button');
  var panels = document.querySelectorAll('.dishes');
  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      tabs.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      panels.forEach(function (p) { p.style.display = p.getAttribute('data-meal') === btn.getAttribute('data-meal') ? 'flex' : 'none'; });
    });
  });
  var thumbs = document.querySelectorAll('.thumbs button');
  var dots = document.querySelectorAll('.dots i');
  var big = document.getElementById('certbig');
  function slide(n) {
    big.textContent = String(n);
    thumbs.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-n') === String(n)); });
    dots.forEach(function (d, i) { d.classList.toggle('is-on', i === n - 1); });
  }
  thumbs.forEach(function (b) { b.addEventListener('click', function () { slide(Number(b.getAttribute('data-n'))); }); });
  dots.forEach(function (d, i) { d.addEventListener('click', function () { slide(i + 1); }); });
  function pad(n) { return String(n).padStart(2, '0'); }
  var weeks = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  function tick() {
    var d = new Date();
    document.getElementById('date').textContent = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    document.getElementById('week').textContent = weeks[d.getDay()];
    document.getElementById('time').textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }
  tick();
  setInterval(tick, 1000);
})();
</script>
</body>
</html>`
}

/* ================= 食堂巡检（智能巡检） ================= */
function CanteenInspectPage({ notify }: { notify: (m: string) => void }) {
  const [tab, setTab] = useState(0)
  const [range, setRange] = useState(0)
  const [start, setStart] = useState('2026-12-18')
  const [end, setEnd] = useState('2026-12-18')
  const [type, setType] = useState('')
  const [dept, setDept] = useState('')
  const planMap = ['0', '8', '30', '88']
  const taskMap = ['0', '24', '96', '281']
  return (
    <>
      <Card>
        <div className="sc-inspect-top">
          <span>巡检类型<b>22个</b></span>
          <span>巡检计划数<b>88个</b></span>
          <span>巡检任务数<b>281个</b></span>
          <div className="sc-inspect-tabs">
            {['更多统计分析', '巡检报表'].map((t, i) => (
              <button key={t} className={i === tab ? 'is-active' : ''} onClick={() => setTab(i)}>
                {t}
              </button>
            ))}
          </div>
        </div>
        {tab === 0 ? (
          <>
            <div className="sc-inspect-head">
              <b>类型数据概览</b>
              <div className="sc-inspect-right">
                <div className="sc-seg">
                  {['今日', '本周', '本月', '全年'].map((t, i) => (
                    <button key={t} className={i === range ? 'is-active' : ''} onClick={() => setRange(i)}>
                      {t}
                    </button>
                  ))}
                </div>
                <div className="sc-inspect-range">
                  <input className="sc-input" value={start} placeholder="开始日期" onChange={(e) => setStart(e.target.value)} />
                  <input className="sc-input" value={end} placeholder="结束日期" onChange={(e) => setEnd(e.target.value)} />
                </div>
              </div>
            </div>
            <div className="sc-kpi3" style={{ marginTop: 12 }}>
              <div className="sc-kpi">
                <span>巡检类型</span>
                <b>22<i>个</i></b>
              </div>
              <div className="sc-kpi">
                <span>巡检计划数</span>
                <b>{planMap[range]}<i>个</i></b>
              </div>
              <div className="sc-kpi">
                <span>巡检任务数</span>
                <b>{taskMap[range]}<i>个</i></b>
              </div>
            </div>
          </>
        ) : (
          <div className="eg2-filters eg2-filters--wrap" style={{ marginBottom: 4 }}>
            <Field label="巡检类型：">
              <ScSelect value={type} onChange={setType} options={['消防安全', '食品安全', '设备设施', '环境卫生']} />
            </Field>
            <Field label="部门：">
              <ScSelect value={dept} onChange={setDept} options={['后勤中心', '行政服务部', '餐饮部']} />
            </Field>
            <Field label="时间：">
              <ScRange start={start} end={end} onStart={setStart} onEnd={setEnd} />
            </Field>
            <div className="eg2-filters__btns">
              <Btn
                onClick={() => {
                  setType('')
                  setDept('')
                  setStart('2026-12-18')
                  setEnd('2026-12-18')
                  notify('已重置查询条件')
                }}
              >
                重 置
              </Btn>
              <Btn kind="primary" onClick={() => notify('查询完成：暂无巡检报表数据')}>查 询</Btn>
            </div>
          </div>
        )}
      </Card>
      {tab === 0 ? (
        <>
          <div className="adm-charts" style={{ margin: '12px 14px 0' }}>
            {['各巡检任务类型分布情况', '各部门巡检任务分布情况'].map((t) => (
              <section className="adm-card" key={t}>
                <div className="adm-card__head">
                  <b>{t}</b>
                </div>
                <div className="sc-donut">
                  <div>
                    <b>0个</b>
                    <span>任务数</span>
                  </div>
                </div>
              </section>
            ))}
          </div>
          <div style={{ margin: '12px 14px 0' }}>
            <section className="adm-card">
              <div className="adm-card__head">
                <b>巡检类型异常排名top10</b>
              </div>
              <div className="sc-chart-empty">
                <span className="pda-top">单位：个</span>
              </div>
              <EmptyArt text="暂无数据" />
            </section>
          </div>
        </>
      ) : (
        <div style={{ margin: '12px 14px 0' }}>
          <Card>
            <div className="adm-toolbar">
              <b>巡检报表</b>
              <div className="adm-toolbar__right">
                <Btn onClick={() => notify('正在导出巡检报表…')}>导 出</Btn>
              </div>
            </div>
            <Table
              minWidth={920}
              cols={[
                { label: '序号', width: '56px' },
                { label: '巡检类型', width: '150px' },
                { label: '巡检计划数', width: '120px' },
                { label: '巡检任务数', width: '120px' },
                { label: '已完成', width: '100px' },
                { label: '异常数', width: '100px' },
                { label: '操作', width: '90px' }
              ]}
              rows={[]}
            />
            <Pager total={0} pageSize={10} pages={1} />
          </Card>
        </div>
      )}
    </>
  )
}
