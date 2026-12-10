import { useEffect, useState } from 'react'
import { useUi } from '../../ui/UiProvider'
import {
  AdminShell,
  Crumb,
  EmptyArt,
  Pager,
  Table,
  link,
  useClock,
  type SideItem
} from './AdminShell'
import { Btn, Card, Field, Input, Pills, Select, regions } from './EntranceGuardSubPages'
import './adminModules.css'

const menu: SideItem[] = [
  { key: 'canteen', label: '智慧食堂' },
  { key: 'dorm', label: '智慧宿舍' },
  { key: 'meeting', label: '智慧会议室' },
  { key: 'broadcast', label: '广播系统' },
  { key: 'media', label: '多媒体设备管理' },
  { key: 'toilet', label: '智慧厕所' },
  { key: 'charging', label: '智慧充电桩' }
]

const canteens = [
  '全部',
  '总部智慧园区地下食堂',
  '石龙仔一食堂',
  '石龙仔二食堂一楼',
  '食堂二食堂二楼',
  '删除用1',
  '测试食堂啊1',
  '测试食堂2123',
  '测试',
  '第三阶段食堂',
  '0617测试食堂'
]

const canteenActions: [string, string][] = [
  ['设备管理', 'device'],
  ['食堂管理', 'mess'],
  ['档口管理', 'messHall'],
  ['每周菜谱', 'cookbook'],
  ['就餐记录', 'dining'],
  ['就餐人数分析', 'population'],
  ['食堂报表', 'report'],
  ['明厨亮灶', 'kitchen'],
  ['异常告警', 'error'],
  ['食堂巡检', 'inspect'],
  ['食堂投诉管理', 'complaint']
]

const pageTitle: Record<string, string> = {
  device: '设备管理',
  messHall: '档口管理',
  cookbook: '每周菜谱',
  dining: '就餐记录',
  population: '就餐人数分析',
  kitchen: '明厨亮灶',
  error: '异常告警',
  complaint: '食堂投诉管理',
  report: '食堂报表',
  mess: '食堂管理',
  inspect: '食堂巡检'
}

