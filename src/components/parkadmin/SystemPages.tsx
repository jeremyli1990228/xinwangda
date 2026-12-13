import { useState } from 'react'
import { ChevronDown, RotateCcw, Inbox } from 'lucide-react'
import { useUi } from '../../ui/UiProvider'
import { PkModal } from './CustomPages'

/* ========================================================= 1. 实时统计 */
const RANGES = ['今日', '本周', '本月', '本年']
const RANGE_META: Record<string, { title: string; active: string; compare: string }> = {
  今日: { title: '今日活跃人数分析', active: '今日活跃人数', compare: '同比昨日' },
  本周: { title: '本周活跃人数分析', active: '本周活跃人数', compare: '同比上周' },
  本月: { title: '本月活跃人数分析', active: '本月活跃人数', compare: '同比上月' },
  本年: { title: '今年活跃人数分析', active: '本年活跃人数', compare: '同比去年' }
}

const MONTH_ACTIVE = [6, 16, 3, 26, 28, 30, 31, 43, 14, 7, 2.5, 2.5]

const PIE_DATA = [
  { name: '应用', value: 33.79, color: '#5b7cf5' },
  { name: '智慧监管', value: 30.02, color: '#3fc8d0' },
  { name: '我的', value: 13.89, color: '#f2c94c' },
  { name: '首页', value: 11.84, color: '#7b61ff' },
  { name: '通知', value: 4.46, color: '#ff7a45' },
  { name: '本周菜谱', value: 2.1, color: '#a06bff' },
  { name: '就餐记录', value: 1.5, color: '#52c41a' },
  { name: '个人画像', value: 1.0, color: '#69c0ff' },
  { name: '厕所服务', value: 0.69, color: '#36cfc9' },
  { name: '访客管理', value: 0.4, color: '#b37feb' },
  { name: '班车服务', value: 0.2, color: '#73d13d' },
  { name: '会议服务', value: 0.11, color: '#ffa940' }
]

const DEPT_RANK = [
  { name: '数字化发展中心', v: 30 },
  { name: '总部职能', v: 15 },
  { name: '可持续发展中心', v: 2 },
  { name: '能源服务公司', v: 1 },
  { name: '电池事业二部', v: 1 },
  { name: '能源服务公司', v: 1 }
]

function LineChart() {
  const W = 1000
  const H = 300
  const padL = 40
  const padR = 16
  const padT = 12
  const padB = 28
  const max = 50
  const n = MONTH_ACTIVE.length
  const x = (i: number) => padL + (i / (n - 1)) * (W - padL - padR)
  const y = (v: number) => padT + (1 - v / max) * (H - padT - padB)
  const pts = MONTH_ACTIVE.map((v, i) => `${x(i)},${y(v)}`).join(' ')

  return (
    <div className="pk-line">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        {[0, 10, 20, 30, 40, 50].map((v) => (
          <g key={v}>
            <line x1={padL} x2={W - padR} y1={y(v)} y2={y(v)} stroke="#eef2f8" />
            <text x={padL - 8} y={y(v) + 4} textAnchor="end" className="pk-line__ylab">{v}</text>
          </g>
        ))}
        <polyline points={pts} fill="none" stroke="#5b8def" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        {MONTH_ACTIVE.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="2" fill="#5b8def" />)}
        {MONTH_ACTIVE.map((_, i) => (
          <text
            key={i}
            x={x(i)}
            y={H - 8}
            textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}
            className="pk-line__xlab"
          >
            2026-{String(i + 1).padStart(2, '0')}
          </text>
        ))}
      </svg>
    </div>
  )
}

