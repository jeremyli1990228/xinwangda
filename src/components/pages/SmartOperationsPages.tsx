import { useEffect, useState } from 'react'
import { useUi, type ViewState } from '../../ui/UiProvider'
import { AdminShell, Crumb, EmptyArt, Pager, Table, link, useClock, type SideItem } from './AdminShell'
import { Btn, Card, Field, Input, Select } from './EntranceGuardSubPages'
import './adminModules.css'

export const opsMenu: SideItem[] = [
  { key: 'hardware', label: '硬件管理' },
  { key: 'cockpit', label: '领导驾驶舱', expandable: true },
  { key: 'training', label: '培训数据', level: 1 },
  { key: 'logistics', label: '大数据物流', level: 1 },
  { key: 'manage', label: '经管系统', level: 1 },
  { key: 'hr', label: '人力资源', level: 1 },
  { key: 'audit', label: '大数据审计', level: 1 },
  { key: 'workorder', label: '智能工单', expandable: true },
  { key: 'woType', label: '工单类型管理', level: 1 },
  { key: 'woStat', label: '工单统计分析', level: 1 },
  { key: 'woFound', label: '我创建的工单', level: 1 },
  { key: 'woHandle', label: '我处理的工单', level: 1 },
  { key: 'woSuper', label: '我的督办', level: 1 },
  { key: 'english', label: '测试英文', expandable: true },
  { key: 'inspect', label: '智能巡检' }
]

const keyRoute: Record<string, ViewState> = {
  hardware: { name: 'hardware', page: 'dashboard' },
  training: { name: 'cockpit', page: 'training/l' },
  logistics: { name: 'cockpit', page: 'logistics' },
  manage: { name: 'cockpit', page: 'manage' },
  hr: { name: 'cockpit', page: 'hr' },
  audit: { name: 'cockpit', page: 'audit' },
  woType: { name: 'workorder', page: 'typeManagement' },
  woStat: { name: 'workorder', page: 'statisticalAnalysis' },
  woFound: { name: 'workorder', page: 'foundWorkOrder' },
  woHandle: { name: 'workorder', page: 'handleWorkOrder' },
  woSuper: { name: 'workorder', page: 'superviseWorkOrder' },
  inspect: { name: 'pda' }
}

export function useOpsMenu() {
  const { navigate, notify } = useUi()
  return (key: string) => {
    if (key === 'cockpit') navigate({ name: 'cockpit', page: 'training/l' })
    else if (key === 'workorder') navigate({ name: 'workorder', page: 'typeManagement' })
    else if (key === 'english') notify('「测试英文」暂未开放')
    else if (keyRoute[key]) navigate(keyRoute[key])
  }
}

function OpsFrame({ active, children }: { active: string; children: React.ReactNode }) {
  const onMenu = useOpsMenu()
  return (
    <AdminShell tab="智慧运营" menu={opsMenu} active={active} onMenu={onMenu} wideNav>
      {children}
    </AdminShell>
  )
}

/* ========================================================= 领导驾驶舱 · 培训数据 */
const trainingTabs = [
  ['技能认定', 'training/s'],
  ['上岗证', 'training/w'],
  ['培训计划', 'training/t'],
  ['讲师管理', 'training/l']
]

const rightMetrics = [
  ['总用户', '302', '人'], ['系统总访问次数', '6', '次'], ['累计活动参加人数', '853', '人'], ['累计课程学习人数', '396136645', '人'],
  ['本月增加新用户', '0', '人'], ['本月访问次数', '0', '次'], ['本月新增活动数', '0', '次'], ['本月新增课程数', '0', '门']
]