export default function SmartCanteenPage({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'dashboard')
  useEffect(() => setPage(init || 'dashboard'), [init])
  const { closeView, notify, navigate } = useUi()
  const clock = useClock()

  const open = (key: string) => {
    if (['device', 'messHall', 'cookbook', 'dining', 'population', 'kitchen', 'error', 'complaint', 'report', 'mess', 'inspect'].includes(key)) {
      setPage(key)
    } else {
      notify('该功能暂未包含在本原型范围内')
    }
  }

  const onMenu = (key: string) => {
    if (key === 'canteen') setPage('dashboard')
    else if (key === 'dorm') navigate({ name: 'dorm', page: 'dashboard' })
    else if (key === 'meeting') navigate({ name: 'serviceSimple', module: 'conference' })
    else if (key === 'broadcast') navigate({ name: 'serviceSimple', module: 'broadcast' })
    else if (key === 'media') navigate({ name: 'media', page: 'dashboard' })
    else if (key === 'toilet') navigate({ name: 'serviceSimple', module: 'toilet' })
    else if (key === 'charging') navigate({ name: 'charging', page: 'dashboard' })
  }

  const sub = page !== 'dashboard'
  const crumb = sub ? (
    <Crumb
      items={[
        { label: '首页', onClick: closeView },
        { label: '智慧食堂', onClick: () => setPage('dashboard') },
        { label: pageTitle[page] || '' }
      ]}
    />
  ) : null

  return (
    <AdminShell tab="智慧服务" menu={menu} active="canteen" onMenu={onMenu}>
      {page === 'dashboard' ? (
        <div className="adm-main">
          <div className="adm-sub">
            <div className="adm-sub__brand">
              <b>SUNWODA</b>
              <i>欣旺达</i>
            </div>
            <div className="adm-sub__title">智慧食堂</div>
            <div className="adm-sub__right">
              <label className="eg-search">
                <input placeholder="搜索食堂 / 设备" />
              </label>
              <span className="eg-clock">{clock.time}</span>
            </div>
          </div>

          <main className="eg-stage adm-stage">
            <div className="adm-mapblur adm-mapblur--clean" aria-hidden="true" />
            <div className="adm-map adm-map--clean" aria-hidden="true" />
            <div className="adm-mapshade" aria-hidden="true" />

            <div className="adm-chip" style={{ left: '46%', top: '41%' }}>
              <span className="adm-chip__label">地下楼层</span>
              <span className="adm-chip__vals">
                <span>0</span>
                <span>0</span>
                <span>0</span>
              </span>
            </div>

            <section className="eg-panels">
              <div className="eg-panel">
                <h3>今日就餐情况</h3>
                <div className="adm-kpis4">
                  {[
                    ['食堂', '11', '个'],
                    ['食堂档口', '48', '个'],
                    ['就餐人次', '0', '次'],
                    ['刷卡金额', '0', '元']
                  ].map(([k, v, u]) => (
                    <div className="adm-kpi4" key={k}>
                      <span>{k}</span>
                      <b>{v}</b>
                      <i>{u}</i>
                    </div>
                  ))}
                </div>
              </div>

              <div className="eg-panel">
                <h3>今日异常告警</h3>
                <div className="adm-stat4">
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
                <div className="adm-minihead" style={{ gridTemplateColumns: '1fr 1.4fr .7fr 1fr' }}>
                  <span>告警类型</span>
                  <span>告警内容</span>
                  <span>状态</span>
                  <span>更新时间</span>
                </div>
                <EmptyArt tone="dark" text="暂无数据" />
              </div>

              <div className="eg-panel">
                <h3>今日食堂巡检</h3>
                <div className="adm-stat4">
                  {[
                    ['巡检任务数', '0'],
                    ['未完成', '0'],
                    ['已过期', '0'],
                    ['今日已处理', '0']
                  ].map(([k, v]) => (
                    <div key={k}>
                      <span>{k}</span>
                      <b>{v}</b>
                    </div>
                  ))}
                </div>
                <div className="adm-minihead" style={{ gridTemplateColumns: '.8fr 1.4fr .7fr 1fr' }}>
                  <span>食堂</span>
                  <span>巡检任务名称</span>
                  <span>状态</span>
                  <span>更新时间</span>
                </div>
                <EmptyArt tone="dark" text="暂无数据" />
              </div>
            </section>

            <aside className="eg-right">
              <div className="eg-stats">
                {[
                  ['全部（件）', '76', 'blue'],
                  ['在线（件）', '0', 'green'],
                  ['故障（件）', '0', 'gold'],
                  ['离线（件）', '76', 'red']
                ].map(([k, v, tone]) => (
                  <div className={`eg-stat eg-stat--${tone}`} key={k}>
                    <span>{k}</span>
                    <b>{v}</b>
                    <i />
                  </div>
                ))}
              </div>
              <div className="eg-actions">
                {canteenActions.map(([label, key]) => (
                  <button key={key} onClick={() => open(key)}>
                    {label}
                  </button>
                ))}
              </div>
            </aside>
          </main>
        </div>
      ) : page === 'kitchen' ? null : (
        <div className="adm-light">
          {crumb}
          {page === 'device' && <DevicePage notify={notify} />}
          {page === 'mess' && <CanteenListPage notify={notify} />}
          {page === 'inspect' && <CanteenInspectPage notify={notify} />}
          {page === 'messHall' && <MessHallPage notify={notify} />}
          {page === 'cookbook' && <CookbookPage notify={notify} />}
          {page === 'dining' && <DiningPage notify={notify} />}
          {page === 'population' && <PopulationPage />}
          {page === 'error' && <ErrorPage notify={notify} />}
          {page === 'complaint' && <ComplaintPage notify={notify} />}
          {page === 'report' && <ReportPage notify={notify} />}
        </div>
      )}
      {page === 'kitchen' && (
        <div className="adm-video-page">
          <aside className="adm-video-side">
            <h5>摄像头名称</h5>
            {[
              '2#-负3F-SP02-制冷机房',
              '1#1F-室外01-卸货-出货',
              '3#1F-SP-南侧1',
              '1#9F-SP31-3号货梯',
              '3#1F-JG-鞋柜1大门',
              '3#2F-XZSP-01-OQC待检区域'
            ].map((n, i) => (
              <button key={n} className={`adm-video-side__item${i === 0 ? ' is-active' : ''}`}>
                {n}
              </button>
            ))}
            <div className="adm-video-hint">最多选择4个摄像头</div>
          </aside>
          <main className="adm-video-main">
            <div className="adm-video-head">
              <b>明厨亮灶</b>
              <span>{clock.date}</span>
              <span className="adm-video-head__right">
                <button className="adm-video-side__item" onClick={() => notify('查看全部视频')}>
                  全部视频
                </button>
                <button className="adm-video-side__item" onClick={() => setPage('dashboard')}>
                  返回
                </button>
                <span>{clock.time}</span>
              </span>
            </div>
            <div className="adm-video-wall">
              {[0, 1, 2, 3].map((i) => (
                <div className="adm-video-tile" key={i}>
                  <em>{['2#-负3F-SP02-制冷机房', '1#1F-室外01-卸货-出货', '3#1F-SP-南侧1', '1#9F-SP31-3号货梯'][i]}</em>
                  1
                </div>
              ))}
            </div>
            <div className="adm-video-hint">最多选择4个摄像头</div>
          </main>
        </div>
      )}
    </AdminShell>
  )
}

