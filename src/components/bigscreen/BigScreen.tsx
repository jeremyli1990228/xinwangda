import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { Car, UserRound, Users } from 'lucide-react'
import './bigscreen.css'

const IMG = {
  earth: new URL('../../assets/earth-night.jpg', import.meta.url).href,
  campus: new URL('../../assets/map-campus.jpg', import.meta.url).href,
  campusClean: new URL('../../assets/map-campus-clean.jpg', import.meta.url).href,
  office: new URL('../../assets/map-office.jpg', import.meta.url).href,
  parking: new URL('../../assets/map-parking.jpg', import.meta.url).href,
  elevator: new URL('../../assets/map-elevator.jpg', import.meta.url).href,
  visitor: new URL('../../assets/map-visitor.jpg', import.meta.url).href
}

type Park = { name: string; img: string }

const PARKS: Record<string, Park[]> = {
  全部: [
    { name: '东莞锂威园区', img: IMG.campus },
    { name: '浦江园区', img: IMG.campusClean },
    { name: '电白园区', img: IMG.office },
    { name: '摩洛哥园区', img: IMG.parking },
    { name: '匈牙利园区', img: IMG.elevator },
    { name: '泰国园区', img: IMG.visitor },
    { name: '越南园区', img: IMG.campus },
    { name: '南昌园区基地', img: IMG.campusClean }
  ],
  总部: [{ name: '石龙仔园区', img: IMG.campusClean }],
  研发中心: [
    { name: '深圳研发中心', img: IMG.office },
    { name: '惠州研发中心', img: IMG.campus }
  ],
  生产基地: [
    { name: '东莞锂威园区', img: IMG.campus },
    { name: '浦江园区', img: IMG.campusClean },
    { name: '电白园区', img: IMG.office },
    { name: '摩洛哥园区', img: IMG.parking },
    { name: '匈牙利园区', img: IMG.elevator },
    { name: '泰国园区', img: IMG.visitor },
    { name: '越南园区', img: IMG.campus }
  ],
  海外研发基地: [
    { name: '美国研发中心', img: IMG.visitor },
    { name: '德国研发中心', img: IMG.parking },
    { name: '日本研发中心', img: IMG.office },
    { name: '韩国研发中心', img: IMG.elevator },
    { name: '印度研发中心', img: IMG.campus },
    { name: '印尼研发中心', img: IMG.campusClean }
  ]
}

const CATS = [
  { name: '全部', count: 22 },
  { name: '总部', count: 1 },
  { name: '研发中心', count: 2 },
  { name: '生产基地', count: 13 },
  { name: '海外研发基地', count: 6 }
]

const DONUT = [
  { name: '消防', value: '23746', pct: '29.8%', color: '#65d4ff' },
  { name: '安防', value: '5731', pct: '7.2%', color: '#f9c152' },
  { name: '空调', value: '3216', pct: '4.0%', color: '#b185ff' },
  { name: '其他', value: '35672', pct: '44.8%', color: '#ff7f50' },
  { name: '配电', value: '19221', pct: '14.1%', color: '#50e3c2' }
]

const CARBON = [
  ['电力（MWh）', '476,442.27'],
  ['天然气（m³）', '11,715,920.82'],
  ['蒸汽（m³）', '283,078.47'],
  ['汽油（t）', '286,119.1'],
  ['柴油（t）', '22,515.6']
]

const PHOTOVOLTAIC = [
  ['园区累计光伏发电总量', '35,779.69', 'MWh'],
  ['节约标准煤', '4,397.32', '吨'],
  ['减少碳排', '21,811.3', '吨']
]

const TREND = [420000, 660000, 900000, 1170000, 1488901]
const TREND_YEARS = ['2022', '2023', '2024', '2025', '2026']

const fmtNum = (n: number) => n.toLocaleString('en-US')

function Panel({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`bs-panel ${className || ''}`}>
      <div className="bs-panel__bar"><i /><h3>{title}</h3><i /></div>
      <div className="bs-panel__inner">{children}</div>
    </section>
  )
}

function Donut() {
  return (
    <div className="bs-donut">
      <div className="bs-donut__ring" />
      <div className="bs-donut__center">
        <b>79586</b>
        <span>总数</span>
      </div>
    </div>
  )
}

