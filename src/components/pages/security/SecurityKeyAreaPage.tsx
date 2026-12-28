import { useMemo, useState, type MouseEvent } from 'react'
import {
  Bell,
  Camera,
  Check,
  History,
  Link2,
  MapPin,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Video,
  X
} from 'lucide-react'
import {
  ALARMS,
  CAMERA_DEVICES,
  DEVICES,
  KEY_AREAS,
  buildAreaOptions,
  type AlarmRecord,
  type BuildingKey,
  type Device
} from './securityData'
import {
  AlarmDetailDrawer,
  FeedPlayer,
  PtzPanel,
  SxModal,
  SxPager,
  StatusTag,
  alarmLevelClass,
  alarmStatusClass
} from './securityUi'

const PAGE_SIZE = 10
const AREA_OPTIONS = buildAreaOptions()

type AreaRow = {
  id: string
  name: string
  address: string
  area: string
  building: BuildingKey | 'PARK'
  floor: number
  buildingLabel: string
  creator: string
  createdAt: string
  coord: [number, number]
  cameraCodes: string[]
}

const initialRows: AreaRow[] = KEY_AREAS.map((k) => ({
  id: k.id,
  name: k.name,
  address: k.address,
  area: k.area,
  building: k.building,
  floor: k.floor,
  buildingLabel: k.buildingLabel,
  creator: k.creator,
  createdAt: k.createdAt,
  coord: k.coord,
  cameraCodes: k.cameras.map((c) => c.code)
}))

type FormState = {
  id?: string
  areaLabel: string
  name: string
  address: string
  coord: [number, number] | null
  bound: string[]
}

const emptyForm: FormState = { areaLabel: '', name: '', address: '', coord: null, bound: [] }