/* ---------------- 设备管理 ---------------- */
function DevicePage({ notify }: { notify: (m: string) => void }) {
  const [tab, setTab] = useState(0)
  const devices = [
    ['1E306C0609FF', '石龙仔E栋5楼考勤机05#（暂停使用）', '海威达刷卡机'],
    ['000AAB000188', '石龙仔大门口考勤机（保安专用）（暂停使用）', '海威达刷卡机'],
    ['9107', '9107#石龙仔+利群+消费1（备用）', '海威达-总部园区食堂刷卡设备'],
    ['1124', '1124#石龙仔食堂（未使用）', '海威达-总部园区食堂刷卡设备'],
    ['9123', '9123#+石龙仔二食堂2楼+自选餐档口', '海威达-总部园区食堂刷卡设备'],
    ['1144', '1144#石龙仔食堂', '海威达-总部园区食堂刷卡设备'],
    ['1112', '1112#石龙仔公寓+消费机（未使用）', '海威达-总部园区食堂刷卡设备'],
    ['1125', '1125#石龙仔二食堂1楼+粉面档口', '海威达-总部园区食堂刷卡设备'],
    ['1130', '1130#石龙仔二食堂1楼+卤水档口（未使用）', '海威达-总部园区食堂刷卡设备'],
    ['1116', '1116#石龙仔食堂', '海威达-总部园区食堂刷卡设备']
  ]
  const rows = devices.map(([code, name, type], i) => [
    String(i + 1),
    code,
    name,
    type,
    '3#1F',
    name,
    '离线',
    i === 3 ? '石龙仔一食堂' : '-',
    i === 3 ? '蒸菜2025年' : '-',
    <span className="adm-ops">
      {link('查看监控', () => notify('正在打开监控画面…'))}
      {link('关联摄像头', () => notify('打开关联摄像头窗口'))}
    </span>
  ])
  return (
    <Card>
      <div className="eg2-tabs">
        {['设备管理', '设备运行日志'].map((t, i) => (
          <button key={t} className={`eg2-tab${i === tab ? ' is-active' : ''}`} onClick={() => setTab(i)}>
            {t}
          </button>
        ))}
      </div>
      <div className="eg2-region">
        <span className="eg2-region__label">一级区域：</span>
        <Pills list={regions} />
      </div>
      <div className="eg2-region">
        <span className="eg2-region__label">二级区域：</span>
        <Pills list={['全部', '楼栋']} />
      </div>
      <div className="eg2-filters eg2-filters--wrap">
        <Field label="设备编号："><Input placeholder="请输入" /></Field>
        <Field label="设备名称："><Input placeholder="请输入" /></Field>
        <Field label="设备类型："><Select /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：设备数量 76 个，在线 0 个，离线 76 个')}>查 询</Btn>
          <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
        </div>
      </div>
      <div className="eg2-toolbar">
        <span>
          设备数量 <b>76</b> 个 <em>|</em> 在线<b>0</b>个 离线<b>76</b>个
        </span>
      </div>
      <Table
        minWidth={1180}
        cols={[
          { label: '序号', width: '50px' },
          { label: '设备编号', width: '130px' },
          { label: '设备名称', width: 'minmax(200px,1.4fr)' },
          { label: '设备类型', width: '170px' },
          { label: '设备位置', width: '80px' },
          { label: '详细位置', width: 'minmax(170px,1.1fr)' },
          { label: '设备状态', width: '80px' },
          { label: '所属食堂', width: '100px' },
          { label: '所属档口', width: '90px' },
          { label: '操作', width: '140px' }
        ]}
        rows={rows}
      />
      <Pager total={76} pageSize={10} pages={8} />
    </Card>
  )
}

