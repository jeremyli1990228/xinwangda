import { useMemo, useState } from 'react'
import { ChevronDown, ChevronUp, Download, Eye, RotateCcw, Search } from 'lucide-react'
import {
  ALARMS,
  ALARM_LEVELS,
  ALARM_TYPES,
  TODAY,
  TODAY_ALARMS,
  TODAY_ALARM_STATS,
  type AlarmLevel,
  type AlarmRecord,
  type AlarmStatus,
  type AlarmType
} from './securityData'
import { AlarmDetailDrawer, SxPager, alarmLevelClass, alarmStatusClass } from './securityUi'

const PAGE_SIZE = 10
const emptyFilter = {
  code: '',
  deviceCode: '',
  deviceName: '',
  area: '',
  info: '',
  type: '全部',
  level: '全部',
  status: '全部',
  deviceStatus: '全部',
  deviceType: '全部',
  pushWay: '全部',
  readStatus: '全部',
  receipt: '全部',
  pushPerson: '',
  start: '',
  end: ''
}
type FilterState = typeof emptyFilter

const pushPersons = Array.from(new Set(ALARMS.flatMap((a) => a.pushPerson.split('、')))).filter(Boolean)
const deviceTypes = Array.from(new Set(ALARMS.map((a) => a.deviceType)))

