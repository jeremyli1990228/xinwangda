import { useEffect, useState } from 'react'
import { useUi } from '../../ui/UiProvider'
import { AdminShell, Crumb, EmptyArt, Pager, Table, link, useClock, type SideItem } from './AdminShell'
import { Btn, Card, Field, Input, Select, regions } from './EntranceGuardSubPages'
import './adminModules.css'

const menu: SideItem[] = [
  { key: 'carbon', label: '碳排放管理' },
  { key: 'energy', label: '能耗管理' },
  { key: 'env', label: '智慧环境' },
  { key: 'monitor', label: '动环监测' },
  { key: 'lighting', label: '智慧照明' },
  { key: 'facility', label: '工务设备管理' }
]

const pageTitle: Record<string, string> = {
  carbonEmission: '碳排放管理',
  rce: '碳减排管理',
  factor: '排放因子管理',
  compliance: '碳履约',
  energy: '能耗管理',
  env: '智慧环境',
  monitor: '动环监测',
  lighting: '智慧照明',
  facility: '工务设备管理'
}

const energyActions: [string, string][] = [
  ['设备管理', 'energyDevice'], ['能耗抄表', 'energyMeter'], ['用电费用', 'energyCost'], ['差值分析', 'energyDiff'],
  ['虚拟电表分摊', 'energyShare'], ['电流质量分析', 'energyQuality'], ['总体能耗分析', 'energyTotal'],
  ['告警阈值管理', 'energyThreshold'], ['告警设置', 'energyAlarmCfg']
]
const monitorActions: [string, string][] = [['设备管理', 'monitorDevice'], ['进出情况', 'monitorAccess'], ['告警管理', 'monitorAlarm']]
const lightingActions: [string, string][] = [['设备管理', 'lightDevice'], ['通讯状态', 'lightComm'], ['告警管理', 'lightAlarm']]

const subTitle: Record<string, string> = {
  energyDevice: '设备管理', energyMeter: '能耗抄表', energyCost: '用电费用', energyDiff: '差值分析',
  energyShare: '虚拟电表分摊', energyQuality: '电流质量分析', energyTotal: '总体能耗分析',
  energyThreshold: '告警阈值管理', energyAlarmCfg: '告警设置', envDevice: '设备管理',
  monitorDevice: '设备管理', monitorAccess: '进出情况', monitorAlarm: '告警管理',
  lightDevice: '设备管理', lightComm: '通讯状态', lightAlarm: '告警管理'
}
const subParent: Record<string, string> = {
  energyDevice: 'energy', energyMeter: 'energy', energyCost: 'energy', energyDiff: 'energy',
  energyShare: 'energy', energyQuality: 'energy', energyTotal: 'energy', energyThreshold: 'energy', energyAlarmCfg: 'energy',
  envDevice: 'env',
  monitorDevice: 'monitor', monitorAccess: 'monitor', monitorAlarm: 'monitor',
  lightDevice: 'lighting', lightComm: 'lighting', lightAlarm: 'lighting'
}

