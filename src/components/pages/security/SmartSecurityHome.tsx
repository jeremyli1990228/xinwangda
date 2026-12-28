import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Bell,
  Camera,
  ChevronRight,
  Crosshair,
  Eye,
  EyeOff,
  Focus,
  MapPin,
  Maximize2,
  Radio,
  Search,
  ShieldCheck,
  Target,
  X
} from 'lucide-react'
import { useClock } from '../AdminShell'
import {
  ALARMS,
  ALARM_TYPES,
  BUILDINGS,
  BUILDING_MAP,
  BUILDING_STATS,
  DEVICE_BY_CODE,
  DEVICES,
  KEY_AREAS,
  TODAY,
  TODAY_ALARMS,
  VIDEO_CATEGORIES,
  type AlarmRecord,
  type BuildingKey,
  type Device
} from './securityData'
import { AlarmDetailDrawer, FeedPlayer, PtzPanel, SxModal, StatusDot } from './securityUi'
import { loadMarkers, markerToDevice, persistMarkers, type MarkerScope, type PointMarker } from './securityMarkers'
import MarkerConfigModal from './MarkerConfigModal'

const HIDE_CSS = `
  #logo,#actions,#tools,#nav,#assoc,#help,#toast,#compass,#selector,#menu,#levels,#presets,#rooms,#ranges,#labels,#zoom{display:none!important}
  html,body{background:#04101f!important;overflow:hidden!important}
  #viewport{cursor:grab}
`