function TrendChart() {
  const W = 330
  const H = 218
  const padL = 58
  const padR = 16
  const padT = 14
  const padB = 26
  const max = 1800000
  const x = (i: number) => padL + (i / (TREND.length - 1)) * (W - padL - padR)
  const y = (v: number) => padT + (1 - v / max) * (H - padT - padB)
  const pts = TREND.map((v, i) => `${x(i)},${y(v)}`).join(' ')
  const area = `${padL},${H - padB} ${pts} ${W - padR},${H - padB}`
  return (
    <div className="bs-trend">
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="bsArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b8cff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#3b8cff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 300000, 600000, 900000, 1200000, 1500000, 1800000].map((v) => (
          <g key={v}>
            <line x1={padL} x2={W - padR} y1={y(v)} y2={y(v)} stroke="rgba(84,150,220,.22)" />
            <text x={padL - 6} y={y(v) + 3} textAnchor="end" className="bs-trend__y">{fmtNum(v)}</text>
          </g>
        ))}
        <line x1={padL} x2={W - padR} y1={y(1000000)} y2={y(1000000)} stroke="rgba(255,214,102,.6)" strokeDasharray="3 3" />
        <polygon points={area} fill="url(#bsArea)" />
        <polyline points={pts} fill="none" stroke="#57b0ff" strokeWidth="2" />
        {TREND.map((v, i) => (
          <g key={i}>
            <circle cx={x(i)} cy={y(v)} r="2.6" fill="#9fe0ff" />
            {i === TREND.length - 1 && (
              <g>
                <rect x={x(i) - 92} y={y(v) - 27} width="88" height="16" rx="2" fill="rgba(60,140,220,.3)" stroke="rgba(120,210,255,.6)" />
                <text x={x(i) - 48} y={y(v) - 15} textAnchor="middle" className="bs-trend__tip">
                  1,488,901.51
                </text>
              </g>
            )}
          </g>
        ))}
        {TREND_YEARS.map((yr, i) => (
          <text key={yr} x={x(i)} y={H - 8} textAnchor="middle" className="bs-trend__x">{yr}</text>
        ))}
        <g>
          <rect x={padL + 6} y={y(1000000) - 17} width="64" height="14" rx="2" fill="rgba(255,214,102,.12)" stroke="rgba(255,214,102,.45)" />
          <text x={padL + 38} y={y(1000000) - 6} textAnchor="middle" className="bs-trend__mark">1,000,000</text>
        </g>
      </svg>
    </div>
  )
}