export default function CarbonPage({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'dashboard')
  useEffect(() => setPage(init || 'dashboard'), [init])
  const { closeView, notify, navigate } = useUi()
  const clock = useClock()

  const go = (key: string) => navigate({ name: 'carbon', page: key })
  const open = (key: string) => go(key)
  const onMenu = (key: string) => {
    if (key === 'carbon') go('dashboard')
    else go(key)
  }
  const activeKey = page === 'dashboard' ? 'carbon' : subParent[page] || page

  const chips: [string, string, string, string][] = [
    ['2#', '63673（tCO2e）', '46%', '4%'],
    ['3#', '63673（tCO2e）', '58%', '26%'],
    ['4#', '63673（tCO2e）', '72%', '30%'],
    ['地下停车场', '63673（tCO2e）', '60%', '42%'],
    ['地下楼层', '63673（tCO2e）', '60%', '52%'],
    ['1#', '63673（tCO2e）', '36%', '55%']
  ]

  return (
    <AdminShell tab="绿色低碳" menu={menu} active={activeKey} onMenu={onMenu}>
      {page === 'dashboard' ? (
        <div className="adm-main">
          <div className="adm-sub">
            <div className="adm-sub__brand">
              <b>SUNWODA</b>
              <i>欣旺达</i>
            </div>
            <div className="adm-sub__title">碳排放管理</div>
            <div className="adm-sub__right">
              <label className="eg-search">
                <input placeholder="搜索楼栋 / 部门" />
              </label>
              <span className="eg-clock">{clock.time}</span>
            </div>
          </div>

          <main className="eg-stage adm-stage">
            <div className="adm-mapblur adm-mapblur--clean" aria-hidden="true" />
            <div className="adm-map adm-map--clean" aria-hidden="true" />
            <div className="adm-mapshade" aria-hidden="true" />

            {chips.map(([label, val, left, top]) => (
              <div className="adm-chip adm-chip--one" key={label} style={{ left, top }}>
                <span className="adm-chip__label">{label}</span>
                <span className="adm-chip__vals">{val}</span>
              </div>
            ))}

            <section className="eg-panels adm-carbon-panels">
              <div className="eg-panel">
                <div className="adm-carbon-date">
                  <span>选择年月</span>
                  <input defaultValue="2026-12" />
                </div>
                <div className="adm-carbon-kpis">
                  <div className="adm-carbon-kpi">
                    <span>净碳排放量</span>
                    <b>
                      0.0<em>tco2e</em>
                    </b>
                  </div>
                  <div className="adm-carbon-kpi adm-carbon-kpi--long">
                    <span>碳履约</span>
                    <b>
                      456218987<em>tco2e</em>
                    </b>
                  </div>
                </div>
              </div>

              <div className="eg-panel">
                <h3>碳排放结构</h3>
                <div className="adm-carbon-kpi" style={{ border: 0, padding: '2px 0 0', background: 'transparent' }}>
                  <b>
                    0.0<em>tCO2e</em>
                  </b>
                </div>
                <div className="adm-hexes">
                  {[
                    ['电', '0'],
                    ['天然气', '0'],
                    ['蒸汽', '0']
                  ].map(([k, v]) => (
                    <span className="adm-hex" key={k}>
                      <i>{v}</i>
                      {k}
                    </span>
                  ))}
                </div>
              </div>

              <div className="eg-panel">
                <h3>碳减排</h3>
                <div className="adm-carbon-kpi" style={{ border: 0, padding: '2px 0 0', background: 'transparent' }}>
                  <b>
                    0.0<em>tCO2e</em>
                  </b>
                </div>
                <div className="adm-hexes">
                  {[
                    ['光伏', '0'],
                    ['绿电', '0']
                  ].map(([k, v]) => (
                    <span className="adm-hex" key={k}>
                      <i>{v}</i>
                      {k}
                    </span>
                  ))}
                </div>
              </div>

              <div className="eg-panel">
                <h3>能源消耗情况</h3>
                <div className="adm-energy-empty">暂无能源消耗数据</div>
              </div>

              <div className="eg-panel">
                <h3>部门用电碳排放排行(TOP10)</h3>
                <div className="adm-minihead" style={{ gridTemplateColumns: '.5fr 1fr 1fr 1fr' }}>
                  <span>序号</span>
                  <span>部门</span>
                  <span>碳排放(tCO2e)</span>
                  <span>电(kWh)</span>
                </div>
                <div className="eg-table__empty">
                  <i />
                  暂无数据
                </div>
              </div>
            </section>

            <aside className="eg-right">
              <div className="eg-actions">
                {[
                  ['排放因子管理', 'factor'],
                  ['碳排放管理', 'carbonEmission'],
                  ['碳减排管理', 'rce'],
                  ['碳履约', 'compliance']
                ].map(([label, key]) => (
                  <button key={key} onClick={() => open(key)}>
                    {label}
                  </button>
                ))}
              </div>
            </aside>
          </main>
        </div>
      ) : page === 'energy' ? (
        <EnergyDashboard onOpen={open} />
      ) : page === 'env' ? (
        <EnvDashboard onOpen={open} />
      ) : page === 'monitor' ? (
        <MonitorDashboard onOpen={open} />
      ) : page === 'lighting' ? (
        <LightingDashboard onOpen={open} />
      ) : page === 'facility' ? (
        <div className="adm-light">
          <Crumb items={[{ label: '首页', onClick: closeView }, { label: '工务设备管理' }]} />
          <FacilityDashboard />
        </div>
      ) : subTitle[page] ? (
        <div className="adm-light">
          <Crumb items={[{ label: '首页', onClick: closeView }, { label: pageTitle[subParent[page]], onClick: () => go(subParent[page]) }, { label: subTitle[page] }]} />
          <GenericCarbonList page={page} notify={notify} />
        </div>
      ) : (
        <div className="adm-light">
          <Crumb
            items={[
              { label: '首页', onClick: closeView },
              { label: '碳排放管理', onClick: () => go('dashboard') },
              { label: pageTitle[page] || '' }
            ]}
          />
          {page === 'carbonEmission' && <EmissionPage notify={notify} />}
          {page === 'rce' && <RcePage notify={notify} />}
          {page === 'factor' && <FactorPage notify={notify} />}
          {page === 'compliance' && <CompliancePage notify={notify} />}
        </div>
      )}
    </AdminShell>
  )
}