export default function SecurityAlarmPage() {
  const [draft, setDraft] = useState<FilterState>(emptyFilter)
  const [applied, setApplied] = useState<FilterState>(emptyFilter)
  const [expanded, setExpanded] = useState(false)
  const [page, setPage] = useState(1)
  const [active, setActive] = useState<AlarmRecord | null>(null)
  const [toast, setToast] = useState('')

  const notify = (m: string) => {
    setToast(m)
    window.setTimeout(() => setToast(''), 2200)
  }

  const filtered = useMemo(() => {
    return ALARMS.filter((a) => {
      if (applied.code.trim() && !a.code.toLowerCase().includes(applied.code.trim().toLowerCase())) return false
      if (applied.deviceCode.trim() && !a.deviceCode.toLowerCase().includes(applied.deviceCode.trim().toLowerCase())) return false
      if (applied.deviceName.trim() && !a.deviceName.toLowerCase().includes(applied.deviceName.trim().toLowerCase())) return false
      if (applied.area && a.area !== applied.area) return false
      if (applied.info.trim() && !(a.info.toLowerCase().includes(applied.info.trim().toLowerCase()) || a.type.includes(applied.info.trim()))) return false
      if (applied.type !== '全部' && a.type !== (applied.type as AlarmType)) return false
      if (applied.level !== '全部' && a.level !== (applied.level as AlarmLevel)) return false
      if (applied.status !== '全部' && a.status !== (applied.status as AlarmStatus)) return false
      if (applied.deviceStatus !== '全部' && a.deviceStatus !== applied.deviceStatus) return false
      if (applied.deviceType !== '全部' && a.deviceType !== applied.deviceType) return false
      if (applied.pushWay !== '全部' && a.pushWay !== applied.pushWay) return false
      if (applied.readStatus !== '全部' && a.readStatus !== applied.readStatus) return false
      if (applied.receipt !== '全部' && a.receipt !== applied.receipt) return false
      if (applied.pushPerson.trim() && !a.pushPerson.includes(applied.pushPerson.trim())) return false
      const day = a.time.slice(0, 10)
      if (applied.start && day < applied.start) return false
      if (applied.end && day > applied.end) return false
      return true
    })
  }, [applied])
  const pageRows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const query = () => {
    setApplied({ ...draft })
    setPage(1)
  }
  const reset = () => {
    setDraft(emptyFilter)
    setApplied(emptyFilter)
    setPage(1)
  }
  const quick = (patch: Partial<FilterState>) => {
    const next = { ...emptyFilter, ...patch }
    setDraft(next)
    setApplied(next)
    setPage(1)
  }
  const activeQuick = (patch: Partial<FilterState>) =>
    Object.entries(patch).every(([k, v]) => applied[k as keyof FilterState] === v)

  const exportCsv = () => {
    const header = ['告警编号', '告警设备名称', '设备编码', '所在区域', '告警类型', '告警级别', '告警状态', '告警信息', '告警时间', '推送人员', '责任人', '管理部门', '推送方式', '查阅状态', '是否回执', '回执内容', '是否超时', '回执时间']
    const rows = filtered.map((a) => [a.code, a.deviceName, a.deviceCode, a.area, a.type, a.level, a.status, a.info, a.time, a.pushPerson, a.owner, a.dept, a.pushWay, a.readStatus, a.receipt, a.receiptContent, a.receiptTimeout ? '是' : '否', a.receiptTime])
    const csv = '\uFEFF' + [header, ...rows].map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    a.download = `安防告警_${TODAY}_${filtered.length}条.csv`
    a.click()
    notify(`已按当前查询条件导出 ${filtered.length} 条告警`)
  }

  const areaOptions = Array.from(new Set(ALARMS.map((a) => a.area)))

  return (
    <div className="sx-page">
      <div className="sx-card">
        <div className="sx-alarmfilters">
          <label className="sx-field"><span>告警编号</span><input value={draft.code} placeholder="请输入" onChange={(e) => setDraft((p) => ({ ...p, code: e.target.value }))} onKeyDown={(e) => e.key === 'Enter' && query()} /></label>
          <label className="sx-field"><span>设备编码</span><input value={draft.deviceCode} maxLength={20} placeholder="请输入" onChange={(e) => setDraft((p) => ({ ...p, deviceCode: e.target.value }))} /></label>
          <label className="sx-field"><span>告警设备名称</span><input value={draft.deviceName} maxLength={40} placeholder="请输入设备名称" onChange={(e) => setDraft((p) => ({ ...p, deviceName: e.target.value }))} /></label>
          <label className="sx-field"><span>所在区域</span>
            <select value={draft.area} onChange={(e) => setDraft((p) => ({ ...p, area: e.target.value }))}>
              <option value="">全部</option>
              {areaOptions.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </label>
          <label className="sx-field"><span>告警类型</span>
            <select value={draft.type} onChange={(e) => setDraft((p) => ({ ...p, type: e.target.value }))}>
              <option value="全部">全部</option>
              {ALARM_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </label>
          <label className="sx-field"><span>告警级别</span>
            <select value={draft.level} onChange={(e) => setDraft((p) => ({ ...p, level: e.target.value }))}>
              <option value="全部">全部</option>
              {ALARM_LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </label>
          <label className="sx-field"><span>告警状态</span>
            <select value={draft.status} onChange={(e) => setDraft((p) => ({ ...p, status: e.target.value }))}>
              <option value="全部">全部</option><option value="待处理">待处理</option><option value="已处理">已处理</option>
            </select>
          </label>
          <label className="sx-field"><span>是否回执</span>
            <select value={draft.receipt} onChange={(e) => setDraft((p) => ({ ...p, receipt: e.target.value }))}>
              <option value="全部">全部</option><option value="无需回执">无需回执</option><option value="未回执">未回执</option><option value="已回执">已回执</option>
            </select>
          </label>
          <label className="sx-field sx-field--date"><span>告警时间</span>
            <span className="sx-daterange">
              <input type="date" value={draft.start} max="2026-12-23" onChange={(e) => setDraft((p) => ({ ...p, start: e.target.value }))} />
              <em>—</em>
              <input type="date" value={draft.end} max="2026-12-23" onChange={(e) => setDraft((p) => ({ ...p, end: e.target.value }))} />
            </span>
          </label>
          {expanded && (
            <>
              <label className="sx-field"><span>设备状态</span>
                <select value={draft.deviceStatus} onChange={(e) => setDraft((p) => ({ ...p, deviceStatus: e.target.value }))}>
                  <option value="全部">全部</option><option>在线</option><option>故障</option><option>离线</option>
                </select>
              </label>
              <label className="sx-field"><span>设备类型</span>
                <select value={draft.deviceType} onChange={(e) => setDraft((p) => ({ ...p, deviceType: e.target.value }))}>
                  <option value="全部">全部</option>
                  {deviceTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </label>
              <label className="sx-field"><span>告警信息</span><input value={draft.info} placeholder="输入关键字" onChange={(e) => setDraft((p) => ({ ...p, info: e.target.value }))} /></label>
              <label className="sx-field"><span>推送人员</span><input value={draft.pushPerson} list="sx-pushpersons" placeholder="请输入/选择" onChange={(e) => setDraft((p) => ({ ...p, pushPerson: e.target.value }))} /></label>
              <datalist id="sx-pushpersons">{pushPersons.map((p) => <option key={p} value={p} />)}</datalist>
              <label className="sx-field"><span>推送方式</span>
                <select value={draft.pushWay} onChange={(e) => setDraft((p) => ({ ...p, pushWay: e.target.value }))}>
                  <option value="全部">全部</option><option>短信推送</option><option>企业微信</option>
                </select>
              </label>
              <label className="sx-field"><span>查阅状态</span>
                <select value={draft.readStatus} onChange={(e) => setDraft((p) => ({ ...p, readStatus: e.target.value }))}>
                  <option value="全部">全部</option><option>未查阅</option><option>部分查阅</option><option>已查阅</option>
                </select>
              </label>
            </>
          )}
          <div className="sx-filters__btns sx-alarmfilters__btns">
            <button type="button" className="sx-btn" onClick={reset}><RotateCcw size={14} />重置</button>
            <button type="button" className="sx-btn sx-btn--primary" onClick={query}><Search size={14} />查询</button>
            <button type="button" className="sx-btn sx-btn--text" onClick={() => setExpanded((v) => !v)}>{expanded ? '收起' : '展开'} {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}</button>
            <button type="button" className="sx-btn" onClick={exportCsv}><Download size={14} />导出</button>
          </div>
        </div>

        <div className="sx-alarmsum">
          <button type="button" className={`sx-sumchip is-blue${activeQuick({ start: TODAY, end: TODAY }) ? ' is-active' : ''}`} onClick={() => quick({ start: TODAY, end: TODAY })}>
            今日告警 <b>{TODAY_ALARM_STATS.total}</b>
          </button>
          <button type="button" className={`sx-sumchip is-amber${activeQuick({ status: '待处理' }) ? ' is-active' : ''}`} onClick={() => quick({ status: '待处理' })}>
            待处理 <b>{TODAY_ALARM_STATS.pending}</b>
          </button>
          <button type="button" className={`sx-sumchip is-green${activeQuick({ status: '已处理' }) ? ' is-active' : ''}`} onClick={() => quick({ status: '已处理' })}>
            已处理 <b>{TODAY_ALARM_STATS.handled}</b>
          </button>
          <button type="button" className={`sx-sumchip is-red${activeQuick({ receipt: '未回执' }) ? ' is-active' : ''}`} onClick={() => quick({ receipt: '未回执' })}>
            待回执 <b>{ALARMS.filter((a) => a.receipt === '未回执').length}</b>
          </button>
          <button type="button" className={`sx-sumchip is-purple${activeQuick({ readStatus: '未查阅' }) ? ' is-active' : ''}`} onClick={() => quick({ readStatus: '未查阅' })}>
            未查阅 <b>{ALARMS.filter((a) => a.readStatus === '未查阅').length}</b>
          </button>
          <span className="sx-alarmsum__res">当前查询命中 <b>{filtered.length}</b> 条 · 今日 {TODAY_ALARMS.length} 条 · 按告警时间倒序</span>
        </div>

        <div className="sx-tablewrap">
          <table className="sx-table sx-table--alarm">
            <thead>
              <tr>
                <th style={{ width: 142 }}>告警编号</th>
                <th style={{ width: 142 }}>告警设备名称</th>
                <th style={{ width: 120 }}>设备编码</th>
                <th style={{ width: 88 }}>所在区域</th>
                <th style={{ width: 90 }}>告警类型</th>
                <th style={{ width: 54 }}>级别</th>
                <th style={{ width: 64 }}>告警状态</th>
                <th>告警信息</th>
                <th style={{ width: 92 }}>告警时间</th>
                <th style={{ width: 84 }}>推送人员</th>
                <th style={{ width: 72 }}>推送方式</th>
                <th style={{ width: 66 }}>是否回执</th>
                <th style={{ width: 46 }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {pageRows.map((a) => (
                <tr key={a.code} onClick={() => setActive(a)} className="is-clickable">
                  <td title={a.code}><span className="sx-code">{a.code}</span></td>
                  <td title={a.deviceName}>{a.deviceName}</td>
                  <td title={a.deviceCode}><span className="sx-code">{a.deviceCode}</span></td>
                  <td className="is-center" title={a.area}>{a.area}</td>
                  <td className="is-center" title={a.type}>{a.type}</td>
                  <td className="is-center"><span className={`sx-level ${alarmLevelClass(a.level)}`}>{a.level}</span></td>
                  <td className="is-center"><span className={`sx-alarmstate ${alarmStatusClass(a.status)}`}>{a.status}</span></td>
                  <td title={a.info}>{a.info}</td>
                  <td><span className="sx-twoline"><b>{a.time.slice(0, 10)}</b><em>{a.time.slice(11)}</em></span></td>
                  <td className="is-center" title={a.pushPerson}>{a.pushPerson}</td>
                  <td className="is-center">{a.pushWay}</td>
                  <td className="is-center"><span className={`sx-receipt is-${a.receipt === '已回执' ? 'done' : a.receipt === '未回执' ? 'wait' : 'none'}`}>{a.receipt}</span></td>
                  <td className="is-center">
                    <button type="button" className="sx-link" onClick={(e) => { e.stopPropagation(); setActive(a) }} title="查看告警详情"><Eye size={14} />查看</button>
                  </td>
                </tr>
              ))}
              {pageRows.length === 0 && <tr><td colSpan={13} className="sx-empty">未找到符合条件的告警记录，请调整筛选条件</td></tr>}
            </tbody>
          </table>
        </div>
        <SxPager page={page} onChange={setPage} total={filtered.length} pageSize={PAGE_SIZE} />
      </div>
      {active && <AlarmDetailDrawer alarm={active} onClose={() => setActive(null)} />}
      {toast && <div className="sx-toast">{toast}</div>}
    </div>
  )
}