function Globe({ selected }: { selected: string }) {
  return (
    <div className="bs-globe">
      <div className="bs-globe__stage">
        <div className="bs-globe__earth">
          <img src={IMG.earth} alt="earth" />
        </div>
        <div className="bs-globe__shade" />
        <svg viewBox="0 0 640 640" className="bs-globe__overlay">
          <defs>
            <linearGradient id="bsArc" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#48e0ff" stopOpacity="0" />
              <stop offset="45%" stopColor="#67f0ff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#48e0ff" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          <g className="bs-globe__arcs">
            <path d="M418 292 C360 232 322 214 296 206" />
            <path d="M418 292 C446 258 470 240 492 236" />
            <path d="M418 292 C452 330 474 356 500 372" />
            <path d="M418 292 C388 330 368 356 352 380" />
            <path d="M418 292 C372 300 332 316 300 330" />
          </g>

          <g className="bs-globe__markers">
            {[
              { x: 418, y: 292, label: '总部智慧园区', anchor: 'start' },
              { x: 452, y: 316, label: '石龙仔园区', anchor: 'start' },
              { x: 396, y: 330, label: '光明园区', anchor: 'start' },
              { x: 372, y: 352, label: '惠州园区', anchor: 'start' },
              { x: 344, y: 376, label: '泰国园区', anchor: 'end' },
              { x: 366, y: 398, label: '越南园区', anchor: 'start' },
              { x: 296, y: 206, label: '匈牙利园区', anchor: 'end' },
              { x: 492, y: 236, label: '摩洛哥园区', anchor: 'start' },
              { x: 500, y: 372, label: '印度园区', anchor: 'start' },
              { x: 300, y: 330, label: '南京园区', anchor: 'end' }
            ].map((m) => (
              <g key={m.label} className={selected === m.label ? 'is-active' : ''}>
                <circle cx={m.x} cy={m.y} r="8" className="bs-marker__pulse" />
                <circle cx={m.x} cy={m.y} r="2.6" className="bs-marker__dot" />
                <text x={m.anchor === 'start' ? m.x + 9 : m.x - 9} y={m.y + 3} textAnchor={m.anchor === 'start' ? 'start' : 'end'} className="bs-marker__label">
                  {m.label}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>
    </div>
  )
}

export default function BigScreen() {
  const [scale, setScale] = useState(1)
  const [time, setTime] = useState(new Date())
  const [cat, setCat] = useState('全部')
  const [activePark, setActivePark] = useState('总部智慧园区')

  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080))
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  useEffect(() => {
    const t = window.setInterval(() => setTime(new Date()), 1000)
    return () => window.clearInterval(t)
  }, [])

  const parks = useMemo(() => PARKS[cat] || PARKS['全部'], [cat])

  const p = (n: number) => String(n).padStart(2, '0')
  const clock = `${p(time.getHours())}:${p(time.getMinutes())}:${p(time.getSeconds())}`
  const date = `${time.getFullYear()}-${p(time.getMonth() + 1)}-${p(time.getDate())}`

  return (
    <div className="bs-root">
      <div className="bs-canvas" style={{ transform: `scale(${scale})` }}>
        <header className="bs-head">
          <div className="bs-brand">
            <img src="logo-home17.png" alt="SUNWODA" />
            <h1>欣旺达智慧园区综合运营管理平台</h1>
          </div>
          <div className="bs-weather">
            <span className="bs-clock">{clock}</span>
            <span className="bs-wx">
              <i className="bs-sun" />晴
            </span>
            <span>30°C</span>
            <span className="bs-date">{date}</span>
          </div>
        </header>

        <main className="bs-body">
          <aside className="bs-col">
            <Panel title="公司简介" className="bs-panel--intro">
              <div className="bs-intro">
                <h4>欣旺达电子股份有限公司</h4>
                <p>全球锂离子电池领军企业，致力于为社会提供更多绿色、快速、高效的新能源一体化解决方案</p>
                <div className="bs-milegrid">
                  <span className="bs-badge">近30年</span>
                  <b className="bs-milehead">NO.1</b>
                  <b className="bs-milehead">NO.2</b>
                  <p>电池研发与生产制造经验</p>
                  <p>手机电池全球出货量</p>
                  <p>笔记本电脑及平板电脑电池全球出货量</p>
                  <b className="bs-milehead">TOP10</b>
                  <b className="bs-milehead">TOP10</b>
                  <b className="bs-milehead">TOP10</b>
                  <p>动力电池全球装机量</p>
                  <p>储能电池全球出货量</p>
                  <p>储能系统全球市场出货量</p>
                </div>
              </div>
            </Panel>

            <Panel title="全球园区数据" className="bs-panel--data">
              <div className="bs-datacards">
                <div className="bs-datacard">
                  <i />
                  <div>
                    <span>园区总数</span>
                    <p><b>22</b><em>个</em></p>
                  </div>
                </div>
                <div className="bs-datacard">
                  <i />
                  <div>
                    <span>总占地面积</span>
                    <p><b>177,377.74</b><em>㎡</em></p>
                  </div>
                </div>
              </div>
            </Panel>

            <Panel title="全球园区概览" className="bs-panel--overview">
              <div className="bs-quad">
                <div>
                  <i><UserRound size={18} /></i>
                  <div><span>全球基地总人数</span><b>63,696</b></div>
                </div>
                <div>
                  <i><Users size={18} /></i>
                  <div><span>在园人数</span><b>47,351</b></div>
                </div>
                <div>
                  <i><Car size={18} /></i>
                  <div><span>全球基地总车位</span><b>4,532</b></div>
                </div>
                <div>
                  <i><Users size={18} /></i>
                  <div><span>入园车辆</span><b>3,981</b></div>
                </div>
              </div>
              <div className="bs-overview">
                <Donut />
                <ul className="bs-legend">
                  {DONUT.map((d) => (
                    <li key={d.name}>
                      <i style={{ background: d.color }} />
                      <span>{d.name}</span>
                      <b style={{ color: d.color }}>{d.value}</b>
                      <em style={{ color: d.color }}>{d.pct}</em>
                    </li>
                  ))}
                </ul>
              </div>
            </Panel>
          </aside>

          <section className="bs-center">
            <Globe selected={activePark} />
            <div className="bs-filters">
              {CATS.map((c) => (
                <button key={c.name} className={cat === c.name ? 'is-active' : ''} onClick={() => setCat(c.name)}>
                  {c.name}（{c.count}）
                </button>
              ))}
            </div>
            <div className="bs-thumbs">
              {parks.map((k) => (
                <button
                  key={k.name}
                  className={`bs-thumb${activePark === k.name ? ' is-active' : ''}`}
                  onClick={() => setActivePark(k.name)}
                >
                  <img src={k.img} alt={k.name} />
                  <span>{k.name}</span>
                </button>
              ))}
            </div>
          </section>

          <aside className="bs-col">
            <Panel title="年度光伏发电量" className="bs-panel--pv">
              <ul className="bs-rows">
                {PHOTOVOLTAIC.map(([k, v, u]) => (
                  <li key={k}>
                    <span>{k}</span>
                    <p><b>{v}</b><em>{u}</em></p>
                  </li>
                ))}
              </ul>
            </Panel>

            <Panel title="园区碳排放统计" className="bs-panel--carbon">
              <ul className="bs-rows bs-rows--dense">
                {CARBON.map(([k, v]) => (
                  <li key={k}>
                    <span>{k}</span>
                    <p><b>{v}</b></p>
                  </li>
                ))}
              </ul>
            </Panel>

            <Panel title="园区碳排趋势" className="bs-panel--trend">
              <div className="bs-trendhead"><i />碳排量</div>
              <TrendChart />
            </Panel>
          </aside>
        </main>
      </div>
    </div>
  )
}