function PieChart() {
  let acc = 0
  const stops: string[] = []
  const labels: { name: string; value: number; color: string; ang: number }[] = []
  PIE_DATA.forEach((p) => {
    const start = acc
    acc += p.value
    stops.push(`${p.color} ${start.toFixed(2)}% ${acc.toFixed(2)}%`)
    labels.push({ ...p, ang: (start + p.value / 2) * 3.6 })
  })
  const callouts = labels.slice(0, 6)
  const POS: Record<string, { left: string; top: string }> = {
    应用: { left: '95%', top: '52%' },
    智慧监管: { left: '56%', top: '98%' },
    我的: { left: '9%', top: '82%' },
    首页: { left: '3%', top: '34%' },
    通知: { left: '56%', top: '1%' },
    本周菜谱: { left: '24%', top: '1%' },
    厕所服务: { left: '24%', top: '1%' }
  }
  return (
    <div className="pk-pie">
      <div className="pk-pie__disc" style={{ background: `conic-gradient(${stops.join(',')})` }} />
      {callouts.map((l) => (
        <span
          key={l.name}
          className="pk-pie__label"
          style={{ left: POS[l.name]?.left, top: POS[l.name]?.top }}
        >
          {l.name}: {l.value.toFixed(2)}%
        </span>
      ))}
    </div>
  )
}

