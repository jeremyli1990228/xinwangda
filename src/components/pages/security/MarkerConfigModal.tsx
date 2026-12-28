import { useMemo, useState } from 'react'
import { Eye, EyeOff, MapPin, MousePointer2, Plus, Trash2 } from 'lucide-react'
import { BUILDING_MAP, type DeviceStatus } from './securityData'
import { MARKER_SCOPES, MARKER_TYPE_OPTIONS, type MarkerScope, type PointMarker } from './securityMarkers'
import { SxModal } from './securityUi'

type Props = {
  initialScope: MarkerScope
  initialFloor?: number
  markers: PointMarker[]
  markersOn: boolean
  onToggleMarkers: (v: boolean) => void
  onApply: (list: PointMarker[]) => void
  onClose: () => void
}

const STATUS_OPTIONS: DeviceStatus[] = ['在线', '离线', '故障']

export default function MarkerConfigModal({
  initialScope,
  initialFloor = 1,
  markers,
  markersOn,
  onToggleMarkers,
  onApply,
  onClose
}: Props) {
  const [draftList, setDraftList] = useState<PointMarker[]>(() => markers.map((m) => ({ ...m })))
  const [tab, setTab] = useState<MarkerScope>(initialScope)
  const [floor, setFloor] = useState<number>(() => {
    if (initialScope === 'outdoor') return 1
    return Math.max(1, Math.min(initialFloor, BUILDING_MAP[initialScope].floors))
  })
  const [name, setName] = useState('')
  const [type, setType] = useState(MARKER_TYPE_OPTIONS[0])
  const [status, setStatus] = useState<DeviceStatus>('在线')
  const [px, setPx] = useState<number | null>(null)
  const [py, setPy] = useState<number | null>(null)
  const [err, setErr] = useState('')

  const isOutdoor = tab === 'outdoor'
  const floors = useMemo(() => (tab === 'outdoor' ? [1] : Array.from({ length: BUILDING_MAP[tab].floors }, (_, i) => i + 1)), [tab])
  const viewFloor = isOutdoor ? 1 : floor
  const viewMarkers = useMemo(
    () => draftList.filter((m) => (isOutdoor ? m.scope === 'outdoor' : m.scope === tab && m.floor === viewFloor)),
    [draftList, isOutdoor, tab, viewFloor]
  )
  const tabLabel = MARKER_SCOPES.find((s) => s.key === tab)?.label || ''
  const viewLabel = isOutdoor ? '园区外围' : `${tab}栋 ${BUILDING_MAP[tab].title} · ${viewFloor}F`

  const switchTab = (next: MarkerScope) => {
    setTab(next)
    setErr('')
    if (next !== 'outdoor') setFloor((prev) => Math.max(1, Math.min(prev, BUILDING_MAP[next].floors)))
  }
  const switchFloor = (f: number) => {
    setFloor(f)
    setErr('')
  }
  const pickPoint = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = Math.round(((e.clientX - rect.left) / rect.width) * 1000) / 10
    const ny = Math.round(((e.clientY - rect.top) / rect.height) * 1000) / 10
    setPx(Math.min(99, Math.max(1, nx)))
    setPy(Math.min(99, Math.max(1, ny)))
    setErr('')
  }
  const addMarker = () => {
    if (px === null || py === null) {
      setErr('请先在左侧平面图上点击选择点位坐标')
      return
    }
    const nm = name.trim() || `${tabLabel}-${isOutdoor ? '外围' : `${viewFloor}F`}-${type}${String(viewMarkers.length + 1).padStart(2, '0')}`
    if (draftList.some((m) => m.name === nm)) {
      setErr('已存在同名点位，请修改点位名称')
      return
    }
    const marker: PointMarker = {
      id: `PM-${Date.now().toString(36).toUpperCase()}`,
      name: nm,
      scope: tab,
      floor: viewFloor,
      px,
      py,
      type,
      status
    }
    setDraftList((prev) => [...prev, marker])
    setName('')
    setPx(null)
    setPy(null)
    setErr('')
  }
  const removeMarker = (id: string) => {
    setDraftList((prev) => prev.filter((m) => m.id !== id))
  }
  const countAll = draftList.length
  const countOutdoor = draftList.filter((m) => m.scope === 'outdoor').length

  return (
    <SxModal
      title={
        <span className="sx-marktitle">
          <MapPin size={16} />园区设备打点配置
          <em>园区外围 / 各楼栋 · 各楼层均可配置点位</em>
        </span>
      }
      width={960}
      onClose={onClose}
      footer={
        <div className="sx-modal__footrow">
          <span className="sx-modal__tipline">
            共 {countAll} 个打点点位（外围 {countOutdoor} 个）· 保存后园区总览 3D 以绿色图钉显示，可随时用顶部「设备图标」显示 / 隐藏
          </span>
          <div>
            <button type="button" className="sx-btn" onClick={onClose}>取消</button>
            <button type="button" className="sx-btn sx-btn--primary" onClick={() => onApply(draftList)}>
              保存并应用
            </button>
          </div>
        </div>
      }
    >
      <div className="sx-mark">
        <div className="sx-mark__tabs">
          <div className="sx-mark__scopetabs">
            {MARKER_SCOPES.map((s) => (
              <button
                type="button"
                key={s.key}
                className={`sx-mark__scopetab${tab === s.key ? ' is-active' : ''}`}
                onClick={() => switchTab(s.key)}
              >
                {s.key === 'outdoor' ? '园区外围' : `${s.key}栋`}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={`sx-mark__toggle${markersOn ? ' is-on' : ''}`}
            onClick={() => onToggleMarkers(!markersOn)}
            title="控制园区总览 3D 上设备图标的显示与隐藏"
          >
            {markersOn ? <Eye size={14} /> : <EyeOff size={14} />}
            园区总览设备图标：{markersOn ? '显示' : '隐藏'}
          </button>
        </div>

        {!isOutdoor && (
          <div className="sx-mark__floors">
            <span>楼层</span>
            <div className="sx-mark__floorlist">
              {[...floors].reverse().map((f) => (
                <button
                  type="button"
                  key={f}
                  className={`sx-mark__floorbtn${viewFloor === f ? ' is-active' : ''}`}
                  onClick={() => switchFloor(f)}
                >
                  {f}F
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="sx-mark__body">
          {/* 平面图画布 */}
          <div className="sx-mark__planwrap">
            <div className="sx-mark__planhead">
              <b>{viewLabel}</b>
              <em>点击平面图拾取点位坐标</em>
            </div>
            <div
              className={`sx-mark__plan${isOutdoor ? ' is-outdoor' : ' is-floor'}`}
              onClick={pickPoint}
              role="button"
              tabIndex={0}
              aria-label="设备打点平面图"
            >
              {isOutdoor ? (
                <svg className="sx-mark__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <pattern id="sxmgrid" width="10" height="10" patternUnits="userSpaceOnUse">
                      <path d="M10 0H0V10" fill="none" stroke="rgba(90,170,255,.13)" strokeWidth=".35" />
                    </pattern>
                  </defs>
                  <rect x="0" y="0" width="100" height="100" fill="url(#sxmgrid)" />
                  <rect x="4" y="4" width="92" height="92" rx="5" fill="rgba(10,44,88,.35)" stroke="rgba(110,200,255,.55)" strokeWidth=".55" strokeDasharray="2.4 1.6" />
                  <path d="M4 52H96 M50 4V96" stroke="rgba(110,190,255,.32)" strokeWidth="1.1" />
                  <path d="M24 4V96 M76 4V96" stroke="rgba(110,190,255,.16)" strokeWidth=".7" />
                  <rect x="15" y="22" width="18" height="22" rx="1.5" fill="rgba(52,130,230,.24)" stroke="rgba(120,200,255,.55)" strokeWidth=".5" />
                  <rect x="64" y="18" width="18" height="18" rx="1.5" fill="rgba(52,130,230,.24)" stroke="rgba(120,200,255,.55)" strokeWidth=".5" />
                  <rect x="15" y="62" width="18" height="20" rx="1.5" fill="rgba(52,130,230,.24)" stroke="rgba(120,200,255,.55)" strokeWidth=".5" />
                  <rect x="64" y="60" width="18" height="18" rx="1.5" fill="rgba(52,130,230,.24)" stroke="rgba(120,200,255,.55)" strokeWidth=".5" />
                  <ellipse cx="50" cy="52" rx="12" ry="8" fill="rgba(45,212,191,.14)" stroke="rgba(94,234,212,.45)" strokeWidth=".45" />
                </svg>
              ) : (
                <svg className="sx-mark__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <pattern id="sxfgrid" width="10" height="10" patternUnits="userSpaceOnUse">
                      <path d="M10 0H0V10" fill="none" stroke="rgba(90,170,255,.12)" strokeWidth=".35" />
                    </pattern>
                  </defs>
                  <rect x="0" y="0" width="100" height="100" fill="url(#sxfgrid)" />
                  <rect x="4" y="4" width="92" height="92" rx="3" fill="rgba(10,44,88,.42)" stroke="rgba(120,200,255,.6)" strokeWidth=".7" />
                  <path d="M4 38H96 M4 62H96 M66 4V96" stroke="rgba(110,190,255,.36)" strokeWidth=".55" />
                  <path d="M18 4V38 M34 4V38 M48 4V38 M18 62V96 M38 62V96 M54 62V96 M80 38V96" stroke="rgba(110,190,255,.22)" strokeWidth=".45" />
                  <rect x="35" y="42" width="16" height="16" fill="rgba(45,212,191,.14)" stroke="rgba(94,234,212,.45)" strokeWidth=".45" />
                  <rect x="70" y="42" width="16" height="16" fill="rgba(52,130,230,.2)" stroke="rgba(120,200,255,.45)" strokeWidth=".45" />
                </svg>
              )}
              {isOutdoor && (
                <>
                  <span className="sx-mark__block" style={{ left: '24%', top: '33%' }}>A</span>
                  <span className="sx-mark__block" style={{ left: '73%', top: '27%' }}>B</span>
                  <span className="sx-mark__block" style={{ left: '24%', top: '72%' }}>C</span>
                  <span className="sx-mark__block" style={{ left: '73%', top: '69%' }}>D</span>
                  <span className="sx-mark__blocklabel" style={{ left: '50%', top: '52%' }}>中庭</span>
                </>
              )}
              {viewMarkers.map((m) => (
                <span
                  key={m.id}
                  className={`sx-mark__pin is-${m.status === '在线' ? 'on' : m.status === '故障' ? 'fault' : 'off'}`}
                  style={{ left: `${m.px}%`, top: `${m.py}%` }}
                  title={`${m.name} · ${m.type} · ${m.status}`}
                >
                  <i />
                </span>
              ))}
              {px !== null && py !== null && (
                <span className="sx-mark__draft" style={{ left: `${px}%`, top: `${py}%` }}>
                  <i />
                </span>
              )}
            </div>
            <div className="sx-mark__planhint">
              {px !== null && py !== null ? (
                <span className="is-picked">
                  <MapPin size={12} />已拾取坐标：X {px}% · Y {py}%
                </span>
              ) : (
                <span><MousePointer2 size={12} />点击平面图任意位置拾取设备点位</span>
              )}
              <em>本层已打点 {viewMarkers.length} 个</em>
            </div>
          </div>

          {/* 表单与已配置点位 */}
          <div className="sx-mark__side">
            <div className="sx-mark__form">
              <div className="sx-mark__formtitle"><Plus size={13} />新增设备点位</div>
              <label className="sx-mark__field">
                <span>点位名称</span>
                <input
                  value={name}
                  placeholder={`如：${tabLabel}-${isOutdoor ? '东门' : `${viewFloor}F`}-东侧走廊-枪机01`}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <div className="sx-mark__row">
                <label className="sx-mark__field">
                  <span>设备类型</span>
                  <select value={type} onChange={(e) => setType(e.target.value)}>
                    {MARKER_TYPE_OPTIONS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </label>
                <label className="sx-mark__field">
                  <span>设备状态</span>
                  <select value={status} onChange={(e) => setStatus(e.target.value as DeviceStatus)}>
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </label>
              </div>
              <button type="button" className="sx-btn sx-btn--primary sx-mark__addbtn" onClick={addMarker}>
                <Plus size={14} />添加到本{isOutdoor ? '区域' : '层'}点位
              </button>
              {err && <div className="sx-mark__err">{err}</div>}
            </div>

            <div className="sx-mark__list">
              <div className="sx-mark__listhead">
                <span>{isOutdoor ? '外围已配置点位' : `${tab}栋 ${viewFloor}F 已配置点位`}</span>
                <em>{viewMarkers.length} 个</em>
              </div>
              {viewMarkers.length === 0 ? (
                <div className="sx-mark__empty">本{isOutdoor ? '区域' : '层'}暂无打点点位，请在左侧平面图选点后新增</div>
              ) : (
                <div className="sx-mark__rows">
                  {viewMarkers.map((m) => (
                    <div className="sx-mark__rowitem" key={m.id}>
                      <span className={`sx-mark__dot is-${m.status === '在线' ? 'on' : m.status === '故障' ? 'fault' : 'off'}`} />
                      <div className="sx-mark__rowmain">
                        <b>{m.name}</b>
                        <em>{m.type} · {m.status} · ({m.px}%, {m.py}%)</em>
                      </div>
                      <button
                        type="button"
                        className="sx-mark__del"
                        onClick={() => removeMarker(m.id)}
                        title="删除该点位"
                        aria-label={`删除点位 ${m.name}`}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </SxModal>
  )
}