/* ---------------- 碳排放管理 ---------------- */
function EmissionPage({ notify }: { notify: (m: string) => void }) {
  const rows = [
    ['1', 'B3', '制造中心', '电', '317.18', 'kwh', '317.18', '2026-10'],
    ['2', '2F', '制造中心', '电', '2999.71', 'kwh', '2999.71', '2026-10']
  ]
  return (
    <Card>
      <div className="eg2-region">
        <span className="eg2-region__label">楼栋：</span>
        <div className="eg2-pills">
          {regions.map((r, i) => (
            <button key={r} className={`eg2-pill${i === 0 ? ' is-active' : ''}`}>
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="eg2-region">
        <span className="eg2-region__label">楼层：</span>
        <div className="eg2-pills">
          <button className="eg2-pill is-active">全部</button>
        </div>
      </div>
      <div className="eg2-filters eg2-filters--wrap">
        <Field label="部门："><Input placeholder="请输入" /></Field>
        <Field label="类型："><Select /></Field>
        <Field label="时间："><Input placeholder="请选择时间" /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：碳排放合计 3316.89 tCO2e')}>查 询</Btn>
        </div>
      </div>
      <div className="adm-toolbar">
        <b>
          碳排放合计: <span style={{ color: '#2f6df2' }}>3316.89</span> (tCO2e)
        </b>
        <div className="adm-toolbar__right">
          <Btn onClick={() => notify('正在导出碳排放数据…')}>导 出</Btn>
          <Btn onClick={() => notify('请选择需要导入的文件')}>导 入</Btn>
        </div>
      </div>
      <Table
        cols={[
          { label: '序号', width: '56px' },
          { label: '位置', width: '120px' },
          { label: '部门', width: '150px' },
          { label: '类型', width: '100px' },
          { label: '消耗量', width: '130px' },
          { label: '单位', width: '90px' },
          { label: '碳排放量(tCO2e)', width: '160px' },
          { label: '时间', width: '120px' },
          { label: '操作', width: '130px' }
        ]}
        rows={rows.map((r) => [
          ...r,
          <span className="adm-ops">
            {link('编辑', () => notify('打开碳排放编辑窗口'))}
            {link('删除', () => notify('确认删除该记录？'), true)}
          </span>
        ])}
      />
      <Pager total={2} pageSize={10} pages={1} />
    </Card>
  )
}

/* ---------------- 碳减排管理 ---------------- */
function RcePage({ notify }: { notify: (m: string) => void }) {
  const rows: [string, string, string, string, string, string][] = [
    ['1', '光伏', '1', 'tt', '-', '2024-02'],
    ['2', '光伏', '467893', 'kwh', '45600987', '2026-06'],
    ['3', '绿电', '467894', 'kwh', '45600988', '2026-07'],
    ['4', '光伏', '467895', 'kwh', '45600989', '2026-08'],
    ['5', '光伏', '467896', 'kwh', '45600990', '2026-09'],
    ['6', '绿电', '467897', 'kwh', '45600991', '2026-10'],
    ['7', '光伏', '55783', 'kwh', '53217', '2026-10']
  ]
  return (
    <Card>
      <div className="eg2-filters eg2-filters--wrap">
        <Field label="类型："><Select /></Field>
        <Field label="时间："><Input placeholder="请选择时间" /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：碳减排合计 2.28058162E8 tCO2e')}>查 询</Btn>
        </div>
      </div>
      <div className="adm-toolbar">
        <b>
          碳排放合计: <span style={{ color: '#2f6df2' }}>2.28058162E8</span> (tCO2e)
        </b>
        <div className="adm-toolbar__right">
          <Btn onClick={() => notify('正在导出碳减排数据…')}>导 出</Btn>
          <Btn onClick={() => notify('请选择需要导入的文件')}>导 入</Btn>
        </div>
      </div>
      <Table
        cols={[
          { label: '序号', width: '56px' },
          { label: '类型', width: '140px' },
          { label: '消耗量', width: '160px' },
          { label: '单位', width: '100px' },
          { label: '碳减排(tCO2e)', width: '180px' },
          { label: '时间', width: '130px' },
          { label: '操作', width: '130px' }
        ]}
        rows={rows.map((r) => [
          ...r,
          <span className="adm-ops">
            {link('编辑', () => notify('打开碳减排编辑窗口'))}
            {link('删除', () => notify('确认删除该记录？'), true)}
          </span>
        ])}
      />
      <Pager total={7} pageSize={10} pages={1} />
    </Card>
  )
}

/* ---------------- 排放因子管理 ---------------- */
function FactorPage({ notify }: { notify: (m: string) => void }) {
  const rows: [string, string, string, string, string, string, string][] = [
    ['1', '2024', '电力', '1', 'CO2/kwh', '-', '2024-07-31 17:22:14'],
    ['2', '2024', '天然气', '0.8', 'CO2/m³', '-', '2024-07-31 17:22:25'],
    ['3', '2024', '汽油', '0.7', 'CO2/吨', '-', '2024-07-31 17:22:36']
  ]
  return (
    <Card>
      <div className="eg2-filters">
        <Field label="能源："><Select /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：共 3 条排放因子')}>查 询</Btn>
        </div>
      </div>
      <div className="adm-toolbar">
        <b>排放因子列表</b>
        <div className="adm-toolbar__right">
          <Btn kind="primary" onClick={() => notify('打开新增排放因子窗口')}>新 增</Btn>
          <Btn onClick={() => notify('请选择要删除的因子')}>删 除</Btn>
        </div>
      </div>
      <Table
        cols={[
          { label: '序号', width: '56px' },
          { label: '年份', width: '90px' },
          { label: '能源', width: '130px' },
          { label: '排放系数因子', width: '150px' },
          { label: '单位', width: '140px' },
          { label: '备注', width: '150px' },
          { label: '添加人员', width: '110px' },
          { label: '更新时间', width: '180px' },
          { label: '操作', width: '170px' }
        ]}
        rows={rows.map((r) => [
          ...r,
          '管理员',
          <span className="adm-ops">
            {link('查看', () => notify('查看排放因子详情'))}
            {link('编辑', () => notify('打开排放因子编辑窗口'))}
            {link('删除', () => notify('确认删除该因子？'), true)}
          </span>
        ])}
      />
      <Pager total={3} pageSize={10} pages={1} />
    </Card>
  )
}

/* ---------------- 碳履约 ---------------- */
function CompliancePage({ notify }: { notify: (m: string) => void }) {
  const rows: [string, string, string, string][] = [
    ['1', '2019', '14562356', '-'],
    ['2', '2024', '21300005', '-'],
    ['3', '2026', '456218987', '-']
  ]
  return (
    <Card>
      <div className="eg2-filters">
        <Field label="年份："><Input placeholder="请选择年份" /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：共 3 条碳履约记录')}>查 询</Btn>
        </div>
      </div>
      <div className="adm-toolbar">
        <b>碳履约列表</b>
        <div className="adm-toolbar__right">
          <Btn kind="primary" onClick={() => notify('打开新增碳履约窗口')}>新 增</Btn>
          <Btn onClick={() => notify('请选择要删除的记录')}>删 除</Btn>
        </div>
      </div>
      <Table
        cols={[
          { label: '序号', width: '56px' },
          { label: '年份', width: '120px' },
          { label: '减碳目标(tCO2e)', width: '220px' },
          { label: '备注', width: 'minmax(200px,2fr)' },
          { label: '操作', width: '150px' }
        ]}
        rows={rows.map((r) => [
          ...r,
          <span className="adm-ops">
            {link('编辑', () => notify('打开碳履约编辑窗口'))}
            {link('删除', () => notify('确认删除该记录？'), true)}
          </span>
        ])}
      />
      <Pager total={3} pageSize={10} pages={1} />
    </Card>
  )
}

/* ========================================================= 能耗管理 */
function EnergyDashboard({ onOpen }: { onOpen: (k: string) => void }) {
  const clock = useClock()
  const chips: [string, string, string, string, string, string][] = [
    ['1#', '0', '0', '86', '20%', '58%'], ['3#', '0', '0', '41', '53%', '30%'],
    ['2#', '0', '0', '0', '39%', '8%'], ['4#', '0', '0', '0', '70%', '30%'],
    ['地下楼层', '0', '0', '1', '56%', '58%'], ['地下停车场', '0', '0', '0', '50%', '46%']
  ]
  return (
    <div className="adm-main">
      <div className="adm-sub">
        <div className="adm-sub__brand"><b>SUNWODA</b><i>欣旺达</i></div>
        <div className="adm-sub__title">能耗管理</div>
        <div className="adm-sub__right"><label className="eg-search"><input placeholder="搜索设备 / 区域" /></label><span className="eg-clock">{clock.time}</span></div>
      </div>
      <main className="eg-stage adm-stage">
        <div className="adm-mapblur adm-mapblur--clean" aria-hidden="true" />
        <div className="adm-map adm-map--clean" aria-hidden="true" />
        <div className="adm-mapshade" aria-hidden="true" />
        {chips.map(([l, a, b, c, left, top]) => (
          <div className="adm-chip" key={l} style={{ left, top }}>
            <span className="adm-chip__label">{l}</span>
            <span className="adm-chip__vals"><span>{a}</span><span>{b}</span><span>{c}</span></span>
          </div>
        ))}
        <section className="eg-panels">
          <div className="eg-panel">
            <div className="eg2-tabs" style={{ marginBottom: 6 }}>{['本月', '今日'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
            <div className="adm-stat4">
              {[['用电(kw.h)', '0'], ['用气(m³)', '0'], ['用水(吨)', '0'], ['用冷(kw)', '0']].map(([k, v]) => (
                <div key={k}><span>{k}</span><b>{v}</b></div>
              ))}
            </div>
          </div>
          <div className="eg-panel">
            <h3>负荷趋势 <span className="adm-panel__sub">电流趋势　电压趋势</span></h3>
            <div className="adm-chartbox"><EmptyArt tone="dark" text="暂无数据" /></div>
          </div>
          <div className="eg-panel">
            <div className="adm-stat4">
              {[['线电压告警', '0'], ['电量超标告警', '0'], ['负荷告警', '0'], ['电流告警', '0']].map(([k, v]) => (
                <div key={k}><span>{k}</span><b>{v}</b></div>
              ))}
            </div>
            <div className="adm-minihead" style={{ gridTemplateColumns: '1fr 1.4fr 1fr' }}><span>告警类型</span><span>告警信息</span><span>更新时间</span></div>
            <EmptyArt tone="dark" text="暂无数据" />
          </div>
        </section>
        <aside className="eg-right">
          <div className="eg-stats">
            {[['全部（件）', '132', 'blue'], ['在线（件）', '0', 'green'], ['故障（件）', '0', 'gold'], ['离线（件）', '132', 'red']].map(([k, v, t]) => (
              <div className={`eg-stat eg-stat--${t}`} key={k}><span>{k}</span><b>{v}</b><i /></div>
            ))}
          </div>
          <div className="eg-actions">
            {energyActions.map(([l, k]) => <button key={k} onClick={() => onOpen(k)}>{l}</button>)}
          </div>
        </aside>
      </main>
    </div>
  )
}

/* ========================================================= 智慧环境 */
function EnvDashboard({ onOpen }: { onOpen: (k: string) => void }) {
  const clock = useClock()
  const pollutants = ['二氧化硫(SO2)', '二氧化氮(NO2)', '一氧化碳(CO)', '臭氧(O3)', 'PM10', 'PM2.5', '总悬浮颗粒物(TSP)', '氮氧化物(NOx)', '铅(Pb)', '苯并(a)芘(BaP)']
  return (
    <div className="adm-main">
      <div className="adm-sub">
        <div className="adm-sub__brand"><b>SUNWODA</b><i>欣旺达</i></div>
        <div className="adm-sub__title">智慧环境</div>
        <div className="adm-sub__right"><label className="eg-search"><input placeholder="请输入设备编号" /></label><span className="eg-clock">{clock.time}</span></div>
      </div>
      <main className="eg-stage adm-stage">
        <div className="adm-mapblur adm-mapblur--clean" aria-hidden="true" />
        <div className="adm-map adm-map--clean" aria-hidden="true" />
        <div className="adm-mapshade" aria-hidden="true" />
        <section className="eg-panels">
          <div className="eg-panel">
            <h3>当前平均温湿度</h3>
            <div className="adm-kpi2">
              <div className="adm-kpi4"><span>温度</span><b>21<i>℃</i></b></div>
              <div className="adm-kpi4"><span>湿度</span><b>45<i>%</i></b></div>
            </div>
          </div>
          <div className="eg-panel">
            <h3>今日分时段室内平均温度</h3>
            <div className="adm-chartbox adm-chartbox--line"><i /><i /><i /><i /><i /><i /></div>
          </div>
          <div className="eg-panel">
            <h3>污染物含量</h3>
            <div className="adm-pollut">
              {pollutants.map((p) => <div key={p}><span>{p}</span><b>829</b></div>)}
            </div>
          </div>
        </section>
        <aside className="eg-right">
          <div className="eg-stats">
            {[['全部（件）', '20', 'blue'], ['在线（件）', '20', 'green'], ['故障（件）', '20', 'gold'], ['离线（件）', '20', 'red']].map(([k, v, t]) => (
              <div className={`eg-stat eg-stat--${t}`} key={k}><span>{k}</span><b>{v}</b><i /></div>
            ))}
          </div>
          <div className="eg-actions"><button onClick={() => onOpen('envDevice')}>设备管理</button></div>
        </aside>
      </main>
    </div>
  )
}

/* ========================================================= 动环监测 */
function MonitorDashboard({ onOpen }: { onOpen: (k: string) => void }) {
  const clock = useClock()
  return (
    <div className="adm-main">
      <div className="adm-sub">
        <div className="adm-sub__brand"><b>SUNWODA</b><i>欣旺达</i></div>
        <div className="adm-sub__title">动环监测</div>
        <div className="adm-sub__right"><span className="eg-clock">{clock.time}</span></div>
      </div>
      <main className="eg-stage adm-stage adm-stage--room">
        <div className="adm-roomgrid" aria-hidden="true" />
        <section className="eg-panels">
          <div className="eg-panel">
            <h3>今日告警情况</h3>
            <div className="adm-kpi3">
              <div><span>告警总数</span><b>29<i>次</i></b></div>
              <div><span>待处理</span><b>24<i>个</i></b></div>
              <div><span>已处理</span><b>5<i>个</i></b></div>
            </div>
          </div>
          <div className="eg-panel">
            <h3>今日进出机房情况</h3>
            <div className="adm-kpi3">
              <div><span>总人数</span><b>82<i>次</i></b></div>
              <div><span>已进入</span><b>70<i>人</i></b></div>
              <div><span>待进入</span><b>12<i>人</i></b></div>
            </div>
          </div>
          <div className="eg-panel">
            <h3>告警信息</h3>
            <div className="adm-vlist adm-vlist--monitor">
              <div className="adm-vlist__row adm-vlist__row--head"><span>告警类型</span><span>告警内容</span><span>状态</span><span>告警时间</span></div>
              {Array.from({ length: 4 }, (_, i) => (
                <div className="adm-vlist__row" key={i}><span>周界告警</span><span>黑名单人员出入</span><span>{i === 2 ? '已处理' : '待处理'}</span><span>2023.09.10 14:25</span></div>
              ))}
            </div>
          </div>
          <div className="eg-panel">
            <div className="adm-cam-grid">
              {['1号摄像头', '2号摄像头', '3号摄像头', '4号摄像头'].map((c) => <div key={c}><i>{c}</i><em>编号：26336</em></div>)}
            </div>
          </div>
        </section>
        <div className="adm-roomcenter">
          <div className="adm-roomtitle">机房实时状态</div>
          <div className="adm-gauge-row">
            {[['1.2', 'PUE'], ['26℃', '室内平均温度'], ['20%RH', '室内平均湿度']].map(([v, l]) => (
              <div className="adm-gauge" key={l}><div className="adm-gauge__ring"><b>{v}</b></div><span>{l}</span></div>
            ))}
          </div>
          <div className="adm-roomisland" aria-hidden="true">
            {Array.from({ length: 4 }, (_, i) => <span key={i} className="adm-rackrow" />)}
          </div>
        </div>
        <aside className="eg-right">
          <div className="eg-stats">
            {[['全部（件）', '22', 'blue'], ['告警（件）', '2', 'red'], ['故障（件）', '1', 'gold'], ['离线（件）', '2', 'gray']].map(([k, v, t]) => (
              <div className={`eg-stat eg-stat--${t}`} key={k}><span>{k}</span><b>{v}</b><i /></div>
            ))}
          </div>
          <div className="adm-devrates">
            {[['空调', '1台'], ['监控设备', '8台'], ['烟感', '6个'], ['喷淋', '2个'], ['门禁', '2个'], ['温湿度感应', '3个']].map(([k, v]) => (
              <div key={k}><span>{k}</span><b>{v}</b></div>
            ))}
          </div>
          <div className="eg-actions">{monitorActions.map(([l, k]) => <button key={k} onClick={() => onOpen(k)}>{l}</button>)}</div>
        </aside>
      </main>
    </div>
  )
}

/* ========================================================= 智慧照明 */
function LightingDashboard({ onOpen }: { onOpen: (k: string) => void }) {
  const clock = useClock()
  const offline = ['B2-1-AL主传感器176', 'B2-1-AL开关模块', 'B2-2-AL主传感器124', 'B2-2-AL开关模块', 'B2-3-AL主传感器154', 'B2-3-AL开关模块', 'B2-4-AL主传感器165', 'B2-4-AL开关模块', 'B3-1-AL主传感器059']
  return (
    <div className="adm-main">
      <div className="adm-sub">
        <div className="adm-sub__brand"><b>SUNWODA</b><i>欣旺达</i></div>
        <div className="adm-sub__title">智慧照明</div>
        <div className="adm-sub__right"><span className="eg-clock">{clock.time}</span></div>
      </div>
      <main className="eg-stage adm-stage adm-stage--room">
        <div className="adm-roomgrid" aria-hidden="true" />
        <div className="adm-floorplan" aria-hidden="true" />
        <div className="adm-floor-tabs">{['B2', 'B3'].map((f, i) => <button key={f} className={i === 0 ? 'is-active' : ''}>{f}</button>)}</div>
        <section className="eg-panels">
          <div className="eg-panel">
            <h3>本层回路情况</h3>
            <div className="adm-kpi3">
              <div><span>总回路</span><b>44<i>个</i></b></div>
              <div><span>开</span><b>0<i>个</i></b></div>
              <div><span>关</span><b>44<i>个</i></b></div>
            </div>
          </div>
          <div className="eg-panel">
            <h3>今日异常告警</h3>
            <div className="adm-stat4">
              {[['告警总数', '0'], ['待处理', '0'], ['已处理', '0'], ['无需处理', '0']].map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
            </div>
            <div className="adm-minihead" style={{ gridTemplateColumns: '1.2fr .7fr 1fr' }}><span>告警内容</span><span>状态</span><span>更新时间</span></div>
            <EmptyArt tone="dark" text="暂无数据" />
          </div>
        </section>
        <aside className="eg-right">
          <div className="eg-stats">
            {[['全部', '24', 'blue'], ['在线', '0', 'green'], ['离线', '24', 'red']].map(([k, v, t]) => (
              <div className={`eg-stat eg-stat--${t}`} key={k}><span>{k}</span><b>{v}</b><i /></div>
            ))}
          </div>
          <div className="eg-panel adm-offline">
            <h3>离线列表</h3>
            {offline.map((o) => <div className="adm-offline__row" key={o}><span>B2</span><b>{o}</b><i>离线</i></div>)}
          </div>
          <div className="eg-actions">{lightingActions.map(([l, k]) => <button key={k} onClick={() => onOpen(k)}>{l}</button>)}</div>
        </aside>
      </main>
    </div>
  )
}

/* ========================================================= 工务设备管理 */
function FacilityDashboard() {
  return (
    <>
      <div className="adm-fac-top">
        <Card>
          <div className="adm-fac-kpis">
            <div><span>设备告警数量</span><b className="is-gold">830</b></div>
            <div><span>设备数量</span><b className="is-blue">222</b></div>
          </div>
          <div className="adm-fac-alarm">
            <div className="adm-fac-alarm__head"><b>今日告警情况</b></div>
            <div className="adm-fac-alarm__stats"><div><b>25</b><span>告警总数</span></div><div><b>5</b><span>已处理</span></div><div><b>15</b><span>待处理</span></div></div>
            <Table cols={['告警设备类型', '告警信息', '更新时间'].map((l) => ({ label: l, width: 'minmax(0,1fr)' }))} rows={[
              ['低压', '低压设备状态异常', '2021-12-15 16:20:30'],
              ['电梯', '电梯故障', '2021-12-15 16:20:30'],
              ['真空机组', '真空机组异常', '2021-12-15 16:20:30'],
              ['制冷机', '制冷机参数异常', '2021-12-15 16:20:30'],
              ['暖通', '暖通设备参数异常', '2021-12-15 16:20:30']
            ]} />
          </div>
        </Card>
        <Card>
          <div className="adm-fac-charthead"><b>设备统计</b><span className="adm-pills"><button className="adm-pill is-active">设备分类统计</button><button className="adm-pill">按楼栋/楼层统计</button></span></div>
          <div className="adm-fac-bars">
            {[['1#', 40], ['2#', 63], ['3#', 62], ['4#', 80], ['地下楼层', 60], ['地下停车场', 26], ['出入通道', 60]].map(([l, v]) => (
              <div key={l}><i style={{ height: `${v}%` }} /><span>{l}</span></div>
            ))}
          </div>
        </Card>
      </div>
      <Card>
        <div className="adm-fac-charthead"><b>设备报修工单数量 / 设备告警次数</b><span className="adm-pills"><button className="adm-pill is-active">今日</button><button className="adm-pill">最近7天</button><button className="adm-pill">最近15天</button></span></div>
        <div className="adm-fac-line">
          {Array.from({ length: 14 }, (_, i) => <i key={i} style={{ bottom: `${35 + (i % 4) * 10}%`, left: `${(i / 13) * 92 + 4}%` }} />)}
        </div>
      </Card>
    </>
  )
}

/* ========================================================= 能耗/动环/照明通用列表页 */
function GenericCarbonList({ page, notify }: { page: string; notify: (m: string) => void }) {
  const title = subTitle[page]
  const rows = [
    ['1', '测试数据1', '正常', '2026-12-11 09:30:00'],
    ['2', '测试数据2', '正常', '2026-12-10 16:20:00'],
    ['3', '测试数据3', '停用', '2026-12-09 11:05:00']
  ].map((r) => [...r, <span className="adm-ops">{link('查看', () => notify('查看详情'))}{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}</span>])
  return (
    <Card>
      <div className="eg2-filters eg2-filters--wrap">
        <Field label="关键字："><Input placeholder="请输入" /></Field>
        <Field label="状态："><Select /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn>
        </div>
      </div>
      <div className="adm-toolbar"><b>{title}</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增')}>新 增</Btn><Btn onClick={() => notify('导出')}>导 出</Btn></div></div>
      <Table minWidth={1000} cols={['序号', '名称', '状态', '更新时间', '操作'].map((l) => ({ label: l, width: l === '序号' ? '60px' : l === '操作' ? '170px' : 'minmax(0,1fr)' }))} rows={rows} />
      <Pager total={3} pageSize={10} pages={1} />
    </Card>
  )
}
