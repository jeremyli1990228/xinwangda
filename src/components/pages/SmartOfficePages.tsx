import { useEffect, useState } from 'react'
import { useUi } from '../../ui/UiProvider'
import { AdminShell, Crumb, EmptyArt, Pager, Table, link, useClock, type SideItem } from './AdminShell'
import { Btn, Card, Field, Input, Select, Pills, regions } from './EntranceGuardSubPages'
import './adminModules.css'

const officeMenu: SideItem[] = [
  { key: 'space', label: '空间管理', char: '空' },
  { key: 'attendance', label: '考勤机管理', char: '考' },
  { key: 'environment', label: '环境管理', char: '环' },
  { key: 'vehicle', label: '车辆全生命周期管理', char: '车' },
  { key: 'test', label: '测试中文', char: '测' }
]

const floors = ['全部']

function useOfficeNav(active: string, setPage: (p: string) => void) {
  const { navigate } = useUi()
  return (key: string) => {
    if (key === active) {
      setPage('dashboard')
      return
    }
    if (key === 'space') navigate({ name: 'spaceManage', page: 'dashboard' })
    else if (key === 'attendance') navigate({ name: 'attendance', page: 'dashboard' })
    else if (key === 'environment') navigate({ name: 'environment', page: 'dashboard' })
    else if (key === 'vehicle') navigate({ name: 'vehicle', page: 'dashboard' })
    else if (key === 'test') navigate({ name: 'spaceManage', page: 'test' })
  }
}

function Stage({
  title,
  children,
  right,
  search = '请输入关键字'
}: {
  title: string
  children: React.ReactNode
  right?: React.ReactNode
  search?: string
}) {
  const clock = useClock()
  return (
    <div className="adm-main">
      <div className="adm-sub">
        <div className="adm-sub__brand">
          <b>SUNWODA</b>
          <i>欣旺达</i>
        </div>
        <div className="adm-sub__title">{title}</div>
        <div className="adm-sub__right">
          <label className="eg-search">
            <input placeholder={search} />
          </label>
          <span className="eg-clock">{clock.time}</span>
          {right}
        </div>
      </div>
      <main className="eg-stage adm-stage">
        <div className="adm-mapblur adm-mapblur--office" aria-hidden="true" />
        <div className="adm-map adm-map--office" aria-hidden="true" />
        <div className="adm-mapshade" aria-hidden="true" />
        {children}
      </main>
    </div>
  )
}

function Light({
  crumb,
  onBack,
  children
}: {
  crumb: string
  onBack?: () => void
  children: React.ReactNode
}) {
  const { closeView } = useUi()
  return (
    <div className="adm-light">
      <Crumb items={[{ label: '首页', onClick: closeView }, { label: crumb, onClick: onBack }]} />
      {children}
    </div>
  )
}

