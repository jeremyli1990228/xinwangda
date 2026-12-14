import { useMemo, useState } from 'react'
import { useUi } from '../../ui/UiProvider'
import { adminTabs, goAdminTab } from './AdminShell'
import { BizHomeBtn, BizUserMenu } from './BizHeader'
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

/* ---------- 园区三维地图（截图底图） ---------- */

/* ---------- 数据（与真实页面当前值一致） ---------- */
const sideMenus = ['智慧门禁', '智慧访客', '智慧停车', '智慧梯控']
const chips: { label: string; v: number[]; x: string; y: string }[] = []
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
  const { closeView, navigate } = useUi()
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
        <div className="eg-brand" onClick={closeView} title="返回门户首页">
          <span className="eg-brand__logo">
            SUNWODA
            <i>欣旺达</i>
          </span>
          <span className="eg-brand__name">智慧园区综合管理平台</span>
        </div>
        <BizHomeBtn />
        <nav className="eg-tabs">
          {adminTabs.map((t) => (
            <button
              key={t}
              className={`eg-tab${t === '智慧通行' ? ' is-active' : ''}`}
              onClick={() => {
                if (t !== '智慧通行') goAdminTab(t, navigate)
              }}
            >
              {t}
            </button>
          ))}
        </nav>
        <div className="eg-meta">
          <span>2026年12月10日 星期四 农历初二</span>
          <span className="eg-meta__dot" />
          <BizUserMenu />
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
                    else {
                      const mod = (['visitor', 'parking', 'elevator'] as const)[i - 1]
                      navigate({ name: 'smartPass', module: mod, page: 'dashboard' })
                    }
                  }}
                >
                  {m}
                </button>
              ))}
            </aside>

            <main className="eg-stage">
              <div className="eg-stage__blur" aria-hidden="true" />
              <div className="eg-stage__map" aria-hidden="true" />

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
                  else {
                    const mod = (['visitor', 'parking', 'elevator'] as const)[i - 1]
                    navigate({ name: 'smartPass', module: mod, page: 'dashboard' })
                  }
                }}
              >
                {m}
              </button>
            ))}
          </aside>
          <main className="eg-subpage">
            <div className="eg2-crumb">
              <button onClick={closeView}>首页</button>
              <em>/</em>
              <button onClick={() => setView('dashboard')}>智慧门禁</button>
              <em>/</em>
              <b>{pageTitles[view]}</b>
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
    </div>
  )
}