export default function SecurityKeyAreaPage() {
  const [rows, setRows] = useState<AreaRow[]>(initialRows)
  const [draft, setDraft] = useState({ name: '', area: '', address: '' })
  const [applied, setApplied] = useState({ name: '', area: '', address: '' })
  const [page, setPage] = useState(1)
  const [toast, setToast] = useState('')
  // 弹窗状态
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [formErr, setFormErr] = useState('')
  const [bindArea, setBindArea] = useState<AreaRow | null>(null)
  const [bindCodes, setBindCodes] = useState<string[]>([])
  const [viewArea, setViewArea] = useState<AreaRow | null>(null)
  const [monitor, setMonitor] = useState<Device | null>(null)
  const [historyArea, setHistoryArea] = useState<AreaRow | null>(null)
  const [activeAlarm, setActiveAlarm] = useState<AlarmRecord | null>(null)
  const [deleteArea, setDeleteArea] = useState<AreaRow | null>(null)

  const notify = (m: string) => {
    setToast(m)
    window.setTimeout(() => setToast(''), 2400)
  }
  const camerasOf = (codes: string[]) => DEVICES.filter((d) => codes.includes(d.code))
  const alarmCountOf = (codes: string[]) => ALARMS.filter((a) => codes.includes(a.deviceCode)).length

  const filtered = useMemo(() => {
    const n = applied.name.trim()
    const ad = applied.address.trim()
    return rows.filter((r) => {
      if (n && !r.name.includes(n)) return false
      if (applied.area && r.area !== applied.area) return false
      if (ad && !r.address.includes(ad)) return false
      return true
    })
  }, [rows, applied])
  const pageRows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const query = () => {
    setApplied({ ...draft })
    setPage(1)
  }
  const reset = () => {
    const e = { name: '', area: '', address: '' }
    setDraft(e)
    setApplied(e)
    setPage(1)
  }

  const optionOf = (label: string) => AREA_OPTIONS.find((o) => o.label === label)

  const openAdd = () => {
    setForm({ ...emptyForm, areaLabel: AREA_OPTIONS[0].label })
    setFormErr('')
    setFormOpen(true)
  }
  const openEdit = (r: AreaRow) => {
    setForm({ id: r.id, areaLabel: r.area, name: r.name, address: r.address, coord: r.coord, bound: [...r.cameraCodes] })
    setFormErr('')
    setFormOpen(true)
  }

  const formOption = optionOf(form.areaLabel) || AREA_OPTIONS[0]
  const candidateCameras = useMemo(() => {
    const base = CAMERA_DEVICES.filter((d) => d.building === formOption.building && (formOption.building === 'OUT' || d.floor === formOption.floor || d.keyAreaId))
    const bound = devicesByCodes(form.bound)
    const map = new Map<string, Device>()
    base.forEach((d) => map.set(d.code, d))
    bound.forEach((d) => map.set(d.code, d))
    return Array.from(map.values()).sort((a, b) => (a.status === '在线' ? -1 : 1) - (b.status === '在线' ? -1 : 1) || a.name.localeCompare(b.name))
  }, [formOption, form.bound])

  function devicesByCodes(codes: string[]) {
    return DEVICES.filter((d) => codes.includes(d.code))
  }

  const onPlanClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Number(Math.min(200, Math.max(0, ((e.clientX - rect.left) / rect.width) * 200)).toFixed(1))
    const y = Number(Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100)).toFixed(1))
    setForm((p) => ({ ...p, coord: [x, y] }))
    setFormErr('')
  }

  const submitForm = () => {
    const opt = optionOf(form.areaLabel)
    if (!opt) {
      setFormErr('请选择所属区域')
      return
    }
    if (!form.name.trim()) {
      setFormErr('请输入点位名称')
      return
    }
    if (form.name.trim().length > 40) {
      setFormErr('点位名称不能超过 40 字节')
      return
    }
    if (!form.coord) {
      setFormErr('请先在楼层平面图上点击完成区域打点')
      return
    }
    const dup = rows.some((r) => r.area === opt.label && r.name.trim() === form.name.trim() && r.id !== form.id)
    if (dup) {
      setFormErr('同一所属区域下点位名称不能重复，请修改点位名称')
      return
    }
    if (form.id) {
      setRows((prev) =>
        prev.map((r) =>
          r.id === form.id
            ? { ...r, name: form.name.trim(), address: form.address.trim(), area: opt.label, building: opt.building, floor: opt.floor, buildingLabel: opt.buildingLabel, coord: form.coord as [number, number], cameraCodes: [...form.bound] }
            : r
        )
      )
      notify(`已保存重点区域「${form.name.trim()}」`)
    } else {
      const now = new Date()
      const p = (n: number) => String(n).padStart(2, '0')
      const createdAt = `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())} ${p(now.getHours())}:${p(now.getMinutes())}:${p(now.getSeconds())}`
      const id = `K${Date.now().toString().slice(-6)}`
      setRows((prev) => [
        ...prev,
        { id, name: form.name.trim(), address: form.address.trim(), area: opt.label, building: opt.building, floor: opt.floor, buildingLabel: opt.buildingLabel, creator: '蒙文宝', createdAt, coord: form.coord as [number, number], cameraCodes: [...form.bound] }
      ])
      notify(`已新增重点区域「${form.name.trim()}」，绑定 ${form.bound.length} 路摄像头`)
    }
    setFormOpen(false)
  }

  const openBind = (r: AreaRow) => {
    setBindArea(r)
    setBindCodes([...r.cameraCodes])
  }
  const bindCandidates = useMemo(() => {
    if (!bindArea) return []
    const base = CAMERA_DEVICES.filter((d) => d.building === bindArea.building && (bindArea.building === 'OUT' || d.floor === bindArea.floor || d.keyAreaId))
    const bound = DEVICES.filter((d) => bindCodes.includes(d.code))
    const map = new Map<string, Device>()
    base.forEach((d) => map.set(d.code, d))
    bound.forEach((d) => map.set(d.code, d))
    return Array.from(map.values()).sort((a, b) => (a.status === '在线' ? -1 : 1) - (b.status === '在线' ? -1 : 1) || a.name.localeCompare(b.name))
  }, [bindArea, bindCodes])
  const saveBind = () => {
    if (!bindArea) return
    setRows((prev) => prev.map((r) => (r.id === bindArea.id ? { ...r, cameraCodes: [...bindCodes] } : r)))
    notify(`已更新「${bindArea.name}」绑定关系：当前 ${bindCodes.length} 路摄像头`)
    setBindArea(null)
  }

  const confirmDelete = () => {
    if (!deleteArea) return
    setRows((prev) => prev.filter((r) => r.id !== deleteArea.id))
    notify(`已删除重点区域「${deleteArea.name}」，解除 ${deleteArea.cameraCodes.length} 路摄像头绑定`)
    setDeleteArea(null)
    if (page > 1 && pageRows.length === 1) setPage(page - 1)
  }

  const historyAlarms = useMemo(() => {
    if (!historyArea) return []
    return ALARMS.filter((a) => historyArea.cameraCodes.includes(a.deviceCode)).sort((a, b) => (a.time < b.time ? 1 : -1))
  }, [historyArea])

  const totalCameras = rows.reduce((n, r) => n + r.cameraCodes.length, 0)

  return (
    <div className="sx-page">
      <div className="sx-card">
        <div className="sx-filters">
          <label className="sx-field"><span>点位名称</span><input value={draft.name} maxLength={40} placeholder="请输入点位名称" onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))} onKeyDown={(e) => e.key === 'Enter' && query()} /></label>
          <label className="sx-field"><span>所属区域</span>
            <select value={draft.area} onChange={(e) => setDraft((p) => ({ ...p, area: e.target.value }))}>
              <option value="">全部</option>
              {AREA_OPTIONS.map((o) => <option key={o.label} value={o.label}>{o.label}</option>)}
            </select>
          </label>
          <label className="sx-field"><span>地址</span><input value={draft.address} placeholder="请输入地址关键字" onChange={(e) => setDraft((p) => ({ ...p, address: e.target.value }))} /></label>
          <div className="sx-filters__btns">
            <button type="button" className="sx-btn" onClick={reset}><RotateCcw size={14} />重置</button>
            <button type="button" className="sx-btn sx-btn--primary" onClick={query}><Search size={14} />查询</button>
          </div>
          <button type="button" className="sx-btn sx-btn--primary sx-keyarea-add" onClick={openAdd}><Plus size={15} />新增重点区域</button>
        </div>
        <div className="sx-statline">
          <span>重点区域 <b>{rows.length}</b> 个</span>
          <i />
          <span>绑定摄像头 <b>{totalCameras}</b> 路</span>
          <i />
          <span>近 7 日关联报警 <b>{rows.reduce((n, r) => n + alarmCountOf(r.cameraCodes), 0)}</b> 次</span>
          <i />
          <span className="is-muted">摄像头数量 = 当前绑定关系数；删除点位仅解除绑定，不删除设备</span>
        </div>
        <div className="sx-tablewrap">
          <table className="sx-table sx-table--key">
            <thead>
              <tr>
                <th style={{ width: 52 }}>序号</th>
                <th style={{ width: 150 }}>点位名称</th>
                <th style={{ minWidth: 220 }}>地址</th>
                <th style={{ width: 138 }}>所属区域</th>
                <th style={{ width: 100 }}>摄像头数量</th>
                <th style={{ width: 90 }}>创建人</th>
                <th style={{ width: 158 }}>创建时间</th>
                <th style={{ width: 86 }}>报警次数</th>
                <th style={{ width: 392 }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {pageRows.map((r, i) => {
                const count = alarmCountOf(r.cameraCodes)
                return (
                  <tr key={r.id}>
                    <td className="is-center">{(page - 1) * PAGE_SIZE + i + 1}</td>
                    <td><b>{r.name}</b>{count >= 5 && <span className="sx-minitag is-red">高风险</span>}</td>
                    <td>{r.address}</td>
                    <td className="is-center">{r.area}</td>
                    <td className="is-center"><span className="sx-countbadge"><Camera size={12} />{r.cameraCodes.length} 路</span></td>
                    <td className="is-center">{r.creator}</td>
                    <td>{r.createdAt}</td>
                    <td className="is-center">
                      <button type="button" className={`sx-alarmcount${count ? ' is-hot' : ''}`} onClick={() => setHistoryArea(r)} title="查看报警历史">
                        {count} <small>近7日</small>
                      </button>
                    </td>
                    <td>
                      <div className="sx-rowops sx-rowops--key">
                        <button type="button" className="sx-link" disabled={!r.cameraCodes.length} onClick={() => setViewArea(r)}><Video size={13} />查看摄像头</button>
                        <button type="button" className="sx-link" onClick={() => openBind(r)}><Link2 size={13} />绑定摄像头</button>
                        <button type="button" className="sx-link" onClick={() => setHistoryArea(r)}><History size={13} />报警历史</button>
                        <button type="button" className="sx-link" onClick={() => openEdit(r)}><Pencil size={13} />编辑</button>
                        <button type="button" className="sx-link is-danger" onClick={() => setDeleteArea(r)}><Trash2 size={13} />删除</button>
                      </div>
                    </td>
                  </tr>
                )
              })}
              {pageRows.length === 0 && <tr><td colSpan={9} className="sx-empty">未找到符合条件的重点区域</td></tr>}
            </tbody>
          </table>
        </div>
        <SxPager page={page} onChange={setPage} total={filtered.length} pageSize={PAGE_SIZE} />
      </div>

      {/* 新增 / 编辑弹窗 */}
      {formOpen && (
        <SxModal
          title={<span className="sx-feedmodal-title"><MapPin size={16} />{form.id ? '编辑重点区域' : '新增重点区域'}<em className="sx-modal__sub">名称 + 所属区域 + 区域打点 + 绑定摄像头</em></span>}
          width={900}
          onClose={() => setFormOpen(false)}
          footer={
            <div className="sx-modal__footrow">
              <span className="sx-modal__tipline">同一所属区域下点位名称不重复，保存后自动回写该区域摄像头数量</span>
              <div>
                <button type="button" className="sx-btn" onClick={() => setFormOpen(false)}>取消</button>
                <button type="button" className="sx-btn sx-btn--primary" onClick={submitForm}>提交</button>
              </div>
            </div>
          }
        >
          <div className="sx-kaform">
            <div className="sx-kaform__row">
              <label className="sx-field sx-field--req"><span>所属区域</span>
                <select value={form.areaLabel} onChange={(e) => { setForm((p) => ({ ...p, areaLabel: e.target.value, bound: [], coord: null })); setFormErr('') }}>
                  {AREA_OPTIONS.map((o) => <option key={o.label} value={o.label}>{o.label}</option>)}
                </select>
              </label>
              <label className="sx-field sx-field--req"><span>点位名称</span>
                <input value={form.name} maxLength={40} placeholder="如：危化品仓库（≤40字节）" onChange={(e) => { setForm((p) => ({ ...p, name: e.target.value })); setFormErr('') }} />
              </label>
              <label className="sx-field"><span>地址</span>
                <input value={form.address} maxLength={40} placeholder="请输入详细地址（选填，≤40字）" onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))} />
              </label>
            </div>

            <div className="sx-kaform__pinrow">
              <span className="sx-kaform__label"><b>*</b> 区域打点</span>
              <div className="sx-kaplan" onClick={onPlanClick} role="button" tabIndex={0} title="点击图面确定点位坐标">
                <div className="sx-kaplan__grid" />
                <span className="sx-kaplan__floor" />
                <span className="sx-kaplan__floor is-2" />
                <span className="sx-kaplan__floor is-3" />
                <span className="sx-kaplan__label">
                  <MapPin size={14} />
                  {formOption.label} 楼层平面图（点击图面确定点位坐标）
                </span>
                {form.coord && (
                  <span className="sx-kaplan__pin" style={{ left: `${(form.coord[0] / 200) * 100}%`, top: `${form.coord[1]}%` }}>
                    <i />
                    <em>{form.name || '重点区域点位'}</em>
                  </span>
                )}
              </div>
              <div className="sx-kaform__coord">
                {form.coord ? (
                  <>
                    <span>已选坐标：<b>X {form.coord[0]}，Y {form.coord[1]}</b></span>
                    <button type="button" className="sx-link" onClick={() => setForm((p) => ({ ...p, coord: null }))}>重新打点</button>
                  </>
                ) : (
                  <span className="is-empty">尚未打点，点击上方平面图确定点位坐标</span>
                )}
              </div>
            </div>

            <div className="sx-kaform__camhead">
              <span>绑定摄像头</span>
              <em>已选 {form.bound.length} 路 · 保存后自动回写该区域摄像头数量</em>
            </div>
            <div className="sx-kacams">
              <div className="sx-kacams__head">
                <span style={{ width: 36 }} />
                <span style={{ flex: 1 }}>设备名称</span>
                <span style={{ width: 160 }}>设备型号</span>
                <span style={{ width: 80 }}>状态</span>
              </div>
              {candidateCameras.map((d) => {
                const on = form.bound.includes(d.code)
                return (
                  <button
                    type="button"
                    key={d.code}
                    className={`sx-kacams__row${on ? ' is-on' : ''}`}
                    onClick={() => setForm((p) => ({ ...p, bound: on ? p.bound.filter((c) => c !== d.code) : [...p.bound, d.code] }))}
                  >
                    <span className="sx-check">{on && <Check size={12} />}</span>
                    <span className="sx-kacams__name">{d.name}<em>{d.type}</em></span>
                    <span className="sx-kacams__model">{d.model}</span>
                    <span className="sx-kacams__status"><StatusTag status={d.status} /></span>
                  </button>
                )
              })}
              {candidateCameras.length === 0 && <div className="sx-empty">当前所属区域暂无可用摄像头</div>}
            </div>
            {formErr && <div className="sx-formerr">{formErr}</div>}
          </div>
        </SxModal>
      )}

      {/* 绑定摄像头弹窗 */}
      {bindArea && (
        <SxModal
          title={<span className="sx-feedmodal-title"><Link2 size={16} />绑定摄像头 · {bindArea.name}<em className="sx-modal__sub">{bindArea.area} · 当前已选 {bindCodes.length} 路</em></span>}
          width={800}
          onClose={() => setBindArea(null)}
          footer={
            <div className="sx-modal__footrow">
              <span className="sx-modal__tipline">摄像头数量 = 当前绑定关系数；解绑后视频监控“重点区域”筛选即时失效</span>
              <div>
                <button type="button" className="sx-btn" onClick={() => setBindArea(null)}>取消</button>
                <button type="button" className="sx-btn sx-btn--primary" onClick={saveBind}>保存绑定</button>
              </div>
            </div>
          }
        >
          <div className="sx-bindcurrent">
            <div className="sx-bindcurrent__hd"><span>当前已绑定（{bindCodes.length}）</span><em>可点击解绑，或从下方勾选新增绑定</em></div>
            <div className="sx-bindcurrent__list">
              {bindCodes.map((code) => {
                const d = DEVICES.find((x) => x.code === code)
                if (!d) return null
                return (
                  <span className="sx-bindchip" key={code}>
                    <StatusTag status={d.status} />
                    {d.name}
                    <button type="button" onClick={() => setBindCodes((p) => p.filter((c) => c !== code))} aria-label="解绑"><X size={12} /></button>
                  </span>
                )
              })}
              {bindCodes.length === 0 && <span className="sx-muted">暂未绑定摄像头</span>}
            </div>
          </div>
          <div className="sx-kaform__camhead"><span>可选摄像头</span><em>同楼栋/楼层摄像头，或已绑定设备</em></div>
          <div className="sx-kacams">
            <div className="sx-kacams__head">
              <span style={{ width: 36 }} />
              <span style={{ flex: 1 }}>设备名称</span>
              <span style={{ width: 160 }}>设备型号</span>
              <span style={{ width: 80 }}>状态</span>
            </div>
            {bindCandidates.map((d) => {
              const on = bindCodes.includes(d.code)
              return (
                <button
                  type="button"
                  key={d.code}
                  className={`sx-kacams__row${on ? ' is-on' : ''}`}
                  onClick={() => setBindCodes((p) => (on ? p.filter((c) => c !== d.code) : [...p, d.code]))}
                >
                  <span className="sx-check">{on && <Check size={12} />}</span>
                  <span className="sx-kacams__name">{d.name}<em>{d.type}</em></span>
                  <span className="sx-kacams__model">{d.model}</span>
                  <span className="sx-kacams__status"><StatusTag status={d.status} /></span>
                </button>
              )
            })}
          </div>
        </SxModal>
      )}

      {/* 查看摄像头列表弹窗 */}
      {viewArea && (
        <SxModal
          title={<span className="sx-feedmodal-title"><Video size={16} />查看摄像头 · {viewArea.name}<em className="sx-modal__sub">{viewArea.area} · {viewArea.cameraCodes.length} 路</em></span>}
          width={820}
          onClose={() => setViewArea(null)}
        >
          <div className="sx-viewcams">
            {camerasOf(viewArea.cameraCodes).map((d) => (
              <div className="sx-viewcam" key={d.code}>
                <div className="sx-viewcam__thumb">
                  <FeedPlayer device={{ name: d.name, scene: d.scene, status: d.status, code: d.code }} mode="mini" />
                </div>
                <div className="sx-viewcam__info">
                  <b>{d.name}</b>
                  <em>{d.type} · {d.model} · {d.code}</em>
                  <span><StatusTag status={d.status} />{d.ptz ? '支持云台' : '固定视角'}</span>
                </div>
                <button type="button" className="sx-btn sx-btn--primary" onClick={() => setMonitor(d)}><Video size={14} />查看监控</button>
              </div>
            ))}
            {viewArea.cameraCodes.length === 0 && <div className="sx-empty">该点位暂未绑定摄像头，请先绑定</div>}
          </div>
        </SxModal>
      )}

      {/* 报警历史弹窗 */}
      {historyArea && (
        <SxModal
          title={<span className="sx-feedmodal-title"><Bell size={16} />报警历史 · {historyArea.name}<em className="sx-modal__sub">{historyArea.area} · 共 {historyAlarms.length} 条（按时间倒序）</em></span>}
          width={880}
          onClose={() => setHistoryArea(null)}
        >
          <div className="sx-alarmhistory">
            <div className="sx-alarmhistory__head">
              <span>告警时间</span>
              <span>告警类型</span>
              <span>级别</span>
              <span>状态</span>
              <span>告警设备</span>
              <span>告警内容</span>
            </div>
            {historyAlarms.map((a) => (
              <button type="button" className="sx-alarmhistory__row" key={a.code} onClick={() => setActiveAlarm(a)}>
                <time>{a.time}</time>
                <span>{a.type}</span>
                <span className={`sx-level ${alarmLevelClass(a.level)}`}>{a.level}</span>
                <span className={`sx-alarmstate ${alarmStatusClass(a.status)}`}>{a.status}</span>
                <span>{a.deviceName}</span>
                <span className="sx-ellipsis" title={a.info}>{a.info}</span>
              </button>
            ))}
            {historyAlarms.length === 0 && (
              <div className="sx-empty">该点位近 7 日暂无关联报警记录<div className="sx-muted" style={{ marginTop: 6 }}>统计口径：点位当前绑定摄像头在近 7 日产生的安防告警</div></div>
            )}
          </div>
          <div className="sx-alarmhistory__foot">报警次数 = 点位绑定摄像头在统计区间（近 7 日）内的告警数；点击行查看告警详情与抓拍</div>
        </SxModal>
      )}

      {activeAlarm && <AlarmDetailDrawer alarm={activeAlarm} onClose={() => setActiveAlarm(null)} />}

      {/* 查看监控弹窗（含云台） */}
      {monitor && (
        <SxModal
          title={<span className="sx-feedmodal-title"><Video size={16} />查看监控 · {monitor.name}<StatusTag status={monitor.status} /></span>}
          width={880}
          onClose={() => setMonitor(null)}
        >
          <div className="sx-livewrap">
            <FeedPlayer device={{ name: monitor.name, scene: monitor.scene, status: monitor.status, code: monitor.code }} mode="large" />
            <div className="sx-livewrap__meta">
              <span><StatusTag status={monitor.status} />{monitor.buildingName} {monitor.floorLabel} · {monitor.area}</span>
              <span>设备编码：{monitor.code}</span>
              <span>设备型号：{monitor.model} · {monitor.type}</span>
              <span>所属重点区域：{viewArea?.name || '—'}</span>
            </div>
            {monitor.ptz ? <PtzPanel onAction={(msg) => notify(msg)} /> : <div className="sx-ptz-disabled">该设备为固定视角，不支持云台控制</div>}
            <div className="sx-livewrap__foot">
              <button type="button" className="sx-btn" onClick={() => setMonitor(null)}>关闭</button>
            </div>
          </div>
        </SxModal>
      )}

      {/* 删除确认 */}
      {deleteArea && (
        <SxModal title={<span className="sx-feedmodal-title"><Trash2 size={16} />删除确认</span>} width={480} onClose={() => setDeleteArea(null)}>
          <div className="sx-confirm">
            <p>确定删除重点区域「<b>{deleteArea.name}</b>」吗？</p>
            <div className="sx-confirm__warn">
              删除后将解除 <b>{deleteArea.cameraCodes.length}</b> 路摄像头绑定，摄像头设备与历史告警记录保留，操作不可恢复。
            </div>
            <div className="sx-confirm__btns">
              <button type="button" className="sx-btn" onClick={() => setDeleteArea(null)}>取消</button>
              <button type="button" className="sx-btn sx-btn--danger" onClick={confirmDelete}>确定删除</button>
            </div>
          </div>
        </SxModal>
      )}

      {toast && <div className="sx-toast">{toast}</div>}
    </div>
  )
}
