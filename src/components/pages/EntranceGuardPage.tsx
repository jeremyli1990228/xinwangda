import { useMemo, useState, type ReactNode } from 'react'
import { useUi } from '../../ui/UiProvider'
import {
  BlackAlarmPage,
  BlacklistPage,
  DeviceManagePage,
  DevicePassPage,
  PersonPassPage,
  StatisticsPage,
  type EgView
} from './EntranceGuardSubPages'
import './entranceGuard.css'

/* ---------- 等距园区地图（示意，按真实页面风格绘制） ---------- */
const K = 21
const CX = 0.866
const OX = 500
const OY = 150

function P(x: number, y: number, z: number): [number, number] {
  return [OX + (x - y) * CX * K, OY + (x + y) * 0.5 * K - z * K]
}

function Box({ gx, gy, sx, sy, h, tone }: { gx: number; gy: number; sx: number; sy: number; h: number; tone: 'a' | 'b' }) {
  const near = [P(gx, gy + sy, h), P(gx + sx, gy + sy, h), P(gx + sx, gy + sy, 0), P(gx, gy + sy, 0)]
  const right = [P(gx + sx, gy, h), P(gx + sx, gy + sy, h), P(gx + sx, gy + sy, 0), P(gx + sx, gy, 0)]
  const top = [P(gx, gy, h), P(gx + sx, gy, h), P(gx + sx, gy + sy, h), P(gx, gy + sy, h)]
  const floors = Math.max(3, Math.round(h / 1.1))
  const lines: ReactNode[] = []
  for (let k = 1; k < floors; k++) {
    const z = (h * k) / floors
    const a = P(gx, gy + sy, z)
    const b = P(gx + sx, gy + sy, z)
    const c = P(gx + sx, gy, z)
    const d = P(gx + sx, gy + sy, z)
    lines.push(<line key={`f${k}a`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#8fd6ff" strokeOpacity=".22" strokeWidth=".7" />)
    lines.push(<line key={`f${k}b`} x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} stroke="#8fd6ff" strokeOpacity=".16" strokeWidth=".7" />)
  }
  const leftFace = tone === 'a' ? '#0f3f78' : '#123566'
  const rightFace = tone === 'a' ? '#1e64b4' : '#1a4f95'
  return (
    <g>
      <polygon points={near.map((p) => p.join(',')).join(' ')} fill={leftFace} />
      <polygon points={right.map((p) => p.join(',')).join(' ')} fill={rightFace} />
      <polygon points={top.map((p) => p.join(',')).join(' ')} fill="#bfe6ff" stroke="#eaf7ff" strokeOpacity=".7" strokeWidth="1" />
      {lines}
      <line x1={P(gx + sx, gy + sy, h)[0]} y1={P(gx + sx, gy + sy, h)[1]} x2={P(gx + sx, gy + sy, 0)[0]} y2={P(gx + sx, gy + sy, 0)[1]} stroke="#9fe2ff" strokeOpacity=".7" />
    </g>
  )
}

function CityMap() {
  const ground = [P(0, 0, 0), P(20, 0, 0), P(20, 20, 0), P(0, 20, 0)]
  const grid: ReactNode[] = []
  for (let i = 1; i < 20; i++) {
    const a = P(i, 0, 0)
    const b = P(i, 20, 0)
    const c = P(0, i, 0)
    const d = P(20, i, 0)
    grid.push(<line key={`gx${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#2f7fd8" strokeOpacity=".18" strokeWidth=".8" />)
    grid.push(<line key={`gy${i}`} x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} stroke="#2f7fd8" strokeOpacity=".18" strokeWidth=".8" />)
  }
  return (
    <svg className="eg-map__svg" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="egGlow">
          <stop offset="0" stopColor="#2f8bff" stopOpacity=".45" />
          <stop offset="1" stopColor="#2f8bff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="egGround" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stopColor="#0d3a74" />
          <stop offset="1" stopColor="#071e42" />
        </linearGradient>
      </defs>
      <rect width="1000" height="640" fill="#04142e" />
      <ellipse cx="520" cy="360" rx="420" ry="220" fill="url(#egGlow)" />
      <polygon points={ground.map((p) => p.join(',')).join(' ')} fill="url(#egGround)" stroke="#3b8fe8" strokeOpacity=".35" />
      {grid}
      <Box gx={2} gy={2} sx={3} sy={3} h={7} tone="b" />
      <Box gx={1} gy={8} sx={3} sy={3} h={4} tone="b" />
      <Box gx={12} gy={2} sx={3} sy={3} h={6} tone="b" />
      <Box gx={13} gy={8} sx={3} sy={3} h={3} tone="b" />
      <Box gx={6} gy={6} sx={5} sy={5} h={11} tone="a" />
      <Box gx={8} gy={12} sx={3} sy={3} h={2.4} tone="b" />
      <polygon points={[P(0, 11, 0), P(20, 11, 0), P(20, 12.4, 0), P(0, 12.4, 0)].map((p) => p.join(',')).join(' ')} fill="#0a2b57" opacity=".8" />
    </svg>
  )
}

/* ---------- 数据（与真实页面当前值一致） ---------- */
const sideMenus = ['智慧门禁', '智慧访客', '智慧停车', '智慧梯控']
const headerTabs = ['智慧运营', '智慧办公', '智慧服务', '数智安全', '绿色低碳', '智慧通行', '人脸识别']
const chips = [
  { label: '2#', v: [0, 0, 104], x: '47%', y: '8%' },
  { label: '3#', v: [0, 0, 20], x: '60%', y: '22%' },
  { label: '4#', v: [0, 0, 0], x: '76%', y: '24%' },
  { label: '1#', v: [0, 0, 0], x: '49%', y: '56%' },
  { label: '地下楼层', v: [0, 0, 0], x: '65%', y: '51%' },
  { label: '出入通道', v: [0, 0, 0], x: '66%', y: '60%' }
]
const actions: { label: string; view: EgView }[] = [
  { label: '设备管理', view: 'deviceManage' },
  { label: '黑名单', view: 'blacklist' },
  { label: '设备通行记录', view: 'devicePass' },
  { label: '人员通行记录', view: 'personPass' },
  { label: '黑名单告警', view: 'blackAlarm' },
  { label: '门禁控制', view: 'deviceManage' },
  { label: '通行趋势分析', view: 'statistics' }
]

const pageTitles: Record<EgView, string> = {
  dashboard: '智慧门禁',
  deviceManage: '门禁控制',
  blacklist: '黑名单',
  devicePass: '设备通行记录',
  personPass: '人员通行记录',
  blackAlarm: '黑名单告警',
  statistics: '通行趋势分析'
}

export default function EntranceGuardPage() {
  const { closeView, notify } = useUi()
  const [view, setView] = useState<EgView>(() => {
    const m = window.location.hash.match(/^#\/entrance-guard\/([a-zA-Z]+)$/)
    const key = m?.[1]
    return key && key in pageTitles ? (key as EgView) : 'dashboard'
  })

  const metrics = useMemo(
    () => [
      { 名称: '人脸识别设备', 值: '106', 单位: '个' },
      { 名称: '一卡通设备', 值: '184', 单位: '个' }
    ],
    []
  )
  const today = useMemo(
    () => [
      { 名称: '人脸识别设备识别人次', 值: '0', 单位: '人' },
      { 名称: '一卡通刷卡次数', 值: '0', 单位: '人' },
      { 名称: '入园人数', 值: '0', 单位: '人' },
      { 名称: '出园人数', 值: '0', 单位: '人' }
    ],
    []
  )

  return (
    <div className="eg">
      <header className="eg-head">
        <div className="eg-brand">
          <span className="eg-brand__logo">
            SUNWODA
            <i>欣旺达</i>
          </span>
          <span className="eg-brand__name">智慧园区综合管理平台</span>
        </div>
        <nav className="eg-tabs">
          {headerTabs.map((t) => (
            <button key={t} className={`eg-tab${t === '智慧通行' ? ' is-active' : ''}`}>
              {t}
            </button>
          ))}
        </nav>
        <div className="eg-meta">
          <span>2026年12月10日 星期四 农历初二</span>
          <span className="eg-meta__dot" />
          <span>蒙文宝</span>
        </div>
      </header>

      {view === 'dashboard' ? (
        <>
          <div className="eg-sub">
            <div className="eg-sub__title">
              <span className="eg-sub__logo">SUNWODA</span>
              <span>欣旺达</span>
              <em>|</em>
              <b>智慧门禁</b>
            </div>
            <div className="eg-sub__right">
              <label className="eg-search">
                <input placeholder="搜索设备 / 人员" />
              </label>
              <span className="eg-clock">2026-12-10 11:58:54 星期四</span>
            </div>
          </div>
          <div className="eg-body">
            <aside className="eg-side">
              {sideMenus.map((m, i) => (
                <button
                  key={m}
                  className={`eg-side__item${i === 0 ? ' is-active' : ''}`}
                  onClick={() => {
                    if (i === 0) setView('dashboard')
                    else notify(`「${m}」页面复刻中，下一批上线`)
                  }}
                >
                  {m}
                </button>
              ))}
            </aside>

            <main className="eg-stage">
              <CityMap />

              <div className="eg-chips">
                {chips.map((c) => (
                  <div className="eg-chip" key={c.label} style={{ left: c.x, top: c.y }}>
                    <span className="eg-chip__label">{c.label}</span>
                    <div className="eg-chip__vals">
                      {c.v.map((v, i) => (
                        <span key={i}>{v}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <section className="eg-panels">
                <div className="eg-panel">
                  <h3>设备概况</h3>
                  <div className="eg-kpis">
                    {metrics.map((m) => (
                      <div className="eg-kpi" key={m.名称}>
                        <span>{m.名称}</span>
                        <b>
                          {m.值}
                          <i>{m.单位}</i>
                        </b>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="eg-panel">
                  <h3>今日概况</h3>
                  <div className="eg-kpis">
                    {today.map((m) => (
                      <div className="eg-kpi" key={m.名称}>
                        <span>{m.名称}</span>
                        <b>
                          {m.值}
                          <i>{m.单位}</i>
                        </b>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="eg-panel eg-panel--alarm">
                  <h3>今日告警信息</h3>
                  <div className="eg-alarm__stats">
                    {[
                      ['告警总数', '0'],
                      ['待处理', '0'],
                      ['已处理', '0'],
                      ['无需处理', '0']
                    ].map(([k, v]) => (
                      <div key={k}>
                        <span>{k}</span>
                        <b>{v}</b>
                      </div>
                    ))}
                  </div>
                  <div className="eg-table">
                    <div className="eg-table__head">
                      <span>告警类型</span>
                      <span>告警内容</span>
                      <span>状态</span>
                      <span>更新时间</span>
                    </div>
                    <div className="eg-table__empty">
                      <i />
                      暂无数据
                    </div>
                  </div>
                </div>
              </section>

              <aside className="eg-right">
                <div className="eg-stats">
                  {[
                    ['全部（件）', '124', 'blue'],
                    ['在线（件）', '0', 'green'],
                    ['故障（件）', '0', 'gold'],
                    ['离线（件）', '124', 'red']
                  ].map(([k, v, tone]) => (
                    <div className={`eg-stat eg-stat--${tone}`} key={k}>
                      <span>{k}</span>
                      <b>{v}</b>
                      <i />
                    </div>
                  ))}
                </div>
                <div className="eg-actions">
                  {actions.map((a) => (
                    <button key={a.label} onClick={() => setView(a.view)}>
                      {a.label}
                    </button>
                  ))}
                </div>
              </aside>
            </main>
          </div>
        </>
      ) : (
        <div className="eg-body">
          <aside className="eg-side">
            {sideMenus.map((m, i) => (
              <button
                key={m}
                className={`eg-side__item${i === 0 ? ' is-active' : ''}`}
                onClick={() => {
                  if (i === 0) setView('dashboard')
                  else notify(`「${m}」页面复刻中，下一批上线`)
                }}
              >
                {m}
              </button>
            ))}
          </aside>
          <main className="eg-subpage">
            <div className="eg2-crumb">
              <span>首页</span>
              <em>/</em>
              <span>智慧门禁</span>
              <em>/</em>
              <b>{pageTitles[view]}</b>
              <button className="eg2-crumb__back" onClick={() => setView('dashboard')}>
                返回门禁总览
              </button>
            </div>
            {view === 'deviceManage' && <DeviceManagePage />}
            {view === 'blacklist' && <BlacklistPage />}
            {view === 'devicePass' && <DevicePassPage />}
            {view === 'personPass' && <PersonPassPage />}
            {view === 'blackAlarm' && <BlackAlarmPage />}
            {view === 'statistics' && <StatisticsPage />}
          </main>
        </div>
      )}

      <button className="eg-back" onClick={view === 'dashboard' ? closeView : () => setView('dashboard')}>
        {view === 'dashboard' ? '返回首页' : '返回门禁总览'}
      </button>
    </div>
  )
}
