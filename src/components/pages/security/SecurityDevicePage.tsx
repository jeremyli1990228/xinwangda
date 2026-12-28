import { useMemo, useState } from 'react'
import { ChevronDown, ChevronUp, Download, Eye, Info, RotateCcw, Search, Video } from 'lucide-react'
import {
  BUILDING_MAP,
  DEVICE_LOGS,
  DEVICE_TAGS,
  DEVICES,
  KEY_AREAS,
  STATS,
  VIDEO_CATEGORIES,
  type BuildingKey,
  type Device,
  type DeviceLog
} from './securityData'
import { FeedPlayer, PtzPanel, StatusTag, SxDrawer, SxModal, SxPager, SxSectionTitle, SxKv } from './securityUi'

const PAGE_SIZE = 10
const REGION_PILLS: { key: BuildingKey | 'ALL'; label: string }[] = [
  { key: 'ALL', label: '全部' },
  { key: 'A', label: 'A栋·总部大厦' },
  { key: 'B', label: 'B栋·创新中心' },
  { key: 'C', label: 'C栋·人才公寓' },
  { key: 'D', label: 'D栋·研发中心' },
  { key: 'OUT', label: '公共区域' }
]

export default function SecurityDevicePage() {
  const [tab, setTab] = useState<'ledger' | 'log'>('ledger')
  // —— 台账筛选状态（草稿 + 已应用）——
  const [draft, setDraft] = useState({ region: 'ALL' as BuildingKey | 'ALL', floor: 'ALL', code: '', name: '', status: '全部', type: '全部', tag: '全部', startDate: '' })
  const [applied, setApplied] = useState(draft)
  const [expanded, setExpanded] = useState(false)
  const [page, setPage] = useState(1)
  const [detail, setDetail] = useState<Device | null>(null)
  const [monitor, setMonitor] = useState<Device | null>(null)
  const floorOptions = useMemo(() => {
    if (applied.region === 'ALL') return []
    const b = BUILDING_MAP[applied.region]
    if (applied.region === 'OUT') return ['室外', '地下停车场', '主干道路', '园区中庭']
    return Array.from({ length: b.floors }, (_, i) => `${b.floors - i}F`)
  }, [applied.region])

  const filtered = useMemo(() => {
    const code = applied.code.trim().toLowerCase()
    const name = applied.name.trim().toLowerCase()
    return DEVICES.filter((d) => {
      if (applied.region !== 'ALL' && d.building !== applied.region) return false
      if (applied.floor !== 'ALL' && d.floorLabel !== applied.floor) return false
      if (code && !d.code.toLowerCase().includes(code)) return false
      if (name && !d.name.toLowerCase().includes(name)) return false
      if (applied.status !== '全部' && d.status !== applied.status) return false
      if (applied.type !== '全部' && d.type !== applied.type) return false
      if (applied.tag !== '全部' && !d.tags.includes(applied.tag as never)) return false
      if (applied.startDate && d.startDate < applied.startDate) return false
      return true
    })
  }, [applied])

  const pageRows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const hasFilter = JSON.stringify(draft) !== JSON.stringify({ region: 'ALL', floor: 'ALL', code: '', name: '', status: '全部', type: '全部', tag: '全部', startDate: '' })

  const doQuery = () => {
    setApplied({ ...draft })
    setPage(1)
  }
  const doReset = () => {
    const empty = { region: 'ALL' as BuildingKey | 'ALL', floor: 'ALL', code: '', name: '', status: '全部', type: '全部', tag: '全部', startDate: '' }
    setDraft(empty)
    setApplied(empty)
    setPage(1)
  }
  const pickRegion = (r: BuildingKey | 'ALL') => {
    setDraft((p) => ({ ...p, region: r, floor: 'ALL' }))
    setApplied((p) => ({ ...p, region: r, floor: 'ALL' }))
    setPage(1)
  }

  // —— 日志页签 ——
  const [logDraft, setLogDraft] = useState({ code: '', name: '', status: '全部', type: '全部' })
  const [logApplied, setLogApplied] = useState(logDraft)
  const [logPage, setLogPage] = useState(1)
  const filteredLogs = useMemo(() => {
    return DEVICE_LOGS.filter((l) => {
      if (logApplied.code.trim() && !l.deviceCode.toLowerCase().includes(logApplied.code.trim().toLowerCase())) return false
      if (logApplied.name.trim() && !l.deviceName.toLowerCase().includes(logApplied.name.trim().toLowerCase())) return false
      if (logApplied.type !== '全部' && l.deviceType !== logApplied.type) return false
      if (logApplied.status !== '全部' && l.changedStatus.indexOf(logApplied.status.replace('在线', '在线').replace('故障', '故障').replace('离线', '离线')) < 0) return false
      return true
    })
  }, [logApplied])
  const logRows = filteredLogs.slice((logPage - 1) * PAGE_SIZE, logPage * PAGE_SIZE)

  const openLogsOfDevice = (d: Device) => {
    const filter = { code: d.code, name: '', status: '全部', type: '全部' }
    setLogDraft(filter)
    setLogApplied(filter)
    setLogPage(1)
    setTab('log')
    setDetail(null)
  }

  const exportLogs = () => {
    const header = ['设备编码', '设备名称', '设备类型', '终端版本号', '事件类型', '变更后状态', '上报时间']
    const lines = [header, ...filteredLogs.map((l) => [l.deviceCode, l.deviceName, l.deviceType, l.version, l.eventType, l.changedStatus, l.reportTime])]
    const csv = '\uFEFF' + lines.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    a.download = `设备运行日志_${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
  }

  return (
    <div className="sx-page">
      <div className="sx-card">
        <div className="sx-tabs">
          <button type="button" className={tab === 'ledger' ? 'is-active' : ''} onClick={() => setTab('ledger')}>设备台账</button>
          <button type="button" className={tab === 'log' ? 'is-active' : ''} onClick={() => { setTab('log'); setLogPage(1) }}>
            设备运行日志
            <span className="sx-tab-badge">{DEVICE_LOGS.length}</span>
          </button>
        </div>

        {tab === 'ledger' ? (
          <>
            <div className="sx-region">
              <span className="sx-region__label">区域：</span>
              <div className="sx-pills">
                {REGION_PILLS.map((r) => (
                  <button type="button" key={r.key} className={`sx-pill${applied.region === r.key ? ' is-active' : ''}`} onClick={() => pickRegion(r.key)}>
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="sx-filters">
              <label className="sx-field">
                <span>所属楼层</span>
                <select value={draft.floor} onChange={(e) => setDraft((p) => ({ ...p, floor: e.target.value }))} disabled={applied.region === 'ALL' || floorOptions.length === 0 && applied.region !== 'OUT'}>
                  <option value="ALL">全部</option>
                  {floorOptions.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </label>
              <label className="sx-field">
                <span>设备编号</span>
                <input value={draft.code} maxLength={20} placeholder="请输入设备编号（≤20字节）" onChange={(e) => setDraft((p) => ({ ...p, code: e.target.value }))} onKeyDown={(e) => e.key === 'Enter' && doQuery()} />
              </label>
              <label className="sx-field">
                <span>设备名称</span>
                <input value={draft.name} maxLength={40} placeholder="请输入设备名称（≤40字节）" onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))} onKeyDown={(e) => e.key === 'Enter' && doQuery()} />
              </label>
              <label className="sx-field">
                <span>设备标签</span>
                <select value={draft.tag} onChange={(e) => setDraft((p) => ({ ...p, tag: e.target.value }))}>
                  <option value="全部">全部</option>
                  {DEVICE_TAGS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </label>
              {expanded && (
                <>
                  <label className="sx-field">
                    <span>设备状态</span>
                    <select value={draft.status} onChange={(e) => setDraft((p) => ({ ...p, status: e.target.value }))}>
                      <option>全部</option><option>在线</option><option>故障</option><option>离线</option>
                    </select>
                  </label>
                  <label className="sx-field">
                    <span>设备类型</span>
                    <select value={draft.type} onChange={(e) => setDraft((p) => ({ ...p, type: e.target.value }))}>
                      <option value="全部">全部</option>
                      {VIDEO_CATEGORIES.map((c) => <option key={c.key} value={c.label}>{c.label}</option>)}
                      <option value="大华视频监控">大华视频监控（其他）</option>
                    </select>
                  </label>
                  <label className="sx-field">
                    <span>开始使用时间</span>
                    <input type="date" value={draft.startDate} onChange={(e) => setDraft((p) => ({ ...p, startDate: e.target.value }))} />
                  </label>
                </>
              )}
              <div className="sx-filters__btns">
                <button type="button" className="sx-btn" onClick={doReset}><RotateCcw size={14} />重置</button>
                <button type="button" className="sx-btn sx-btn--primary" onClick={doQuery}><Search size={14} />查询</button>
                <button type="button" className="sx-btn sx-btn--text" onClick={() => setExpanded((v) => !v)}>
                  {expanded ? '收起' : '展开'} {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
              </div>
            </div>
            <div className="sx-statline">
              <span>设备数量 <b>{STATS.total.toLocaleString()}</b> 台</span>
              <i />
              <span>在线 <b className="is-online">{STATS.online}</b></span>
              <i />
              <span>故障 <b className="is-fault">{STATS.fault}</b></span>
              <i />
              <span>离线 <b className="is-offline">{STATS.offline.toLocaleString()}</b></span>
              {hasFilter && <em className="sx-statline__filter">当前筛选命中 {filtered.length.toLocaleString()} 台</em>}
            </div>
            <div className="sx-tablewrap">
              <table className="sx-table">
                <thead>
                  <tr>
                    <th style={{ width: 54 }}>序号</th>
                    <th style={{ minWidth: 220 }}>设备名称</th>
                    <th style={{ minWidth: 160 }}>设备编码</th>
                    <th style={{ minWidth: 170 }}>设备类型</th>
                    <th style={{ minWidth: 150 }}>设备型号</th>
                    <th style={{ width: 88 }}>设备状态</th>
                    <th style={{ width: 86 }}>所属楼栋</th>
                    <th style={{ width: 76 }}>楼层</th>
                    <th style={{ width: 110 }}>所属区域</th>
                    <th style={{ width: 158 }}>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {pageRows.map((d, i) => (
                    <tr key={d.code} onDoubleClick={() => setDetail(d)}>
                      <td className="is-center">{(page - 1) * PAGE_SIZE + i + 1}</td>
                      <td>
                        <button type="button" className="sx-link sx-devname" onClick={() => setDetail(d)} title={d.name}>{d.name}</button>
                        {d.keyAreaId && <span className="sx-minitag">{KEY_AREAS.find((k) => k.id === d.keyAreaId)?.name}</span>}
                      </td>
                      <td><span className="sx-code">{d.code}</span></td>
                      <td>{d.type}</td>
                      <td className="is-muted">{d.model}</td>
                      <td className="is-center"><StatusTag status={d.status} /></td>
                      <td className="is-center">{d.building === 'OUT' ? '公共区域' : `${d.building}栋`}</td>
                      <td className="is-center">{d.floorLabel}</td>
                      <td>{d.area}</td>
                      <td>
                        <div className="sx-rowops">
                          <button type="button" className="sx-link" onClick={() => setDetail(d)}><Info size={13} />详情</button>
                          <button type="button" className="sx-link" onClick={() => setMonitor(d)}><Video size={13} />查看监控</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {pageRows.length === 0 && (
                    <tr><td colSpan={10} className="sx-empty">未找到符合条件的设备，请调整筛选条件</td></tr>
                  )}
                </tbody>
              </table>
            </div>
            <SxPager page={page} onChange={setPage} total={filtered.length} pageSize={PAGE_SIZE} />
          </>
        ) : (
          <>
            <div className="sx-filters">
              <label className="sx-field">
                <span>设备编号</span>
                <input value={logDraft.code} placeholder="请输入设备编号" onChange={(e) => setLogDraft((p) => ({ ...p, code: e.target.value }))} onKeyDown={(e) => e.key === 'Enter' && (setLogApplied({ ...logDraft }), setLogPage(1))} />
              </label>
              <label className="sx-field">
                <span>设备名称</span>
                <input value={logDraft.name} placeholder="请输入设备名称" onChange={(e) => setLogDraft((p) => ({ ...p, name: e.target.value }))} />
              </label>
              <label className="sx-field">
                <span>设备类型</span>
                <select value={logDraft.type} onChange={(e) => setLogDraft((p) => ({ ...p, type: e.target.value }))}>
                  <option value="全部">全部</option>
                  {VIDEO_CATEGORIES.map((c) => <option key={c.key} value={c.label}>{c.label}</option>)}
                  <option value="大华视频监控">大华视频监控（其他）</option>
                </select>
              </label>
              <label className="sx-field">
                <span>变更后状态</span>
                <select value={logDraft.status} onChange={(e) => setLogDraft((p) => ({ ...p, status: e.target.value }))}>
                  <option value="全部">全部</option><option value="在线">在线</option><option value="故障">故障</option><option value="离线">离线</option>
                </select>
              </label>
              <div className="sx-filters__btns">
                <button type="button" className="sx-btn" onClick={() => { const e = { code: '', name: '', status: '全部', type: '全部' }; setLogDraft(e); setLogApplied(e); setLogPage(1) }}><RotateCcw size={14} />重置</button>
                <button type="button" className="sx-btn sx-btn--primary" onClick={() => { setLogApplied({ ...logDraft }); setLogPage(1) }}><Search size={14} />查询</button>
                <button type="button" className="sx-btn" onClick={exportLogs}><Download size={14} />导出日志</button>
              </div>
            </div>
            <div className="sx-statline">
              <span>运行日志 <b>{filteredLogs.length}</b> 条</span>
              <i />
              <span>按上报时间倒序</span>
              <i />
              <span className="is-muted">字段：设备编码 / 名称 / 终端版本号 / 事件类型 / 变更后状态 / 上报时间</span>
            </div>
            <div className="sx-tablewrap">
              <table className="sx-table">
                <thead>
                  <tr>
                    <th style={{ width: 54 }}>序号</th>
                    <th style={{ minWidth: 150 }}>设备编码</th>
                    <th style={{ minWidth: 200 }}>设备名称</th>
                    <th style={{ minWidth: 160 }}>设备类型</th>
                    <th style={{ width: 112 }}>终端版本号</th>
                    <th style={{ width: 118 }}>事件类型</th>
                    <th style={{ width: 132 }}>变更后状态</th>
                    <th style={{ width: 164 }}>上报时间</th>
                    <th style={{ width: 96 }}>所属区域</th>
                  </tr>
                </thead>
                <tbody>
                  {logRows.map((l, i) => (
                    <tr key={l.id}>
                      <td className="is-center">{(logPage - 1) * PAGE_SIZE + i + 1}</td>
                      <td><span className="sx-code">{l.deviceCode}</span></td>
                      <td>{l.deviceName}</td>
                      <td>{l.deviceType}</td>
                      <td className="is-center">{l.version}</td>
                      <td className="is-center"><span className="sx-minitag is-blue">{l.eventType}</span></td>
                      <td className="is-center">{l.changedStatus}</td>
                      <td>{l.reportTime}</td>
                      <td>{l.area}</td>
                    </tr>
                  ))}
                  {logRows.length === 0 && <tr><td colSpan={9} className="sx-empty">暂无符合条件的设备运行日志</td></tr>}
                </tbody>
              </table>
            </div>
            <SxPager page={logPage} onChange={setLogPage} total={filteredLogs.length} pageSize={PAGE_SIZE} />
          </>
        )}
      </div>

      {detail && (
        <DeviceDetailDrawer
          device={detail}
          onClose={() => setDetail(null)}
          onMonitor={() => setMonitor(detail)}
          onLogs={() => openLogsOfDevice(detail)}
        />
      )}
      {monitor && (
        <SxModal
          title={<span className="sx-feedmodal-title"><Video size={16} />查看监控 · {monitor.name}<StatusTag status={monitor.status} /></span>}
          width={920}
          onClose={() => setMonitor(null)}
        >
          <div className="sx-livewrap">
            <FeedPlayer device={{ name: monitor.name, scene: monitor.scene, status: monitor.status, code: monitor.code }} mode="large" />
            <div className="sx-livewrap__meta">
              <span><StatusTag status={monitor.status} />{monitor.buildingName} {monitor.floorLabel} · {monitor.area}</span>
              <span>设备编码：{monitor.code}</span>
              <span>设备型号：{monitor.model} · 终端版本：{monitor.firmware}</span>
              <span>{monitor.ptz ? '该设备支持云台 / 焦距控制' : '该设备为固定视角，云台控制置灰'}</span>
            </div>
            {monitor.ptz ? <PtzPanel /> : <div className="sx-ptz-disabled">该设备不支持云台控制，仅可查看实时画面</div>}
            <div className="sx-livewrap__foot">
              <button type="button" className="sx-btn" onClick={() => setMonitor(null)}>关闭</button>
            </div>
          </div>
        </SxModal>
      )}
    </div>
  )
}

function DeviceDetailDrawer({ device, onClose, onMonitor, onLogs }: { device: Device; onClose: () => void; onMonitor: () => void; onLogs: () => void }) {
  const logs: DeviceLog[] = DEVICE_LOGS.filter((l) => l.deviceCode === device.code).slice(0, 3)
  const fallbackLogs = logs.length ? logs : DEVICE_LOGS.slice(0, 3)
  const keyAreas = KEY_AREAS.filter((k) => device.keyAreaId === k.id)
  return (
    <SxDrawer
      title={<span>设备详情 <i className="sx-drawer__code">· {device.name}</i></span>}
      width={520}
      onClose={onClose}
      footer={
        <div className="sx-drawer__actions">
          <button type="button" className="sx-btn sx-btn--primary" onClick={onMonitor}><Video size={15} />查看监控</button>
          <button type="button" className="sx-btn" onClick={onLogs}>查看全部日志</button>
          <button type="button" className="sx-btn" onClick={onClose}>关闭</button>
        </div>
      }
    >
      <SxSectionTitle>基本信息</SxSectionTitle>
      <div className="sx-kvgrid">
        <SxKv label="设备名称">{device.name}</SxKv>
        <SxKv label="设备编码">{device.code}</SxKv>
        <SxKv label="设备类型">{device.type}</SxKv>
        <SxKv label="设备型号">{device.model}</SxKv>
        <SxKv label="设备状态"><StatusTag status={device.status} /></SxKv>
        <SxKv label="所属楼栋">{device.building === 'OUT' ? '公共区域' : `${device.building}栋 ${device.buildingName}`}</SxKv>
        <SxKv label="所属楼层">{device.floorLabel}</SxKv>
        <SxKv label="设备所属区域">{device.area}</SxKv>
        <SxKv label="开始使用时间">{device.startDate}</SxKv>
        <SxKv label="终端版本号">{device.firmware}</SxKv>
        <SxKv label="最近在线时间">{device.lastOnline}</SxKv>
        <SxKv label="云台能力">{device.ptz ? '支持云台 / 焦距' : '固定视角'}</SxKv>
      </div>
      <SxSectionTitle>设备标签</SxSectionTitle>
      <div className="sx-taglist">
        {device.tags.length ? device.tags.map((t) => <span className="sx-tag" key={t}>{t}</span>) : <span className="sx-muted">暂无设备标签</span>}
      </div>
      <SxSectionTitle>绑定重点区域</SxSectionTitle>
      <div className="sx-taglist">
        {keyAreas.length ? keyAreas.map((k) => <span className="sx-tag is-warn" key={k.id}><Eye size={12} />{k.name} · {k.area}</span>) : <span className="sx-muted">未绑定重点区域</span>}
      </div>
      <SxSectionTitle extra="按上报时间倒序">最近运行日志</SxSectionTitle>
      {fallbackLogs.map((l) => (
        <div className="sx-minilog" key={l.id}>
          <time>{l.reportTime}</time>
          <div>
            <b>{l.eventType}</b>
            <span>{l.changedStatus} · {l.version}</span>
            <em>{l.detail}</em>
          </div>
        </div>
      ))}
    </SxDrawer>
  )
}