export function CockpitModule({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'training/l')
  useEffect(() => setPage(init || 'training/l'), [init])
  const { closeView, navigate } = useUi()
  const clock = useClock()
  const isTraining = page.startsWith('training')

  const activeKey = page === 'logistics' ? 'logistics' : page === 'manage' ? 'manage' : page === 'hr' ? 'hr' : page === 'audit' ? 'audit' : 'training'

  const body = (() => {
    if (!isTraining) {
      const titles: Record<string, string> = { logistics: '大数据物流', manage: '经管系统', hr: '人力资源', audit: '大数据审计' }
      const title = titles[page] || '领导驾驶舱'
      if (page === 'logistics') {
        return (
          <div className="adm-main">
            <div className="adm-sub">
              <div className="adm-sub__brand"><b>SUNWODA</b><i>欣旺达</i></div>
              <div className="adm-sub__title">大数据物流</div>
              <div className="adm-sub__right"><span className="eg-clock">{clock.time}</span></div>
            </div>
            <main className="eg-stage adm-stage">
              <div className="adm-mapblur adm-mapblur--clean" aria-hidden="true" />
              <div className="adm-map adm-map--clean" aria-hidden="true" />
              <div className="adm-mapshade" aria-hidden="true" />
              <section className="eg-panels" style={{ width: 320 }}>
                <div className="eg-panel"><h3>物流规划模块</h3><div className="adm-kpi6" style={{ gridTemplateColumns: '1fr 1fr' }}>
                  {[['现有物流线路数', '0', '条'], ['本月新增线路数', '0', '条']].map(([k, v, u]) => <div className="adm-kpi4" key={k}><span>{k}</span><b>{v}</b><i>{u}</i></div>)}
                </div></div>
                <div className="eg-panel"><h3>物流执行模块</h3><div className="adm-kpi6" style={{ gridTemplateColumns: '1fr 1fr' }}>
                  {[['本年度交付量', '0', '车'], ['本月度交付量', '0', '车'], ['当前在途量', '0', '车'], ['本年交付达成率', '0.00', '%']].map(([k, v, u]) => <div className="adm-kpi4" key={k}><span>{k}</span><b>{v}</b><i>{u}</i></div>)}
                </div></div>
                <div className="eg-panel"><h3>关务模块</h3><div className="adm-kpi6" style={{ gridTemplateColumns: '1fr 1fr' }}>
                  {[['出口报关单量', '0', '单'], ['进口报关单量', '0', '单'], ['商品归类总量', '0', '单'], ['获AEO高认企业', '0', '家']].map(([k, v, u]) => <div className="adm-kpi4" key={k}><span>{k}</span><b>{v}</b><i>{u}</i></div>)}
                </div></div>
                <div className="eg-panel"><h3>VMI仓模块 · 总数量 29 个</h3>
                  <div className="adm-rankrows">{['中国 20', '越南 1', '印度 3', '西班牙 2', '摩洛哥 2', '鹿特丹 1'].map((t, i) => <div className="adm-rankrow adm-rankrow--named" key={t}><span className="adm-rankrow__no">{i + 1}</span><span className="adm-rankrow__name">{t}</span><span className="adm-rankrow__val">{t.split(' ')[1]}个</span></div>)}</div>
                </div>
              </section>
            </main>
          </div>
        )
      }
      return (
        <div className="adm-light">
          <Crumb items={[{ label: '首页', onClick: closeView }, { label: '领导驾驶舱', onClick: () => navigate({ name: 'cockpit', page: 'training/l' }) }, { label: title }]} />
          <Card><div className="adm-toolbar"><b>{title}</b></div><div className="adm-empty">暂无数据</div></Card>
        </div>
      )
    }

    // 培训数据：讲师管理 / 培训计划 / 上岗证 / 技能认定
    const leftTop = (() => {
      if (page === 'training/t') {
        return (
          <div className="eg-panel"><h3>培训计划统计</h3>
            <div className="adm-kpi6" style={{ gridTemplateColumns: '1fr 1fr' }}>
              {[['本年计划课程', '0', '门'], ['本年已达成课程', '0', '门'], ['本月计划课程', '0', '门'], ['本月已达成课程', '0', '门'], ['本年新增课程', '0', '门'], ['本月新增课程', '0', '门']].map(([k, v, u]) => <div className="adm-kpi4" key={k}><span>{k}</span><b>{v}</b><i>{u}</i></div>)}
            </div>
          </div>
        )
      }
      if (page === 'training/w') {
        return <div className="eg-panel"><h3>上岗证获证情况</h3><div className="adm-kpi6" style={{ gridTemplateColumns: '1fr 1fr' }}>
          {[['总获证人数', '494', '人'], ['本月新获证人数', '0', '人']].map(([k, v, u]) => <div className="adm-kpi4" key={k}><span>{k}</span><b>{v}</b><i>{u}</i></div>)}
        </div></div>
      }
      if (page === 'training/s') {
        return <div className="eg-panel"><h3>人数统计</h3><div className="adm-kpi6" style={{ gridTemplateColumns: '1fr 1fr' }}>
          {[['总认定人数', '430', '人'], ['本月新增认定人数', '0', '人']].map(([k, v, u]) => <div className="adm-kpi4" key={k}><span>{k}</span><b>{v}</b><i>{u}</i></div>)}
        </div></div>
      }
      return <div className="eg-panel"><h3>讲师人数统计</h3><div className="adm-kpi6" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {[['讲师总人数', '368', '人'], ['本月活跃讲师', '0', '人']].map(([k, v, u]) => <div className="adm-kpi4" key={k}><span>{k}</span><b>{v}</b><i>{u}</i></div>)}
      </div></div>
    })()

    const leftSecond = (() => {
      if (page === 'training/l') {
        return <div className="eg-panel"><h3>讲师等级分布</h3>
          <div className="adm-rankrows">{[['中级', '46'], ['初级', '45'], ['高级', '15'], ['资深', '10']].map(([k, v]) => <div className="adm-rankrow adm-rankrow--named" key={k}><span className="adm-rankrow__no">•</span><span className="adm-rankrow__name">{k}</span><span className="adm-rankrow__bar"><i style={{ width: `${(Number(v) / 46) * 100}%` }} /></span><span className="adm-rankrow__val">{v}人</span></div>)}</div>
        </div>
      }
      if (page === 'training/w') {
        return <div className="eg-panel"><h3>各岗位获证人数对比分析（TOP10）</h3><EmptyArt tone="dark" text="暂无数据" /></div>
      }
      if (page === 'training/s') {
        return <div className="eg-panel"><h3>认定主体分布</h3><EmptyArt tone="dark" text="暂无数据" /></div>
      }
      return <div className="eg-panel"><h3>课程培训情况</h3><div className="adm-minihead" style={{ gridTemplateColumns: '1.4fr 1fr 1fr 1fr 1fr' }}><span>课程名称</span><span>实际参训人数</span><span>培训时长</span><span>平均满意度</span><span>培训时间</span></div><EmptyArt tone="dark" text="暂无数据" /></div>
    })()

    return (
      <div className="adm-main">
        <div className="adm-sub">
          <div className="adm-sub__brand"><b>SUNWODA</b><i>欣旺达</i></div>
          <div className="adm-sub__title">欣享学堂数据可视</div>
          <div className="adm-sub__right"><span className="eg-clock">{clock.time}</span></div>
        </div>
        <main className="eg-stage adm-stage">
          <div className="adm-mapblur adm-mapblur--china" aria-hidden="true" />
          <div className="adm-map adm-map--china" aria-hidden="true" />
          <div className="adm-mapshade" aria-hidden="true" />
          <div className="adm-training-top">
            {rightMetrics.map(([k, v, u]) => (
              <div key={k}><span>{k}</span><b>{v}<i>{u}</i></b></div>
            ))}
          </div>
          <div className="adm-training-label">{page === 'training/t' ? '培训计划' : page === 'training/w' ? '上岗证' : page === 'training/s' ? '技能认定' : '讲师人数'}</div>
          <section className="eg-panels adm-training-left">
            <div className="eg-panel"><h3>筛选</h3>
              <div className="adm-training-filters"><span>2026</span><span>12月</span><span>请选择集团</span><span>请选择二级部门</span></div>
            </div>
            {leftTop}
            {leftSecond}
          </section>
          <aside className="eg-right adm-training-right">
            {page === 'training/s' ? (
              <>
                <div className="eg-panel"><h3>资质情况</h3><EmptyArt tone="dark" text="暂无数据" /></div>
                <div className="eg-panel"><h3>各工种获证人数</h3><EmptyArt tone="dark" text="暂无数据" /></div>
              </>
            ) : (
              <>
                <div className="eg-panel"><h3>讲师园区分布(top5)</h3><div className="adm-rankrows">{[['石龙仔园区', '368'], ['光明园区', '0'], ['南京基地', '0'], ['惠州园区', '0'], ['其他', '0']].map(([k, v], i) => <div className="adm-rankrow adm-rankrow--named" key={k}><span className="adm-rankrow__no">{i + 1}</span><span className="adm-rankrow__name">{k}</span><span className="adm-rankrow__bar"><i style={{ width: `${(Number(v) / 368) * 100}%` }} /></span><span className="adm-rankrow__val">{v}人</span></div>)}</div></div>
                <div className="eg-panel"><h3>讲师部门分布(top5)</h3><div className="adm-rankrows">{[['电池事业二部', '139'], ['制造中心', '40'], ['行政中心', '19'], ['欣动能源', '18'], ['品质中心', '16']].map(([k, v], i) => <div className="adm-rankrow adm-rankrow--named" key={k}><span className="adm-rankrow__no">{i + 1}</span><span className="adm-rankrow__name">{k}</span><span className="adm-rankrow__bar"><i style={{ width: `${(Number(v) / 139) * 100}%` }} /></span><span className="adm-rankrow__val">{v}人</span></div>)}</div></div>
              </>
            )}
          </aside>
          <div className="adm-training-tabs">
            {trainingTabs.map(([t, p]) => <button key={p} className={page === p ? 'is-active' : ''} onClick={() => navigate({ name: 'cockpit', page: p })}>{t}</button>)}
          </div>
        </main>
      </div>
    )
  })()

  return <OpsFrame active={activeKey}>{body}</OpsFrame>
}

