import { useState } from 'react'
import { useUi } from '../../ui/UiProvider'
import { AdminShell, Crumb, Pager, Table, link, useClock, type SideItem } from './AdminShell'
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
  compliance: '碳履约'
}

export default function CarbonPage({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'dashboard')
  const { closeView, notify } = useUi()
  const clock = useClock()

  const open = (key: string) => {
    if (pageTitle[key]) setPage(key)
  }
  const onMenu = (key: string) => {
    if (key === 'carbon') setPage('dashboard')
    else notify(`正在打开「${menu.find((m) => m.key === key)?.label}」…`)
  }

  const chips: [string, string, string, string][] = [
    ['2#', '63673（tCO2e）', '46%', '4%'],
    ['3#', '63673（tCO2e）', '58%', '26%'],
    ['4#', '63673（tCO2e）', '72%', '30%'],
    ['地下停车场', '63673（tCO2e）', '60%', '42%'],
    ['地下楼层', '63673（tCO2e）', '60%', '52%'],
    ['1#', '63673（tCO2e）', '36%', '55%']
  ]

  return (
    <AdminShell tab="绿色低碳" menu={menu} active="carbon" onMenu={onMenu}>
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
      ) : (
        <div className="adm-light">
          <Crumb
            items={[
              { label: '首页', onClick: closeView },
              { label: '碳排放管理', onClick: () => setPage('dashboard') },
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