/* ---------------- 档口管理 ---------------- */
function MessHallPage({ notify }: { notify: (m: string) => void }) {
  const rowsData: [string, string, string, string, string][] = [
    ['lcwtes档口', '自助餐厅', '总部智慧园区地下食堂', '李成维', '2026-06-17 17:07:57'],
    ['0822-1001档口', '测试', '总部智慧园区地下食堂', '李成维', '2026-06-17 17:09:35'],
    ['主菜2', '-', '食堂', '管理员', '2025-08-14 14:50:25'],
    ['档口名称的档口名称的档口名称的档口名称的', '-', '总部智慧园区地下食堂', '李成维', '2026-03-12 15:56:02'],
    ['卤水', '-', '总部智慧园区地下食堂', '-', '2025-07-28 17:13:56'],
    ['蒸菜', '-', '总部智慧园区地下食堂', '-', '2025-07-28 17:13:56'],
    ['自选1', '-', '总部智慧园区地下食堂', '-', '2025-07-28 17:13:56'],
    ['自选2', '-', '总部智慧园区地下食堂', '-', '2025-07-28 17:13:56'],
    ['自选3', '-', '总部智慧园区地下食堂', '-', '2025-07-28 17:13:56'],
    ['自选4', '-', '总部智慧园区地下食堂', '-', '2025-07-28 17:13:56']
  ]
  return (
    <Card>
      <div className="eg2-filters">
        <Field label="档口名称："><Input placeholder="请输入" /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：共 48 个档口')}>查 询</Btn>
        </div>
      </div>
      <div className="adm-toolbar">
        <b>档口列表</b>
        <div className="adm-toolbar__right">
          <Btn onClick={() => notify('请选择要删除的档口')}>删 除</Btn>
          <Btn kind="primary" onClick={() => notify('打开新增档口窗口')}>新 增</Btn>
          <Btn onClick={() => notify('修改大屏通知')}>修改大屏通知</Btn>
          <Btn onClick={() => notify('生成双屏链接')}>生成双屏链接</Btn>
        </div>
      </div>
      <Table
        minWidth={1180}
        cols={[
          { label: '序号', width: '56px' },
          { label: '档口名称', width: 'minmax(220px,1.6fr)' },
          { label: '档口类型', width: '130px' },
          { label: '所属食堂', width: '210px' },
          { label: '更新人', width: '100px' },
          { label: '更新时间', width: '170px' },
          { label: '操作', width: '320px' }
        ]}
        rows={rowsData.map((r, i) => [
          String(i + 1),
          r[0],
          r[1],
          r[2],
          r[3],
          r[4],
          <span className="adm-ops">
            {link('编辑', () => notify('打开档口编辑窗口'))}
            {link('删除', () => notify('确认删除该档口？'), true)}
            {link('关联设备', () => notify('打开关联设备窗口'))}
            {link('在播详情', () => notify('查看在播详情'))}
            {link('复制链接', () => notify('已复制档口链接'))}
          </span>
        ])}
      />
      <Pager total={48} pageSize={10} pages={5} />
    </Card>
  )
}

