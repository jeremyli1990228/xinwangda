import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Bell,
  Camera,
  ChevronRight,
  Crosshair,
  Eye,
  Focus,
  MapPin,
  Maximize2,
  Radio,
  Search,
  ShieldCheck,
  Siren,
  Target,
  Users,
  Video,
  X
} from 'lucide-react'
import { useClock } from '../AdminShell'
import {
  ALARM_TYPE_STATS,
  BUILDINGS,
  BUILDING_MAP,
  BUILDING_STATS,
  CATEGORY_STATS,
  DEVICES,
  KEY_AREAS,
  STATS,
  TODAY_ALARMS,
  TODAY_ALARM_STATS,
  TODAY,
  type AlarmRecord,
  type BuildingKey,
  type Device
} from './securityData'
import { AlarmDetailDrawer, FeedPlayer, PtzPanel, SxModal, StatusDot } from './securityUi'

const HIDE_CSS = `
  #logo,#actions,#tools,#nav,#assoc,#help,#toast,#compass,#selector,#menu,#levels,#presets,#rooms,#ranges,#labels,#zoom{display:none!important}
  html,body{background:#04101f!important;overflow:hidden!important}
  #viewport{cursor:grab}
`

type ViewState = { mode: 'park' | 'stack' | 'room'; building?: BuildingKey; floor?: number }

const quickActions = [
  { key: 'device', label: '设备管理', desc: '台账 · 详情 · 日志', icon: Camera },
  { key: 'video', label: '视频监控', desc: '6分屏 · 云台 · 回放', icon: Video },
  { key: 'trajectory', label: '人/车辆轨迹', desc: '选时间 · 搜对象 · 轨迹', icon: Users },
  { key: 'keyArea', label: '重点区域管理', desc: '打点 · 绑定 · 报警历史', icon: MapPin },
  { key: 'alarm', label: '安防告警', desc: '筛选 · 抓拍 · 回执', icon: Siren }
]

const liveBuildingIds: BuildingKey[] = ['A', 'B', 'C', 'D']