/* ========================================================= 考勤机管理 */
export function AttendanceModule({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'dashboard')
  useEffect(() => setPage(init || 'dashboard'), [init])
  const onMenu = useOfficeNav('attendance', setPage)
  const { notify } = useUi()

  const body = (() => {
    if (page === 'dashboard') {
      return (
        <Stage title="考勤机管理" search="搜索设备">
          <div className="adm-chip" style={{ left: '50%', top: '0.5%' }}>
            <span className="adm-chip__label">2#</span>
            <span className="adm-chip__vals">
              <span>0</span>
              <span>0</span>
              <span>45</span>
            </span>
          </div>
          <section className="eg-panels">
            <div className="eg-panel">
              <h3>今日告警</h3>
              <div className="adm-stat4">
                {[['告警总数', '0'], ['待处理', '0'], ['已处理', '0'], ['无需处理', '0']].map(([k, v]) => (
                  <div key={k}>
                    <span>{k}</span>
                    <b>{v}</b>
                  </div>
                ))}
              </div>
              <div className="adm-minihead" style={{ gridTemplateColumns: '1fr 1.4fr .7fr 1fr' }}>
                <span>告警类型</span>
                <span>告警信息</span>
                <span>状态</span>
                <span>更新时间</span>
              </div>
              <EmptyArt tone="dark" text="暂无数据" />
            </div>
          </section>
          <aside className="eg-right">
            <div className="eg-stats">
              {[['全部（件）', '65', 'blue'], ['在线（件）', '0', 'green'], ['故障（件）', '0', 'gold'], ['离线（件）', '65', 'red']].map(([k, v, t]) => (
                <div className={`eg-stat eg-stat--${t}`} key={k}><span>{k}</span><b>{v}</b><i /></div>
              ))}
            </div>
            <div className="eg-actions">
              <button onClick={() => setPage('device')}>设备管理</button>
            </div>
          </aside>
        </Stage>
      )
    }

    if (page === 'device') {
      const devices = [
        ['1E306C0609FF', '石龙仔E栋5楼考勤机05#（暂停使用）', '海威达刷卡机', '1F', '石龙仔E栋5楼考勤机05#（暂停使用）'],
        ['000AAB000188', '石龙仔大门口考勤机（保安专用）（暂停使用）', '海威达刷卡机', '1F', '石龙仔大门口考勤机（保安专用）（暂停使用）'],
        ['HTBC350C000350', '石龙仔综8楼-勤', '云天励飞-考勤', '1F', '总部石龙仔园区_石龙仔园区考勤_综合楼_8F'],
        ['HTBC350C000172', '石龙仔综1楼东南-勤', '云天励飞-考勤', '1F', '总部石龙仔园区_石龙仔园区考勤_综合楼_1F'],
        ['HTBC350C000231', '石龙仔综1东侧2-勤', '云天励飞-考勤', '1F', '总部石龙仔园区_石龙仔园区考勤_综合楼_1F'],
        ['HTBC350C000234', '光明-高管餐厅-勤', '云天励飞-考勤', '1F', '光明园区_一食堂'],
        ['HTBC350C000289', '石龙仔高管食堂-勤', '云天励飞-考勤', '1F', '总部石龙仔园区_石龙仔园区考勤_综合楼_1F'],
        ['HTBC350C000219', '石龙仔生产B栋3楼-勤', '云天励飞-考勤', '1F', '总部石龙仔园区_石龙仔园区考勤_B栋_3F'],
        ['HTBC350C000332', '石龙仔生产C栋1楼-勤', '云天励飞-考勤', '1F', '总部石龙仔园区_石龙仔园区考勤_C栋_1F'],
        ['HTBC350C000339', '石龙仔综5F东南-勤', '云天励飞-考勤', '1F', '总部石龙仔园区_石龙仔园区考勤_综合楼_5F']
      ]
      return (
        <Light crumb="考勤机管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-tabs">
              {['设备管理', '设备运行日志'].map((t, i) => (
                <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>
              ))}
            </div>
            <div className="eg2-region"><span className="eg2-region__label">一级区域：</span><Pills list={regions} /></div>
            <div className="eg2-region"><span className="eg2-region__label">二级区域：</span><Pills list={['全部', '楼栋']} /></div>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="设备编号："><Input placeholder="请输入" /></Field>
              <Field label="设备名称："><Input placeholder="请输入" /></Field>
              <div className="eg2-filters__btns">
                <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
                <Btn kind="primary" onClick={() => notify('查询完成：设备数量 65 个')}>查 询</Btn>
                <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
              </div>
            </div>
            <div className="eg2-toolbar"><span>设备数量 <b>65</b> 个 <em>|</em> 在线<b>0</b>个 离线<b>65</b>个</span></div>
            <Table
              minWidth={1120}
              cols={[
                { label: '序号', width: '50px' }, { label: '设备编号', width: '150px' },
                { label: '设备名称', width: 'minmax(210px,1.5fr)' }, { label: '设备类型', width: '150px' },
                { label: '设备位置', width: '80px' }, { label: '详细位置', width: 'minmax(200px,1.4fr)' },
                { label: '设备状态', width: '80px' }, { label: '操作', width: '160px' }
              ]}
              rows={devices.map((d, i) => [
                String(i + 1), d[0], d[1], d[2], d[3], d[4], '',
                <span className="adm-ops">{link('查看监控', () => notify('打开监控'))}{link('关联摄像头', () => notify('关联摄像头'))}</span>
              ])}
            />
            <Pager total={65} pageSize={10} pages={7} />
          </Card>
        </Light>
      )
    }

    if (page === 'details') {
      const rows = [
        ['1', '1111', '张三', '部门1', '正常', '正常', 'uvffd', '2024-01-05', '2024-01-05 09:39:48', '2024-01-05 17:39:51'],
        ['2', '1111', '张三', '部门1', '迟到', '迟到', 'uvffd', '2024-01-05', '2024-01-05 09:39:48', '2024-01-05 17:39:51'],
        ['3', '33', '李四', '部门1', '迟到', '迟到', 'uvffd', '2024-01-06', '2024-01-06 09:39:48', '2024-01-06 17:39:51']
      ]
      return (
        <Light crumb="考勤机管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="工号姓名："><Input placeholder="请输入" /></Field>
              <Field label="部门："><Select /></Field>
              <div className="eg2-filters__btns">
                <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
                <Btn kind="primary" onClick={() => notify('查询完成：共 3 条')}>查 询</Btn>
                <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
              </div>
            </div>
            <div className="adm-toolbar"><b>明细列表</b><div className="adm-toolbar__right"><Btn onClick={() => notify('正在导出考勤明细…')}>导 出</Btn></div></div>
            <Table
              minWidth={1180}
              cols={[
                { label: '序号', width: '50px' }, { label: '工号', width: '80px' }, { label: '姓名', width: '80px' },
                { label: '部门', width: '100px' }, { label: '考勤结果', width: '90px' }, { label: '考勤结果', width: '90px' },
                { label: '班次代码', width: '90px' }, { label: '考勤日期', width: '110px' },
                { label: '上班时间', width: '160px' }, { label: '下班时间', width: '160px' }, { label: '操作', width: '70px' }
              ]}
              rows={rows.map((r) => [...r, link('查看', () => notify('查看考勤明细'))])}
            />
            <Pager total={3} pageSize={10} pages={1} />
          </Card>
        </Light>
      )
    }

    if (page === 'statistics') {
      return (
        <Light crumb="考勤机管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="工号姓名："><Input placeholder="请输入" /></Field>
              <Field label="部门："><Select /></Field>
              <div className="eg2-filters__btns">
                <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
                <Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn>
                <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
              </div>
            </div>
            <div className="adm-toolbar"><b>考勤列表</b><div className="adm-toolbar__right"><Btn onClick={() => notify('正在导出考勤统计…')}>导 出</Btn></div></div>
            <Table
              minWidth={1400}
              cols={['序号', '出勤率', '工号', '姓名', '部门', '应出勤天(天)', '请假(天)', '迟到(次)', '早退(次)', '缺卡(次)', '补卡(次)', '加班(小时)', '缺勤(小时)', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : '100px' }))}
              rows={[]}
            />
            <Pager total={0} pageSize={10} pages={1} />
          </Card>
        </Light>
      )
    }

    if (page === 'analysis') {
      const kpis = [
        ['考勤率', '0', '%'], ['应出勤人数', '0', '人'], ['实际出勤人数', '0', '人'],
        ['迟到人数', '0', '人'], ['迟到率', '0', '%'], ['早退人数', '0', '人'],
        ['早退率', '0', '%'], ['请假人数', '0', '人'], ['请假率', '0', '%'],
        ['缺卡人数', '0', '人'], ['缺卡率', '0', '%'], ['加班人数', '0', '人'],
        ['加班率', '0', '%'], ['补卡人数', '0', '人'], ['补卡率', '0', '%']
      ]
      return (
        <Light crumb="考勤机管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="选择日期："><Input placeholder="请选择日期" /></Field>
              <Field label="考勤分析："><Select /></Field>
              <Field label="请选择部门："><Select /></Field>
            </div>
            <div className="adm-office-kpi" style={{ gridTemplateColumns: 'repeat(5,minmax(0,1fr))' }}>
              {kpis.map(([k, v, u]) => (
                <div key={k}><span>{k}</span><b>{v}<i>{u}</i></b></div>
              ))}
            </div>
          </Card>
          <Card>
            <div className="adm-toolbar"><b>部门考勤情况（TOP10）</b></div>
            <Table cols={['部门名称', '实际出勤', '考勤率', '迟到率', '请假率', '明细'].map((l) => ({ label: l, width: 'minmax(0,1fr)' }))} rows={[]} />
          </Card>
          <div className="adm-office-charts">
            <Card><div className="adm-card__head"><b>部门人均加班时长（TOP5）</b></div><div className="adm-chart">暂无数据</div></Card>
            <Card><div className="adm-card__head"><b>迟到时长分布分析</b></div><div className="adm-chart">暂无数据</div></Card>
          </div>
        </Light>
      )
    }

    // attendanceAlarm
    return (
      <Light crumb="考勤机管理" onBack={() => setPage('dashboard')}>
        <Card>
          <div className="eg2-filters eg2-filters--wrap">
            {['告警编号：', '设备编码：', '告警信息：', '告警设备名称：', '所在区域：'].map((l) => <Field label={l} key={l}><Input placeholder="请输入" /></Field>)}
            {['告警类型：', '告警级别：', '推送人员：', '推送方式：', '告警消息查阅状态：', '是否回执：', '是否回执超时：'].map((l) => <Field label={l} key={l}><Select /></Field>)}
            <Field label="告警时间："><Input placeholder="请选择时间" /></Field>
            <div className="eg2-filters__btns">
              <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
              <Btn kind="primary" onClick={() => notify('查询完成：暂无告警')}>查 询</Btn>
              <Btn kind="link" onClick={() => notify('收起筛选条件')}>收起 ∧</Btn>
            </div>
          </div>
          <div className="eg2-info"><i />告警消息: 待回执<b>0</b>个 <em>|</em> 未查阅<b>0</b>个<Btn onClick={() => notify('正在导出告警…')}>导 出</Btn></div>
          <Table
            minWidth={2380}
            cols={['序号', '告警编号', '告警设备编号', '告警设备名称', '告警类型', '告警级别', '告警消息', '推送人员', '责任人', '管理部门', '推送方式', '告警消息查阅状态', '是否回执', '回执内容', '是否回执超时', '告警时间', '回执时间', '操作'].map((l) => ({ label: l, width: l === '序号' ? '56px' : l === '告警消息' ? '320px' : '120px' }))}
            rows={[]}
          />
          <Pager total={0} pageSize={10} pages={1} />
        </Card>
      </Light>
    )
  })()

  return (
    <AdminShell tab="智慧办公" menu={officeMenu} active="attendance" onMenu={onMenu} wideNav>
      {body}
    </AdminShell>
  )
}