/* ---------------- 每周菜谱 ---------------- */
function CookbookPage({ notify }: { notify: (m: string) => void }) {
  const rowsData: [string, string, string, string, string, string, string][] = [
    ['测试菜谱', '食堂', '主菜2', '2026-11-23/2026-11-29', '2026-12-10', '蒙文宝', '管理员'],
    ['测试202600423', '删除用1', '忘陪-号園口一食军一楼（测试）', '2026-04-20/2026-04-26', '2026-04-23', '管理员', '管理员'],
    ['测试20260311', '删除用1', '忘陪-号園口一食军一楼（测试）', '2026-03-09/2026-03-15', '2026-03-11', '-', '管理员'],
    ['ceshi', '总部智慧园区地下食堂', '面档', '2025-10-20/2025-10-26', '2025-10-20', '管理员', '管理员'],
    ['测试4', '总部智慧园区地下食堂', '卤水', '2025-10-20/2025-10-26', '2025-10-20', '管理员', '管理员'],
    ['lcwtest110YUE15', '总部智慧园区地下食堂', '面档', '2025-10-14/2025-10-19', '2025-10-17', '管理员', '管理员'],
    ['菜谱3472w1014', '总部智慧园区地下食堂', '卤水', '2025-10-14/2025-10-19', '2025-10-17', '管理员', '管理员'],
    ['lcwtest11111211111', '总部智慧园区地下食堂', '面档', '2025-10-08/2025-10-12', '2025-10-11', '管理员', '管理员'],
    ['菜谱3472wwww', '总部智慧园区地下食堂', '卤水', '2025-10-08/2025-10-12', '2025-10-11', '管理员', '管理员'],
    ['测试caipirinha033333', '总部智慧园区地下食堂', '卤水', '2025-09-29/2025-10-05', '2025-09-29', '管理员', '管理员']
  ]
  return (
    <Card>
      <div className="eg2-filters eg2-filters--wrap">
        <Field label="菜谱名称："><Input placeholder="请输入" /></Field>
        <Field label="食堂："><Select /></Field>
        <Field label="食堂档口："><Select /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：共 126 条菜谱')}>查 询</Btn>
          <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
        </div>
      </div>
      <div className="adm-toolbar">
        <b>菜谱列表</b>
        <div className="adm-toolbar__right">
          <Btn kind="primary" onClick={() => notify('打开新增菜谱窗口')}>新 增</Btn>
          <Btn onClick={() => notify('请选择要删除的菜谱')}>删 除</Btn>
        </div>
      </div>
      <Table
        minWidth={1320}
        cols={[
          { label: '序号', width: '56px' },
          { label: '菜谱名称', width: 'minmax(200px,1.4fr)' },
          { label: '食堂', width: '180px' },
          { label: '食堂档口', width: '230px' },
          { label: '菜谱有效时间', width: '200px' },
          { label: '发布时间', width: '120px' },
          { label: '状态', width: '90px' },
          { label: '创建人', width: '90px' },
          { label: '操作人', width: '90px' },
          { label: '操作', width: '330px' }
        ]}
        rows={rowsData.map((r, i) => [
          String(i + 1),
          r[0],
          r[1],
          r[2],
          r[3],
          r[4],
          '已发布',
          r[5],
          r[6],
          <span className="adm-ops">
            {link('编辑', () => notify('打开菜谱编辑窗口'))}
            {link('删除', () => notify('确认删除该菜谱？'), true)}
            {link('查看', () => notify('查看菜谱详情'))}
            {link('复制菜谱', () => notify('已复制菜谱'))}
            {link('设置菜品', () => notify('打开设置菜品窗口'))}
          </span>
        ])}
      />
      <Pager total={126} pageSize={10} pages={13} />
    </Card>
  )
}