/* ========================================================= 智能工单 */
const activeWoKey: Record<string, string> = {
  typeManagement: 'woType',
  statisticalAnalysis: 'woStat',
  foundWorkOrder: 'woFound',
  handleWorkOrder: 'woHandle',
  superviseWorkOrder: 'woSuper'
}

export function WorkOrderModule({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'typeManagement')
  useEffect(() => setPage(init || 'typeManagement'), [init])
  const { closeView, notify, navigate } = useUi()

  const body = (() => {
    if (page === 'typeManagement') {
      const rows = [
        ['xzzhlgd55834', '行政综合类工单', '行政部门', '20', '1hqtr0de4w31wcs7kw2n0pcg719glfo4pgw0', '2026-01-29 17:10:56'],
        ['cs112709924', '测试1127', '测试小组', '3', '1hqtr0de4w31wcs7kw2n0pcg719glfo4pgw0', '2024-11-27 14:08:30'],
        ['gwgd53488', '石龙仔园区工务工单', '行政-工务', '96', '1hqtr0de4w31wcs7kw2n0pcg719glfo4pgw0', '2026-02-02 17:07:33'],
        ['zhyqgwgd53488', '智慧园区工务工单类型', '行政-工务', '3', '1hqtr0de4w31wcs7kw2n0pcg719glfo4pgw0', '2026-08-10 15:22:37'],
        ['cs2026112701407', '测试20261127', '测试小组', '3', '1hqtr0de4w31wcs7kw2n0pcg719glfo4pgw0', '2026-11-27 10:13:21'],
        ['cs26112720052', '测试261127', '信息中心', '3', '1hqtr0de4w31wcs7kw2n0pcg719glfo4pgw0', '2026-11-27 10:25:20'],
        ['eee12321300', 'eee123', '测试小组', '6', '1hqtr0de4w31wcs7kw2n0pcg719glfo4pgw0', '2024-12-12 15:52:01'],
        ['xxgd07715', '信息工单', '信息中心', '7', '1hqtr0de4w31wcs7kw2n0pcg719glfo4pgw0', '2024-12-17 18:08:28'],
        ['cs202510653', '测试2025', '测试小组', '3', '1hqtr0de4w31wcs7kw2n0pcg719glfo4pgw0', '2025-09-04 17:26:51'],
        ['stzg15428', '食堂整改', '行政-食堂', '50', '1hqtr0de4w31wcs7kw2n0pcg719glfo4pgw0', '2024-07-27 16:36:55']
      ]
      return (
        <div className="adm-light">
          <Crumb items={[{ label: '首页', onClick: closeView }, { label: '智能工单', onClick: () => navigate({ name: 'workorder', page: 'typeManagement' }) }, { label: '工单类型管理' }]} />
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="类别代码："><Input placeholder="请输入" /></Field>
              <Field label="类别名称："><Input placeholder="请输入" /></Field>
              <Field label="所属部门："><Input placeholder="请输入" /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn></div>
            </div>
            <div className="adm-toolbar"><b>工单类型列表</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增类别')}>新增类别</Btn><Btn onClick={() => notify('请选择类别')}>删 除</Btn></div></div>
            <Table minWidth={1100} cols={['序号', '类别代码', '类别名称', '所属部门', '处理时限', '相关流程ID', '添加时间', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '260px' : '130px' }))} rows={rows.map((r, i) => [String(i + 1), ...r, <span className="adm-ops">{link('增加下级', () => notify('增加下级'))}{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}{link('查看', () => notify('查看'))}</span>])} />
            <Pager total={22} pageSize={20} pages={2} />
          </Card>
        </div>
      )
    }

    if (page === 'statisticalAnalysis') {
      return (
        <div className="adm-light">
          <Crumb items={[{ label: '首页', onClick: closeView }, { label: '智能工单', onClick: () => navigate({ name: 'workorder', page: 'typeManagement' }) }, { label: '工单统计分析' }]} />
          <Card>
            <div className="eg2-tabs">{['今日', '本周', '本月', '全年'].map((t, i) => <button key={t} className={`eg2-tab${i === 2 ? ' is-active' : ''}`}>{t}</button>)}</div>
            <div className="adm-office-kpi" style={{ gridTemplateColumns: 'repeat(5,minmax(0,1fr))' }}>
              {[['工单总数', '0', '件'], ['待受理', '0', '件'], ['其中超时', '0', '件'], ['处理中', '0', '件'], ['其中超时', '0', '件'], ['已办结', '0', '件'], ['其中超时', '0', '件'], ['督办', '0', '件'], ['关闭工单', '0', '件']].map(([k, v, u], i) => <div key={i}><span>{k}</span><b>{v}<i>{u}</i></b></div>)}
            </div>
          </Card>
          <div className="adm-office-charts">
            <Card><div className="adm-card__head"><b>工单类型占比分析</b></div><div className="adm-chart">暂无数据</div></Card>
            <Card><div className="adm-card__head"><b>工单类型</b></div><div className="adm-chart">暂无数据</div></Card>
          </div>
          <Card><div className="adm-toolbar"><b>各类型工单数据统计分析</b></div><Table cols={['序号', '工单类型', '总工单数', '工单办结数', '办结率', '工单超时数', '超时占比率', '平均处置时长'].map((l) => ({ label: l, width: 'minmax(0,1fr)' }))} rows={[]} /></Card>
        </div>
      )
    }

    const cfg: Record<string, { title: string; tabs: string[]; active: number; cols: string[]; toolbar?: string }> = {
      foundWorkOrder: { title: '我创建的工单', tabs: ['草稿', '驳回', '处理中', '已办结', '已关闭'], active: 0, cols: ['序号', '工单编号', '工单标题', '工单类型', '上报人', '上报时间', '详细地址', '问题描述', '工单状态', '操作'], toolbar: '创建工单' },
      handleWorkOrder: { title: '我处理的工单', tabs: ['待处理', '已处理', '已办结', '已关闭'], active: 0, cols: ['序号', '工单编号', '处理时限', '工单标题', '工单类型', '上报人', '上报时间', '详细地址', '问题描述', '工单状态', '当前环节', '上一环节', '操作'], toolbar: '数据筛选' },
      superviseWorkOrder: { title: '我的督办', tabs: ['未督办', '已督办'], active: 0, cols: ['序号', '工单编号', '工单标题', '工单类型', '上报人', '上报时间', '详细地址', '问题描述', '工单状态', '督办环节', '督办原因情况', '操作'], toolbar: '导 出' }
    }
    const c = cfg[page] || cfg.foundWorkOrder
    return (
      <div className="adm-light">
        <Crumb items={[{ label: '首页', onClick: closeView }, { label: '智能工单', onClick: () => navigate({ name: 'workorder', page: 'typeManagement' }) }, { label: c.title }]} />
        <Card>
          <div className="eg2-tabs">{['今日', '本周', '本月', '全年'].map((t, i) => <button key={t} className={`eg2-tab${i === 2 ? ' is-active' : ''}`}>{t}</button>)}</div>
          <div className="eg2-tabs" style={{ marginTop: 6 }}>{c.tabs.map((t, i) => <button key={t} className={`eg2-tab${i === c.active ? ' is-active' : ''}`}>{t}</button>)}</div>
          <div className="eg2-filters eg2-filters--wrap">
            <Field label="工单标题："><Input placeholder="请输入" /></Field>
            <Field label="工单类型："><Select /></Field>
            <Field label="工单状态："><Select /></Field>
            <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn>{c.toolbar ? <Btn onClick={() => notify(c.toolbar as string)}>{c.toolbar}</Btn> : null}</div>
          </div>
          <Table
            minWidth={page === 'handleWorkOrder' ? 1200 : 1000}
            cols={c.cols.map((l) => ({
              label: l,
              width: l === '序号' ? '50px' : l === '操作' ? '90px' : page === 'handleWorkOrder' ? '110px' : 'minmax(0,1fr)'
            }))}
            rows={[]}
          />
          <Pager total={0} pageSize={10} pages={1} />
        </Card>
      </div>
    )
  })()

  return <OpsFrame active={activeWoKey[page] || 'woType'}>{body}</OpsFrame>
}

