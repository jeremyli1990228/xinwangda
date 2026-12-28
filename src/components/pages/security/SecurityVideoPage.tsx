import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  History,
  LayoutGrid,
  MapPin,
  Maximize2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Video,
  X
} from 'lucide-react'
import {
  BUILDINGS,
  CAPTURE_ALARMS,
  CATEGORY_STATS,
  CAMERA_DEVICES,
  KEY_AREAS,
  VIDEO_CATEGORIES,
  type BuildingKey,
  type Device
} from './securityData'
import { CaptureFrame, FeedPlayer, PtzPanel, SxModal, SxPager, StatusDot, StatusTag } from './securityUi'

const INITIAL_SELECTED = [
  'A栋-1F-迎宾大堂入口',
  'A栋-7F-货梯3通道',
  'D栋-1F-危化品仓库-东门',
  'B栋屋顶-高空抛物02',
  '北门-人脸识别机01',
  '地库B1-充电区-结构化抓拍01'
]
const SELECT_LIMIT = 6

export default function SecurityVideoPage({ onBack }: { onBack?: () => void }) {
  const [region, setRegion] = useState<BuildingKey | 'ALL'>('ALL')
  const [openBuildings, setOpenBuildings] = useState<string[]>([])
  const [floor, setFloor] = useState<number | null>(null)
  const [cats, setCats] = useState<string[]>([])
  const [keyArea, setKeyArea] = useState('ALL')
  const [keyword, setKeyword] = useState('')
  const [layout, setLayout] = useState<4 | 6 | 9>(6)
  const [selectedCodes, setSelectedCodes] = useState<string[]>(() =>
    INITIAL_SELECTED.map((n) => CAMERA_DEVICES.find((d) => d.name === n)?.code).filter(Boolean) as string[]
  )
  const [activeCode, setActiveCode] = useState<string | null>(selectedCodes[0] || null)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [pickerPage, setPickerPage] = useState(1)
  const [enlarge, setEnlarge] = useState<Device | null>(null)
  const [capturePlay, setCapturePlay] = useState<{ device?: Device; scene: string; time: string; name: string } | null>(null)
  const [toast, setToast] = useState('')
  const [captureAll, setCaptureAll] = useState(false)
  // 历史回放
  const [playDate, setPlayDate] = useState('2026-12-23')
  const [playStart, setPlayStart] = useState('09:00')
  const [playEnd, setPlayEnd] = useState('10:00')
  const [playing, setPlaying] = useState(false)
  const [playMsg, setPlayMsg] = useState('')
  const [playErr, setPlayErr] = useState('')

  const notify = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(''), 2400)
  }

  const selectedDevices = useMemo(
    () => selectedCodes.map((c) => CAMERA_DEVICES.find((d) => d.code === c)).filter(Boolean) as Device[],
    [selectedCodes]
  )
  const activeCamera = selectedDevices.find((d) => d.code === activeCode) || selectedDevices[0] || null

  const filteredCams = useMemo(() => {
    const ka = keyArea === 'ALL' ? null : KEY_AREAS.find((k) => k.id === keyArea)
    const kw = keyword.trim().toLowerCase()
    return CAMERA_DEVICES.filter((d) => {
      if (region !== 'ALL' && d.building !== region) return false
      if (floor !== null && (d.building !== region || d.floor !== floor)) return false
      if (cats.length && !cats.includes(d.categoryKey)) return false
      if (ka && !ka.cameras.some((c) => c.code === d.code)) return false
      if (kw && !(d.name.toLowerCase().includes(kw) || d.code.toLowerCase().includes(kw))) return false
      return true
    })
  }, [region, floor, cats, keyArea, keyword])
  const pickerRows = filteredCams.slice((pickerPage - 1) * 10, pickerPage * 10)

  const toggleCamera = (d: Device) => {
    setSelectedCodes((prev) => {
      if (prev.includes(d.code)) {
        const next = prev.filter((c) => c !== d.code)
        if (activeCode === d.code) setActiveCode(next[0] || null)
        return next
      }
      if (prev.length >= SELECT_LIMIT) {
        notify(`最多选择 ${SELECT_LIMIT} 路摄像头，请先移除已选画面`)
        return prev
      }
      const next = [...prev, d.code]
      setActiveCode(d.code)
      return next
    })
  }
  const removeCamera = (code: string) => {
    setSelectedCodes((prev) => {
      const next = prev.filter((c) => c !== code)
      if (activeCode === code) setActiveCode(next[0] || null)
      return next
    })
  }
  const resetFilters = () => {
    setRegion('ALL')
    setFloor(null)
    setCats([])
    setKeyArea('ALL')
    setKeyword('')
    setPickerPage(1)
  }
  const toggleCat = (key: string) => {
    setCats((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]))
    setPickerPage(1)
  }

  const doPlayback = () => {
    setPlayErr('')
    if (!activeCamera && !enlarge) {
      setPlayErr('请先在画面中单击选择一个窗口，再开始回放')
      return
    }
    if (!playDate) {
      setPlayErr('请选择回放日期')
      return
    }
    if (!playStart || !playEnd || playStart >= playEnd) {
      setPlayErr('开始时间必须早于结束时间')
      return
    }
    if (playDate > '2026-12-23' || (playDate === '2026-12-23' && playEnd > '23:59')) {
      setPlayErr('结束时间须早于当前时间')
      return
    }
    setPlaying(true)
    setPlayMsg(`正在回放：${(enlarge || activeCamera)?.name} ｜ ${playDate} ${playStart}—${playEnd}（大华历史录像）`)
  }

  const captureList = captureAll ? CAPTURE_ALARMS : CAPTURE_ALARMS.slice(0, 4)

  return (
    <div className="sx-page sx-video">
      <div className="sx-card sx-video__top">
        <div className="sx-video__filterrow">
          <label className="sx-field sx-field--inline">
            <span><MapPin size={14} />重点区域</span>
            <select value={keyArea} onChange={(e) => { setKeyArea(e.target.value); setPickerPage(1) }}>
              <option value="ALL">全部</option>
              {KEY_AREAS.map((k) => <option key={k.id} value={k.id}>{k.name}（{k.cameras.length}路）</option>)}
            </select>
          </label>
          <label className="sx-field sx-field--inline sx-video__search">
            <span>摄像头名称 / 编码</span>
            <input value={keyword} placeholder="请输入关键字（≤20字节）" onChange={(e) => { setKeyword(e.target.value); setPickerPage(1) }} onKeyDown={(e) => e.key === 'Enter' && setPickerPage(1)} />
          </label>
          <div className="sx-video__layout">
            <span>分屏</span>
            {[4, 6, 9].map((n) => (
              <button type="button" key={n} className={layout === n ? 'is-active' : ''} onClick={() => setLayout(n as 4 | 6 | 9)}>{n}</button>
            ))}
          </div>
          <div className="sx-video__topbtns">
            <button type="button" className="sx-btn" onClick={() => { resetFilters(); notify('已重置筛选条件') }}><RotateCcw size={14} />重置</button>
            <button type="button" className="sx-btn sx-btn--primary" onClick={() => { setPickerPage(1); notify(`查询完成：共 ${filteredCams.length} 路摄像头`) }}><Search size={14} />查询</button>
            {onBack && <button type="button" className="sx-btn sx-btn--text" onClick={onBack}>返回首页</button>}
          </div>
        </div>
        {(cats.length > 0 || keyArea !== 'ALL' || region !== 'ALL' || floor !== null || keyword.trim()) && (
          <div className="sx-activefilters">
            <span>当前筛选：</span>
            {region !== 'ALL' && <i>{region === 'OUT' ? '公共区域' : `${region}栋 ${BUILDINGS.find((b) => b.id === region)?.title}`}{floor !== null ? ` · ${floor}F` : ''}</i>}
            {keyArea !== 'ALL' && <i>重点区域：{KEY_AREAS.find((k) => k.id === keyArea)?.name}</i>}
            {cats.map((c) => <i key={c}>{VIDEO_CATEGORIES.find((v) => v.key === c)?.short}</i>)}
            {keyword.trim() && <i>关键字：{keyword.trim()}</i>}
            <em>共命中 {filteredCams.length} 路</em>
          </div>
        )}
      </div>

      <div className="sx-video__body">
        <aside className="sx-card sx-video__left">
          <div className="sx-vpanel-title"><span>区域</span><button type="button" onClick={() => { setRegion('ALL'); setFloor(null) }}>全部</button></div>
          <div className="sx-regiontree">
            <button type="button" className={`sx-regiontree__root${region === 'ALL' ? ' is-active' : ''}`} onClick={() => { setRegion('ALL'); setFloor(null) }}>
              <LayoutGrid size={14} />园区
            </button>
            {BUILDINGS.map((b) => {
              const open = openBuildings.includes(b.id)
              return (
                <div key={b.id} className="sx-regiontree__branch">
                  <div className={`sx-regiontree__row${region === b.id && floor === null ? ' is-active' : ''}`}>
                    <button type="button" className="sx-regiontree__arrow" onClick={() => setOpenBuildings((p) => (p.includes(b.id) ? p.filter((x) => x !== b.id) : [...p, b.id]))} aria-label="展开楼层">
                      {open ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                    </button>
                    <button type="button" className="sx-regiontree__name" onClick={() => { setRegion(b.id); setFloor(null); setPickerPage(1) }}>
                      <StatusDot status={b.fault > 0 ? '故障' : '在线'} />
                      {b.id === 'OUT' ? '公共区域 / 外围' : `${b.id}栋 · ${b.title}`}
                      <em>{b.online}/{b.total}</em>
                    </button>
                  </div>
                  {open && (
                    <div className="sx-regiontree__floors">
                      {b.id === 'OUT' ? (
                        ['室外', '地下停车场', '主干道路', '园区中庭'].map((n) => (
                          <button type="button" key={n} className={region === b.id && floor === 1 ? 'is-active' : ''} onClick={() => { setRegion(b.id); setFloor(1); setPickerPage(1) }}>{n}</button>
                        ))
                      ) : (
                        [...b.floorsLabel].reverse().map((label, idx) => {
                          const fn = b.floors - idx
                          return (
                            <button type="button" key={fn} className={region === b.id && floor === fn ? 'is-active' : ''} onClick={() => { setRegion(b.id); setFloor(fn); setPickerPage(1) }}>
                              {label}
                            </button>
                          )
                        })
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          <div className="sx-vpanel-title" style={{ marginTop: 14 }}><span>摄像头分类</span><em>可多选 · 取交集</em></div>
          <div className="sx-catchecks">
            {CATEGORY_STATS.map((c) => {
              const on = cats.includes(c.key)
              return (
                <button type="button" key={c.key} className={`sx-catcheck${on ? ' is-on' : ''}`} onClick={() => toggleCat(c.key)}>
                  <span className="sx-check">{on && <Check size={12} />}</span>
                  <span>{c.short}</span>
                  <em>{c.total}</em>
                </button>
              )
            })}
          </div>
          <div className="sx-video__leftfoot">
            <MapPin size={13} />
            区域 / 分类 / 重点区域取交集；任一为“全部”则不限制
          </div>
        </aside>

        <main className={`sx-card sx-video__center sx-video__center--g${layout}`}>
          <div className="sx-video__centerhd">
            <div>
              <b><Video size={16} />实时监控</b>
              <span>已选 {selectedDevices.length}/{SELECT_LIMIT} 路{selectedDevices.some((d) => d.status !== '在线') ? `（含 ${selectedDevices.filter((d) => d.status !== '在线').length} 路离线/故障）` : ''}</span>
            </div>
            <div className="sx-video__centerbtns">
              <button type="button" className="sx-btn" onClick={() => setPickerOpen(true)}><Plus size={14} />选择摄像头 <em className="sx-btn__count">{filteredCams.length}</em></button>
              <button type="button" className="sx-btn sx-btn--text" onClick={() => { setSelectedCodes([]); setActiveCode(null) }}>清空画面</button>
            </div>
          </div>
          <div className={`sx-videogrid sx-videogrid--g${layout}`}>
            {selectedDevices.map((d) => {
              const active = activeCamera?.code === d.code
              return (
                <div key={d.code} className={`sx-videotile${active ? ' is-active' : ''}`} onClick={() => setActiveCode(d.code)}>
                  <div className="sx-videotile__hd">
                    <span className="sx-videotile__name" title={d.name}>{d.name}</span>
                    <span className="sx-videotile__meta">{d.building === 'OUT' ? '公共' : `${d.building}${d.floor}F`}</span>
                    <button type="button" className="sx-videotile__x" onClick={(e) => { e.stopPropagation(); removeCamera(d.code) }} aria-label="移除该路">
                      <X size={13} />
                    </button>
                  </div>
                  <div className="sx-videotile__feed">
                    <FeedPlayer device={{ name: d.name, scene: d.scene, status: d.status, code: d.code }} mode="tile" />
                    <div className="sx-videotile__tools">
                      <button type="button" title="放大窗口 / 云台" onClick={(e) => { e.stopPropagation(); setActiveCode(d.code); setEnlarge(d) }}><Maximize2 size={14} /></button>
                    </div>
                  </div>
                </div>
              )
            })}
            {Array.from({ length: Math.max(0, layout - selectedDevices.length) }).map((_, i) => (
              <button type="button" key={`empty-${i}`} className="sx-videotile sx-videotile--empty" onClick={() => setPickerOpen(true)}>
                <Plus size={22} />
                <span>选择摄像头</span>
                <em>最多 {SELECT_LIMIT} 路</em>
              </button>
            ))}
          </div>
          <div className="sx-video__gridfoot">
            <span className="sx-video__hint">
              <AlertTriangle size={13} />
              已选 {selectedDevices.length}/{SELECT_LIMIT} 路（离线设备可选中，窗格显示“离线 · 无画面”，不占用实时流）
            </span>
            <div className="sx-video__gridpager">
              <button type="button" onClick={() => setPickerPage((p) => Math.max(1, p - 1))}><ChevronLeft size={13} /></button>
              {[1, 2, 3].map((n) => (
                <button type="button" key={n} className={pickerPage === n ? 'is-active' : ''} onClick={() => setPickerPage(n)}>{n}</button>
              ))}
              <em>···</em>
              <button type="button" onClick={() => setPickerOpen(true)}><ChevronRight size={13} /></button>
              <span>共 {filteredCams.length} 路</span>
            </div>
          </div>
        </main>

        <aside className="sx-card sx-video__right">
          <div className="sx-vpanel-title"><span><AlertTriangle size={14} />越界告警抓拍</span><button type="button" onClick={() => setCaptureAll((v) => !v)}>{captureAll ? '收起' : '更多'}</button></div>
          <div className="sx-capturelist">
            {captureList.map((a) => (
              <button
                type="button"
                key={a.code}
                className="sx-capturecard"
                onClick={() => {
                  const dev = CAMERA_DEVICES.find((c) => c.code === a.deviceCode)
                  if (dev && !selectedCodes.includes(dev.code)) {
                    if (selectedCodes.length < SELECT_LIMIT) setSelectedCodes((p) => [...p, dev.code])
                  }
                  if (dev) setActiveCode(dev.code)
                  setCapturePlay({ device: dev, scene: a.captureScene, time: a.time, name: a.deviceName })
                }}
              >
                <CaptureFrame scene={a.captureScene} deviceName={a.deviceName} time={a.time} tag={`${a.type} · ${a.level}`} />
                <span className="sx-capturecard__meta">
                  <b>{a.type}</b>
                  <em>{a.area}</em>
                </span>
              </button>
            ))}
          </div>
          <div className="sx-vpanel-hint">点击抓拍图 → 放大回放该告警前后 30 秒</div>
        </aside>
      </div>

      <div className="sx-card sx-video__bottom">
        <div className="sx-video__bottomhd">
          <b><Maximize2 size={15} />放大窗口 · 云台与历史回放</b>
          <span>{activeCamera ? `当前窗口：${activeCamera.name}` : '单击任一画面打开'}</span>
        </div>
        <div className="sx-video__bottomgrid">
          <PtzPanel onAction={(msg) => notify(msg)} />
          <div className="sx-playback">
            <div className="sx-playback__form">
              <label className="sx-field sx-field--inline">
                <span>日期</span>
                <input type="date" value={playDate} max="2026-12-23" onChange={(e) => setPlayDate(e.target.value)} />
              </label>
              <label className="sx-field sx-field--inline">
                <span>时段</span>
                <input type="time" value={playStart} onChange={(e) => setPlayStart(e.target.value)} />
                <em>—</em>
                <input type="time" value={playEnd} onChange={(e) => setPlayEnd(e.target.value)} />
              </label>
              <button type="button" className="sx-btn sx-btn--primary" onClick={doPlayback}><Play size={14} />开始回放</button>
              <button type="button" className="sx-btn" disabled={!playing} onClick={() => { setPlaying(false); setPlayMsg('回放已暂停') }}><Pause size={14} />暂停</button>
              {activeCamera && (
                <button type="button" className="sx-btn sx-btn--text" onClick={() => setEnlarge(activeCamera)}><Maximize2 size={14} />放大该画面</button>
              )}
            </div>
            <div className={`sx-timelinebar${playing ? ' is-playing' : ''}`}>
              <div className="sx-timelinebar__segment" style={{ left: `${(parseInt(playStart.split(':')[0] || '9', 10) / 24) * 100}%`, width: `${Math.max(4, ((Math.max(1, parseInt(playEnd.split(':')[0] || '10', 10) - parseInt(playStart.split(':')[0] || '9', 10)) / 24) * 100))}%` }} />
              <span className="sx-timelinebar__playhead" style={{ left: `${(parseInt(playStart.split(':')[0] || '9', 10) / 24) * 100}%` }} />
            </div>
            <div className="sx-timelinebar__ticks">
              {['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00', '24:00'].map((t) => <span key={t}>{t}</span>)}
            </div>
            {playErr && <div className="sx-formerr">{playErr}</div>}
            {playMsg && <div className="sx-playback__msg"><Clock size={13} />{playMsg}</div>}
            <div className="sx-playback__note">日期 ≤ 当前日期；开始时间 &lt; 结束时间 ≤ 当前时间；录像来源：大华录像机</div>
          </div>
        </div>
      </div>

      {pickerOpen && (
        <SxModal
          title={<span className="sx-feedmodal-title"><Plus size={16} />选择摄像头 <em className="sx-modal__sub">已选 {selectedCodes.length}/{SELECT_LIMIT} 路 · 勾选即占用空闲窗格</em></span>}
          width={860}
          onClose={() => setPickerOpen(false)}
          footer={
            <div className="sx-modal__footrow">
              <span>当前筛选：{region === 'ALL' ? '全部区域' : region === 'OUT' ? '公共区域' : `${region}栋${floor ? ` ${floor}F` : ''}`}{keyArea !== 'ALL' ? ` · ${KEY_AREAS.find((k) => k.id === keyArea)?.name}` : ''}{cats.length ? ` · ${cats.length} 类` : ''}{keyword.trim() ? ` · 关键字“${keyword.trim()}”` : ''}</span>
              <div>
                <button type="button" className="sx-btn" onClick={() => setPickerOpen(false)}>完成</button>
              </div>
            </div>
          }
        >
          <div className="sx-picker">
            {pickerRows.map((d) => {
              const checked = selectedCodes.includes(d.code)
              const disabled = !checked && selectedCodes.length >= SELECT_LIMIT
              return (
                <button type="button" key={d.code} className={`sx-pickrow${checked ? ' is-on' : ''}${disabled ? ' is-disabled' : ''}`} onClick={() => toggleCamera(d)}>
                  <span className="sx-check">{checked && <Check size={12} />}</span>
                  <StatusDot status={d.status} />
                  <span className="sx-pickrow__name">{d.name}</span>
                  <em>{d.type}</em>
                  <small>{d.building === 'OUT' ? '公共区域' : `${d.building}栋 ${d.floor}F`}</small>
                  <span className="sx-pickrow__code">{d.code}</span>
                </button>
              )
            })}
            {pickerRows.length === 0 && <div className="sx-empty">未找到符合条件的摄像头，请调整区域 / 分类 / 重点区域 / 关键字条件</div>}
          </div>
          <SxPager page={pickerPage} onChange={setPickerPage} total={filteredCams.length} pageSize={10} />
        </SxModal>
      )}

      {enlarge && (
        <SxModal
          title={<span className="sx-feedmodal-title"><Video size={16} />放大窗口 · {enlarge.name}<StatusTag status={enlarge.status} /></span>}
          width={1020}
          onClose={() => { setEnlarge(null); setPlaying(false) }}
        >
          <div className="sx-enlarge">
            <div className="sx-enlarge__feed">
              <FeedPlayer device={{ name: enlarge.name, scene: enlarge.scene, status: enlarge.status, code: enlarge.code }} mode="large" />
              <div className="sx-enlarge__caption">
                <span><Camera size={13} />{enlarge.code} · {enlarge.buildingName} {enlarge.floorLabel}</span>
                <span>{enlarge.type} · {enlarge.model}</span>
                <span>{enlarge.ptz ? '云台可控' : '固定视角'}</span>
              </div>
            </div>
            <div className="sx-enlarge__side">
              <div className="sx-vpanel-title"><span><History size={14} />历史回放</span><em>大华录像</em></div>
              <div className="sx-playback__form sx-playback__form--col">
                <label className="sx-field sx-field--inline"><span>日期</span><input type="date" value={playDate} max="2026-12-23" onChange={(e) => setPlayDate(e.target.value)} /></label>
                <label className="sx-field sx-field--inline"><span>时段</span><input type="time" value={playStart} onChange={(e) => setPlayStart(e.target.value)} /><em>—</em><input type="time" value={playEnd} onChange={(e) => setPlayEnd(e.target.value)} /></label>
                <div className="sx-enlarge__playbtns">
                  <button type="button" className="sx-btn sx-btn--primary" onClick={doPlayback}><Play size={14} />开始回放</button>
                  <button type="button" className="sx-btn" disabled={!playing} onClick={() => { setPlaying(false); setPlayMsg('回放已暂停') }}><Pause size={14} />暂停</button>
                </div>
                {playErr && <div className="sx-formerr">{playErr}</div>}
                {playMsg && <div className="sx-playback__msg"><Clock size={13} />{playMsg}</div>}
              </div>
              <div className="sx-enlarge__ptztitle">云台 · 焦距控制</div>
              {enlarge.ptz ? <PtzPanel compact onAction={(msg) => notify(msg)} /> : <div className="sx-ptz-disabled">该设备为固定视角，不支持云台控制</div>}
            </div>
          </div>
        </SxModal>
      )}

      {capturePlay && (
        <SxModal
          title={<span className="sx-feedmodal-title"><AlertTriangle size={16} />告警抓拍回放 · {capturePlay.name}<em className="sx-modal__sub">放大回放该告警前后 30 秒</em></span>}
          width={860}
          onClose={() => setCapturePlay(null)}
        >
          <div className="sx-livewrap">
            {capturePlay.device && capturePlay.device.status === '在线' ? (
              <div className="sx-captureplay">
                <FeedPlayer device={{ name: capturePlay.name, scene: capturePlay.scene, status: '在线' }} mode="large" timeText={capturePlay.time} />
                <div className="sx-captureplay__badge"><AlertTriangle size={13} />回放告警前后 30 秒 · 抓拍时间 {capturePlay.time}</div>
              </div>
            ) : (
              <CaptureFrame scene={capturePlay.scene} deviceName={capturePlay.name} time={capturePlay.time} className="sx-capture--large" />
            )}
            <div className="sx-livewrap__meta">
              <span><MapPin size={13} />{capturePlay.name}</span>
              <span>抓拍时间：{capturePlay.time}</span>
              <span>抓拍来源：大华告警事件录像</span>
            </div>
            <div className="sx-livewrap__foot">
              <button type="button" className="sx-btn" onClick={() => setCapturePlay(null)}><X size={14} />关闭</button>
            </div>
          </div>
        </SxModal>
      )}

      {toast && <div className="sx-toast">{toast}</div>}
    </div>
  )
}