/* ---------------- 就餐记录 ---------------- */
function DiningPage({ notify }: { notify: (m: string) => void }) {
  const rowsData: [string, string, string, string, string, string, string, string][] = [
    ['2108020001', '刘春娥', '后勤中心-餐饮部-深圳餐饮部-石龙仔食堂', '0', '石龙仔一食堂', '水煮', '27101', '2026-10-29 09:07:53'],
    ['2411270005', '陈倩倩', '电池事业二部-品质部-质量控制部-SQE组-电子组', '0', '石龙仔一食堂', '水煮', '27101', '2026-10-29 08:54:36'],
    ['2510170014', '刘满新', '后勤中心-餐饮部-深圳餐饮部-智慧园区食堂', '0', '石龙仔二食堂一楼', '自选', '27112', '2026-10-29 08:49:55'],
    ['G241118001', '陈振威', '-', '6', '石龙仔一食堂', '水煮', '27101', '2026-10-29 08:49:36'],
    ['1711150077', '王腾英', '后勤中心-石岩基地-行政服务部-职工之家', '0', '石龙仔一食堂', '水煮', '27101', '2026-10-29 08:41:48'],
    ['2505270002', '谢小文', '后勤中心-餐饮部-深圳餐饮部-智慧园区食堂', '0', '石龙仔二食堂一楼', '自选', '27112', '2026-10-29 08:35:48'],
    ['2608280002', '尹玉柱', '欣慧采公司-系统运营部', '0', '石龙仔一食堂', '水煮', '27101', '2026-10-29 08:35:40'],
    ['2204070001', '凌杰豪', '欣慧采公司-系统运营部', '0', '石龙仔一食堂', '卤肉饭', '27109', '2026-10-29 08:33:30'],
    ['2208090073', '刘建平', '电池事业二部-制造部-生产部-生产三部-十五车间-C5M03', '0', '石龙仔一食堂', '卤肉饭', '27109', '2026-10-29 08:26:44'],
    ['2011300027', '严伟昌', '创新研究院-智能出行研发部-产品一部', '0', '石龙仔一食堂', '水煮', '27101', '2026-10-29 08:30:44']
  ]
  return (
    <Card>
      <div className="eg2-region">
        <span className="eg2-region__label">食堂：</span>
        <Pills list={canteens} />
      </div>
      <div className="eg2-filters eg2-filters--wrap">
        <Field label="工号："><Input placeholder="请输入" /></Field>
        <Field label="刷卡人："><Input placeholder="请输入" /></Field>
        <Field label="部门："><Input placeholder="请输入" /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：共 1384425 条就餐记录')}>查 询</Btn>
          <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
        </div>
      </div>
      <div className="eg2-toolbar">
        <span>
          刷卡笔数 <b>1384425</b> 笔 <em>|</em> 刷卡金额总计：<b>97.56万</b>
        </span>
      </div>
      <Table
        cols={[
          { label: '序号', width: '50px' },
          { label: '工号', width: '100px' },
          { label: '刷卡人', width: '80px' },
          { label: '部门', width: 'minmax(240px,2fr)' },
          { label: '刷卡金额', width: '80px' },
          { label: '食堂', width: '130px' },
          { label: '档口', width: '80px' },
          { label: '设备编号', width: '80px' },
          { label: '刷卡时间', width: '150px' }
        ]}
        rows={rowsData.map((r, i) => [String(i + 1), ...r])}
      />
      <Pager total={1384425} pageSize={10} pages={138443} />
    </Card>
  )
}