/* ========================================================= 环境管理 */
export function EnvironmentModule({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'dashboard')
  useEffect(() => setPage(init || 'dashboard'), [init])
  const onMenu = useOfficeNav('environment', setPage)
  const { notify, navigate } = useUi()

  const actions: [string, string][] = [
    ['作业区域', 'workingArea'], ['作业工具间监管', 'jobToolRoom'], ['作业区域分配', 'cleaningPostAssignment'],
    ['绿化信息', 'greeningInfo'], ['化粪池/隔油池管理', 'septicTankAndGreaseTrap'], ['生产垃圾', 'productionRefuse'],
    ['消杀管理', 'eliminationManagement'], ['环境计划申请', 'planApproval'], ['环境计划总结', 'plan'],
    ['清掏记录', 'clearRecords'], ['人员档案', 'personManage'], ['工具管理', 'tools'], ['环境巡检记录', 'pda']
  ]

  const envPlans = [
    ['-', '测试内容', '1', '阿萨德哈斯达哈v 啊哈哦怕', '管理员', '2024-02-01 16:18:24', '2024-02', '已评价', '这是个评价'],
    ['-', '测试内容', '21', '123', '管理员', '2024-02-04 10:35:28', '2024-06', '已评价', '同意'],
    ['0106测试1', '0106新增作业111', '0', '-', '管理员', '2024-02-19 10:32:26', '-', '待审批', '-'],
    ['测试内容', '测试', '11', '测试', '管理员', '2024-06-22 11:30:16', '2024-06', '待审批', '-'],
    ['0808测试类型', '0808测试作业内容001', '6', '<p>看就看看</p>', '管理员', '2024-08-08 11:34:26', '2024-07', '待审批', '-'],
    ['0808测试类型', '0808测试作业内容001', '1', '111', '管理员', '2024-08-08 14:01:59', '2024-08', '已审批通过', '-'],
    ['0808测试类型', '0808测试作业内容001', '3', '333333', '管理员', '2024-08-08 14:18:39', '2024-08', '待审批', '-'],
    ['0808测试类型', '0808测试作业内容002', '1', '111111111111111', '管理员', '2024-08-08 14:35:05', '2024-01', '待审批', '-'],
    ['0808测试类型', '0808测试作业内容002', '3', '无附件', '管理员', '2024-08-08 14:35:41', '2024-08', '待审批', '-'],
    ['测试内容', '测试', '1', '测试数据', '-', '2024-09-19 15:38:10', '2024-09', '待审批', '-']
  ]

  const planTable = (approval: boolean) => (
    <>
      <div className="eg2-tabs">
        {['全部', '待审批', '已通过', '已驳回', '已评价'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}
      </div>
      <div className="eg2-filters eg2-filters--wrap">
        <Field label="作业类型："><Select /></Field>
        <Field label="作业内容："><Select /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：共 26 条')}>查 询</Btn>
          <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
        </div>
      </div>
      <div className="adm-toolbar">
        <b>作业列表</b>
        <div className="adm-toolbar__right">
          {approval ? (
            <>
              <Btn kind="primary" onClick={() => notify('新增环境计划')}>新 增</Btn>
              <Btn onClick={() => notify('正在导出…')}>导 出</Btn>
              <Btn onClick={() => setPage('jobManage')}>作业类型管理</Btn>
            </>
          ) : (
            <Btn onClick={() => notify('正在导出…')}>导 出</Btn>
          )}
        </div>
      </div>
      <Table
        minWidth={1320}
        cols={['序号', '作业类型', '作业内容', '作业频率（次）', '作业描述', '填报人', '填报时间', '月计划', '状态', '作业评价', '操作'].map((l) => ({ label: l, width: l === '序号' ? '56px' : l === '作业描述' ? 'minmax(180px,1.4fr)' : '120px' }))}
        rows={envPlans.map((r, i) => [
          String(i + 1), ...r,
          <span className="adm-ops">
            {link('查看', () => notify('查看作业详情'))}
            {approval ? <>{link('编辑', () => notify('编辑作业'))}{link('删除', () => notify('删除作业'), true)}</> : r[7] === '待审批' ? link('审批', () => notify('打开审批窗口')) : link('评价', () => notify('打开评价窗口'))}
          </span>
        ])}
      />
      <Pager total={26} pageSize={10} pages={3} />
    </>
  )

  const body = (() => {
    if (page === 'dashboard') {
      return (
        <Stage title="环境管理" search="搜索区域 / 任务">
          <div className="adm-chip adm-chip--info" style={{ left: '46%', top: '0.5%' }}>
            <span className="adm-chip__label">2#</span>
            <span className="adm-chip__line">0个工作区域</span>
            <span className="adm-chip__line">今日值班保洁人员:<b>0</b>(人)</span>
            <span className="adm-chip__line">作业工具间:<b>0</b>(间)</span>
          </div>
          <section className="eg-panels">
            <div className="eg-panel">
              <h3>统计</h3>
              <div className="adm-kpi6">
                {[['工作区域', '300.00', '㎡'], ['作业工具间', '4', '个'], ['保洁人员', '30', '人'], ['绿植', '200.00', '㎡'], ['化粪池', '3', '个'], ['隔油池', '2', '个']].map(([k, v, u]) => (
                  <div className="adm-kpi4" key={k}><span>{k}</span><b>{v}</b><i>{u}</i></div>
                ))}
              </div>
            </div>
            <div className="eg-panel">
              <h3>环境巡检任务</h3>
              <div className="adm-stat4">
                {[['巡检任务数', '0'], ['未完成', '0'], ['已过期', '0'], ['今日已处理', '0']].map(([k, v]) => (
                  <div key={k}><span>{k}</span><b>{v}</b></div>
                ))}
              </div>
              <div className="adm-minihead" style={{ gridTemplateColumns: '1fr .7fr 1fr' }}><span>巡检任务名称</span><span>状态</span><span>计划巡检时间</span></div>
              <EmptyArt tone="dark" text="暂无数据" />
            </div>
          </section>
          <aside className="eg-right">
            <div className="eg-actions">
              {actions.map(([label, key]) => <button key={key} onClick={() => key === 'pda' ? navigate({ name: 'pda' }) : setPage(key)}>{label}</button>)}
            </div>
          </aside>
        </Stage>
      )
    }

    if (page === 'plan') return <Light crumb="环境管理" onBack={() => setPage('dashboard')}>{<Card>{planTable(false)}</Card>}</Light>
    if (page === 'planApproval') return <Light crumb="环境管理" onBack={() => setPage('dashboard')}>{<Card>{planTable(true)}</Card>}</Light>

    if (page === 'clearRecords') {
      const rows = [
        ['1', '1783752087700754434', '2024-06-22', '管理员(admin)', '2024-06-22 10:52:03'],
        ['2', '1736559908979384321', '2024-06-23', '管理员(admin)', '2024-06-22 11:00:40'],
        ['3', '1736559908979384321', '2024-06-26', '管理员(admin)', '2024-06-26 16:50:36'],
        ['4', '1768562341288751106', '2024-08-30', '管理员(admin)', '2024-08-08 15:13:21'],
        ['5', '1736559908979384321', '2024-08-08', '管理员(admin)', '2024-08-08 15:14:49'],
        ['6', '1768562341288751106', '2024-08-14', '管理员(admin)', '2024-08-14 16:31:55'],
        ['7', '1#化粪池', '2025-01-06', '管理员(admin)', '2025-01-07 11:16:47'],
        ['8', '2#化粪池', '2025-01-07', '管理员(admin)', '2025-01-07 16:54:21'],
        ['9', '1#隔油池', '2025-01-07', '管理员(admin)', '2025-01-07 17:01:16'],
        ['10', '1#隔油池', '2025-06-10', '管理员(admin)', '2025-06-10 16:31:16']
      ]
      return (
        <Light crumb="环境管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="清掏对象："><Select /></Field>
              <Field label="清掏时间："><Input placeholder="请选择时间" /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <div className="adm-toolbar"><b>清掏列表</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增清掏记录')}>新 增</Btn><Btn onClick={() => notify('请选择记录')}>删 除</Btn></div></div>
            <Table
              minWidth={980}
              cols={['序号', '清掏对象', '作业前照片', '作业后照片', '清掏时间', '录入人员', '创建时间', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '150px' : '120px' }))}
              rows={rows.map((r) => [...r, <span className="adm-ops">{link('查看', () => notify('查看'))}{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}</span>])}
            />
            <Pager total={10} pageSize={10} pages={1} />
          </Card>
        </Light>
      )
    }

    if (page === 'personManage') {
      const rows = [
        ['G2603052001', '廖松学', '-', '59', '441611196705172710', '13536273860'],
        ['G2506032004', '张正英', '-', '52', '512222197404247249', '13539887294'],
        ['G2506032020', '梁桥稳', '-', '65', '442526196101185510', '13528022317'],
        ['G2509062011', '牛稳祥', '-', '59', '532523196709190214', '18344034968'],
        ['G2605112003', '张富安', '-', '32', '441302199403142015', '17722924473'],
        ['G2402212005', '梁焕渠', '-', '42', '44132219841001555X', '13502263062'],
        ['G2506032007', '李月笑', '-', '58', '442526196802045529', '13217523596'],
        ['G2506032009', '梁远梅', '-', '57', '452501196909044424', '13612777313'],
        ['G2506032013', '陈秀兰', '-', '53', '441322197303095529', '13542760307'],
        ['G2507012001', '刘金花', '-', '59', '432822196709248347', '15096151486']
      ]
      return (
        <Light crumb="环境管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="工号："><Input placeholder="请输入" /></Field>
              <Field label="姓名："><Input placeholder="请输入" /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <div className="eg2-info"><i />总人数 <b>127</b> 个 | 绿化人员：<b>29</b> 个 保洁人员：<b>95</b> 个 消杀人员：<b>3</b> 个</div>
            <div className="adm-toolbar"><b>人员列表</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增人员')}>新 增</Btn><Btn onClick={() => notify('请选择人员')}>删 除</Btn><Btn onClick={() => notify('导入')}>导 入</Btn><Btn onClick={() => notify('导出')}>导 出</Btn></div></div>
            <Table
              minWidth={1120}
              cols={['序号', '工号', '姓名', '性别', '年龄', '身份证', '照片', '手机号', '人员类型', '上级', '创建时间', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '身份证' ? '170px' : l === '操作' ? '150px' : '100px' }))}
              rows={rows.map((r, i) => [String(i + 1), ...r, '管理员(G2605112003)', '2026-05-21 15:52:55', <span className="adm-ops">{link('查看', () => notify('查看'))}{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}</span>])}
            />
            <Pager total={127} pageSize={10} pages={13} />
          </Card>
        </Light>
      )
    }

    if (page === 'tools') {
      const rows = [
        ['导入时间测试', '12', '件', '清洁工具', '33311121', '2025-05-01'],
        ['0623开发测试', '1', '把', '清洁工具', 'david00002', '2025-06-12'],
        ['0623大卫拖把', '3', '把', '清洁工具', 'david00001', '2025-06-23'],
        ['扫把', '200', '把', '清洁工具', '3534645756', '2025-06-23'],
        ['3', '3', '非洲大裂谷', '园区绿化工具', 'LAIZIFEIZHOU0001', '2025-06-11'],
        ['12312', '12312', '123', '清洁工具', '123', '2024-08-19'],
        ['扫把', '7', '件', '清洁工具', '871823', '2024-08-08'],
        ['扫把2', '8', '件', '清洁工具', '871824', '2024-08-09'],
        ['垃圾箱', '3', '个', '清洁工具', '445123', '2024-08-08'],
        ['测试导入工具1', '1', '件', '清洁工具', '123', '2024-06-22']
      ]
      return (
        <Light crumb="环境管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="工具名称："><Input placeholder="请输入" /></Field>
              <Field label="工具类型："><Select /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <div className="adm-toolbar"><b>工具列表</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增工具')}>新 增</Btn><Btn onClick={() => notify('请选择工具')}>删 除</Btn><Btn onClick={() => notify('导出')}>导 出</Btn><Btn onClick={() => notify('导入')}>导 入</Btn></div></div>
            <Table
              minWidth={1080}
              cols={['序号', '照片', '工具名称', '数量', '单位', '工具类型', '购置单号', '购置时间', '录入人员', '创建时间', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '150px' : '100px' }))}
              rows={rows.map((r, i) => [String(i + 1), '-', ...r, '管理员(admin)', '2025-06-24 14:56:38', <span className="adm-ops">{link('查看', () => notify('查看'))}{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}</span>])}
            />
            <Pager total={16} pageSize={10} pages={2} />
          </Card>
        </Light>
      )
    }

    if (page === 'jobManage') {
      const rows = Array.from({ length: 23 }).map((_, i) => [String(i + 1), ['aa', 'ab', '测试shu', '测试shu', '测试0622212112112', '0808测试类型', '0106测试1', '0610作业类型', '1', '2'][i % 10], '管理员', ['2024-03-04 11:17:38', '2024-03-04 11:26:39', '2024-03-26 09:49:14', '2024-03-26 09:55:47', '2024-08-08 11:19:03', '2024-08-08 11:18:54', '2025-01-06 11:07:17', '2025-06-10 15:06:53'][i % 8]])
      return (
        <Light crumb="环境管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="adm-toolbar"><b>作业类型列表</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增作业类型')}>新增作业类型</Btn></div></div>
            <Table
              cols={['序号', '作业类型', '更新人', '更新时间', '操作'].map((l) => ({ label: l, width: l === '序号' ? '60px' : l === '操作' ? '260px' : 'minmax(0,1fr)' }))}
              rows={rows.map((r) => [...r, <span className="adm-ops">{link('查看', () => notify('查看'))}{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}{link('列表', () => setPage('jobContent'))}</span>])}
            />
            <Pager total={23} pageSize={20} pages={2} />
          </Card>
        </Light>
      )
    }

    if (page === 'jobContent') {
      return (
        <Light crumb="环境管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="adm-toolbar"><b>作业内容列表</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增作业内容')}>新增作业内容</Btn></div></div>
            <Table cols={['序号', '作业类型', '更新人', '更新时间', '操作'].map((l) => ({ label: l, width: l === '序号' ? '60px' : l === '操作' ? '260px' : 'minmax(0,1fr)' }))} rows={[]} />
            <div className="adm-empty">服务器异常</div>
          </Card>
        </Light>
      )
    }

    if (page === 'workingArea' || page === 'jobToolRoom') {
      const isRoom = page === 'jobToolRoom'
      const rows = isRoom
        ? [
            ['ZGGDSZ0011301', 'ces', '1F'], ['ZGGDSZ00113010002', '0612验证', '1F'],
            ['ZGGDSZ00113090001', '0623测试工具间', '9F'], ['ZGGDSZ00113010003', '1232341235', '1F']
          ]
        : [
            ['GZQY-8ydtqjx80mzp', '0623测试区域', '园区中庭中庭中庭所有', '200.00'],
            ['GZQY-28d1w1pegnwb', '0610???', '园区中庭中庭2025/04/10 10:04:02', '100.00']
          ]
      return (
        <Light crumb="环境管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-region"><span className="eg2-region__label">楼栋：</span><Pills list={regions} /></div>
            <div className="eg2-region"><span className="eg2-region__label">楼层：</span><Pills list={floors} /></div>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label={isRoom ? '工具间名称：' : '作业区域名称：'}><Input placeholder="请输入" /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn></div>
            </div>
            <div className="adm-toolbar"><b>{isRoom ? '工具间列表' : '作业区域列表'}</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增')}>新 增</Btn></div></div>
            <Table
              cols={(isRoom ? ['序号', '工具间编号', '工具间名称', '楼层', '操作'] : ['序号', '作业区域编号', '作业区域名称', '工作区域', '面积m²', '操作']).map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '260px' : 'minmax(0,1fr)' }))}
              rows={rows.map((r, i) => [String(i + 1), ...r, <span className="adm-ops">{link('查看', () => notify('查看'))}{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}{isRoom && link('监控查看', () => notify('打开监控'))}</span>])}
            />
            <Pager total={isRoom ? 4 : 2} pageSize={10} pages={1} />
          </Card>
        </Light>
      )
    }

    if (page === 'cleaningPostAssignment') {
      const rows = [
        ['保洁人员', '2302140013', '钟望云', '19973722751', '432325196210010067', '64', '0610???', '100.00'],
        ['保洁人员', '2403010137', '汪凤群', '13042847100', '429005197211100125', '54', '-', '-'],
        ['保洁人员', '2211250070', '翁青连', '17503082526', '36252319650628522X', '61', '-', '-'],
        ['保洁人员', '2211210066', '王蒲清', '17363717525', '432325196605212026', '60', '-', '-'],
        ['保洁人员', '2401240042', '钱丽君', '17206270569', '210103196410281564', '62', '-', '-'],
        ['保洁人员', '2405060163', '陈慧玉', '15118829653', '350425196710182424', '59', '-', '-'],
        ['保洁人员', '2211210057', '郭大菊', '19983745281', '513029196711243280', '59', '-', '-'],
        ['保洁人员', '2307060037', '陈秋香', '15516050818', '410423196907021564', '57', '-', '-'],
        ['保洁人员', '2302140212', '周文书', '19124298847', '533522197206162026', '54', '-', '-'],
        ['保洁人员', '2211210062', '马美兰', '13487958690', '432623196004117529', '66', '-', '-']
      ]
      return (
        <Light crumb="环境管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-tabs">{['保洁岗位分配', '绿化岗位分配'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="人员工号："><Input placeholder="请输入" /></Field>
              <Field label="人员姓名："><Input placeholder="请输入" /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <div className="adm-toolbar"><b>保洁岗位列表</b></div>
            <Table
              minWidth={1100}
              cols={['序号', '岗位名称', '人员工号', '人员姓名', '联系电话', '身份证', '年龄', '负责区域位置', '负责区域建筑面积（㎡）', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '身份证' ? '170px' : l === '操作' ? '170px' : '100px' }))}
              rows={rows.map((r, i) => [String(i + 1), ...r, <span className="adm-ops">{link('分配工作区域', () => notify('分配工作区域'))}{link('排班信息', () => setPage('cleaningScheduleInfo'))}</span>])}
            />
            <Pager total={95} pageSize={10} pages={10} />
          </Card>
        </Light>
      )
    }

    if (page === 'cleaningScheduleInfo') {
      return (
        <Light crumb="环境管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters"><Field label="值班日期："><Input placeholder="请选择日期" /></Field><div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn></div></div>
            <Table
              cols={['序号', '值班日期', '值班班次', '工号', '保洁人员', '联系电话', '备注'].map((l) => ({ label: l, width: 'minmax(0,1fr)' }))}
              rows={[
                ['1', '2024-03-05 00:00:00', '早班', '4324', 'zhangsan', '23555', '拖地'],
                ['2', '2024-01-05 00:00:00', '晚班', '333', '测试', '12345', 'xxx']
              ]}
            />
            <Pager total={2} pageSize={10} pages={1} />
          </Card>
        </Light>
      )
    }

    if (page === 'greeningInfo') {
      const rows = [
        ['香蕉树', '20', '4', '花坛植物', '2025-01-03 11:07:12'],
        ['枇杷树', '30', '5', '庇荫植物', '2025-01-03 11:06:45'],
        ['绿萝', '100', '80', '绿篱植物', '2025-01-03 11:10:09'],
        ['牡丹花', '50', '30', '观赏植物', '2025-06-10 10:38:47']
      ]
      return (
        <Light crumb="环境管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="植物名称："><Input placeholder="请输入" /></Field>
              <Field label="类型："><Select /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn></div>
            </div>
            <div className="eg2-info"><i />面积: <b>200</b> m²　数量: <b>119</b> 棵</div>
            <div className="adm-toolbar"><b>绿化列表</b><div className="adm-toolbar__right"><Btn onClick={() => notify('导入')}>导 入</Btn><Btn kind="primary" onClick={() => notify('新增')}>新 增</Btn><Btn onClick={() => notify('请选择')}>删 除</Btn></div></div>
            <Table cols={['序号', '植物名称', '面积（m²）', '数量（棵）', '类型', '添加人员', '更新时间', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '150px' : 'minmax(0,1fr)' }))} rows={rows.map((r, i) => [String(i + 1), ...r, '管理员', <span className="adm-ops">{link('查看', () => notify('查看'))}{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}</span>])} />
            <Pager total={4} pageSize={10} pages={1} />
          </Card>
        </Light>
      )
    }

    if (page === 'septicTankAndGreaseTrap' || page === 'septic') {
      return (
        <Light crumb="环境管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-tabs">{['化粪池', '隔油池'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
            <div className="adm-toolbar"><b>化粪池列表</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增')}>新 增</Btn></div></div>
            <Table cols={['序号', '化粪池编号', '化粪池名称', '详细位置', '备注', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '260px' : 'minmax(0,1fr)' }))} rows={[
              ['1', 'dr001', '1#化粪池', '1#外侧', '11', <span className="adm-ops">{link('查看', () => notify('查看'))}{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}{link('查看视频', () => notify('视频'))}</span>],
              ['2', 'se001', '2#化粪池', '2栋外侧，南面35米', '不臭', <span className="adm-ops">{link('查看', () => notify('查看'))}{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}{link('查看视频', () => notify('视频'))}</span>],
              ['3', '13131231231', '0623测试', '-', '-', <span className="adm-ops">{link('查看', () => notify('查看'))}{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}{link('查看视频', () => notify('视频'))}</span>]
            ]} />
            <Pager total={3} pageSize={10} pages={1} />
          </Card>
        </Light>
      )
    }

    if (page === 'productionRefuse') {
      const rows = [
        ['测试废品1', '10', '-', '()', '管理员', '2024-06-22 11:20:57'],
        ['rrrrrrr', '1', '1', '()', '管理员', '2024-06-26 16:37:09'],
        ['0808测试垃圾', '1', '-', '()', '管理员', '2024-08-08 10:06:04'],
        ['0820垃圾', '3', '0820创建', '()', '管理员', '2024-08-20 16:52:00'],
        ['0808测试垃圾', '6', '0820录入', '()', '-', '2024-08-20 16:59:26'],
        ['0808测试垃圾', '3', '0828 14：51 创建', '()', '-', '2024-08-28 14:54:57'],
        ['0808测试垃圾', '1', '0828 14：51 创建', '()', '-', '2023-08-28 14:54:57'],
        ['0808测试垃圾', '2', '0728 14：51 创建', '()', '-', '2024-07-28 14:54:57'],
        ['0808测试垃圾', '10', '9测试数据', '()', '管理员', '2024-09-19 14:30:35'],
        ['0820垃圾', '1', '9月测试数据', '()', '管理员', '2024-09-19 14:32:48']
      ]
      return (
        <Light crumb="环境管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="废品名称："><Input placeholder="请输入" /></Field>
              <Field label="录入人员："><Input placeholder="请输入" /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <div className="eg2-info"><i />总计重量：<b>351</b>公斤<Btn onClick={() => setPage('productionRefuseStat')}>生产垃圾统计分析</Btn></div>
            <div className="adm-toolbar"><b>废品列表</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增')}>新 增</Btn><Btn onClick={() => notify('导入')}>导 入</Btn><Btn onClick={() => notify('导出')}>导 出</Btn><Btn onClick={() => notify('请选择')}>删 除</Btn></div></div>
            <Table cols={['序号', '废品名称', '重量（公斤）', '备注', '录入人员', '最后修改人员', '创建时间', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '150px' : 'minmax(0,1fr)' }))} rows={rows.map((r, i) => [String(i + 1), ...r, <span className="adm-ops">{link('查看', () => notify('查看'))}{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}</span>])} />
            <Pager total={18} pageSize={10} pages={2} />
          </Card>
        </Light>
      )
    }

    if (page === 'productionRefuseStat') {
      return (
        <Light crumb="环境管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-tabs">{['本月', '上月', '全年'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
            <div className="adm-office-kpi" style={{ gridTemplateColumns: '1fr 1fr' }}>
              <div><span>生产垃圾总重量</span><b>0<i>(kg)</i></b><p style={{ marginTop: 6, fontSize: 11, color: '#8a99af' }}>同比 0%　环比 100%</p></div>
              <div><span>生产垃圾数量</span><b>0<i>(件)</i></b><p style={{ marginTop: 6, fontSize: 11, color: '#8a99af' }}>同比 0%　环比 100%</p></div>
            </div>
          </Card>
          <div className="adm-office-charts">
            <Card><div className="adm-card__head"><b>生产垃圾重量趋势分析</b></div><div className="adm-chart">暂无数据</div></Card>
            <Card><div className="adm-card__head"><b>生产垃圾排行榜</b></div><div className="adm-chart">暂无数据</div></Card>
          </div>
          <Card><div className="adm-toolbar"><b>各类生产垃圾重量排行榜</b></div><Table cols={['排名', '生产垃圾', '重量（kg）', '同比', '环比'].map((l) => ({ label: l, width: 'minmax(0,1fr)' }))} rows={[]} /></Card>
        </Light>
      )
    }

    if (page === 'eliminationManagement' || page === 'elimination') {
      const rows = [
        ['2', '2', '2', '2.00', '2', '李成维', '2202280150', '2026-06-02'],
        ['1#1F', '2', '1', '11.00', '11', '卢周文', '2204150113', '2025-07-02'],
        ['A栋三楼、四楼、五楼', '1', '1', '24.33', '测试0624', '李成维', '2202280150', '2025-06-24'],
        ['A栋三楼、四楼、五楼', '1', '1', '24.33', '测导入时间', '李成维', '2202280150', '2025-06-24'],
        ['A栋三楼、四楼、五楼', '1', '1', '24.33', '测导入时间', '李成维', '2202280150', '2025-06-25'],
        ['A栋三楼、四楼、五楼', '1', '1', '24.33', '测导入时间', '李成维', '2202280150', '2025-06-26'],
        ['A栋三楼、四楼、五楼', '1', '1', '24.33', '测导入时间', '李成维', '2202280150', '2025-06-24'],
        ['A栋三楼、四楼、五楼', '2', '2', '24.33', '0623测试', '李成维', '2202280150', '2025-06-23'],
        ['A栋三楼、四楼、五楼', '1', '1', '24.33', '0612测试', '黄雪梅', 'G15730262610', '2025-06-11'],
        ['A栋三楼、四楼、五楼', '1', '1', '24.33', '0610测试', '黄雪梅', 'G15730262610', '2025-06-11']
      ]
      return (
        <Light crumb="环境管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="录入人员："><Input placeholder="请输入" /></Field>
              <Field label="消杀日期："><Input placeholder="请选择日期" /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn></div>
            </div>
            <div className="adm-toolbar"><b>消杀列表</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增')}>新 增</Btn><Btn onClick={() => notify('导入')}>导 入</Btn><Btn onClick={() => notify('导出')}>导 出</Btn></div></div>
            <Table
              minWidth={1400}
              cols={['序号', '位置', '消杀次数（次）', '蛇害防治次数（次）', '面积（m²）', '照片', '备注', '录入人员', '录入人员工号', '消杀日期', '最后修改人员', '创建时间', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '150px' : '100px' }))}
              rows={rows.map((r, i) => [String(i + 1), ...r, '管理员', '2025-06-17 17:01:41', <span className="adm-ops">{link('查看', () => notify('查看'))}{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}</span>])}
            />
            <Pager total={14} pageSize={10} pages={2} />
          </Card>
        </Light>
      )
    }

    if (page === 'polling') {
      const rows = Array.from({ length: 10 }).map((_, i) => [
        String(i + 1), '环境巡检0113-copy20250113', '环境巡检', '2025-01-13 07:00:00', '2025-01-13 19:00:00', '未完成', '-', '行政-环境', '王婷婷'
      ])
      return (
        <Light crumb="环境管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="任务名称："><Input placeholder="请输入" /></Field>
              <Field label="开始时间："><Input placeholder="请选择时间" /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <Table minWidth={1120} cols={['序号', '任务名称', '巡检类型', '开始时间', '结束时间', '完成状态', '巡检完成时间', '归属部门', '巡检人员', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '80px' : '110px' }))} rows={rows.map((r) => [...r, link('查看', () => notify('查看巡检任务'))])} />
            <Pager total={44} pageSize={10} pages={5} />
          </Card>
        </Light>
      )
    }

    return <Light crumb="环境管理" onBack={() => setPage('dashboard')}><Card>{planTable(false)}</Card></Light>
  })()

  return (
    <AdminShell tab="智慧办公" menu={officeMenu} active="environment" onMenu={onMenu} wideNav>
      {body}
    </AdminShell>
  )
}

