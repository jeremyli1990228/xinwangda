import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  Activity,
  AlertTriangle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Camera,
  Focus,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
  Video,
  X
} from 'lucide-react'
import { ALARMS, DEVICES, FEED_IMAGES, type AlarmRecord, type DeviceStatus } from './securityData'
import './securityV2.css'

export const alarmLevelClass = (l: string) => (l === '高级' ? 'is-high' : l === '中级' ? 'is-mid' : 'is-low')
export const alarmStatusClass = (s: string) => (s === '待处理' ? 'is-pending' : 'is-done')

export function StatusDot({ status }: { status: DeviceStatus }) {
  return <span className={`sx-dot sx-dot--${status === '在线' ? 'online' : status === '故障' ? 'fault' : 'offline'}`} />
}

export function StatusTag({ status }: { status: DeviceStatus }) {
  return (
    <span className={`sx-status sx-status--${status === '在线' ? 'online' : status === '故障' ? 'fault' : 'offline'}`}>
      <i />
      {status}
    </span>
  )
}

function useNow(enabled = true) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    if (!enabled) return
    const t = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(t)
  }, [enabled])
  const p = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())} ${p(now.getHours())}:${p(now.getMinutes())}:${p(now.getSeconds())}`
}

export type FeedDevice = { name: string; scene?: string; status?: DeviceStatus; code?: string; floor?: string; building?: string }

/** 模拟实时监控画面：使用园区实景渲染图 + 监控水印/时间/扫描线/状态 */
export function FeedPlayer({
  device,
  mode = 'tile',
  image,
  label,
  timeText,
  className = ''
}: {
  device?: FeedDevice
  mode?: 'tile' | 'large' | 'mini' | 'thumb'
  image?: string
  label?: string
  timeText?: string
  className?: string
}) {
  const now = useNow(mode !== 'thumb')
  const status = device?.status || '在线'
  const offline = status === '离线'
  const fault = status === '故障'
  const src = image || FEED_IMAGES[device?.scene || 'corridor'] || FEED_IMAGES.corridor
  const name = device?.name || label || '实时画面'
  const time = timeText || now
  return (
    <div className={`sx-feed sx-feed--${mode} ${offline ? 'is-offline' : ''} ${fault ? 'is-fault' : ''} ${className}`}>
      {!offline && !fault && <img src={src} alt="" draggable={false} />}
      <span className="sx-feed__scan" aria-hidden="true" />
      <span className="sx-feed__corner tl" />
      <span className="sx-feed__corner tr" />
      <span className="sx-feed__corner bl" />
      <span className="sx-feed__corner br" />
      {offline || fault ? (
        <div className="sx-feed__offline">
          <Video size={mode === 'thumb' ? 16 : 26} />
          {mode !== 'thumb' && (
            <>
              <b>{offline ? '离线 · 无画面' : '设备故障 · 无信号'}</b>
              <span>{name}</span>
            </>
          )}
        </div>
      ) : (
        <>
          {mode !== 'thumb' && (
            <>
              <span className="sx-feed__live">
                <i /> LIVE
              </span>
              <span className="sx-feed__time">{time}</span>
              <span className="sx-feed__name">{name}</span>
            </>
          )}
        </>
      )}
    </div>
  )
}

/** 告警抓拍图（可点击放大） */
export function CaptureFrame({
  scene,
  deviceName,
  time,
  tag = '抓拍图 / 事件短视频',
  className = '',
  onClick
}: {
  scene: string
  deviceName: string
  time: string
  tag?: string
  className?: string
  onClick?: () => void
}) {
  const src = FEED_IMAGES[scene] || FEED_IMAGES.parkday
  return (
    <div className={`sx-capture ${className} ${onClick ? 'is-clickable' : ''}`} onClick={onClick}>
      <img src={src} alt="" draggable={false} />
      <span className="sx-capture__shade" />
      <span className="sx-capture__time">{time}</span>
      <span className="sx-capture__device">{deviceName}</span>
      <span className="sx-capture__tag">{tag}</span>
      {onClick && <span className="sx-capture__zoom"><Maximize2 size={13} /></span>}
    </div>
  )
}

/** 云台 / 焦距控制面板（方向、变焦、焦距、预置位） */
export function PtzPanel({ compact = false, onAction }: { compact?: boolean; onAction?: (msg: string) => void }) {
  const [cmd, setCmd] = useState('待命 · 设备可控')
  const [preset, setPreset] = useState('预置位1')
  const [cruise, setCruise] = useState(false)
  const act = (msg: string) => {
    setCmd(msg)
    onAction?.(msg)
  }
  return (
    <div className={`sx-ptz ${compact ? 'sx-ptz--compact' : ''}`}>
      <div className="sx-ptz__pad">
        <button type="button" aria-label="左上" onClick={() => act('云台控制：左上转动')}>
          <ChevronUp size={15} style={{ transform: 'rotate(-45deg)' }} />
        </button>
        <button type="button" aria-label="上" onClick={() => act('云台控制：向上转动')}>
          <ChevronUp size={16} />
        </button>
        <button type="button" aria-label="右上" onClick={() => act('云台控制：右上转动')}>
          <ChevronUp size={15} style={{ transform: 'rotate(45deg)' }} />
        </button>
        <button type="button" aria-label="左" onClick={() => act('云台控制：向左转动')}>
          <ChevronLeft size={16} />
        </button>
        <button type="button" aria-label="归位" className="is-center" onClick={() => act('云台控制：镜头归位')}>
          <RotateCcw size={14} />
        </button>
        <button type="button" aria-label="右" onClick={() => act('云台控制：向右转动')}>
          <ChevronRight size={16} />
        </button>
        <button type="button" aria-label="左下" onClick={() => act('云台控制：左下转动')}>
          <ChevronDown size={15} style={{ transform: 'rotate(45deg)' }} />
        </button>
        <button type="button" aria-label="下" onClick={() => act('云台控制：向下转动')}>
          <ChevronDown size={16} />
        </button>
        <button type="button" aria-label="右下" onClick={() => act('云台控制：右下转动')}>
          <ChevronDown size={15} style={{ transform: 'rotate(-45deg)' }} />
        </button>
      </div>
      <div className="sx-ptz__side">
        <div className="sx-ptz__row">
          <span>变焦</span>
          <button type="button" onClick={() => act('变焦：放大 +')}><Plus size={14} />放大</button>
          <button type="button" onClick={() => act('变焦：缩小 -')}><Minus size={14} />缩小</button>
        </div>
        <div className="sx-ptz__row">
          <span>焦距</span>
          <button type="button" onClick={() => act('焦距：拉近 +')}><Focus size={14} />拉近</button>
          <button type="button" onClick={() => act('焦距：拉远 -')}><Focus size={14} />拉远</button>
        </div>
        <div className="sx-ptz__row">
          <span>预置位</span>
          <select value={preset} onChange={(e) => { setPreset(e.target.value); act(`预置位：调用 ${e.target.value}`) }}>
            <option>预置位1 · 东门</option>
            <option>预置位2 · 货架通道</option>
            <option>预置位3 · 出入口</option>
          </select>
          <button type="button" className={cruise ? 'is-on' : ''} onClick={() => { const v = !cruise; setCruise(v); act(v ? '巡航：已开启自动巡航' : '巡航：已停止自动巡航') }}>
            <Activity size={14} />巡航
          </button>
        </div>
        <div className="sx-ptz__cmd">
          <span className="sx-ptz__cmd-dot" />
          {cmd}
        </div>
      </div>
      {!compact && (
        <div className="sx-ptz__disabled" title="仅支持云台的设备开放控制">
          方向 / 变焦 / 焦距仅支持云台设备开放，其余设备置灰
        </div>
      )}
    </div>
  )
}

/** 通用弹窗 */
export function SxModal({
  title,
  width = 720,
  onClose,
  children,
  footer,
  className = ''
}: {
  title: ReactNode
  width?: number
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
  className?: string
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="sx-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className={`sx-modal ${className}`} style={{ width }} role="dialog" aria-modal="true">
        <header className="sx-modal__hd">
          <div className="sx-modal__title">{title}</div>
          <button type="button" className="sx-iconbtn" onClick={onClose} aria-label="关闭">
            <X size={17} />
          </button>
        </header>
        <div className="sx-modal__body">{children}</div>
        {footer && <footer className="sx-modal__ft">{footer}</footer>}
      </div>
    </div>
  )
}

/** 右侧抽屉 */
export function SxDrawer({
  title,
  width = 540,
  onClose,
  children,
  footer,
  subtitle
}: {
  title: ReactNode
  width?: number
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
  subtitle?: ReactNode
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="sx-overlay sx-overlay--drawer" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <aside className="sx-drawer" style={{ width }} role="dialog" aria-modal="true">
        <header className="sx-drawer__hd">
          <div>
            <div className="sx-drawer__title">{title}</div>
            {subtitle && <div className="sx-drawer__sub">{subtitle}</div>}
          </div>
          <button type="button" className="sx-iconbtn" onClick={onClose} aria-label="关闭">
            <X size={17} />
          </button>
        </header>
        <div className="sx-drawer__body">{children}</div>
        {footer && <footer className="sx-drawer__ft">{footer}</footer>}
      </aside>
    </div>
  )
}

export function SxSectionTitle({ children, extra }: { children: ReactNode; extra?: ReactNode }) {
  return (
    <div className="sx-section-title">
      <span>{children}</span>
      {extra && <em>{extra}</em>}
    </div>
  )
}

export function SxKv({ label, children, span = 1 }: { label: string; children: ReactNode; span?: number }) {
  return (
    <div className={`sx-kv${span > 1 ? ' sx-kv--wide' : ''}`} style={span > 1 ? { gridColumn: `span ${span}` } : undefined}>
      <span>{label}</span>
      <b>{children}</b>
    </div>
  )
}

/** 告警详情抽屉（首页 & 安防告警共用） */
export function AlarmDetailDrawer({ alarm, onClose }: { alarm: AlarmRecord; onClose: () => void }) {
  const [zoom, setZoom] = useState(false)
  const [live, setLive] = useState(false)
  const device = useMemo(() => DEVICES.find((d) => d.code === alarm.deviceCode), [alarm.deviceCode])
  const liveDevice: FeedDevice = device
    ? { name: device.name, scene: device.scene, status: device.status, code: device.code }
    : { name: alarm.deviceName, scene: alarm.captureScene, status: alarm.deviceStatus, code: alarm.deviceCode }
  return (
    <>
      <SxDrawer
        title={<span>告警详情 <i className="sx-drawer__code">· {alarm.code}</i></span>}
        width={560}
        onClose={onClose}
        footer={
          <div className="sx-drawer__actions">
            <button type="button" className="sx-btn sx-btn--primary" onClick={() => setLive(true)}>
              <Video size={15} />查看现场监控
            </button>
            <button type="button" className="sx-btn" onClick={onClose}>关闭</button>
            <span className="sx-drawer__hint">平台仅展示来源系统回写的处理状态，不做处置操作</span>
          </div>
        }
      >
        <SxSectionTitle>基本信息</SxSectionTitle>
        <div className="sx-kvgrid">
          <SxKv label="告警类别">{alarm.type}</SxKv>
          <SxKv label="业务分类">智慧安防</SxKv>
          <SxKv label="告警级别"><span className={`sx-level ${alarmLevelClass(alarm.level)}`}>{alarm.level}</span></SxKv>
          <SxKv label="告警状态"><span className={`sx-alarmstate ${alarmStatusClass(alarm.status)}`}>{alarm.status}</span></SxKv>
          <SxKv label="发生位置">{alarm.area}</SxKv>
          <SxKv label="提醒时间">{alarm.time}</SxKv>
          <SxKv label="告警设备名称">{alarm.deviceName}</SxKv>
          <SxKv label="设备编码">{alarm.deviceCode}</SxKv>
          <SxKv label="推送方式">{alarm.pushWay}</SxKv>
          <SxKv label="推送对象">{alarm.pushPerson}</SxKv>
          <SxKv label="管理部门">{alarm.dept}</SxKv>
          <SxKv label="责任人">{alarm.owner}</SxKv>
          <SxKv label="是否要求处置回执">{alarm.needReceipt ? '是' : '否'}</SxKv>
          <SxKv label="当前是否回执">{alarm.receipt}</SxKv>
          <SxKv label="处置时限">{alarm.handleDeadline}</SxKv>
          <SxKv label="超时通知人">{alarm.timeoutNotify}</SxKv>
          <SxKv label="告警内容" span={2}>{alarm.info}</SxKv>
        </div>

        <SxSectionTitle>抓拍画面</SxSectionTitle>
        <CaptureFrame
          scene={alarm.captureScene}
          deviceName={`${alarm.deviceName}  ${alarm.time}`}
          time={alarm.time}
          onClick={() => setZoom(true)}
        />

        <SxSectionTitle>处理详情</SxSectionTitle>
        <div className="sx-kvgrid">
          <SxKv label="是否已处理">{alarm.status === '已处理' ? '已处理' : '待处理'}</SxKv>
          <SxKv label="处理人">{alarm.handler || '—'}</SxKv>
          <SxKv label="处理时间">{alarm.handleTime || '—'}</SxKv>
          <SxKv label="处理结果">{alarm.handleResult || '—'}</SxKv>
        </div>

        <SxSectionTitle>回执情况</SxSectionTitle>
        <div className="sx-kvgrid">
          <SxKv label="回执人">{alarm.replyTo || '—'}</SxKv>
          <SxKv label="回执时间">{alarm.receiptTime || '—'}</SxKv>
          <SxKv label="是否超时">{alarm.receiptTimeout ? '是' : '否'}</SxKv>
          <SxKv label="回执附件">{alarm.attachment || '—'}</SxKv>
          <SxKv label="回执内容" span={2}>{alarm.receiptContent || '—'}</SxKv>
        </div>

        <SxSectionTitle>处置记录</SxSectionTitle>
        <ol className="sx-timeline">
          {alarm.timeline.map((t, i) => (
            <li key={i} className={`sx-timeline__item is-${t.tone}`}>
              <i />
              <time>{t.time}</time>
              <span>{t.text}</span>
            </li>
          ))}
        </ol>
      </SxDrawer>
      {zoom && (
        <SxModal title="抓拍画面 · 放大查看" width={900} onClose={() => setZoom(false)}>
          <div className="sx-zoomimg">
            <img src={FEED_IMAGES[alarm.captureScene] || FEED_IMAGES.parkday} alt="告警抓拍" />
            <div className="sx-zoomimg__bar">
              <span><Camera size={14} />{alarm.deviceName}</span>
              <span>{alarm.time}</span>
              <span className="sx-zoomimg__warn"><AlertTriangle size={14} />{alarm.type} · {alarm.level}</span>
            </div>
          </div>
        </SxModal>
      )}
      {live && (
        <SxModal title="查看现场监控" width={980} onClose={() => setLive(false)}>
          <div className="sx-livewrap">
            <FeedPlayer device={liveDevice} mode="large" />
            <div className="sx-livewrap__meta">
              <span><StatusDot status={liveDevice.status || '在线'} />{liveDevice.name}</span>
              <span>设备编码：{liveDevice.code || alarm.deviceCode}</span>
              <span>当前为实时画面 · 支持云台控制</span>
            </div>
            <PtzPanel />
          </div>
        </SxModal>
      )}
    </>
  )
}

/** 通用分页条 */
export function SxPager({ page, onChange, total, pageSize = 10 }: { page: number; onChange: (p: number) => void; total: number; pageSize?: number }) {
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const cur = Math.min(pages, Math.max(1, page))
  const nums: (number | string)[] = []
  if (pages <= 7) {
    for (let i = 1; i <= pages; i++) nums.push(i)
  } else {
    nums.push(1)
    if (cur > 4) nums.push('...')
    for (let i = Math.max(2, cur - 2); i <= Math.min(pages - 1, cur + 2); i++) nums.push(i)
    if (cur < pages - 3) nums.push('...')
    nums.push(pages)
  }
  return (
    <div className="sx-pager">
      <span>第 {total === 0 ? 0 : (cur - 1) * pageSize + 1}-{Math.min(total, cur * pageSize)} 条 / 共 {total} 条</span>
      <div className="sx-pager__btns">
        <button type="button" disabled={cur <= 1} onClick={() => onChange(cur - 1)} aria-label="上一页">
          <ChevronLeft size={14} />
        </button>
        {nums.map((n, i) =>
          typeof n === 'number' ? (
            <button type="button" key={n} className={n === cur ? 'is-active' : ''} onClick={() => onChange(n)}>
              {n}
            </button>
          ) : (
            <em key={`e${i}`}>···</em>
          )
        )}
        <button type="button" disabled={cur >= pages} onClick={() => onChange(cur + 1)} aria-label="下一页">
          <ChevronRight size={14} />
        </button>
      </div>
      <em>{pageSize} 条/页</em>
    </div>
  )
}

/** 供外部按设备编码直接打开告警详情（首页告警列表复用） */
export function findAlarmByCode(code: string) {
  return ALARMS.find((a) => a.code === code)
}