type ViewState = { mode: 'park' | 'stack' | 'room'; building?: BuildingKey; floor?: number }
type CampusApi = {
  setMarkers: (list: unknown[]) => void
  setHighlight: (id: string | null) => void
}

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
  // —— 3D 设备打点 / 图标显隐 / 楼栋绿色高亮 ——
  const [markers, setMarkers] = useState<PointMarker[]>(() => loadMarkers())
  const [markersOn, setMarkersOn] = useState(true)
  const [markerModal, setMarkerModal] = useState(false)
  const [hoverBuilding, setHoverBuilding] = useState<BuildingKey | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)
  const markersRef = useRef(markers)
  markersRef.current = markers
  const markersOnRef = useRef(markersOn)
  markersOnRef.current = markersOn
  const highlightRef = useRef<BuildingKey | null>(null)
  const lastMarkerKeyRef = useRef<string | null>(null)
  const lastHighlightRef = useRef<BuildingKey | null | undefined>(undefined)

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
      // 向 3D 查看器同步设备打点图钉与楼栋高亮
      const win = iframeRef.current?.contentWindow as (Window & { __campus?: CampusApi }) | null
      const api = win?.__campus
      if (api) {
        const payload = markersOnRef.current
          ? markersRef.current.map((m) => ({
              id: m.id,
              name: m.name,
              status: m.status,
              scope: m.scope,
              building: m.scope === 'outdoor' ? undefined : m.scope,
              floor: m.floor,
              px: m.px,
              py: m.py
            }))
          : []
        const key = JSON.stringify(payload)
        if (lastMarkerKeyRef.current !== key) {
          api.setMarkers(payload)
          lastMarkerKeyRef.current = key
        }
        if (lastHighlightRef.current !== highlightRef.current) {
          api.setHighlight(highlightRef.current)
          lastHighlightRef.current = highlightRef.current
        }
      }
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

  // 3D 图钉点击 → 打开点位实时监控
  useEffect(() => {
    const onMsg = (ev: MessageEvent) => {
      const data = ev.data as { type?: string; id?: string } | null
      if (!data || data.type !== 'sx-marker-click' || !data.id) return
      const m = markersRef.current.find((x) => x.id === data.id)
      if (!m) return
      setLocated(null)
      setFeedDevice(markerToDevice(m))
      toast(`已打开点位监控：${m.name}`)
    }
    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [])

  // —— 当前范围：园区总览 / 公共区域 / 某栋楼 / 某栋某层 ——
  const scopeKind: 'park' | 'out' | 'building' | 'floor' = outdoor
    ? 'out'
    : view.mode === 'room' && view.building && view.floor
      ? 'floor'
      : view.building
        ? 'building'
        : 'park'
  const scopeBuildingKey: BuildingKey | null = scopeKind === 'out' ? 'OUT' : scopeKind === 'park' ? null : view.building || null
  const scopeKey = `${scopeKind}:${scopeBuildingKey || 'PARK'}:${scopeKind === 'floor' ? view.floor : ''}`
  const scopeTitle =
    scopeKind === 'park'
      ? '园区总览'
      : scopeKind === 'out'
        ? '公共区域'
        : scopeKind === 'floor'
          ? `${view.building}栋 ${BUILDING_MAP[view.building!].title} · ${view.floor}F`
          : `${view.building}栋 ${BUILDING_MAP[view.building!].title}`

  const scopeDevices = useMemo(() => {
    if (scopeKind === 'park') return DEVICES
    if (scopeKind === 'floor') return DEVICES.filter((d) => d.building === view.building && d.floor === view.floor)
    return DEVICES.filter((d) => d.building === scopeBuildingKey)
  }, [scopeKind, scopeBuildingKey, view.building, view.floor])

  const scopeStats = useMemo(
    () => ({
      total: scopeDevices.length,
      online: scopeDevices.filter((d) => d.status === '在线').length,
      fault: scopeDevices.filter((d) => d.status === '故障').length,
      offline: scopeDevices.filter((d) => d.status === '离线').length
    }),
    [scopeDevices]
  )

  // —— 告警按设备所在楼栋/楼层归档，随范围联动 ——
  const alarmLocations = useMemo(
    () =>
      ALARMS.map((a) => {
        const d = DEVICE_BY_CODE[a.deviceCode]
        return { alarm: a, building: (d?.building || 'OUT') as BuildingKey, floor: d?.floor || 1 }
      }),
    []
  )
  const scopeAlarmRows = useMemo(() => {
    if (scopeKind === 'park') return alarmLocations
    if (scopeKind === 'floor') return alarmLocations.filter((l) => l.building === view.building && l.floor === view.floor)
    return alarmLocations.filter((l) => l.building === scopeBuildingKey)
  }, [scopeKind, scopeBuildingKey, view.building, view.floor, alarmLocations])
  const allScopeAlarms = useMemo(() => scopeAlarmRows.map((r) => r.alarm), [scopeAlarmRows])
  const todayScopeAlarms = useMemo(() => allScopeAlarms.filter((a) => a.time.startsWith(TODAY)), [allScopeAlarms])
  const scopeAlarmStats = useMemo(
    () => ({
      today: todayScopeAlarms.length,
      total: allScopeAlarms.length,
      pending: allScopeAlarms.filter((a) => a.status === '待处理').length
    }),
    [allScopeAlarms, todayScopeAlarms]
  )
  const scopeTypeStats = useMemo(
    () =>
      ALARM_TYPES.map((t) => {
        const list = allScopeAlarms.filter((a) => a.type === t)
        return { type: t, total: list.length, pending: list.filter((a) => a.status === '待处理').length }
      }),
    [allScopeAlarms]
  )
  const buildingAlarmCount = useMemo(() => {
    const m: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, OUT: 0 }
    alarmLocations.forEach((l) => {
      m[l.building] = (m[l.building] || 0) + 1
    })
    return m
  }, [alarmLocations])
  const floorInfo = useMemo(() => {
    const map: Record<number, { devices: number; alarms: number; fault: number }> = {}
    if (view.building && view.building !== 'OUT') {
      const b = view.building
      for (let f = 1; f <= BUILDING_MAP[b].floors; f++) map[f] = { devices: 0, alarms: 0, fault: 0 }
      DEVICES.forEach((d) => {
        if (d.building === b && map[d.floor]) {
          map[d.floor].devices += 1
          if (d.status === '故障') map[d.floor].fault += 1
        }
      })
      alarmLocations.forEach((l) => {
        if (l.building === b && map[l.floor]) map[l.floor].alarms += 1
      })
    }
    return map
  }, [view.building, alarmLocations])

  // —— 右侧设备分类统计：按「当前范围」的视频监控设备类型统计 ——
  const scopedCats = useMemo(
    () =>
      VIDEO_CATEGORIES.map((c) => {
        const list = scopeDevices.filter((d) => d.categoryKey === c.key)
        return {
          ...c,
          total: list.length,
          online: list.filter((d) => d.status === '在线').length,
          fault: list.filter((d) => d.status === '故障').length,
          offline: list.filter((d) => d.status === '离线').length
        }
      }),
    [scopeDevices]
  )
  const scopeCatsTotal = scopedCats.reduce((n, c) => n + c.total, 0)
  const scopedCatStats = useMemo(() => {
    const picked = scopedCats.filter((c) => selectedCats.includes(c.key))
    return {
      total: picked.reduce((n, c) => n + c.total, 0),
      online: picked.reduce((n, c) => n + c.online, 0),
      fault: picked.reduce((n, c) => n + c.fault, 0),
      offline: picked.reduce((n, c) => n + c.offline, 0)
    }
  }, [scopedCats, selectedCats])
  const displayStats = selectedCats.length ? scopedCatStats : scopeStats
  const onlineRate = displayStats.total ? ((displayStats.online / displayStats.total) * 100).toFixed(1) : '0.0'

  // 切换范围时清除分类筛选，保证设备与告警统计口径清晰
  useEffect(() => {
    setSelectedCats([])
  }, [scopeKey])

  // 楼栋绿色高亮：园区总览悬停楼栋时高亮该楼栋；进入楼栋/楼层后持续高亮该楼栋
  const highlightTarget: BuildingKey | null =
    view.mode === 'park'
      ? hoverBuilding && liveBuildingIds.includes(hoverBuilding)
        ? hoverBuilding
        : null
      : view.building && liveBuildingIds.includes(view.building)
        ? view.building
        : null
  highlightRef.current = highlightTarget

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
    viewerBuilding(id)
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
      toast(next.length ? `分类筛选生效：已选 ${next.length} 类，仅过滤设备统计` : '已取消分类筛选')
      return next
    })
  }

  const applyMarkerConfig = (list: PointMarker[]) => {
    markersRef.current = list
    markersOnRef.current = true
    setMarkers(list)
    setMarkersOn(true)
    persistMarkers(list)
    lastMarkerKeyRef.current = null
    setMarkerModal(false)
    toast(`设备打点已保存：共 ${list.length} 个点位，已在当前 3D 视图呈现`)
  }
  const toggleMarkers = (next: boolean) => {
    setMarkersOn(next)
    toast(next ? '已显示园区总览设备图标' : '已隐藏园区总览设备图标')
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
  const tickerSource = scopeKind === 'park' ? TODAY_ALARMS : allScopeAlarms
  const tickerAlarms = tickerSource.length >= 2 ? [...tickerSource, ...tickerSource] : tickerSource
  const markerInitialScope: MarkerScope =
    outdoor || view.mode === 'park' || !view.building || !liveBuildingIds.includes(view.building) ? 'outdoor' : (view.building as MarkerScope)
  const markerInitialFloor = view.mode === 'room' && view.floor ? view.floor : 1

  return (
    <div className="sx3d">
      <iframe
        ref={iframeRef}
        className="sx3d__frame"
        src="./campus3d.html"
        title="欣旺达园区三维数字孪生"
        onLoad={() => {
          lastMarkerKeyRef.current = null
          lastHighlightRef.current = undefined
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
            <em>SUNWODA SECURITY COMMAND CENTER</em>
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
          <button
            type="button"
            className={`sx3d__tbtn sx3d__tbtn--marker${markerModal ? ' is-on' : ''}`}
            onClick={() => setMarkerModal(true)}
            title="配置园区外围与 A/B/C/D 各楼栋、各楼层的设备打点"
          >
            <MapPin size={15} />设备打点
          </button>
          <button
            type="button"
            className={`sx3d__tbtn sx3d__tbtn--eye${markersOn ? ' is-on' : ''}`}
            onClick={() => toggleMarkers(!markersOn)}
            title="显示 / 隐藏园区总览 3D 上的设备图标"
          >
            {markersOn ? <Eye size={15} /> : <EyeOff size={15} />}设备图标
          </button>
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

      {/* ================= 当前范围统计条 ================= */}
      <div className="sx3d__scope">
        <span className="sx3d__scopetag">
          <Crosshair size={12} />
          {scopeTitle}
        </span>
        <div className="sx3d__scopegroup">
          <span className="sx3d__scopegrouplabel">设备</span>
          <span className="sx3d__scopenum is-total">总计 <b>{scopeStats.total.toLocaleString()}</b></span>
          <span className="sx3d__scopenum is-on">在线 <b>{scopeStats.online.toLocaleString()}</b></span>
          <span className={`sx3d__scopenum is-fault${scopeStats.fault > 0 ? ' has-fault' : ''}`}>故障 <b>{scopeStats.fault}</b></span>
          <span className="sx3d__scopenum is-off">离线 <b>{scopeStats.offline.toLocaleString()}</b></span>
        </div>
        <i className="sx3d__scopediv" />
        <div className="sx3d__scopegroup">
          <span className="sx3d__scopegrouplabel">告警</span>
          <span className="sx3d__scopenum is-today">今日 <b>{scopeAlarmStats.today}</b></span>
          <span className="sx3d__scopenum is-totalalarm">累计 <b>{scopeAlarmStats.total}</b></span>
          <span className={`sx3d__scopenum is-amber${scopeAlarmStats.pending > 0 ? ' has-pending' : ''}`}>待处理 <b>{scopeAlarmStats.pending}</b></span>
        </div>
      </div>

      {/* ================= 左侧面板 ================= */}
      <aside className="sx3d__left">
        <section className="sx3d-panel sx3d-today">
          <div className="sx3d-panel__hd">
            <span><Bell size={15} />{scopeKind === 'park' ? '今日告警' : '告警情况'}</span>
            <em>{scopeKind === 'park' ? TODAY : scopeTitle}</em>
            <button type="button" className="sx3d-panel__link" onClick={() => go('alarm')}>全部告警 <ChevronRight size={12} /></button>
          </div>
          <div className="sx3d-kpis">
            <button type="button" onClick={() => go('alarm')} className="is-red" title={`当前范围今日告警 ${scopeAlarmStats.today} 条`}>
              <b>{scopeAlarmStats.today}</b>
              <span>今日告警</span>
              <em>当日 00:00 至今</em>
            </button>
            <button type="button" onClick={() => go('alarm')} className="is-amber" title={`当前范围累计告警 ${scopeAlarmStats.total} 条`}>
              <b>{scopeAlarmStats.total}</b>
              <span>累计告警</span>
              <em>含往期记录</em>
            </button>
            <button type="button" onClick={() => go('alarm')} className="is-green" title={`当前范围待处理告警 ${scopeAlarmStats.pending} 条`}>
              <b>{scopeAlarmStats.pending}</b>
              <span>待处理</span>
              <em>待闭环处置</em>
            </button>
          </div>
          <div className="sx3d-typesnote">告警类型分布（范围累计）</div>
          <div className="sx3d-types">
            {scopeTypeStats.map((t) => (
              <button type="button" key={t.type} onClick={() => go('alarm')} title={`${t.type}：累计 ${t.total} 条 / 待处理 ${t.pending} 条`}>
                <span>{t.type.replace('告警', '').replace('堵塞', '')}</span>
                <b>{t.total}</b>
              </button>
            ))}
          </div>
          <div className="sx3d-listhead">
            <span>告警列表 <em>{scopeKind === 'park' ? '今日' : '范围累计'} {tickerSource.length} 条</em></span>
            <em>滚动展示 · 点击查看详情</em>
          </div>
          <div className="sx3d-ticker">
            {tickerSource.length === 0 ? (
              <div className="sx3d-ticker__empty">当前范围暂无告警记录</div>
            ) : (
              <div className={`sx3d-ticker__track${tickerSource.length < 3 ? ' is-slow' : ''}`}>
                {tickerAlarms.map((a, i) => (
                  <button
                    type="button"
                    key={`${a.code}-${i}`}
                    className={`sx3d-ticker__row${a.status === '待处理' ? ' is-pending' : ''}`}
                    onClick={() => setActiveAlarm(a)}
                    title={`${a.time} · ${a.deviceName}`}
                  >
                    <small>
                      {a.time.startsWith(TODAY) ? a.time.split(' ')[1].slice(0, 5) : a.time.slice(5, 10)}
                    </small>
                    <span className="sx3d-ticker__type">{a.type.replace('告警', '')}</span>
                    <span className="sx3d-ticker__info">{a.deviceName} · {a.info}</span>
                    <i className={a.status === '待处理' ? 'is-pending' : 'is-done'}>{a.status}</i>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="sx3d-panel sx3d-keyareas">
          <div className="sx3d-panel__hd">
            <span><MapPin size={15} />重点区域</span>
            <em>点位维度 · 共 {KEY_AREAS.length} 个 · 绑定 {KEY_AREAS.reduce((n, k) => n + k.cameras.length, 0)} 路</em>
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
          <div className="sx3d-keyfoot">重点区域按空间点位管理（与右侧「监控设备分类」按设备类型统计为不同维度）· 点选区域 → 3D 联动定位楼层</div>
        </section>
      </aside>

      {/* ================= 右侧面板 ================= */}
      <aside className="sx3d__right">
        <section className="sx3d-panel sx3d-online">
          <div className="sx3d-panel__hd">
            <span><Camera size={15} />设备在线情况</span>
            <em>{selectedCats.length ? `${scopeTitle} · 分类筛选` : scopeTitle}</em>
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
              const active = activeBuildingTab === b.id
              const alarms = buildingAlarmCount[b.id] || 0
              const bid = b.id === 'OUT' ? null : (b.id as BuildingKey)
              return (
                <button
                  type="button"
                  key={b.id}
                  className={`sx3d-bar${active ? ' is-active' : ''}`}
                  onClick={() => selectBuildingTab(b.id)}
                  onMouseEnter={() => setHoverBuilding(bid)}
                  onMouseLeave={() => setHoverBuilding(null)}
                  title={`${b.id === 'OUT' ? '公共区域' : `${b.id}栋 ${b.title}`} · 设备 ${b.total.toLocaleString()} 台（在线 ${b.online} / 故障 ${b.fault} / 离线 ${b.offline.toLocaleString()}）· 告警 ${alarms} 条`}
                >
                  <span className="sx3d-bar__name">{b.id === 'OUT' ? '公共' : `${b.id}栋`}</span>
                  <span className="sx3d-bar__track">
                    <i style={{ width: `${Math.max(2, b.total ? (b.online / b.total) * 100 : 0)}%` }} />
                    {b.fault > 0 && <em style={{ left: `${Math.min(98, (b.online / b.total) * 100 + 1)}%` }} />}
                  </span>
                  <span className="sx3d-bar__val"><b>{b.online}</b>/{b.total}</span>
                  <span className={`sx3d-bar__alarms${alarms > 0 ? ' has-alarm' : ''}`}>{alarms} 警</span>
                </button>
              )
            })}
          </div>
          {selectedCats.length > 0 && (
            <div className="sx3d-filterbadge">
              <Focus size={13} />
              分类筛选生效：{selectedCats.map((k) => scopedCats.find((c) => c.key === k)?.short).join('、')}
              <button type="button" onClick={() => setSelectedCats([])}>清除</button>
            </div>
          )}
          <div className="sx3d-cats">
            <div className="sx3d-listhead">
              <span>监控设备分类 <em>当前范围 {scopeCatsTotal} 路</em></span>
              <em>按设备类型统计</em>
            </div>
            {scopedCats.map((c) => {
              const on = selectedCats.includes(c.key)
              return (
                <button
                  type="button"
                  key={c.key}
                  className={`sx3d-cat${on ? ' is-on' : ''}${c.total === 0 ? ' is-zero' : ''}`}
                  onClick={() => toggleCat(c.key)}
                  title={`${c.label} · 当前范围 ${c.total} 路（在线 ${c.online} / 故障 ${c.fault} / 离线 ${c.offline}）`}
                >
                  <span className="sx3d-cat__check">{on && <span>✓</span>}</span>
                  <span className="sx3d-cat__label">{c.short}</span>
                  <span className="sx3d-cat__num"><b>{c.total}</b>路</span>
                  <span className="sx3d-cat__online">在线 {c.online}</span>
                </button>
              )
            })}
          </div>
          <div className="sx3d-online__foot">
            <b>统计口径</b>
            <span>
              全部设备 = 在线 + 故障 + 离线。右侧「监控设备分类」按设备类型统计当前范围（园区 / 楼栋 / 楼层）的视频监控设备，与左侧「重点区域」（空间点位维度）相互独立；勾选分类仅过滤设备统计，不影响告警。
            </span>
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
              const info = floorInfo[floorNo] || { devices: 0, alarms: 0, fault: 0 }
              return (
                <button
                  type="button"
                  key={floorNo}
                  className={`${active ? 'is-active' : ''}${info.fault ? ' has-fault' : info.alarms ? ' has-alarm' : ''}`}
                  onClick={() => viewerFloor(view.building as BuildingKey, floorNo)}
                  title={`${view.building}栋 ${label} · 设备 ${info.devices} 台（故障 ${info.fault}）· 告警 ${info.alarms} 条`}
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
            className={`sx3d__dockitem sx3d__dockitem--bld${activeBuildingTab === b.id ? ' is-active' : ''}${hoverBuilding === b.id ? ' is-hover' : ''}`}
            onClick={() => selectBuildingTab(b.id)}
            onMouseEnter={() => setHoverBuilding(b.id)}
            onMouseLeave={() => setHoverBuilding(null)}
            onFocus={() => setHoverBuilding(b.id)}
            onBlur={() => setHoverBuilding(null)}
            title={`${b.id}栋 ${b.title} · 设备 ${b.total.toLocaleString()} 台 · 告警 ${buildingAlarmCount[b.id] || 0} 条（点击进入并绿色高亮）`}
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

      {markerModal && (
        <MarkerConfigModal
          initialScope={markerInitialScope}
          initialFloor={markerInitialFloor}
          markers={markers}
          markersOn={markersOn}
          onToggleMarkers={toggleMarkers}
          onApply={applyMarkerConfig}
          onClose={() => setMarkerModal(false)}
        />
      )}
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