/* ========================================================= 车辆全生命周期 */
export function VehicleModule({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'dashboard')
  useEffect(() => setPage(init || 'dashboard'), [init])
  const onMenu = useOfficeNav('vehicle', setPage)
  const { notify } = useUi()
  const [carTab, setCarTab] = useState(1)

  const plates = ['粤B5GT85', '粤B0V1Y0', '粤B9P5E1', '粤B5GT18', '粤B1V5Y1', '粤B285E5', '粤B8P6E2', '粤B032WJ', '粤B5GT66', '粤B6878J']

  const body = (() => {
    if (page === 'dashboard') {
      return (
        <Stage title="车辆全生命周期管理" search="搜索车辆 / 驾驶员">
          <div className="adm-chip" style={{ left: '50%', top: '0.5%' }}>
            <span className="adm-chip__label">车辆</span>
            <span className="adm-chip__vals"><span>153</span><span>9</span><span>0</span></span>
          </div>
          <section className="eg-panels">
            <div className="eg-panel">
              <h3>驾驶员车辆信息统计</h3>
              <div className="adm-car-counts">
                <div className="adm-car-count"><span>车辆</span><b>153<i style={{ fontSize: 10, fontStyle: 'normal', marginLeft: 3 }}>辆</i></b></div>
                <div className="adm-car-count"><span>驾驶员</span><b>9<i style={{ fontSize: 10, fontStyle: 'normal', marginLeft: 3 }}>人</i></b></div>
              </div>
            </div>
            <div className="eg-panel">
              <h3>车辆信息</h3>
              <div className="adm-car-tabs">
                {['公务车', '全部', '车队用车', '部门用车', '高管用车'].map((t, i) => (
                  <button key={t} className={i === carTab ? 'is-active' : ''} onClick={() => setCarTab(i)}>{t}</button>
                ))}
              </div>
              <div className="adm-plates">
                {plates.map((p) => <span className="adm-plate" key={p}>{p}</span>)}
              </div>
            </div>
            <div className="eg-panel">
              <h3>车辆提醒</h3>
              <EmptyArt tone="dark" text="暂无提醒" />
            </div>
          </section>
          <aside className="eg-right">
            <div className="eg-actions">
              {[['车辆管理', 'vehicle'], ['驾驶员管理', 'driver'], ['班车路线', 'shuttle'], ['运营数据', 'operational'], ['统计分析', 'statistics']].map(([l, k]) => (
                <button key={k} onClick={() => setPage(k)}>{l}</button>
              ))}
            </div>
          </aside>
        </Stage>
      )
    }

    if (page === 'vehicle') {
      const rows = [
        ['粤BHT0978', '轿车', '4', '岚图梦想家', '插电式混合动力', '高管用车', '0年9月', '正常运营', '周东涛', '欣旺达电子股份有限公司'],
        ['粤BHT5548', '轿车', '4', '岚图梦想家', '插电式混合动力', '高管用车', '0年9月', '正常运营', '蔡喜云', '欣旺达电子股份有限公司'],
        ['粤BK015G', 'MPV', '7', '别克GL8', '汽油', '车队用车', '7年0月', '可用闲置', '赖勇文', '欣旺达电子股份有限公司'],
        ['粤BEB9355', '轿车', '5', '东风日产N7', '纯电动', '车队用车', '1年3月', '可用闲置', '赖勇文', '欣旺达电子股份有限公司'],
        ['苏AFB8148', '轿车', '5', '奇瑞星途', '插电式混合动力', '车队用车', '1年5月', '正常运营', '李涛', '南京基地'],
        ['苏AFU5658', '轿车', '5', '奇瑞星途', '插电式混合动力', '车队用车', '1年5月', '正常运营', '李涛', '南京市欣旺达新能源有限公司'],
        ['粤BFB1301', 'SUV', '7', '岚图牌EQ6532AL5F2CHEV', '插电式混合动力', '高管用车', '2年7月', '正常运营', '谢晓萱', '欣旺达电子股份有限公司'],
        ['鲁DF1D33', '其他类型车', '6', '别克GL6', '汽油', '部门用车', '7年5月', '正常运营', '李惠鹏', '滕州欣旺达再生资源有限公司'],
        ['粤B5GT85', '轿车', '5', '比亚迪汉', '纯电动', '部门用车', '1年2月', '正常运营', '李涛', '欣旺达电子股份有限公司'],
        ['粤B0V1Y0', 'MPV', '7', '传祺M8', '汽油', '车队用车', '2年1月', '正常运营', '赖勇文', '欣旺达电子股份有限公司']
      ]
      return (
        <Light crumb="车辆全生命周期管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-tabs">{['车辆基础信息', '车辆年检信息', '车辆保险信息'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`} onClick={() => { if (i === 1) setPage('annual'); if (i === 2) setPage('insurance') }}>{t}</button>)}</div>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="管理园区："><Select /></Field>
              <Field label="车牌号："><Input placeholder="请输入" /></Field>
              <div className="eg2-filters__btns"><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <div className="eg2-info"><i />车辆合计：<b>153</b> 辆　汽油车：<b>87</b> 辆　柴油车：<b>9</b> 辆　纯电动车：<b>38</b> 辆　插电式混合动力车：<b>19</b> 辆　其他燃料车：<b>0</b> 辆　正常运营：<b>144</b> 辆　可用闲置：<b>7</b> 辆　已报废：<b>2</b> 辆</div>
            <div className="adm-toolbar"><b>车辆列表</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增车辆')}>新 增</Btn><Btn onClick={() => notify('请选择车辆')}>删 除</Btn><Btn onClick={() => notify('导入')}>导 入</Btn><Btn onClick={() => notify('导出')}>导 出</Btn></div></div>
            <Table
              minWidth={1500}
              cols={['序号', '管理园区', '车牌号', '车辆类型', '核定载客人数(人)', '品牌型号', '燃料种类', '管理类别', '已使用年限', '使用类型', '车辆状态', '日常管理人姓名', '裸车价(元)', '所有人', '注册日期', '车辆停放地点', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '150px' : '100px' }))}
              rows={rows.map((r, i) => [String(i + 1), '-', ...r.slice(0, 7), '', r[7], r[8], '-', r[9], '-', '石龙仔园区', <span className="adm-ops">{link('详情', () => notify('查看车辆详情'))}{link('编辑', () => notify('编辑车辆'))}{link('删除', () => notify('删除车辆'), true)}</span>])}
            />
            <Pager total={153} pageSize={10} pages={16} />
          </Card>
        </Light>
      )
    }

    if (page === 'driver') {
      const rows = [
        ['邹伟琪', '2222', '13974775150', '女', '32', '1', 'C1', '1686310553850126338', '-', '杨悦', '2025-03-04 17:18:04'],
        ['测试23121', '-', '13974775150', '男', '32', '1', 'C1', '1686310553711714306', '-', '管理员', '2025-04-14 11:20:24'],
        ['账号A', '-', '13974775150', '男', '32', '1', 'C1', '1686310553711714306', '-', '李成维', '2025-04-14 16:18:14'],
        ['账号C', '-', '13974775150', '男', '32', '1', 'C1', '1686310553711714306', '1834149071344648193', '宁乘龙', '2025-04-14 16:18:16'],
        ['账号D', '-', '13974775150', '男', '32', '1', 'C1', '1686310553711714306', '-', '陈丽娟', '2025-04-14 16:18:17'],
        ['汪理安', '2201180042', '13974775150', '男', '32', '1', 'A3', '1686310553711714306', '-', '管理员', '2025-05-29 11:34:17'],
        ['熊斌', '2112200054', '13974775150', '男', '31', '1', 'A3', '1686310553711714306', '-', '管理员', '2025-05-29 11:35:33'],
        ['黄雪梅', '2106220101', '13974775150', '女', '31', '-', 'C1', '1805878895325908994', '-', '宁乘龙', '2025-05-29 16:12:13'],
        ['胡南海', '2511170004', '13148709609', '男', '33', '0', 'A3', '欣旺达电子股份有限公司', '-', '胡体学', '2026-01-15 09:27:45']
      ]
      return (
        <Light crumb="车辆全生命周期管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="驾驶员姓名："><Input placeholder="请输入" /></Field>
              <Field label="工号："><Input placeholder="请输入" /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <div className="adm-toolbar"><b>驾驶员列表</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增驾驶员')}>新 增</Btn><Btn onClick={() => notify('导出')}>导 出</Btn><Btn onClick={() => notify('请选择')}>删 除</Btn></div></div>
            <Table minWidth={1300} cols={['序号', '驾驶员姓名', '工号', '手机号', '性别', '年龄', '驾龄', '驾驶证类型', '所属部门', '专职车牌号', '创建人', '创建时间', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '150px' : '100px' }))} rows={rows.map((r, i) => [String(i + 1), ...r, <span className="adm-ops">{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}{link('查看', () => notify('查看'))}</span>])} />
            <Pager total={9} pageSize={10} pages={1} />
          </Card>
        </Light>
      )
    }

    if (page === 'annual' || page === 'insurance') {
      const annual = page === 'annual'
      return (
        <Light crumb="车辆全生命周期管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="车牌号："><Input placeholder="请输入" /></Field>
              <Field label={annual ? '年检编号：' : '商业险到期日期：'}><Input placeholder="请输入" /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn><Btn onClick={() => notify('导出')}>导 出</Btn></div>
            </div>
            <Table cols={(annual ? ['序号', '车牌号', '年检编号', '年检金额（元）', '登记地', '本次年检日期', '下次检验日期', '检验方式', '检验人', '创建人', '操作'] : ['序号', '车牌号', '保险公司', '投保日期', '商业保费金（元）', '到期日期', '保险公司', '投保日期', '投保金额（元）', '到期日期', '创建人', '操作']).map((l) => ({ label: l, width: l === '序号' ? '50px' : 'minmax(0,1fr)' }))} rows={[]} />
            <Pager total={0} pageSize={10} pages={1} />
          </Card>
        </Light>
      )
    }

    if (page === 'operational') {
      return (
        <Light crumb="车辆全生命周期管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-tabs">{['车辆运营数据', '滴滴出行数据', '外租商务车数据', '班车数据', '内部商务车数据'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="管理园区："><Select /></Field>
              <Field label="车牌号："><Input placeholder="请输入" /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <div className="eg2-info"><i />车辆合计：<b>0</b>辆　里程合计：<b>0.0</b>公里　燃料使用量合计：<b>0.0</b>L　燃料使用金额合计：<b>0.0</b>元　常规保养金额：<b>0.0</b>元　美容清洁金额：<b>0.0</b>元　故障维修金额：<b>0.0</b>元　事故维修金额：<b>0.0</b>元　过桥费：<b>0.0</b>元　停车费：<b>0.0</b>元　费用总计：<b>0.00</b>元</div>
            <div className="adm-toolbar"><b>运营数据</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增')}>新 增</Btn><Btn onClick={() => notify('导入')}>导 入</Btn><Btn onClick={() => notify('导出')}>导 出</Btn></div></div>
            <Table minWidth={1600} cols={['序号', '管理园区', '车牌号', '所属部门', '月份', '车辆类型', '管理类别', '车辆状态', '百公里能耗', '月初里程', '月末里程', '本月里程（公里）', '燃料总费用（元）', '燃料使用量（L）', '常规保养金额', '美容清洁金额', '故障维修金额', '事故维修金额', '路桥费', '停车费', '使用成本合计', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : '100px' }))} rows={[]} />
            <Pager total={0} pageSize={10} pages={1} />
          </Card>
        </Light>
      )
    }

    if (page === 'shuttle') {
      return (
        <Light crumb="车辆全生命周期管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="路线名称："><Input placeholder="请输入" /></Field>
              <Field label="出发园区："><Select /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn><Btn kind="primary" onClick={() => notify('新增路线')}>新 增</Btn><Btn onClick={() => notify('请选择')}>删 除</Btn></div>
            </div>
            <Table cols={['序号', '路线名称', '站点', '车辆', '班车性质', '路线类别', '是否预约', '车长姓名', '车长工号', '发车时间', '到站时间', '创建人', '创建时间', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : 'minmax(0,1fr)' }))} rows={[]} />
            <div className="adm-empty">服务器异常</div>
          </Card>
        </Light>
      )
    }

    // statistics
    return (
      <Light crumb="车辆全生命周期管理" onBack={() => setPage('dashboard')}>
        <Card>
          <div className="adm-card__head"><b>车辆基础信息统计</b></div>
          <div className="adm-office-kpi" style={{ gridTemplateColumns: 'repeat(7,minmax(0,1fr))' }}>
            {[['车辆合计', '153'], ['正常运营', '144'], ['可用闲置', '7'], ['已出租', '0'], ['已报废', '2'], ['已转让', '0'], ['已借出', '0']].map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
          </div>
          <div className="eg2-tabs" style={{ marginTop: 12 }}>{['按车辆类型', '按燃油类型分', '按管理类别分'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
          <div className="adm-chart">暂无数据</div>
        </Card>
        <Card>
          <div className="adm-card__head"><b>车辆运营数据统计</b></div>
          <div className="eg2-filters eg2-filters--wrap">
            <Field label="所属部门："><Select /></Field><Field label="车辆类型："><Select /></Field><Field label="管理类型："><Select /></Field><Field label="燃料类型："><Select /></Field><Field label="选择月份："><Input placeholder="请选择月份" /></Field>
            <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>搜 索</Btn></div>
          </div>
          <div className="adm-office-kpi" style={{ gridTemplateColumns: 'repeat(5,minmax(0,1fr))' }}>
            {[['车辆总数', '153', '辆'], ['总里程数', '0', '公里'], ['总费用', '0', '元'], ['燃料用量', '0.0', 'L'], ['燃料金额', '0.0', '元'], ['百公里平均能耗', '0.00', 'L/100km'], ['常规保养次数', '0', '次'], ['常规保养金额', '0.0', '元'], ['故障维修次数', '0', '次'], ['故障维修金额', '0.0', '元'], ['事故维修次数', '0', '次'], ['清洗美容次数', '0', '次'], ['路桥停车费', '0.00', '元']].map(([k, v, u]) => <div key={k}><span>{k}</span><b>{v}<i>{u}</i></b></div>)}
          </div>
        </Card>
        <div className="adm-office-charts">
          <Card><div className="adm-card__head"><b>各管理类别车辆运营费用</b></div><div className="adm-chart">暂无数据</div></Card>
          <Card><div className="adm-card__head"><b>各类费用占比</b></div><div className="adm-chart">暂无数据</div></Card>
        </div>
        <Card><div className="adm-toolbar"><b>车辆运营费用排行榜</b></div><Table cols={['排名', '车牌号', '所属部门', '总费用（元）'].map((l) => ({ label: l, width: 'minmax(0,1fr)' }))} rows={[]} /></Card>
      </Light>
    )
  })()

  return (
    <AdminShell tab="智慧办公" menu={officeMenu} active="vehicle" onMenu={onMenu} wideNav>
      {body}
    </AdminShell>
  )
}

/* ========================================================= 智能巡检（环境巡检记录跳转） */
const pdaMenu: SideItem[] = [
  { key: 'hardware', label: '硬件管理' },
  { key: 'cockpit', label: '领导驾驶舱', expandable: true },
  { key: 'workorder', label: '智能工单', expandable: true },
  { key: 'english', label: '测试英文', expandable: true },
  { key: 'inspect', label: '智能巡检' }
]

export function PdaPage() {
  const { navigate, notify } = useUi()
  const onMenu = (key: string) => {
    if (key === 'hardware') navigate({ name: 'hardware', page: 'dashboard' })
    else if (key === 'workorder') navigate({ name: 'todoList', tab: 'workorder' })
    else if (key === 'inspect') notify('当前已在智能巡检')
    else notify(`正在打开「${pdaMenu.find((m) => m.key === key)?.label}」…`)
  }
  return (
    <AdminShell tab="智慧运营" menu={pdaMenu} active="inspect" onMenu={onMenu} wideNav>
      <div className="adm-light">
        <Crumb items={[{ label: '首页', onClick: () => navigate({ name: 'hardware', page: 'dashboard' }) }, { label: '智能巡检' }]} />
        <Card>
          <div className="pda-top">
            <span>巡检类型 <b>22</b> 个</span>
            <span>巡检计划数 <b>88</b> 个</span>
            <span>巡检任务数 <b>281</b> 个</span>
            <span style={{ marginLeft: 'auto' }}>更多统计分析</span>
            <span>巡检报表</span>
          </div>
        </Card>
        <Card>
          <div className="adm-toolbar">
            <b>类型数据概览</b>
            <div className="adm-toolbar__right" style={{ gap: 12, fontSize: 12, color: '#6a7a96' }}>
              <span>今日</span><span>本周</span><span>本月</span><span>全年</span>
              <span>2026-12-10 ~ 2026-12-10</span>
            </div>
          </div>
          <div className="pda-kpis">
            {[['巡检类型', '22', '个'], ['巡检计划数', '0', '个'], ['巡检任务数', '0', '个']].map(([k, v, u]) => (
              <div className="pda-kpi" key={k}>
                <div><span>{k}</span><b>{v}</b><i>{u}</i></div>
              </div>
            ))}
          </div>
        </Card>
        <div className="adm-office-charts">
          <Card><div className="adm-toolbar"><b>各巡检任务类型分布情况</b></div><div className="pda-donut"><b>0个</b><span>任务数</span></div></Card>
          <Card><div className="adm-toolbar"><b>各部门巡检任务分布情况</b></div><div className="pda-donut"><b>0个</b><span>任务数</span></div></Card>
        </div>
        <Card>
          <div className="adm-toolbar"><b>巡检类型异常排名top10</b><span style={{ marginLeft: 'auto', fontSize: 11, color: '#9aa7bf' }}>单位：个</span></div>
          <div className="adm-empty">暂无数据</div>
        </Card>
      </div>
    </AdminShell>
  )
}