/* ---------------- 就餐人数分析 ---------------- */
function PopulationPage() {
  const [tab, setTab] = useState(0)
  return (
    <>
      <Card>
        <div className="eg2-tabs">
          {['今日', '本周', '本月', '全年'].map((t, i) => (
            <button key={t} className={`eg2-tab${i === tab ? ' is-active' : ''}`} onClick={() => setTab(i)}>
              {t}
            </button>
          ))}
        </div>
        <div className="eg2-filters eg2-filters--wrap">
          <Field label="食堂："><Select /></Field>
          <Field label="选择档口："><Select /></Field>
          <Field label="选择类型："><Select /></Field>
        </div>
        <div className="eg2-kpis4" style={{ marginTop: 12, gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          {[
            ['就餐人数（总）', '0', '人'],
            ['刷卡金额（总）', '￥0', '元'],
            ['支付笔数（总）', '0', '笔']
          ].map(([k, v, u]) => (
            <div className="eg2-kpi4" key={k}>
              <span>{k}</span>
              <b>{v}</b>
              <i>({u})</i>
            </div>
          ))}
        </div>
      </Card>
      <div className="adm-charts" style={{ margin: '12px 14px 0' }}>
        {[
          '档口就餐人次趋势分析',
          '档口刷卡金额趋势分析',
          '食堂就餐人次排行榜',
          '食堂就餐人次趋势分析',
          '食堂刷卡金额趋势分析'
        ].map((t, i) => (
          <section className="adm-card" key={t} style={i === 4 ? { gridColumn: 'span 2' } : undefined}>
            <div className="adm-card__head">
              <b>{t}</b>
            </div>
            <div className={`adm-chart${i === 0 ? ' adm-chart--tall' : ''}`}>暂无数据</div>
          </section>
        ))}
      </div>
    </>
  )
}

/* ---------------- 异常告警 ---------------- */
function ErrorPage({ notify }: { notify: (m: string) => void }) {
  return (
    <Card>
      <div className="eg2-filters eg2-filters--wrap">
        {['告警编号：', '设备编码：', '告警信息：', '告警设备名称：', '所在区域：'].map((l) => (
          <Field label={l} key={l}><Input placeholder="请输入" /></Field>
        ))}
        {['告警类型：', '告警级别：', '推送人员：', '推送方式：', '告警消息查阅状态：', '是否回执：', '是否回执超时：'].map((l) => (
          <Field label={l} key={l}><Select /></Field>
        ))}
        <Field label="告警时间：">
          <span className="adm-daterange">
            <Input placeholder="开始日期" />
            <em>~</em>
            <Input placeholder="结束日期" />
          </span>
        </Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：暂无异常告警')}>查 询</Btn>
          <Btn kind="link" onClick={() => notify('收起筛选条件')}>收起 ∧</Btn>
        </div>
      </div>
      <div className="eg2-info">
        <i />
        告警消息: 待回执<b>0</b>个 <em>|</em> 未查阅<b>0</b>个
        <Btn onClick={() => notify('正在导出告警数据…')}>导 出</Btn>
      </div>
      <Table
        minWidth={2400}
        cols={[
          '序号', '告警编号', '告警设备编号', '告警设备名称', '告警类型', '告警级别', '告警消息', '推送人员',
          '责任人', '管理部门', '推送方式', '告警消息查阅状态', '是否回执', '回执内容', '是否回执超时',
          '告警时间', '回执时间', '操作'
        ].map((l, i) => ({ label: l, width: i === 0 ? '56px' : i === 6 ? '320px' : '120px' }))}
        rows={[]}
      />
      <Pager total={0} pageSize={10} pages={1} />
    </Card>
  )
}

/* ---------------- 食堂投诉管理 ---------------- */
function ComplaintPage({ notify }: { notify: (m: string) => void }) {
  return (
    <Card>
      <div className="eg2-filters eg2-filters--wrap">
        <Field label="投诉内容："><Input placeholder="请输入" /></Field>
        <Field label="状态："><Select /></Field>
        <Field label="投诉时间："><Input placeholder="请选择时间" /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：暂无投诉记录')}>查 询</Btn>
          <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
        </div>
      </div>
      <div className="adm-toolbar">
        <b>投诉列表</b>
      </div>
      <Table
        cols={[
          { label: '序号', width: '56px' },
          { label: '投诉类型', width: '120px' },
          { label: '投诉内容', width: 'minmax(240px,2fr)' },
          { label: '状态', width: '100px' },
          { label: '处理结果', width: 'minmax(180px,1.4fr)' },
          { label: '投诉时间', width: '170px' },
          { label: '是否开放', width: '100px' },
          { label: '操作', width: '100px' }
        ]}
        rows={[]}
      />
      <Pager total={0} pageSize={10} pages={1} />
    </Card>
  )
}

/* ---------------- 食堂报表 ---------------- */
function ReportPage({ notify }: { notify: (m: string) => void }) {
  return (
    <Card>
      <div className="eg2-filters">
        <Field label="时间："><Input placeholder="请选择时间" /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：暂无报表数据')}>查 询</Btn>
        </div>
      </div>
      <div className="adm-toolbar">
        <b>食堂报表</b>
        <div className="adm-toolbar__right">
          <Btn onClick={() => notify('正在导出食堂报表…')}>导 出</Btn>
        </div>
      </div>
      <div className="adm-scroll">
        <table className="adm-xtable" style={{ minWidth: 1240 }}>
          <thead>
            <tr>
              <th rowSpan={2}>序号</th>
              <th rowSpan={2}>区域</th>
              <th rowSpan={2}>园区</th>
              <th rowSpan={2}>食堂</th>
              <th rowSpan={2}>配备人数</th>
              <th colSpan={4}>餐位数统计</th>
              <th colSpan={4}>月平均用餐人数</th>
              <th colSpan={4}>月平均就餐率</th>
              <th colSpan={4}>月平均餐标</th>
              <th rowSpan={2}>日人均服务人次</th>
              <th rowSpan={2}>当月就餐人次</th>
              <th rowSpan={2}>人均水电费</th>
              <th rowSpan={2}>备注</th>
              <th rowSpan={2}>操作</th>
            </tr>
            <tr>
              {Array.from({ length: 4 }).map((_, g) =>
                ['早', '中', '晚', '夜'].map((t) => <th key={`${g}-${t}`}>{t}</th>)
              )}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={26} className="adm-xtable__empty">
                <EmptyArt text="暂无数据" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <Pager total={0} pageSize={10} pages={1} />
    </Card>
  )
}

/* ---------------- 食堂管理 ---------------- */
function CanteenListPage({ notify }: { notify: (m: string) => void }) {
  const names = ['总部智慧园区地下食堂', '石龙仔一食堂', '石龙仔二食堂一楼', '食堂二食堂二楼', '删除用1', '测试食堂啊1', '测试食堂2123', '测试', '第三阶段食堂', '0617测试食堂', '光明园区食堂']
  return (
    <Card>
      <div className="eg2-filters eg2-filters--wrap">
        <Field label="食堂名称："><Input placeholder="请输入" /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：共 11 个食堂')}>查 询</Btn>
        </div>
      </div>
      <div className="adm-toolbar"><b>食堂列表</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增食堂')}>新 增</Btn></div></div>
      <Table
        cols={[{ label: '序号', width: '56px' }, { label: '食堂名称', width: 'minmax(220px,2fr)' }, { label: '食堂类型', width: '140px' }, { label: '负责人', width: '120px' }, { label: '更新时间', width: '180px' }, { label: '操作', width: '150px' }]}
        rows={names.map((n, i) => [String(i + 1), n, '园区食堂', '管理员', '2026-06-17 17:07:57', <span className="adm-ops">{link('编辑', () => notify('编辑食堂'))}{link('删除', () => notify('删除食堂'), true)}</span>])}
      />
      <Pager total={11} pageSize={10} pages={2} />
    </Card>
  )
}

/* ---------------- 食堂巡检 ---------------- */
function CanteenInspectPage({ notify }: { notify: (m: string) => void }) {
  return (
    <Card>
      <div className="eg2-tabs">
        {['巡检任务', '巡检记录'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}
      </div>
      <div className="eg2-filters eg2-filters--wrap">
        <Field label="任务名称："><Input placeholder="请输入" /></Field>
        <Field label="食堂："><Select /></Field>
        <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置查询条件')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成：暂无巡检任务')}>查 询</Btn></div>
      </div>
      <div className="adm-toolbar"><b>巡检列表</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增巡检任务')}>新 增</Btn></div></div>
      <Table
        cols={[{ label: '序号', width: '56px' }, { label: '任务名称', width: 'minmax(220px,2fr)' }, { label: '食堂', width: '180px' }, { label: '巡检人', width: '110px' }, { label: '状态', width: '100px' }, { label: '计划时间', width: '170px' }, { label: '操作', width: '90px' }]}
        rows={[]}
      />
      <Pager total={0} pageSize={10} pages={1} />
    </Card>
  )
}