function VBar() {
  const max = 30
  return (
    <div className="pk-vbars">
      <div className="pk-vbars__axis">
        {[30, 25, 20, 15, 10, 5, 0].map((v) => <span key={v}>{v}</span>)}
      </div>
      <div className="pk-vbars__main">
        <div className="pk-vbars__grid">{[0, 1, 2, 3, 4, 5, 6].map((i) => <i key={i} />)}</div>
        <div className="pk-vbars__cols">
          {DEPT_RANK.map((d, i) => (
            <div key={d.name + i} className="pk-vbars__col">
              <b style={{ height: `${Math.max(1, (d.v / max) * 100)}%` }} title={String(d.v)} />
              <span>{d.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function RealTimePage() {
  const { notify } = useUi()
  const [range, setRange] = useState('本年')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const meta = RANGE_META[range]

  return (
    <>
      <div className="pk-card pk-realbar">
        <div className="pk-dashhead__tabs">
          {RANGES.map((r) => (
            <button key={r} className={range === r ? 'is-active' : ''} onClick={() => { setRange(r); notify(`已切换：${r}`) }}>{r}</button>
          ))}
        </div>
        <div className="pk-dashhead__range">
          <input type="date" value={start} placeholder="开始日期" onChange={(e) => setStart(e.target.value)} />
          <em>→</em>
          <input type="date" value={end} placeholder="结束日期" onChange={(e) => setEnd(e.target.value)} />
          <button className="pk-range-reset" onClick={() => { setStart(''); setEnd(''); notify('已重置') }}><RotateCcw size={13} /></button>
        </div>
      </div>

      <section className="pk-card">
        <h4 className="pk-charttitle"><i />{meta.title}</h4>
        <div className="pk-realtime">
          <div className="pk-kpipanel">
            <div className="pk-kpipanel__block">
              <span>{meta.active}</span>
              <p><b>208</b><em>人</em></p>
            </div>
            <div className="pk-kpipanel__cmp">
              <span>{meta.compare}</span>
              <p><i>▲</i><b>20700.00</b><em>%</em></p>
            </div>
            <div className="pk-kpipanel__block">
              <span>总人数</span>
              <p><b>8992</b><em>人</em></p>
            </div>
            <div className="pk-kpipanel__block">
              <span>本年活跃人数占比</span>
              <p><b>2.31</b><em>%</em></p>
            </div>
          </div>
          <div className="pk-realtime__chart">
            <h5>活跃人数</h5>
            <LineChart />
          </div>
        </div>
      </section>

      <div className="pk-analysis pk-analysis--even">
        <section className="pk-card">
          <h4 className="pk-charttitle"><i />今年用户访问应用比例</h4>
          <PieChart />
          <div className="pk-pielegend">
            {PIE_DATA.map((p) => (
              <span key={p.name}><i style={{ background: p.color }} />{p.name}</span>
            ))}
          </div>
        </section>
        <section className="pk-card">
          <h4 className="pk-charttitle"><i />今年活跃人数部门排名</h4>
          <VBar />
        </section>
      </div>
    </>
  )
}

/* ========================================================= 2/3. 系统字典 / 业务字典 */
const DICT_SYS = [
  ['sex', '性别', '0', '1'],
  ['park_area_property', '园区区域空间性质', '0', '1'],
  ['sunwoda.planLevel', '预案等级', '0', '1'],
  ['gys', '供应商', '1', '1'],
  ['alarm_value', '告警类别变量', '0', '1'],
  ['sms_send_status', '短信发送状态', '0', '1'],
  ['app_type', '应用所属分类', '0', '1'],
  ['carrier_type', '应用载体', '0', '1'],
  ['code1', '人员code', '0', '1'],
  ['arrange_type', '应用部署类型', '0', '1']
]

const DICT_BIZ = [
  ['dictOverall', 'LoRa', '0', '-1'],
  ['dictOverall', '卫星', '0', '-1'],
  ['dictOverall', '以太网', '0', '-1'],
  ['dictProject', '照明综合监管平台', '0', '-1'],
  ['dictOverall', 'GSM/GPRS', '0', '-1'],
  ['dictOverall', 'WiFi', '0', '-1'],
  ['dictOverall', 'LPWAN', '0', '-1'],
  ['dictOverall', '其他', '0', '-1'],
  ['sunwoda.vehicle.classify', '车辆分类', '0', '-1']
]

type DictScreen = null | { mode: 'add' | 'edit' | 'view' | 'sub'; row?: string[] }

export function DictPage({ kind }: { kind: 'sys' | 'biz' }) {
  const { notify } = useUi()
  const isSys = kind === 'sys'
  const [rows, setRows] = useState<string[][]>(() => (isSys ? DICT_SYS : DICT_BIZ).map((r) => r.slice()))
  const [kw, setKw] = useState<Record<string, string>>({})
  const [collapsed, setCollapsed] = useState(false)
  const [checked, setChecked] = useState<string[]>([])
  const [screen, setScreen] = useState<DictScreen>(null)
  const [form, setForm] = useState<Record<string, string>>({})
  const [del, setDel] = useState(false)

  const filtered = rows.filter((r) => {
    if (kw['字典编号'] && !r[0].includes(kw['字典编号'])) return false
    if (kw['字典名称'] && !r[1].includes(kw['字典名称'])) return false
    return true
  })

  if (screen) {
    const view = screen.mode === 'view'
    const sub = screen.mode === 'sub'
    const set = (k: string, v: string) => setForm({ ...form, [k]: v })
    if (sub) {
      return (
        <div className="pk-subpage">
          <div className="pk-subpage__head">
            <nav className="pk-crumb pk-crumb--inline"><em>{isSys ? '系统字典' : '业务字典'}</em><span>/</span><em>字典详细列表</em></nav>
            <button className="pk-btn" onClick={() => setScreen(null)}>返 回</button>
          </div>
          <section className="pk-card">
            <div className="pk-sechead">
              <h4><i />字典详细列表</h4>
              <button className="pk-btn pk-btn--primary" onClick={() => { setForm({}); setScreen({ mode: 'add' }) }}>新增下级</button>
            </div>
            <table className="pk-table">
              <thead>
                <tr>
                  <th style={{ width: 64 }}>序号</th>
                  <th>字典编号</th>
                  <th>字典名称</th>
                  <th style={{ width: 110 }}>是否封存</th>
                  <th style={{ width: 90 }}>排序</th>
                  <th style={{ width: 220 }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {[['sex_1', '男', '0', '1'], ['sex_2', '女', '0', '2']].map((r, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    {r.map((v, ci) => <td key={ci}>{v}</td>)}
                    <td className="pk-ops">
                      <a onClick={() => notify('修改')}>修改</a>
                      <a onClick={() => notify('删除成功')}>删除</a>
                      <a onClick={() => notify('查看')}>查看</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      )
    }
    return (
      <div className="pk-subpage">
        <div className="pk-subpage__head">
          <nav className="pk-crumb pk-crumb--inline">
            <em>{isSys ? '系统字典' : '业务字典'}</em><span>/</span>
            <em>{screen.mode === 'add' ? '新增' : screen.mode === 'edit' ? '修改' : '查看'}</em>
          </nav>
          <div>
            {!view && (
              <button className="pk-btn pk-btn--primary" onClick={() => {
                if (!form['字典编号'] || !form['字典名称']) { notify('此项为必填项'); return }
                if (screen.mode === 'edit' && screen.row) {
                  setRows(rows.map((r) => (r === screen.row ? [form['字典编号'], form['字典名称'], form['封存'] || '0', form['排序'] || '1'] : r)))
                  notify('提交成功')
                } else {
                  setRows([...rows, [form['字典编号'], form['字典名称'], form['封存'] || '0', form['排序'] || '1']])
                  notify('提交成功')
                }
                setScreen(null)
              }}>提 交</button>
            )}
            <button className="pk-btn" onClick={() => setScreen(null)}>返 回</button>
          </div>
        </div>
        <section className="pk-card pk-section">
          <h4><i />基本信息</h4>
          <div className="pk-form pk-form--grid">
            <label className="pk-field"><span>字典编号</span>
              <input value={form['字典编号'] ?? screen.row?.[0] ?? ''} readOnly={view} placeholder="请输入字典编号" onChange={(e) => set('字典编号', e.target.value)} />
            </label>
            <label className="pk-field"><span>字典名称</span>
              <input value={form['字典名称'] ?? screen.row?.[1] ?? ''} readOnly={view} placeholder="请输入字典名称" onChange={(e) => set('字典名称', e.target.value)} />
            </label>
            <label className="pk-field"><span>上级字典</span>
              <select value={form['上级字典'] || ''} onChange={(e) => set('上级字典', e.target.value)}>
                <option value="">请选择上级字典</option>
                {rows.map((r) => <option key={r[0] + r[1]}>{r[1]}</option>)}
              </select>
            </label>
            <label className="pk-field"><span>字典键值</span>
              <input value={form['字典键值'] || ''} readOnly={view} placeholder="请输入字典键值" onChange={(e) => set('字典键值', e.target.value)} />
            </label>
            <label className="pk-field"><span>是否封存</span>
              <select value={form['封存'] ?? screen.row?.[2] ?? '0'} onChange={(e) => set('封存', e.target.value)}>
                <option value="0">否</option>
                <option value="1">是</option>
              </select>
            </label>
            <label className="pk-field"><span>字典排序</span>
              <input value={form['排序'] ?? screen.row?.[3] ?? ''} readOnly={view} placeholder="请输入字典排序" onChange={(e) => set('排序', e.target.value)} />
            </label>
          </div>
        </section>
        <section className="pk-card pk-section">
          <h4><i />其他信息</h4>
          <div className="pk-form">
            <label className="pk-field"><span>字典备注</span>
              <textarea rows={3} readOnly={view} value={form['备注'] || ''} placeholder="请输入字典备注" onChange={(e) => set('备注', e.target.value)} />
            </label>
          </div>
        </section>
      </div>
    )
  }

  return (
    <>
      <div className="pk-card pk-card--filter">
        <div className="pk-filters">
          <label className="pk-filter">
            <span>字典编号：</span>
            <input placeholder="请输入字典编号" value={kw['字典编号'] || ''} onChange={(e) => setKw({ ...kw, 字典编号: e.target.value })} />
          </label>
          <label className="pk-filter">
            <span>字典名称：</span>
            <input placeholder="请输入字典名称" value={kw['字典名称'] || ''} onChange={(e) => setKw({ ...kw, 字典名称: e.target.value })} />
          </label>
          {isSys && !collapsed && (
            <label className="pk-filter">
              <span>操作：</span>
              <input placeholder="请输入" value={kw['操作'] || ''} onChange={(e) => setKw({ ...kw, 操作: e.target.value })} />
            </label>
          )}
          <div className="pk-filters__btns">
            <button className="pk-btn" onClick={() => { setKw({}); notify('已重置') }}>重 置</button>
            <button className="pk-btn pk-btn--primary" onClick={() => notify('查询完成')}>查 询</button>
            {isSys && (
              <button className="pk-btn pk-btn--text" onClick={() => setCollapsed(!collapsed)}>
                {collapsed ? '展开' : '收起'} <ChevronDown size={13} className={collapsed ? '' : 'is-up'} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="pk-card">
        <div className="pk-sechead">
          <h4><i />{isSys ? '系统字典' : '业务字典'}</h4>
          <div className="pk-sechead__btns">
            <button className="pk-btn pk-btn--primary" onClick={() => { setForm({}); setScreen({ mode: 'add' }) }}>新 增</button>
            <button className="pk-btn pk-btn--dangerline" onClick={() => {
              if (checked.length === 0) { notify('请先选择要删除的记录'); return }
              setDel(true)
            }}>删 除</button>
          </div>
        </div>
        <div className="pk-tablewrap">
          <table className="pk-table">
            <thead>
              <tr>
                <th style={{ width: 44 }}>
                  <input
                    type="checkbox"
                    checked={checked.length === filtered.length && filtered.length > 0}
                    onChange={(e) => setChecked(e.target.checked ? filtered.map((r) => r[0] + r[1]) : [])}
                  />
                </th>
                <th>字典编号</th>
                <th>字典名称</th>
                <th style={{ width: 110 }}>是否封存</th>
                <th style={{ width: 90 }}>排序</th>
                <th style={{ width: 240 }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6}><div className="pk-empty">暂无数据</div></td></tr>
              ) : filtered.map((r) => (
                <tr key={r[0] + r[1]}>
                  <td>
                    <input
                      type="checkbox"
                      checked={checked.includes(r[0] + r[1])}
                      onChange={(e) => setChecked(e.target.checked ? [...checked, r[0] + r[1]] : checked.filter((x) => x !== r[0] + r[1]))}
                    />
                  </td>
                  <td>{r[0]}</td>
                  <td>{r[1]}</td>
                  <td>{r[2]}</td>
                  <td>{r[3]}</td>
                  <td className="pk-ops">
                    <a onClick={() => { setForm({}); setScreen({ mode: 'edit', row: r }) }}>修改</a>
                    <a onClick={() => { setRows(rows.filter((x) => x !== r)); notify('删除成功') }}>删除</a>
                    <a onClick={() => setScreen({ mode: 'view', row: r })}>查看</a>
                    <a onClick={() => setScreen({ mode: 'sub', row: r })}>列表</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="pk-pager">
          <span>第 1-{filtered.length} 条/总共 {isSys ? 47 : 204} 条</span>
          <button disabled>‹</button>
          {[1, 2, 3, 4, 5].map((p) => <button key={p} className={p === 1 ? 'is-active' : ''}>{p}</button>)}
          {!isSys && <em>...</em>}
          {!isSys && <button>21</button>}
          <button>›</button>
          <select defaultValue="10 条/页"><option>10 条/页</option><option>20 条/页</option><option>50 条/页</option></select>
        </div>
      </div>

      {del && (
        <PkModal
          title="删除确认"
          width={420}
          onClose={() => setDel(false)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setDel(false)}>取 消</button>
              <button className="pk-btn pk-btn--primary" onClick={() => {
                setRows(rows.filter((r) => !checked.includes(r[0] + r[1])))
                setChecked([])
                setDel(false)
                notify('操作成功')
              }}>确 定</button>
            </>
          }
        >
          <p className="pk-confirm">确定删除选中记录</p>
        </PkModal>
      )}
    </>
  )
}

/* ========================================================= 4. 菜单管理 */
type MenuNode = { name: string; code: string; alias: string; path: string; sort: string; children?: MenuNode[] }

const MENU_TREE: MenuNode[] = [
  {
    name: '集团管理(总部)', code: 'multiParkManage', alias: 'menu', path: '/', sort: '1',
    children: [
      { name: '多园区信息管理', code: 'multiParkManagement', alias: 'menu', path: '/pkManagement/parkManagement/infoManagement', sort: '1' },
      { name: '多园区人员管理', code: 'multiParkPerson', alias: 'menu', path: '/pkManagement/parkManagement/personManagement', sort: '2' }
    ]
  },
  {
    name: '本园区管理', code: 'parkManage', alias: 'menu', path: '/pkManagement/parkManagement', sort: '2',
    children: [
      { name: '园区信息管理', code: '/parkManagement/info', alias: 'menu', path: '/pkManagement/parkManagement/infoManagement', sort: '1' },
      { name: '园区空间区域管理', code: '/parkManagement/area', alias: 'menu', path: '/pkManagement/parkManagement/area', sort: '3' },
      {
        name: '应用管理', code: 'application', alias: 'application', path: '/pkManagement/applicationManagement', sort: '3',
        children: [
          { name: '应用信息管理', code: 'applicationManage', alias: 'applicationManage', path: '/pkManagement/applicationManagement/index', sort: '1' }
        ]
      }
    ]
  },
  { name: '告警/信息消息管理', code: '/alarmRules', alias: 'menu', path: '/', sort: '4' },
  { name: '工单流程配置', code: 'process', alias: 'process', path: '/pkManagement/process', sort: '5' },
  { name: '园区用户角色管理', code: 'safety-certificate', alias: 'authority', path: '/pkManagement/authority', sort: '6' }
]

type MenuForm = {
  mode: 'add' | 'edit' | 'view'
  name: string
  code: string
  alias: string
  path: string
  sort: string
  icon: string
  type: string
  button: string
  newWindow: string
  remark: string
}

const emptyMenu = (mode: MenuForm['mode'], node?: MenuNode): MenuForm => ({
  mode,
  name: node ? node.name : '',
  code: node ? node.code : '',
  alias: node ? node.alias : '',
  path: node ? node.path : '',
  sort: node ? node.sort : '',
  icon: '',
  type: '菜单',
  button: '工具栏',
  newWindow: '否',
  remark: ''
})

export function MenuPage() {
  const { notify } = useUi()
  const [tree, setTree] = useState<MenuNode[]>(() => JSON.parse(JSON.stringify(MENU_TREE)))
  const [expanded, setExpanded] = useState<string[]>(['集团管理(总部)', '本园区管理', '应用管理'])
  const [kw, setKw] = useState<Record<string, string>>({})
  const [checked, setChecked] = useState<string[]>([])
  const [form, setForm] = useState<MenuForm | null>(null)
  const [del, setDel] = useState(false)

  const flat: { node: MenuNode; depth: number; parent: string; index: number }[] = []
  const walk = (list: MenuNode[], depth: number, parent: string) => {
    list.forEach((n, i) => {
      if (kw['菜单名称'] && !n.name.includes(kw['菜单名称']) && !(n.children || []).some((c) => c.name.includes(kw['菜单名称']))) return
      if (kw['菜单编号'] && !n.code.includes(kw['菜单编号'])) return
      flat.push({ node: n, depth, parent, index: i + 1 })
      if (n.children && expanded.includes(n.name)) walk(n.children, depth + 1, n.name)
    })
  }
  walk(tree, 0, '')

  const modify = (list: MenuNode[], name: string, fn: (n: MenuNode) => MenuNode): MenuNode[] =>
    list.map((n) => (n.name === name ? fn(n) : { ...n, children: n.children ? modify(n.children, name, fn) : undefined }))

  const removeNode = (list: MenuNode[], name: string): MenuNode[] =>
    list.filter((n) => n.name !== name).map((n) => ({ ...n, children: n.children ? removeNode(n.children, name) : undefined }))

  if (form) {
    const view = form.mode === 'view'
    const set = (k: string, v: string) => setForm({ ...form, [k]: v })
    return (
      <div className="pk-subpage">
        <div className="pk-subpage__head">
          <nav className="pk-crumb pk-crumb--inline">
            <em>菜单管理</em><span>/</span>
            <em>{form.mode === 'add' ? '添加' : form.mode === 'edit' ? '修改' : '查看'}</em>
          </nav>
          <div>
            {!view && (
              <button className="pk-btn pk-btn--primary" onClick={() => {
                if (!form.name) { notify('此项为必填项'); return }
                if (form.mode === 'edit') {
                  setTree((prev) => modify(prev, form.name, (n) => ({
                    ...n,
                    code: form.code,
                    alias: form.alias,
                    path: form.path,
                    sort: form.sort || n.sort
                  })))
                } else {
                  setTree((prev) => [...prev, { name: form.name, code: form.code, alias: form.alias, path: form.path, sort: form.sort || '1' }])
                }
                setForm(null)
                notify('提交成功')
              }}>提 交</button>
            )}
            <button className="pk-btn" onClick={() => setForm(null)}>返 回</button>
          </div>
        </div>
        <section className="pk-card pk-section">
          <h4><i />基本信息</h4>
          <div className="pk-form pk-form--grid">
            <label className="pk-field"><span>菜单名称</span>
              <input value={form.name} readOnly={view} placeholder="请输入菜单名称" onChange={(e) => set('name', e.target.value)} />
            </label>
            <label className="pk-field"><span>路由地址</span>
              <input value={form.path} readOnly={view} placeholder="请输入路由地址" onChange={(e) => set('path', e.target.value)} />
            </label>
            <label className="pk-field"><span>上级菜单</span>
              <select defaultValue="" disabled={view}>
                <option value="">请选择上级菜单</option>
                {flat.filter((f) => f.depth === 0).map((f) => <option key={f.node.name}>{f.node.name}</option>)}
              </select>
            </label>
            <div className="pk-field"><span>菜单图标</span>
              <div className="pk-upload pk-upload--sm" onClick={() => notify('请选择菜单图标')}><em>请选择菜单图标</em></div>
            </div>
            <label className="pk-field"><span>菜单编号</span>
              <input value={form.code} readOnly={view} placeholder="请输入菜单编号" onChange={(e) => set('code', e.target.value)} />
            </label>
            <label className="pk-field"><span>菜单类型</span>
              <select value={form.type} disabled={view} onChange={(e) => set('type', e.target.value)}>
                <option>菜单</option>
                <option>按钮</option>
              </select>
            </label>
            <label className="pk-field"><span>菜单别名</span>
              <input value={form.alias} readOnly={view} placeholder="请选择菜单别名" onChange={(e) => set('alias', e.target.value)} />
            </label>
            <label className="pk-field"><span>按钮功能</span>
              <select value={form.button} disabled={view} onChange={(e) => set('button', e.target.value)}>
                <option>工具栏</option>
                <option>操作栏</option>
                <option>工具操作栏</option>
              </select>
            </label>
            <label className="pk-field"><span>菜单排序</span>
              <input value={form.sort} readOnly={view} placeholder="请输入菜单排序" onChange={(e) => set('sort', e.target.value)} />
            </label>
            <div className="pk-field"><span>新窗口打开</span>
              <div className="pk-radio">
                {['是', '否'].map((o) => (
                  <label key={o}>
                    <input type="radio" name="newwin" checked={form.newWindow === o} disabled={view} onChange={() => set('newWindow', o)} />{o}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="pk-card pk-section">
          <h4><i />其他信息</h4>
          <div className="pk-form">
            <label className="pk-field"><span>菜单备注</span>
              <textarea rows={3} readOnly={view} value={form.remark} placeholder="请输入菜单备注" onChange={(e) => set('remark', e.target.value)} />
            </label>
          </div>
        </section>
      </div>
    )
  }

  return (
    <>
      <div className="pk-card pk-card--filter">
        <div className="pk-filters">
          <label className="pk-filter">
            <span>菜单名称：</span>
            <input placeholder="请输入菜单名称" value={kw['菜单名称'] || ''} onChange={(e) => setKw({ ...kw, 菜单名称: e.target.value })} />
          </label>
          <label className="pk-filter">
            <span>菜单编号：</span>
            <input placeholder="请输入菜单编号" value={kw['菜单编号'] || ''} onChange={(e) => setKw({ ...kw, 菜单编号: e.target.value })} />
          </label>
          <div className="pk-filters__btns">
            <button className="pk-btn" onClick={() => { setKw({}); notify('已重置') }}>重 置</button>
            <button className="pk-btn pk-btn--primary" onClick={() => notify('查询完成')}>查 询</button>
          </div>
        </div>
      </div>

      <div className="pk-card">
        <div className="pk-sechead">
          <h4><i />菜单列表</h4>
          <div className="pk-sechead__btns">
            <button className="pk-btn pk-btn--primary" onClick={() => setForm(emptyMenu('add'))}>新 增</button>
            <button className="pk-btn pk-btn--dangerline" onClick={() => {
              if (checked.length === 0) { notify('请先选择要删除的记录'); return }
              if (checked.length > 1) { notify('只能选择一条数据'); return }
              const node = flat.find((f) => f.node.name === checked[0])?.node
              if (node?.children && node.children.length > 0) { notify('请先删除子级数据'); return }
              setDel(true)
            }}>删 除</button>
          </div>
        </div>
        <div className="pk-tablewrap">
          <table className="pk-table">
            <thead>
              <tr>
                <th style={{ width: 44 }}>
                  <input
                    type="checkbox"
                    checked={checked.length === flat.length && flat.length > 0}
                    onChange={(e) => setChecked(e.target.checked ? flat.map((f) => f.node.name) : [])}
                  />
                </th>
                <th>菜单名称</th>
                <th style={{ width: 100 }}>菜单图标</th>
                <th>菜单编号</th>
                <th style={{ width: 100 }}>菜单别名</th>
                <th>路由地址</th>
                <th style={{ width: 80 }}>排序</th>
                <th style={{ width: 140 }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {flat.map(({ node, depth, index }) => (
                <tr key={node.name}>
                  <td><input type="checkbox" checked={checked.includes(node.name)} onChange={(e) => setChecked(e.target.checked ? [...checked, node.name] : checked.filter((x) => x !== node.name))} /></td>
                  <td>
                    <span className="pk-treecell" style={{ paddingLeft: depth * 18 }}>
                      {(node.children || []).length > 0 ? (
                        <button
                          className="pk-treecell__btn"
                          onClick={() =>
                            setExpanded((prev) => (prev.includes(node.name) ? prev.filter((x) => x !== node.name) : [...prev, node.name]))
                          }
                        >
                          {expanded.includes(node.name) ? '−' : '+'}
                        </button>
                      ) : (
                        <span className="pk-treecell__blank" />
                      )}
                      {depth === 0 ? `${index} ${node.name}` : node.name}
                    </span>
                  </td>
                  <td>-</td>
                  <td title={node.code}>{node.code}</td>
                  <td>{node.alias}</td>
                  <td title={node.path}>{node.path}</td>
                  <td>{node.sort}</td>
                  <td className="pk-ops">
                    <a onClick={() => setForm(emptyMenu('edit', node))}>修改</a>
                    <a onClick={() => {
                      if (node.children && node.children.length > 0) { notify('请先删除子级数据'); return }
                      setTree((prev) => removeNode(prev, node.name))
                      notify('操作成功')
                    }}>删除</a>
                    <a onClick={() => setForm(emptyMenu('view', node))}>查看</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {del && (
        <PkModal
          title="删除确认"
          width={420}
          onClose={() => setDel(false)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setDel(false)}>取 消</button>
              <button className="pk-btn pk-btn--primary" onClick={() => {
                setTree((prev) => removeNode(prev, checked[0]))
                setChecked([])
                setDel(false)
                notify('操作成功')
              }}>确 定</button>
            </>
          }
        >
          <p className="pk-confirm">确定删除选中记录</p>
        </PkModal>
      )}
    </>
  )
}

/* ========================================================= 5. 系统区域联接 */
const ZONES = ['一级区域', '1#', '3#', '2#', '4#', '地下楼层', '地下停车场', '主干道路', '楼栋外墙', '电子围栏', '园区中庭', '出入通道']
const SUB_ZONES: Record<string, string[]> = {
  '一级区域': ['区域测试空间', '石龙仔综合楼', '0604测试楼', '测试'],
  '1#': ['区域测试空间', '石龙仔综合楼', '0604测试楼', '测试'],
  '3#': ['区域测试空间'],
  '2#': ['区域测试空间'],
  '4#': ['区域测试空间']
}

export function SystemRelativePage() {
  const { notify } = useUi()
  const [zone, setZone] = useState('1#')

  return (
    <div className="pk-card pk-relwrap">
      <div className="pk-zonetabs">
        {ZONES.map((z) => (
          <button key={z} className={zone === z ? 'is-active' : ''} onClick={() => setZone(z)}>{z}</button>
        ))}
      </div>
      <div className="pk-zonetabs pk-zonetabs--sub">
        {(SUB_ZONES[zone] || []).map((s, i) => (
          <button key={s} className={i === 0 ? 'is-active' : ''} onClick={() => notify(`已切换：${s}`)}>{s}</button>
        ))}
      </div>

      <div className="pk-infobar pk-infobar--rel">
        <span className="pk-infobar__dot" />
        <span>关联系统 -1 个 | 已关联上楼层 -1 个 | 未关联上楼层 -1 个</span>
      </div>

      <div className="pk-tablewrap">
        <table className="pk-table">
          <thead>
            <tr>
              <th style={{ width: 120 }}>序号</th>
              <th>系统名称</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={2}>
                <div className="pk-emptystate">
                  <Inbox size={44} />
                  <span>暂无数据</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
