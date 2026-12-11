import { useEffect, useState } from 'react'
import { ArrowLeft, Boxes, Database, FileStack, Gauge, Share2 } from 'lucide-react'
import { useUi } from '../../ui/UiProvider'
import './centers.css'

const useClock = () => {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  return now
}

const pad = (n: number) => String(n).padStart(2, '0')
const pad2 = (n: number) => String(n).padStart(2, '0')

/* ========================================================= 运营大屏 */
export function ScreenCenterPage() {
  const { closeView } = useUi()
  const now = useClock()
  const clock = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`

  const kpis = [
    { label: '园区总人数', value: '12,860', unit: '人' },
    { label: '今日通行', value: '8,432', unit: '人次' },
    { label: '设备在线率', value: '98.6', unit: '%' },
    { label: '今日告警', value: '12', unit: '条' }
  ]

  const alertBars = [
    { name: '消防', value: 5, pct: 42, color: '#ff7f50' },
    { name: '安防', value: 3, pct: 25, color: '#ffb547' },
    { name: '设备', value: 2, pct: 17, color: '#4aa3ff' },
    { name: '环境', value: 1, pct: 8, color: '#22d3ee' },
    { name: '通行', value: 1, pct: 8, color: '#5ff2b6' }
  ]

  const regions = [
    { name: 'A 栋研发楼', pct: 98 },
    { name: 'B 栋生产楼', pct: 96 },
    { name: 'C 栋办公楼', pct: 99 },
    { name: '宿舍区', pct: 94 },
    { name: '员工食堂', pct: 97 }
  ]

  const events = [
    { time: '10:42', place: 'A 栋 3 层', text: '烟感告警', tag: '已派单', tone: 'warn' },
    { time: '10:31', place: '西门岗亭', text: '访客异常通行', tag: '已处理', tone: 'ok' },
    { time: '10:18', place: '2 号配电房', text: '电压波动', tag: '处理中', tone: 'warn' },
    { time: '09:56', place: 'B 栋 1 层', text: '门禁设备离线', tag: '已恢复', tone: 'ok' },
    { time: '09:27', place: '员工食堂', text: '燃气浓度偏高', tag: '已处理', tone: 'ok' }
  ]

  return (
    <div className="cscreen">
      <header className="cscreen__head">
        <div className="cscreen__brand">
          <b>智慧园区运营大屏</b>
          <span>欣旺达 · 总部智慧园区</span>
        </div>
        <div className="cscreen__right">
          <span className="cscreen__clock">{clock}</span>
          <button className="cscreen__back" onClick={closeView}>
            <ArrowLeft size={14} /> 返回业务中心
          </button>
        </div>
      </header>

      <div className="cscreen__body">
        <section className="cscreen-kpis">
          {kpis.map((k) => (
            <div className="cscreen-kpi" key={k.label}>
              <span>{k.label}</span>
              <b>
                {k.value}
                <i>{k.unit}</i>
              </b>
              <em className="cscreen-kpi__glow" />
            </div>
          ))}
        </section>

        <section className="cscreen-panels">
          <div className="cscreen-panel">
            <header className="cscreen-panel__head">
              <b>近半年综合能耗趋势</b>
              <span className="cscreen-panel__unit">单位：万 kWh</span>
            </header>
            <EnergyChart />
          </div>

          <div className="cscreen-panel">
            <header className="cscreen-panel__head">
              <b>告警类型分布</b>
              <span className="cscreen-panel__unit">今日</span>
            </header>
            <ul className="cscreen-bars">
              {alertBars.map((b) => (
                <li key={b.name}>
                  <span className="cscreen-bars__name">{b.name}</span>
                  <span className="cscreen-bars__track">
                    <i style={{ width: `${b.pct}%`, background: b.color }} />
                  </span>
                  <b>{b.value}</b>
                </li>
              ))}
            </ul>
          </div>

          <div className="cscreen-panel">
            <header className="cscreen-panel__head">
              <b>区域运行状态</b>
              <span className="cscreen-panel__unit">正常率</span>
            </header>
            <ul className="cscreen-regions">
              {regions.map((r) => (
                <li key={r.name}>
                  <span>{r.name}</span>
                  <span className="cscreen-regions__track">
                    <i style={{ width: `${r.pct}%` }} />
                  </span>
                  <b>{r.pct}%</b>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="cscreen-panel cscreen-panel--events">
          <header className="cscreen-panel__head">
            <b>实时事件</b>
            <span className="cscreen-panel__unit">最近 5 条</span>
          </header>
          <ul className="cscreen-events">
            {events.map((e) => (
              <li key={e.time + e.text}>
                <span className="cscreen-events__time">{e.time}</span>
                <span className="cscreen-events__place">{e.place}</span>
                <span className="cscreen-events__text">{e.text}</span>
                <em className={`cscreen-events__tag is-${e.tone}`}>{e.tag}</em>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

function EnergyChart() {
  const points = [46, 62, 54, 78, 66, 88]
  const months = ['7 月', '8 月', '9 月', '10 月', '11 月', '12 月']
  const w = 560
  const h = 150
  const step = w / (points.length - 1)
  const coords = points.map((p, i) => [i * step, h - (p / 100) * h] as const)
  const line = coords.map((c) => `${c[0]},${c[1]}`).join(' ')
  const area = `0,${h} ${line} ${w},${h}`

  return (
    <div className="cscreen-chart">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id="cscreen-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(74,163,255,.45)" />
            <stop offset="1" stopColor="rgba(74,163,255,0)" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((r) => (
          <line key={r} x1="0" y1={h * r} x2={w} y2={h * r} stroke="rgba(74,163,255,.16)" strokeDasharray="4 6" />
        ))}
        <polygon points={area} fill="url(#cscreen-area)" />
        <polyline points={line} fill="none" stroke="#4aa3ff" strokeWidth="2.4" strokeLinejoin="round" />
        {coords.map((c, i) => (
          <circle key={i} cx={c[0]} cy={c[1]} r="4" fill="#04122b" stroke="#4aa3ff" strokeWidth="2.4" />
        ))}
      </svg>
      <div className="cscreen-chart__axis">
        {months.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  )
}

/* ========================================================= 数据资产中心 */
const assetNav = [
  { key: 'overview', label: '资产概览', icon: Gauge },
  { key: 'table', label: '数据表管理', icon: Database },
  { key: 'api', label: '数据服务', icon: Share2 },
  { key: 'standard', label: '数据标准', icon: FileStack },
  { key: 'catalog', label: '资产目录', icon: Boxes }
]

export function AssetCenterPage() {
  const { closeView } = useUi()
  const [tab, setTab] = useState('overview')
  const current = assetNav.find((n) => n.key === tab) || assetNav[0]

  const kpis = [
    { label: '数据资产总数', value: '1,286', unit: '项' },
    { label: '数据表', value: '342', unit: '张' },
    { label: '数据服务', value: '96', unit: '个' },
    { label: '数据质量评分', value: '92.4', unit: '分' }
  ]

  return (
    <div className="casset">
      <header className="casset__head">
        <div className="casset__brand">
          <Database size={18} />
          <b>数据资产中心</b>
        </div>
        <button className="casset__back" onClick={closeView}>
          <ArrowLeft size={14} /> 返回业务中心
        </button>
      </header>

      <div className="casset__body">
        <aside className="casset-side">
          {assetNav.map((n) => {
            const Icon = n.icon
            return (
              <button key={n.key} className={`casset-side__item${tab === n.key ? ' is-active' : ''}`} onClick={() => setTab(n.key)}>
                <Icon size={15} />
                {n.label}
              </button>
            )
          })}
        </aside>

        <main className="casset-main">
          <div className="casset-kpis">
            {kpis.map((k) => (
              <div className="casset-kpi" key={k.label}>
                <span>{k.label}</span>
                <b>
                  {k.value}
                  <i>{k.unit}</i>
                </b>
              </div>
            ))}
          </div>

          <section className="casset-card">
            <header className="casset-card__head">
              <b>{current.label}</b>
              <span>数据接入、资产编目与质量监控</span>
            </header>
            <div className="casset-empty">
              <Database size={44} strokeWidth={1.2} />
              <b>暂无数据资产</b>
              <span>数据资产中心模块正在建设中，后续将开放资产目录、血缘分析与质量监控能力</span>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
