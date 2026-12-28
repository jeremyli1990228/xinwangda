import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Camera,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Search,
  Upload,
  User,
  X
} from 'lucide-react'
import {
  FEED_IMAGES,
  PERSONS,
  TODAY,
  VEHICLES,
  getPersonTrack,
  getVehicleTrack,
  type Person,
  type TrackNode,
  type Vehicle
} from './securityData'
import { CaptureFrame, SxModal, SxSectionTitle } from './securityUi'

type Kind = 'person' | 'vehicle'
type TimeQuery = { date: string; allDay: boolean; start: string; end: string }

const personModes = [
  { key: 'emp', label: '按员工' },
  { key: 'visitor', label: '按访客' },
  { key: 'black', label: '按黑名单' },
  { key: 'photo', label: '按图像' }
] as const
const vehicleModes = [
  { key: 'vemp', label: '按员工' },
  { key: 'vvisitor', label: '按访客' },
  { key: 'plate', label: '按车牌' }
] as const
type PersonMode = (typeof personModes)[number]['key']
type VehicleMode = (typeof vehicleModes)[number]['key']

export default function SecurityTrajectoryPage() {
  const [kind, setKind] = useState<Kind>('person')
  const [step, setStep] = useState<1 | 2 | 3>(1)
  // 步骤一：选择时间
  const [date, setDate] = useState(TODAY)
  const [timeMode, setTimeMode] = useState<'all' | 'range'>('range')
  const [start, setStart] = useState('09:00')
  const [end, setEnd] = useState('12:00')
  const [timeErr, setTimeErr] = useState('')
  const [timeQuery, setTimeQuery] = useState<TimeQuery>({ date: TODAY, allDay: false, start: '09:00', end: '12:00' })
  // 步骤二：搜索对象
  const [personMode, setPersonMode] = useState<PersonMode>('emp')
  const [vehicleMode, setVehicleMode] = useState<VehicleMode>('vemp')
  const [form, setForm] = useState({ no: '', name: '', empType: '全部', post: '', dept: '', idNo: '', phone: '', plate: '' })
  const [, setSearched] = useState(true)
  const [selectedPerson, setSelectedPerson] = useState<string>('')
  const [selectedVehicle, setSelectedVehicle] = useState<string>('')
  const [photoErr, setPhotoErr] = useState('')
  const [photoName, setPhotoName] = useState('')
  const [photoMatched, setPhotoMatched] = useState(false)
  // 步骤三：轨迹
  const [activeNode, setActiveNode] = useState<{ node: TrackNode; index: number; objectName: string } | null>(null)
  const [replayIdx, setReplayIdx] = useState<number | null>(null)
  const replayTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => window.clearInterval(replayTimer.current)
  }, [])
  useEffect(() => {
    setPhotoErr('')
    setPhotoName('')
    setPhotoMatched(false)
  }, [personMode])

  const resetForm = () => setForm({ no: '', name: '', empType: '全部', post: '', dept: '', idNo: '', phone: '', plate: '' })

  const personResults = useMemo(() => {
    if (personMode === 'photo') return photoMatched ? PERSONS.filter((p) => p.kind === '员工').slice(0, 3) : []
    const f = form
    return PERSONS.filter((p) => {
      if (personMode === 'emp' && p.kind !== '员工') return false
      if (personMode === 'visitor' && p.kind !== '访客') return false
      if (personMode === 'black' && p.kind !== '黑名单') return false
      if (f.no.trim() && !p.empNo.toLowerCase().includes(f.no.trim().toLowerCase())) return false
      if (f.name.trim() && !p.name.includes(f.name.trim())) return false
      if (personMode === 'emp' && f.empType !== '全部' && p.empType !== f.empType) return false
      if (personMode === 'emp' && f.post.trim() && !p.post.includes(f.post.trim())) return false
      if (personMode === 'emp' && f.dept.trim() && !p.dept.includes(f.dept.trim())) return false
      if (personMode === 'visitor') {
        if (f.idNo.trim() && !(p.idNo || '').includes(f.idNo.trim())) return false
        if (f.phone.trim() && !p.phone.includes(f.phone.trim())) return false
      }
      return true
    })
  }, [personMode, form, photoMatched])

  const vehicleResults = useMemo(() => {
    const f = form
    return VEHICLES.filter((v) => {
      if (vehicleMode === 'vemp' && v.ownerType !== '员工') return false
      if (vehicleMode === 'vvisitor' && v.ownerType !== '访客') return false
      if (vehicleMode === 'plate') {
        if (f.plate.trim() && !v.plate.toLowerCase().includes(f.plate.trim().toLowerCase())) return false
        return true
      }
      if (f.no.trim() && !v.ownerNo.toLowerCase().includes(f.no.trim().toLowerCase())) return false
      if (f.name.trim() && !v.ownerName.includes(f.name.trim())) return false
      if (f.empType !== '全部' && v.empType !== f.empType) return false
      if (f.dept.trim() && !v.dept.includes(f.dept.trim())) return false
      return true
    })
  }, [vehicleMode, form])

  const activePerson: Person | undefined = PERSONS.find((p) => p.id === selectedPerson)
  const activeVehicle: Vehicle | undefined = VEHICLES.find((v) => v.id === selectedVehicle)

  const trackNodes: TrackNode[] = useMemo(() => {
    if (step !== 3) return []
    if (kind === 'person' && activePerson) return getPersonTrack(activePerson.empNo, timeQuery.date, timeQuery.start, timeQuery.end, timeQuery.allDay)
    if (kind === 'vehicle' && activeVehicle) return getVehicleTrack(activeVehicle.plate, timeQuery.date, timeQuery.start, timeQuery.end, timeQuery.allDay)
    return []
  }, [step, kind, activePerson, activeVehicle, timeQuery])

  useEffect(() => {
    setReplayIdx(null)
    window.clearInterval(replayTimer.current)
  }, [step, kind, selectedPerson, selectedVehicle, timeQuery])

  // —— 步骤一：校验并下一步 ——
  const step1Next = () => {
    if (!date) {
      setTimeErr('请选择日期')
      return
    }
    if (date > TODAY) {
      setTimeErr('日期不能晚于当前日期')
      return
    }
    if (timeMode === 'range') {
      if (!start || !end) {
        setTimeErr('请选择开始时间与结束时间')
        return
      }
      if (start >= end) {
        setTimeErr('开始时间必须早于结束时间')
        return
      }
      if (date === TODAY && end > '23:59') {
        setTimeErr('结束时间须早于当前时间')
        return
      }
    }
    setTimeErr('')
    setTimeQuery({ date, allDay: timeMode === 'all', start, end })
    setSelectedPerson('')
    setSelectedVehicle('')
    setStep(2)
  }

  const switchKind = (k: Kind) => {
    if (k === kind) return
    setKind(k)
    setSelectedPerson('')
    setSelectedVehicle('')
    setReplayIdx(null)
    if (step === 3) setStep(2)
  }

  // —— 步骤二：检索 ——
  const doSearch = () => {
    setSearched(true)
    if (personMode === 'photo' && !photoMatched) return
  }
  const onPhoto = (file?: File) => {
    if (!file) return
    const ok = /\.(png|jpe?g)$/i.test(file.name) || ['image/png', 'image/jpeg'].includes(file.type)
    if (!ok) {
      setPhotoErr('仅支持 png / jpg 格式图片，请重新选择')
      setPhotoMatched(false)
      setPhotoName(file.name)
      return
    }
    setPhotoErr('')
    setPhotoName(file.name)
    setPhotoMatched(true)
    setSearched(true)
    setSelectedPerson('')
  }

  const goStep3 = () => {
    if (kind === 'person' && !selectedPerson) return
    if (kind === 'vehicle' && !selectedVehicle) return
    setStep(3)
  }

  const startReplay = () => {
    if (!trackNodes.length) return
    if (replayIdx !== null) {
      window.clearInterval(replayTimer.current)
      setReplayIdx(null)
      return
    }
    setReplayIdx(0)
    replayTimer.current = window.setInterval(() => {
      setReplayIdx((i) => {
        if (i === null) return 0
        if (i >= trackNodes.length - 1) {
          window.clearInterval(replayTimer.current)
          return i
        }
        return i + 1
      })
    }, 1400)
  }

  const timeRangeText = timeQuery.allDay ? '全天' : `${timeQuery.start}—${timeQuery.end}`
  const objectName = kind === 'person' ? activePerson?.name || '' : activeVehicle?.plate || ''

  return (
    <div className="sx-page sx-traj">
      <div className="sx-card sx-traj__head">
        <div className="sx-traj__kindtabs">
          <button type="button" className={kind === 'person' ? 'is-active' : ''} onClick={() => switchKind('person')}><User size={15} />人员轨迹</button>
          <button type="button" className={kind === 'vehicle' ? 'is-active' : ''} onClick={() => switchKind('vehicle')}><Car size={15} />车辆轨迹</button>
        </div>
        <div className="sx-stepbar">
          {[
            { n: 1, title: '选择时间', desc: '日期 + 全天或指定时段' },
            { n: 2, title: kind === 'person' ? '搜索人员' : '搜索车辆', desc: kind === 'person' ? '员工 / 访客 / 黑名单 / 图像' : '车主 / 访客 / 车牌' },
            { n: 3, title: '查看轨迹', desc: '地图轨迹 + 时间轴 + 抓拍' }
          ].map((s, i) => {
            const state = step === s.n ? 'is-current' : step > s.n ? 'is-done' : ''
            return (
              <div key={s.n} className={`sx-step ${state}`}>
                <button type="button" className="sx-step__dot" disabled={s.n >= step} onClick={() => s.n < step && setStep(s.n as 1 | 2 | 3)}>
                  {step > s.n ? <Check size={13} /> : s.n}
                </button>
                <div>
                  <b>步骤{['一', '二', '三'][i]} · {s.title}</b>
                  <em>{s.desc}</em>
                </div>
                {i < 2 && <span className="sx-step__line" />}
              </div>
            )
          })}
        </div>
      </div>

      {step === 1 && (
        <div className="sx-card sx-traj__card">
          <SxSectionTitle extra="需规三步顺序：选时间 → 选对象 → 看轨迹">步骤一 · 选择时间</SxSectionTitle>
          <div className="sx-traj__timeform">
            <label className="sx-field sx-field--inline">
              <span><b>*</b> 日期</span>
              <input type="date" value={date} max={TODAY} onChange={(e) => { setDate(e.target.value); setTimeErr('') }} />
            </label>
            <div className="sx-traj__timemode">
              <span className="sx-traj__label">时间范围</span>
              <button type="button" className={timeMode === 'all' ? 'is-active' : ''} onClick={() => { setTimeMode('all'); setTimeErr('') }}>全天</button>
              <button type="button" className={timeMode === 'range' ? 'is-active' : ''} onClick={() => { setTimeMode('range'); setTimeErr('') }}>指定时段</button>
              {timeMode === 'range' && (
                <span className="sx-traj__timerange">
                  <input type="time" value={start} onChange={(e) => { setStart(e.target.value); setTimeErr('') }} />
                  <em>—</em>
                  <input type="time" value={end} onChange={(e) => { setEnd(e.target.value); setTimeErr('') }} />
                </span>
              )}
            </div>
            <div className="sx-traj__timehint">日期 &lt; 当前日期；开始时间 &lt; 结束时间 &lt; 当前时间；切换人员/车辆保留已选时间</div>
            {timeErr && <div className="sx-formerr">{timeErr}</div>}
            <div className="sx-traj__timeactions">
              <button type="button" className="sx-btn sx-btn--primary sx-btn--wide" onClick={step1Next}>
                下一步：搜索{kind === 'person' ? '人员' : '车辆'} <ChevronRight size={15} />
              </button>
            </div>
          </div>
          <div className="sx-traj__timecards">
            <div><Clock size={16} /><b>时间口径</b><span>按通行记录时间筛选，数据来自大华人脸 / 门禁 / 刷卡 / 道闸 / 车牌识别</span></div>
            <div><MapPin size={16} /><b>合并规则</b><span>同一对象同一设备 5 分钟内多条记录合并为 1 条，保留最早时间与抓拍图</span></div>
            <div><Eye size={16} /><b>来源标识</b><span>每条轨迹标明来源设备与识别方式（人脸 / 门禁 / 刷卡 / 道闸 / 车牌识别）</span></div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="sx-card sx-traj__card">
          <SxSectionTitle extra={`${timeQuery.date} · ${timeRangeText}`}>步骤二 · 搜索{kind === 'person' ? '人员' : '车辆'}</SxSectionTitle>
          <div className="sx-traj__modetabs">
            {(kind === 'person' ? personModes : vehicleModes).map((m) => {
              const key = m.key as string
              const active = kind === 'person' ? personMode === key : vehicleMode === key
              return (
                <button
                  type="button"
                  key={m.key}
                  className={active ? 'is-active' : ''}
                  onClick={() => {
                    if (kind === 'person') setPersonMode(m.key as PersonMode)
                    else setVehicleMode(m.key as VehicleMode)
                    resetForm()
                    setSearched(true)
                    setPhotoErr('')
                    setSelectedPerson('')
                    setSelectedVehicle('')
                  }}
                >
                  {m.label}
                </button>
              )
            })}
          </div>

          {kind === 'person' && personMode === 'photo' ? (
            <div className="sx-photoupload">
              <label className={`sx-uploadbox${photoMatched ? ' is-ok' : ''}`}>
                <input type="file" accept="image/png,image/jpeg" onChange={(e) => onPhoto(e.target.files?.[0])} />
                <Upload size={22} />
                <b>{photoName ? photoName : '点击或拖拽上传人员照片'}</b>
                <em>{photoMatched ? '已上传 · 仅支持 png / jpg，正在以图搜人' : '仅支持 png / jpg 格式，用于人脸比对检索'}</em>
              </label>
              {photoErr && <div className="sx-formerr">{photoErr}</div>}
              {photoMatched && <div className="sx-uploadhint"><Check size={14} />已通过人脸系统比对，找到 3 名相似人员（按相似度排序）</div>}
              <button type="button" className="sx-btn" onClick={() => { setPhotoMatched(false); setPhotoName(''); setSelectedPerson('') }}><RotateCcw size={14} />重新选择照片</button>
            </div>
          ) : (
            <div className="sx-traj__searchform">
              {kind === 'person' && personMode === 'emp' && (
                <>
                  <label className="sx-field sx-field--inline"><span>工号</span><input value={form.no} maxLength={20} placeholder="请输入" onChange={(e) => setForm((p) => ({ ...p, no: e.target.value }))} /></label>
                  <label className="sx-field sx-field--inline"><span>姓名</span><input value={form.name} maxLength={20} placeholder="请输入" onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} /></label>
                  <label className="sx-field sx-field--inline"><span>员工类别</span>
                    <select value={form.empType} onChange={(e) => setForm((p) => ({ ...p, empType: e.target.value }))}>
                      <option value="全部">全部</option><option value="正式">正式</option><option value="派遣">派遣</option>
                    </select>
                  </label>
                  <label className="sx-field sx-field--inline"><span>岗位</span><input value={form.post} placeholder="请输入" onChange={(e) => setForm((p) => ({ ...p, post: e.target.value }))} /></label>
                  <label className="sx-field sx-field--inline"><span>部门</span><input value={form.dept} placeholder="请输入" onChange={(e) => setForm((p) => ({ ...p, dept: e.target.value }))} /></label>
                </>
              )}
              {kind === 'person' && personMode === 'visitor' && (
                <>
                  <label className="sx-field sx-field--inline"><span>姓名</span><input value={form.name} placeholder="请输入" onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} /></label>
                  <label className="sx-field sx-field--inline"><span>身份证号</span><input value={form.idNo} placeholder="请输入" onChange={(e) => setForm((p) => ({ ...p, idNo: e.target.value }))} /></label>
                  <label className="sx-field sx-field--inline"><span>手机号</span><input value={form.phone} placeholder="请输入" onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} /></label>
                </>
              )}
              {kind === 'person' && personMode === 'black' && (
                <label className="sx-field sx-field--inline"><span>黑名单姓名</span><input value={form.name} placeholder="请输入黑名单人员姓名" onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} /></label>
              )}
              {kind === 'vehicle' && vehicleMode === 'plate' && (
                <label className="sx-field sx-field--inline"><span>车牌号</span><input value={form.plate} maxLength={20} placeholder="如 粤B·D8F219" onChange={(e) => setForm((p) => ({ ...p, plate: e.target.value }))} /></label>
              )}
              {kind === 'vehicle' && vehicleMode !== 'plate' && (
                <>
                  <label className="sx-field sx-field--inline"><span>车主工号</span><input value={form.no} maxLength={20} placeholder="请输入" onChange={(e) => setForm((p) => ({ ...p, no: e.target.value }))} /></label>
                  <label className="sx-field sx-field--inline"><span>车主姓名</span><input value={form.name} maxLength={20} placeholder="请输入" onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} /></label>
                  <label className="sx-field sx-field--inline"><span>员工类别</span>
                    <select value={form.empType} onChange={(e) => setForm((p) => ({ ...p, empType: e.target.value }))}>
                      <option value="全部">全部</option><option value="正式">正式</option><option value="派遣">派遣</option><option value="访客">访客</option>
                    </select>
                  </label>
                  <label className="sx-field sx-field--inline"><span>岗位/部门</span><input value={form.dept} placeholder="请输入部门" onChange={(e) => setForm((p) => ({ ...p, dept: e.target.value }))} /></label>
                </>
              )}
              <div className="sx-traj__searchbtns">
                <button type="button" className="sx-btn" onClick={() => { resetForm(); setSelectedPerson(''); setSelectedVehicle('') }}><RotateCcw size={14} />重置</button>
                <button type="button" className="sx-btn sx-btn--primary" onClick={doSearch}><Search size={14} />查询</button>
              </div>
            </div>
          )}

          <div className="sx-traj__resulthead">
            <b>{kind === 'person' ? '人员列表' : '车辆列表'}</b>
            <span>单选一个对象后进入下一步；共 {kind === 'person' ? personResults.length : vehicleResults.length} 条</span>
          </div>

          {kind === 'person' ? (
            <div className="sx-tablewrap">
              <table className="sx-table sx-table--traj">
                <thead>
                  <tr>
                    <th style={{ width: 54 }}>选择</th>
                    <th style={{ width: 62 }}>照片</th>
                    <th style={{ width: 120 }}>工号</th>
                    <th style={{ width: 90 }}>姓名</th>
                    <th style={{ width: 120 }}>部门</th>
                    <th style={{ width: 110 }}>岗位</th>
                    <th style={{ width: 88 }}>员工类别</th>
                    <th style={{ width: 88 }}>员工状态</th>
                    <th style={{ width: 96 }}>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {personResults.map((p) => (
                    <tr key={p.id} className={selectedPerson === p.id ? 'is-selected' : ''} onClick={() => setSelectedPerson(p.id)}>
                      <td className="is-center">
                        <input type="radio" name="sx-person" checked={selectedPerson === p.id} onChange={() => setSelectedPerson(p.id)} />
                      </td>
                      <td className="is-center"><span className={`sx-avatar sx-avatar--${p.kind === '黑名单' ? 'red' : p.kind === '访客' ? 'amber' : 'blue'}`}>{p.name.slice(0, 1)}</span></td>
                      <td><span className="sx-code">{p.empNo}</span></td>
                      <td><b>{p.name}</b>{p.kind === '黑名单' && <span className="sx-minitag is-red">黑名单</span>}{p.kind === '访客' && <span className="sx-minitag">访客</span>}</td>
                      <td>{p.dept}</td>
                      <td>{p.post}</td>
                      <td className="is-center">{p.empType}{p.kind === '员工' && personMode === 'photo' && <span className="sx-match">相似度 96.8%</span>}</td>
                      <td className="is-center"><span className={`sx-empstate is-${p.status === '在职' ? 'ok' : p.status === '预警' ? 'warn' : 'off'}`}>{p.status}</span></td>
                      <td className="is-center"><button type="button" className="sx-link" onClick={(e) => { e.stopPropagation(); setSelectedPerson(p.id); setStep(3) }}>查看轨迹</button></td>
                    </tr>
                  ))}
                  {personResults.length === 0 && <tr><td colSpan={9} className="sx-empty">{personMode === 'photo' && !photoMatched ? '请先上传 png / jpg 人员照片后进行检索' : '未查询到符合条件的人员，请调整检索条件'}</td></tr>}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="sx-tablewrap">
              <table className="sx-table sx-table--traj">
                <thead>
                  <tr>
                    <th style={{ width: 54 }}>选择</th>
                    <th style={{ width: 130 }}>车牌号</th>
                    <th style={{ width: 100 }}>车主</th>
                    <th style={{ width: 96 }}>车主类型</th>
                    <th style={{ width: 120 }}>车主工号</th>
                    <th style={{ width: 120 }}>所在部门</th>
                    <th style={{ width: 96 }}>员工类别</th>
                    <th style={{ width: 96 }}>车辆类型</th>
                    <th style={{ width: 96 }}>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {vehicleResults.map((v) => (
                    <tr key={v.id} className={selectedVehicle === v.id ? 'is-selected' : ''} onClick={() => setSelectedVehicle(v.id)}>
                      <td className="is-center">
                        <input type="radio" name="sx-vehicle" checked={selectedVehicle === v.id} onChange={() => setSelectedVehicle(v.id)} />
                      </td>
                      <td><b>{v.plate}</b></td>
                      <td>{v.ownerName}</td>
                      <td className="is-center"><span className={`sx-minitag${v.kind === '黑名单车' ? ' is-red' : v.kind === '访客车' ? '' : ' is-blue'}`}>{v.ownerType}</span></td>
                      <td><span className="sx-code">{v.ownerNo}</span></td>
                      <td>{v.dept}</td>
                      <td className="is-center">{v.empType}</td>
                      <td className="is-center">{v.kind}</td>
                      <td className="is-center"><button type="button" className="sx-link" onClick={(e) => { e.stopPropagation(); setSelectedVehicle(v.id); setStep(3) }}>查看轨迹</button></td>
                    </tr>
                  ))}
                  {vehicleResults.length === 0 && <tr><td colSpan={9} className="sx-empty">未查询到符合条件的车辆，请调整检索条件</td></tr>}
                </tbody>
              </table>
            </div>
          )}

          <div className="sx-traj__stepbtns">
            <button type="button" className="sx-btn" onClick={() => setStep(1)}><ChevronLeft size={14} />上一步</button>
            <button
              type="button"
              className="sx-btn sx-btn--primary"
              disabled={kind === 'person' ? !selectedPerson : !selectedVehicle}
              onClick={goStep3}
            >
              下一步：查看轨迹 <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="sx-card sx-traj__card sx-traj__result">
          <div className="sx-traj__reshead">
            <div>
              <b>轨迹结果 · {kind === 'person' ? `${activePerson?.name}（${activePerson?.empNo}）` : `${activeVehicle?.plate}（${activeVehicle?.ownerName}）`}</b>
              <span>{timeQuery.date} {timeRangeText} · 共 {trackNodes.length} 条通行记录</span>
            </div>
            <div className="sx-traj__resbtns">
              <button type="button" className="sx-btn" onClick={startReplay} disabled={!trackNodes.length}>
                {replayIdx !== null ? <><Pause size={14} />停止回放</> : <><Play size={14} />轨迹回放</>}
              </button>
              <button type="button" className="sx-btn" onClick={() => setStep(2)}><ChevronLeft size={14} />返回修改对象</button>
              <button type="button" className="sx-btn sx-btn--text" onClick={() => setStep(1)}><Clock size={14} />修改时间</button>
            </div>
          </div>

          <div className="sx-traj__resgrid">
            <aside className="sx-traj__objinfo">
              {kind === 'person' && activePerson ? (
                <>
                  <div className="sx-traj__objhd">
                    <span className="sx-avatar sx-avatar--blue sx-avatar--lg">{activePerson.name.slice(0, 1)}</span>
                    <div>
                      <b>{activePerson.name}</b>
                      <em>{activePerson.empNo} · {activePerson.dept} · {activePerson.post}</em>
                    </div>
                  </div>
                  <div className="sx-traj__objkv">
                    <span>员工类别<em>{activePerson.empType}</em></span>
                    <span>员工状态<em>{activePerson.status}</em></span>
                    <span>手机号<em>{activePerson.phone}</em></span>
                    <span>人员来源<em>员工主数据（SAP / 用户中心）</em></span>
                  </div>
                </>
              ) : activeVehicle ? (
                <>
                  <div className="sx-traj__objhd">
                    <span className="sx-avatar sx-avatar--amber sx-avatar--lg"><Car size={18} /></span>
                    <div>
                      <b>{activeVehicle.plate}</b>
                      <em>{activeVehicle.ownerName} · {activeVehicle.ownerNo} · {activeVehicle.dept}</em>
                    </div>
                  </div>
                  <div className="sx-traj__objkv">
                    <span>车主类型<em>{activeVehicle.ownerType}</em></span>
                    <span>员工类别<em>{activeVehicle.empType}</em></span>
                    <span>车辆类型<em>{activeVehicle.kind}</em></span>
                    <span>数据来源<em>道闸 / 车牌识别 / 反向寻车</em></span>
                  </div>
                </>
              ) : null}
              <div className="sx-traj__timeline-title">轨迹明细 <em>{trackNodes.length} 条</em></div>
              <div className="sx-traj__nodes">
                {trackNodes.map((n, i) => (
                  <button
                    type="button"
                    key={i}
                    className={`sx-trajnode${replayIdx === i ? ' is-active' : ''}${activeNode?.index === i ? ' is-open' : ''}`}
                    onClick={() => setActiveNode({ node: n, index: i, objectName })}
                  >
                    <span className="sx-trajnode__no">{i + 1}</span>
                    <time>{n.time}</time>
                    <div>
                      <b>{n.point}</b>
                      <em><span className={`sx-src is-${n.source}`}>{n.source}</span>{n.device}</em>
                    </div>
                    <Camera size={13} />
                  </button>
                ))}
                {trackNodes.length === 0 && (
                  <div className="sx-traj__empty">
                    <MapPin size={26} />
                    <b>该时段未查询到通行记录</b>
                    <em>请调整日期或时间范围后重试，或切换查询对象</em>
                    <button type="button" className="sx-btn" onClick={() => setStep(1)}>修改时间</button>
                  </div>
                )}
              </div>
            </aside>

            <div className="sx-trailmap">
              {trackNodes.length > 0 ? (
                <>
                  <div className="sx-trailmap__canvas">
                    <img src={FEED_IMAGES.aerial} alt="园区地图" />
                    <span className="sx-trailmap__shade" />
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="sx-trailmap__svg">
                      <polyline points={trackNodes.map((n) => `${n.x},${n.y}`).join(' ')} fill="none" />
                      {trackNodes.slice(0, -1).map((n, i) => {
                        const next = trackNodes[i + 1]
                        const mx = (n.x + next.x) / 2
                        const my = (n.y + next.y) / 2
                        return <polyline key={i} points={`${n.x},${n.y} ${mx},${my} ${next.x},${next.y}`} fill="none" className="sx-trailmap__dash" />
                      })}
                    </svg>
                    {trackNodes.map((n, i) => (
                      <button
                        type="button"
                        key={i}
                        className={`sx-trailpin${replayIdx === i ? ' is-active' : ''}${replayIdx !== null && replayIdx < i ? ' is-dim' : ''}`}
                        style={{ left: `${n.x}%`, top: `${n.y}%` }}
                        onClick={() => setActiveNode({ node: n, index: i, objectName })}
                        title={`${n.time} ${n.point}`}
                      >
                        <span>{i + 1}</span>
                        <em>{n.time}</em>
                      </button>
                    ))}
                    <span className="sx-trailmap__legend">● 轨迹按时间顺序连线 · 点击节点查看抓拍图与来源设备</span>
                  </div>
                </>
              ) : (
                <div className="sx-trailmap__empty">
                  <MapPin size={30} />
                  <b>暂无轨迹可展示</b>
                  <em>{timeQuery.date} {timeRangeText} · 未检索到 {objectName} 的通行记录</em>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeNode && (
        <SxModal title={<span className="sx-feedmodal-title"><Camera size={16} />轨迹节点 · {activeNode.node.point}<em className="sx-modal__sub">{activeNode.node.time} · {activeNode.node.source}</em></span>} width={780} onClose={() => setActiveNode(null)}>
          <div className="sx-nodeview">
            <CaptureFrame scene={activeNode.node.scene} deviceName={activeNode.node.device} time={`${activeNode.node.date} ${activeNode.node.time}`} tag={`${activeNode.node.source} · 抓拍图`} className="sx-capture--large" />
            <div className="sx-kvgrid">
              <div className="sx-kv"><span>对象</span><b>{activeNode.objectName}</b></div>
              <div className="sx-kv"><span>通行时间</span><b>{activeNode.node.date} {activeNode.node.time}</b></div>
              <div className="sx-kv"><span>点位</span><b>{activeNode.node.point}</b></div>
              <div className="sx-kv"><span>来源设备</span><b>{activeNode.node.device}</b></div>
              <div className="sx-kv"><span>识别方式</span><b>{activeNode.node.method}</b></div>
              <div className="sx-kv"><span>来源类型</span><b><span className={`sx-src is-${activeNode.node.source}`}>{activeNode.node.source}</span></b></div>
            </div>
            <div className="sx-nodeview__foot">
              <button type="button" className="sx-btn" onClick={() => setActiveNode(null)}><X size={14} />关闭</button>
            </div>
          </div>
        </SxModal>
      )}
    </div>
  )
}