export default function SmartSecurityHome({ go }: { go: (page: string) => void }) {
  const clock = useClock()
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const injectedRef = useRef(false)
  const zoomedRef = useRef(false)
  const [viewerReady, setViewerReady] = useState(false)
  const [view, setView] = useState<ViewState>({ mode: 'park' })
  const [outdoor, setOutdoor] = useState(false)
  const [selectedCats, setSelectedCats] = useState<string[]>([])
  const [selectedKeyArea, setSelectedKeyArea] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [located, setLocated] = useState<Device | null>(null)
  const [feedDevice, setFeedDevice] = useState<Device | null>(null)
  const [activeAlarm, setActiveAlarm] = useState<AlarmRecord | null>(null)
  const [topView, setTopView] = useState(false)
  const [autoRotate, setAutoRotate] = useState(false)
  const [notice, setNotice] = useState('')
  const toastTimer = useRef<number | undefined>(undefined)

  const getDoc = (): Document | null => {
    try {
      return iframeRef.current?.contentDocument || null
    } catch {
      return null
    }
  }
  const toast = (msg: string) => {
    setNotice(msg)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setNotice(''), 2600)
  }

  const viewerPark = () => {
    const doc = getDoc()
    doc?.getElementById('all')?.click()
    setView({ mode: 'park' })
    setTopView(false)
    setAutoRotate(false)
  }
  const viewerBuilding = (b: BuildingKey) => {
    const doc = getDoc()
    doc?.getElementById('tag' + b)?.click()
    setView({ mode: 'stack', building: b })
    setTopView(false)
    setAutoRotate(false)
  }
  const viewerFloor = (b: BuildingKey, floor: number) => {
    const doc = getDoc()
    doc?.getElementById('tag' + b)?.click()
    const btn = doc?.querySelector(`#levels button[data-floor="${floor}"]`) as HTMLElement | null
    btn?.click()
    setView({ mode: 'room', building: b, floor })
  }

  const prepIframe = () => {
    const doc = getDoc()
    if (!doc) return
    if (!injectedRef.current) {
      const st = doc.createElement('style')
      st.id = 'sx-hide-chrome'
      st.textContent = HIDE_CSS
      doc.head.appendChild(st)
      injectedRef.current = true
    }
    setViewerReady(true)
    if (!zoomedRef.current) {
      zoomedRef.current = true
      window.setTimeout(() => {
        try {
          doc.getElementById('minus')?.click()
        } catch {
          /* ignore */
        }
      }, 700)
    }
  }

  useEffect(() => {
    const timer = window.setInterval(() => {
      const doc = getDoc()
      if (!doc || !doc.getElementById('viewport')) return
      if (!injectedRef.current) prepIframe()
      const park = doc.body.classList.contains('park')
      if (park) {
        if (!outdoor) {
          setView((prev) => (prev.mode === 'park' && !prev.building ? prev : { mode: 'park' }))
        }
        return
      }
      const h2 = doc.querySelector('#levels header h2')?.textContent || ''
      const bid = h2.trim().charAt(0) as BuildingKey
      if (!liveBuildingIds.includes(bid)) return
      const pressed = doc.querySelector('#levels button[aria-pressed="true"]') as HTMLElement | null
      const selectorText = doc.getElementById('selector')?.textContent || ''
      const inRoom = !!pressed || /F/.test(selectorText)
      const floor = pressed ? Number(pressed.dataset.floor) : undefined
      setOutdoor(false)
      setView((prev) => {
        if (prev.building === bid && prev.floor === (inRoom ? floor : undefined)) return prev
        return { mode: inRoom ? 'room' : 'stack', building: bid, floor: inRoom ? floor : undefined }
      })
    }, 300)
    return () => window.clearInterval(timer)
  }, [outdoor])

  // 当前层级统计
  const scopeBuilding = outdoor ? BUILDING_STATS.find((b) => b.id === 'OUT') : view.building ? BUILDING_STATS.find((b) => b.id === view.building) : null
  const floorDevices = useMemo(() => {
    if (view.mode === 'room' && view.building && view.floor) {
      return DEVICES.filter((d) => d.building === view.building && d.floor === view.floor)
    }
    return []
  }, [view])
  const floorStats = useMemo(() => {
    if (!floorDevices.length) return null
    return {
      total: floorDevices.length,
      online: floorDevices.filter((d) => d.status === '在线').length,
      fault: floorDevices.filter((d) => d.status === '故障').length,
      offline: floorDevices.filter((d) => d.status === '离线').length
    }
  }, [floorDevices])

  const scopeStats = floorStats || scopeBuilding || STATS
  const scopedCatStats = useMemo(() => {
    const picked = CATEGORY_STATS.filter((c) => selectedCats.includes(c.key))
    return {
      total: picked.reduce((n, c) => n + c.total, 0),
      online: picked.reduce((n, c) => n + c.online, 0),
      fault: picked.reduce((n, c) => n + c.fault, 0),
      offline: picked.reduce((n, c) => n + c.offline, 0)
    }
  }, [selectedCats])
  const displayStats = selectedCats.length ? scopedCatStats : scopeStats
  const onlineRate = displayStats.total ? ((displayStats.online / displayStats.total) * 100).toFixed(1) : '0.0'
  const scopeLabel = selectedCats.length
    ? '重点监控分类筛选'
    : floorStats && view.building
      ? `${view.building}栋 ${BUILDING_MAP[view.building].title} · ${view.floor}F`
      : scopeBuilding
        ? scopeBuilding.id === 'OUT'
          ? '公共区域（室外 / 地下）'
          : `${scopeBuilding.id}栋 ${scopeBuilding.title}`
        : '园区总览'

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return DEVICES.filter((d) => d.categoryKey !== 'generic' && (d.name.toLowerCase().includes(q) || d.code.toLowerCase().includes(q))).slice(0, 8)
  }, [query])

  const pickDevice = (d: Device) => {
    setLocated(d)
    setQuery(d.name)
    setSearchOpen(false)
    setSelectedKeyArea(null)
    if (d.building === 'OUT') {
      viewerPark()
      setOutdoor(true)
      toast(`已定位设备：${d.name}（公共区域）`)
    } else {
      setOutdoor(false)
      viewerFloor(d.building as BuildingKey, d.floor)
      toast(`已定位设备：${d.name}（${d.building}栋 ${d.floor}F）`)
    }
  }

  const selectBuildingTab = (id: BuildingKey | 'PARK') => {
    setSelectedKeyArea(null)
    setLocated(null)
    if (id === 'PARK') {
      setOutdoor(false)
      viewerPark()
      return
    }
    if (id === 'OUT') {
      viewerPark()
      setOutdoor(true)
      return
    }
    setOutdoor(false)
    if (view.building === id && view.mode !== 'park') {
      viewerBuilding(id)
    } else {
      viewerBuilding(id)
    }
  }

  const selectKeyArea = (id: string) => {
    const ka = KEY_AREAS.find((k) => k.id === id)
    if (!ka) return
    setSelectedKeyArea(id)
    setLocated(null)
    if (ka.building === 'PARK' || ka.building === 'OUT') {
      viewerPark()
      setOutdoor(true)
    } else {
      setOutdoor(false)
      viewerFloor(ka.building, ka.floor)
    }
    toast(`已定位重点区域：${ka.name}（${ka.area}，绑定 ${ka.cameras.length} 路）`)
  }

  const toggleCat = (key: string) => {
    setSelectedCats((prev) => {
      const next = prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
      toast(next.length ? `分类筛选生效：已选 ${next.length} 类，仅过滤地图与设备统计` : '已取消分类筛选')
      return next
    })
  }

  const clickTop = () => {
    const doc = getDoc()
    doc?.getElementById('top')?.click()
    setTopView((v) => !v)
    setAutoRotate(false)
  }
  const clickRotate = () => {
    const doc = getDoc()
    doc?.getElementById('rotate')?.click()
    setAutoRotate((v) => !v)
  }
  const clickReset = () => {
    const doc = getDoc()
    doc?.getElementById('reset')?.click()
    setTopView(false)
    setAutoRotate(false)
    toast('已重置当前 3D 视角')
  }

  const activeBuildingTab: BuildingKey | 'PARK' = outdoor ? 'OUT' : view.mode === 'park' ? 'PARK' : view.building || 'PARK'
  const tickerAlarms = [...TODAY_ALARMS, ...TODAY_ALARMS]

  return (
    <div className="sx3d">
      <iframe
        ref={iframeRef}
        className="sx3d__frame"
        src="./campus3d.html"
        title="欣旺达园区三维数字孪生"
        onLoad={() => {
          window.setTimeout(prepIframe, 300)
        }}
      />

      {!viewerReady && (
        <div className="sx3d__loading">
          <span className="sx3d__spinner" />
          <b>正在加载 3D 园区模型</b>
          <em>欣旺达智慧园区 · 三维数字孪生底图</em>
        </div>
      )}
      <div className="sx3d__vignette" aria-hidden="true" />

      {/* ================= 顶部栏 ================= */}
      <header className="sx3d__top">
        <div className="sx3d__brand">
          <span className="sx3d__logo">
            <ShieldCheck size={20} />
          </span>
          <div>
            <b>智慧安防 · 数字孪生指挥中心</b>
            <em>
              SUNWODA SECURITY COMMAND CENTER
            </em>
          </div>
        </div>
        <div className="sx3d__crumb">
          <button type="button" className={view.mode === 'park' && !outdoor ? 'is-current' : ''} onClick={() => selectBuildingTab('PARK')}>
            园区总览
          </button>
          {outdoor && <span className="is-current">公共区域</span>}
          {!outdoor && view.building && (
            <>
              <ChevronRight size={14} />
              <button type="button" className={view.mode === 'stack' ? 'is-current' : ''} onClick={() => selectBuildingTab(view.building as BuildingKey)}>
                {view.building}栋 {BUILDING_MAP[view.building].title}
              </button>
            </>
          )}
          {!outdoor && view.mode === 'room' && view.floor && (
            <>
              <ChevronRight size={14} />
              <span className="is-current">{view.floor}F</span>
            </>
          )}
        </div>
        <div className="sx3d__search">
          <Search size={15} />
          <input
            value={query}
            placeholder="搜索设备名称 / 编码，定位到 3D 点位（≤20字节）"
            onChange={(e) => {
              setQuery(e.target.value)
              setSearchOpen(true)
            }}
            onFocus={() => setSearchOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && searchResults.length) pickDevice(searchResults[0])
              if (e.key === 'Escape') setSearchOpen(false)
            }}
          />
          {query && (
            <button type="button" className="sx3d__searchclear" onClick={() => { setQuery(''); setSearchOpen(false); setLocated(null) }} aria-label="清空搜索">
              <X size={13} />
            </button>
          )}
          {searchOpen && query.trim() && (
            <div className="sx3d__results">
              {searchResults.length === 0 && <div className="sx3d__resultempty">未找到匹配设备，请尝试设备名称或编码关键字</div>}
              {searchResults.map((d) => (
                <button type="button" key={d.code} className="sx3d__result" onClick={() => pickDevice(d)}>
                  <StatusDot status={d.status} />
                  <span className="sx3d__resultname">{d.name}</span>
                  <em>{d.building === 'OUT' ? '公共区域' : `${d.building}栋 ${d.floor}F`}</em>
                  <small>{d.code}</small>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="sx3d__topright">
          <button type="button" className={`sx3d__tbtn${topView ? ' is-on' : ''}`} onClick={clickTop} title="俯视平面">
            <Target size={15} />俯视
          </button>
          <button type="button" className={`sx3d__tbtn${autoRotate ? ' is-on' : ''}`} onClick={clickRotate} title="自动旋转">
            <Radio size={15} />自动旋转
          </button>
          <button type="button" className="sx3d__tbtn" onClick={clickReset} title="重置视角">
            <Maximize2 size={15} />复位
          </button>
          <div className="sx3d__clock">
            <span>{clock.date.replace(' ', ' ')}</span>
            <b>{clock.time.split(' ')[1]}</b>
          </div>
        </div>
      </header>

      {/* ================= 左侧面板 ================= */}
      <aside className="sx3d__left">
        <section className="sx3d-panel sx3d-today">
          <div className="sx3d-panel__hd">
            <span><Bell size={15} />今日告警</span>
            <em>{TODAY}</em>
            <button type="button" className="sx3d-panel__link" onClick={() => go('alarm')}>全部告警 <ChevronRight size={12} /></button>
          </div>
          <div className="sx3d-kpis">
            <button type="button" onClick={() => go('alarm')} className="is-red">
              <b>{TODAY_ALARM_STATS.total}</b>
              <span>告警总数</span>
              <em>当日 00:00 至今</em>
            </button>
            <button type="button" onClick={() => go('alarm')} className="is-amber">
              <b>{TODAY_ALARM_STATS.pending}</b>
              <span>待处理</span>
              <em>待来源回写</em>
            </button>
            <button type="button" onClick={() => go('alarm')} className="is-green">
              <b>{TODAY_ALARM_STATS.handled}</b>
              <span>已处理</span>
              <em>已闭环</em>
            </button>
          </div>
          <div className="sx3d-types">
            {ALARM_TYPE_STATS.map((t) => (
              <button type="button" key={t.type} onClick={() => go('alarm')} title={`${t.type}：今日 ${t.today} 条 / 待处理 ${t.pending}`}>
                <span>{t.type.replace('告警', '').replace('堵塞', '')}</span>
                <b>{t.today}</b>
              </button>
            ))}
          </div>
          <div className="sx3d-listhead">
            <span>告警列表</span>
            <em>滚动展示 · 点击查看详情</em>
          </div>
          <div className="sx3d-ticker">
            <div className="sx3d-ticker__track">
              {tickerAlarms.map((a, i) => (
                <button
                  type="button"
                  key={`${a.code}-${i}`}
                  className={`sx3d-ticker__row${a.status === '待处理' ? ' is-pending' : ''}`}
                  onClick={() => setActiveAlarm(TODAY_ALARMS.find((x) => x.code === a.code) || a)}
                >
                  <small>{a.time.split(' ')[1].slice(0, 5)}</small>
                  <span className="sx3d-ticker__type">{a.type.replace('告警', '')}</span>
                  <span className="sx3d-ticker__info">{a.deviceName} · {a.info}</span>
                  <i className={a.status === '待处理' ? 'is-pending' : 'is-done'}>{a.status}</i>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="sx3d-panel sx3d-keyareas">
          <div className="sx3d-panel__hd">
            <span><MapPin size={15} />重点区域</span>
            <em>共 {KEY_AREAS.length} 个 · 绑定 {KEY_AREAS.reduce((n, k) => n + k.cameras.length, 0)} 路</em>
            <button type="button" className="sx3d-panel__link" onClick={() => go('keyArea')}>进入管理 <ChevronRight size={12} /></button>
          </div>
          <div className="sx3d-keylist">
            {KEY_AREAS.map((k) => (
              <button
                type="button"
                key={k.id}
                className={`sx3d-keyrow${selectedKeyArea === k.id ? ' is-active' : ''}`}
                onClick={() => selectKeyArea(k.id)}
              >
                <span className="sx3d-keyrow__icon"><Crosshair size={14} /></span>
                <span className="sx3d-keyrow__main">
                  <b>{k.name}</b>
                  <em>{k.area} · {k.cameras.length} 路摄像头</em>
                </span>
                <span className="sx3d-keyrow__alarm">{k.alarmCount}<small>近7日报警</small></span>
              </button>
            ))}
          </div>
          <div className="sx3d-keyfoot">点选区域 → 3D 联动定位楼层 · 点击点位播放实时监控</div>
        </section>
      </aside>

      {/* ================= 右侧面板 ================= */}
      <aside className="sx3d__right">
        <section className="sx3d-panel sx3d-online">
          <div className="sx3d-panel__hd">
            <span><Camera size={15} />设备在线情况</span>
            <em>{scopeLabel}</em>
            <button type="button" className="sx3d-panel__link" onClick={() => go('device')}>设备台账 <ChevronRight size={12} /></button>
          </div>
          <div className="sx3d-online__main">
            <div className="sx3d-ring" style={{ ['--p' as string]: onlineRate }}>
              <div>
                <b>{onlineRate}%</b>
                <span>在线率</span>
              </div>
            </div>
            <div className="sx3d-online__nums">
              <div className="is-total"><span>全部</span><b>{displayStats.total.toLocaleString()}</b></div>
              <div className="is-online"><span>在线</span><b>{displayStats.online.toLocaleString()}</b></div>
              <div className="is-fault"><span>故障</span><b>{displayStats.fault.toLocaleString()}</b></div>
              <div className="is-offline"><span>离线</span><b>{displayStats.offline.toLocaleString()}</b></div>
            </div>
          </div>
          <div className="sx3d-bars">
            {BUILDING_STATS.map((b) => {
              const pct = b.total ? (b.online / b.total) * 100 : 0
              const active = activeBuildingTab === b.id || (!outdoor && view.building === b.id) || (view.mode === 'park' && !outdoor && b.id === 'A' && false)
              return (
                <button type="button" key={b.id} className={`sx3d-bar${active ? ' is-active' : ''}`} onClick={() => selectBuildingTab(b.id)}>
                  <span className="sx3d-bar__name">{b.id === 'OUT' ? '公共' : `${b.id}栋`}</span>
                  <span className="sx3d-bar__track">
                    <i style={{ width: `${Math.max(2, pct)}%` }} />
                    {b.fault > 0 && <em style={{ left: `${Math.min(98, pct + 1)}%` }} title={`故障 ${b.fault} 台`} />}
                  </span>
                  <span className="sx3d-bar__val"><b>{b.online}</b>/{b.total}</span>
                </button>
              )
            })}
          </div>
          {selectedCats.length > 0 && (
            <div className="sx3d-filterbadge">
              <Focus size={13} />
              分类筛选生效：{selectedCats.map((k) => CATEGORY_STATS.find((c) => c.key === k)?.short).join('、')}
              <button type="button" onClick={() => setSelectedCats([])}>清除</button>
            </div>
          )}
          <div className="sx3d-cats">
            <div className="sx3d-listhead">
              <span>重点监控分类 <em>需规覆盖 489 路</em></span>
              <em>勾选过滤地图与统计</em>
            </div>
            {CATEGORY_STATS.map((c) => {
              const on = selectedCats.includes(c.key)
              return (
                <button type="button" key={c.key} className={`sx3d-cat${on ? ' is-on' : ''}`} onClick={() => toggleCat(c.key)}>
                  <span className="sx3d-cat__check">{on && <span>✓</span>}</span>
                  <span className="sx3d-cat__label">{c.short}</span>
                  <span className="sx3d-cat__num"><b>{c.total}</b>路</span>
                  <span className="sx3d-cat__online">在线 {c.online}</span>
                </button>
              )
            })}
          </div>
        </section>

        <section className="sx3d-panel sx3d-quick">
          <div className="sx3d-panel__hd">
            <span><ShieldCheck size={15} />快捷入口</span>
            <em>业务闭环</em>
          </div>
          <div className="sx3d-quickgrid">
            {quickActions.map((a) => {
              const Icon = a.icon
              return (
                <button type="button" key={a.key} onClick={() => go(a.key)}>
                  <span className="sx3d-quick__icon"><Icon size={18} /></span>
                  <span className="sx3d-quick__text">
                    <b>{a.label}</b>
                    <em>{a.desc}</em>
                  </span>
                  <ChevronRight size={14} />
                </button>
              )
            })}
          </div>
        </section>
      </aside>

      {/* ================= 中央定位提示 ================= */}
      {located && (
        <div className="sx3d__locator">
          <span className="sx3d__pulse"><i /></span>
          <div>
            <b>{located.name}</b>
            <em>
              <StatusDot status={located.status} />{located.buildingName} {located.floorLabel} · {located.type} · {located.code}
            </em>
          </div>
          <button type="button" className="sx3d__locbtn-primary" onClick={() => setFeedDevice(located)}>
            <Eye size={14} />查看监控
          </button>
          <button type="button" className="sx3d__locclose" onClick={() => setLocated(null)} aria-label="关闭定位">
            <X size={14} />
          </button>
        </div>
      )}
      {feedDevice && <FeedModal device={feedDevice} onClose={() => setFeedDevice(null)} />}
      {selectedKeyArea && !located && (
        <div className="sx3d__locator sx3d__locator--key">
          <span className="sx3d__pulse is-amber"><i /></span>
          <div>
            <b>重点区域 · {KEY_AREAS.find((k) => k.id === selectedKeyArea)?.name}</b>
            <em>{KEY_AREAS.find((k) => k.id === selectedKeyArea)?.area} · 绑定 {KEY_AREAS.find((k) => k.id === selectedKeyArea)?.cameras.length} 路 · 近7日报警 {KEY_AREAS.find((k) => k.id === selectedKeyArea)?.alarmCount} 次</em>
          </div>
          <button type="button" className="sx3d__locbtn-primary" onClick={() => go('keyArea')}>查看详情<ChevronRight size={13} /></button>
          <button type="button" className="sx3d__locclose" onClick={() => setSelectedKeyArea(null)} aria-label="关闭">
            <X size={14} />
          </button>
        </div>
      )}
      {notice && <div className="sx3d__toast">{notice}</div>}

      {/* ================= 底部层级与楼层 ================= */}
      {!outdoor && view.mode !== 'park' && view.building && (
        <div className="sx3d__floors">
          <span className="sx3d__floors-label">{view.building}栋 · 楼层</span>
          <div className="sx3d__floorlist">
            {[...BUILDING_MAP[view.building!].floorsLabel].reverse().map((label, idx) => {
              const floorNo = BUILDING_MAP[view.building!].floors - idx
              const active = view.mode === 'room' && view.floor === floorNo
              const faultCount = DEVICES.filter((d) => d.building === view.building && d.floor === floorNo && d.status === '故障').length
              return (
                <button
                  type="button"
                  key={floorNo}
                  className={`${active ? 'is-active' : ''}${faultCount ? ' has-fault' : ''}`}
                  onClick={() => viewerFloor(view.building as BuildingKey, floorNo)}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div className="sx3d__dock">
        <button type="button" className={`sx3d__dockitem${activeBuildingTab === 'PARK' ? ' is-active' : ''}`} onClick={() => selectBuildingTab('PARK')}>
          园区总览
        </button>
        {BUILDINGS.filter((b) => b.id !== 'OUT').map((b) => (
          <button
            type="button"
            key={b.id}
            className={`sx3d__dockitem${activeBuildingTab === b.id ? ' is-active' : ''}`}
            onClick={() => selectBuildingTab(b.id)}
          >
            <b>{b.id}</b> {b.title}
          </button>
        ))}
        <button type="button" className={`sx3d__dockitem${activeBuildingTab === 'OUT' ? ' is-active' : ''}`} onClick={() => selectBuildingTab('OUT')}>
          公共区域
        </button>
        {view.mode !== 'park' && !outdoor && (
          <button type="button" className="sx3d__dockback" onClick={() => selectBuildingTab('PARK')}>
            返回园区
          </button>
        )}
      </div>

      <div className="sx3d__legend">
        <span><i className="is-on" />在线</span>
        <span><i className="is-fault" />故障（闪烁提醒）</span>
        <span><i className="is-off" />离线</span>
        <em>拖动旋转 · 滚轮缩放 · 点击楼栋/楼层下钻</em>
      </div>

      {activeAlarm && <AlarmDetailDrawer alarm={activeAlarm} onClose={() => setActiveAlarm(null)} />}
    </div>
  )
}

/** 定位设备后的实时监控弹窗 */
function FeedModal({ device, onClose }: { device: Device; onClose: () => void }) {
  return (
    <SxModal
      title={
        <span className="sx-feedmodal-title">
          <Camera size={16} />实时监控 · {device.name}
          <span className={`sx-status sx-status--${device.status === '在线' ? 'online' : device.status === '故障' ? 'fault' : 'offline'}`}>
            <i />{device.status}
          </span>
        </span>
      }
      width={880}
      onClose={onClose}
    >
      <div className="sx-livewrap">
        <FeedPlayer device={{ name: device.name, scene: device.scene, status: device.status, code: device.code }} mode="large" />
        <div className="sx-livewrap__meta">
          <span><StatusDot status={device.status} />{device.buildingName} {device.floorLabel} · {device.area}</span>
          <span>设备编码：{device.code}</span>
          <span>设备型号：{device.model}</span>
          <span>{device.ptz ? '支持云台 / 焦距控制' : '固定视角设备，云台控制置灰'}</span>
        </div>
        <PtzPanel />
        <div className="sx-livewrap__foot">
          <button type="button" className="sx-btn" onClick={onClose}>
            <X size={14} />关闭
          </button>
        </div>
      </div>
    </SxModal>
  )
}

