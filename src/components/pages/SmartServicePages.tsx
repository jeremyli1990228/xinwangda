import { useEffect, useState } from 'react'
import { useUi } from '../../ui/UiProvider'
import { AdminShell, Crumb, EmptyArt, Pager, Table, link, useClock, type SideItem } from './AdminShell'
import { Btn, Card, Field, Input, Select, Pills, regions } from './EntranceGuardSubPages'
import './adminModules.css'

const serviceMenu: SideItem[] = [
  { key: 'canteen', label: '智慧食堂' },
  { key: 'dorm', label: '智慧宿舍' },
  { key: 'conf', label: '智慧会议室' },
  { key: 'broadcast', label: '广播系统' },
  { key: 'media', label: '多媒体设备管理' },
  { key: 'toilet', label: '智慧厕所' },
  { key: 'charging', label: '智慧充电桩' }
]

function useServiceNav(active: string, setPage: (p: string) => void) {
  const { navigate, notify } = useUi()
  return (key: string) => {
    if (key === active) {
      setPage('dashboard')
      return
    }
    if (key === 'canteen') navigate({ name: 'smartCanteen', page: 'dashboard' })
    else if (key === 'dorm') navigate({ name: 'dorm', page: 'dashboard' })
    else if (key === 'conf') navigate({ name: 'serviceSimple', module: 'conference' })
    else if (key === 'broadcast') navigate({ name: 'serviceSimple', module: 'broadcast' })
    else if (key === 'media') navigate({ name: 'media', page: 'dashboard' })
    else if (key === 'toilet') navigate({ name: 'serviceSimple', module: 'toilet' })
    else if (key === 'charging') navigate({ name: 'charging', page: 'dashboard' })
    else notify('模块暂未开放')
  }
}

function Stage({ title, children }: { title: string; children: React.ReactNode }) {
  const clock = useClock()
  return (
    <div className="adm-main">
      <div className="adm-sub">
        <div className="adm-sub__brand"><b>SUNWODA</b><i>欣旺达</i></div>
        <div className="adm-sub__title">{title}</div>
        <div className="adm-sub__right">
          <label className="eg-search"><input placeholder="搜索设备 / 人员" /></label>
          <span className="eg-clock">{clock.time}</span>
        </div>
      </div>
      <main className="eg-stage adm-stage">
        <div className="adm-mapblur adm-mapblur--clean" aria-hidden="true" />
        <div className="adm-map adm-map--clean" aria-hidden="true" />
        <div className="adm-mapshade" aria-hidden="true" />
        {children}
      </main>
    </div>
  )
}

function Light({ crumb, onBack, children }: { crumb: string; onBack?: () => void; children: React.ReactNode }) {
  const { closeView } = useUi()
  return (
    <div className="adm-light">
      <Crumb items={[{ label: '首页', onClick: closeView }, { label: crumb, onClick: onBack }]} />
      {children}
    </div>
  )
}

const alarmCols = ['序号', '告警编号', '告警设备编号', '告警设备名称', '告警类型', '告警级别', '告警消息', '推送人员', '责任人', '管理部门', '推送方式', '告警消息查阅状态', '是否回执', '回执内容', '是否回执超时', '告警时间', '回执时间', '操作'].map((l) => ({ label: l, width: l === '序号' ? '56px' : l === '告警消息' ? '320px' : '120px' }))

function AlarmPage({ crumb, onBack }: { crumb: string; onBack: () => void }) {
  const { notify } = useUi()
  return (
    <Light crumb={crumb} onBack={onBack}>
      <Card>
        <div className="eg2-filters eg2-filters--wrap">
          {['告警编号：', '设备编码：', '告警信息：', '告警设备名称：', '所在区域：'].map((l) => <Field label={l} key={l}><Input placeholder="请输入" /></Field>)}
          {['告警类型：', '告警级别：', '推送人员：', '推送方式：', '告警消息查阅状态：', '是否回执：', '是否回执超时：'].map((l) => <Field label={l} key={l}><Select /></Field>)}
          <Field label="告警时间："><Input placeholder="请选择时间" /></Field>
          <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('收起')}>收起 ∧</Btn></div>
        </div>
        <div className="eg2-info"><i />告警消息: 待回执<b>0</b>个 <em>|</em> 未查阅<b>0</b>个<Btn onClick={() => notify('导出')}>导 出</Btn></div>
        <Table minWidth={2380} cols={alarmCols} rows={[]} />
        <Pager total={0} pageSize={10} pages={1} />
      </Card>
    </Light>
  )
}

/* ========================================================= 智慧宿舍 */
export function DormModule({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'dashboard')
  useEffect(() => setPage(init || 'dashboard'), [init])
  const onMenu = useServiceNav('dorm', setPage)
  const { notify } = useUi()

  const actions: [string, string][] = [
    ['设备管理', 'device'], ['在住人员管理', 'live'], ['违规管理', 'violation'], ['退宿管理', 'return'],
    ['换宿管理', 'change'], ['评优情况', 'appraising'], ['费用情况', 'fee'], ['统计分析', 'analysis'],
    ['活动管理', 'activity'], ['统计报表', 'report']
  ]

  const body = (() => {
    if (page === 'dashboard') {
      return (
        <Stage title="智慧宿舍">
          <div className="adm-chip" style={{ left: '62%', top: '2%' }}>
            <span className="adm-chip__label">4#</span>
            <span className="adm-chip__vals"><span>0</span><span>0</span><span>201</span></span>
          </div>
          <section className="eg-panels">
            <div className="eg-panel adm-compact">
              <h3>宿舍资源概况</h3>
              <div className="adm-kpi6">
                {[['在住', '2984', '人', '入住率 54%'], ['空闲床位', '2557', '个', '空置率 46%'], ['总房间', '1489', '间', '总床位 5541 个']].map(([k, v, u, s]) => (
                  <div className="adm-kpi4" key={k}><span>{k}</span><b>{v}</b><i>{u}</i><em style={{ display: 'block', fontStyle: 'normal', fontSize: 9, color: '#8fb2d9' }}>{s}</em></div>
                ))}
              </div>
            </div>
            <div className="eg-panel adm-compact">
              <h3>宿舍业务量</h3>
              <div className="adm-stat4">
                {[['本月入住', '0'], ['本年累计入住', '1342'], ['本月退宿', '0'], ['本年累计退宿', '2154']].map(([k, v]) => (
                  <div key={k}><span>{k}</span><b>{v}</b></div>
                ))}
              </div>
              <div className="adm-minihead" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}><span>冷水量</span><span>热水量</span><span>电量</span></div>
              <div className="adm-stat4" style={{ marginTop: 4 }}>
                <div><span>m²</span><b>0</b></div><div><span>m²</span><b>0</b></div><div><span>kw</span><b>0</b></div>
              </div>
            </div>
            <div className="eg-panel adm-compact">
              <h3>违规 / 报修</h3>
              <div className="adm-stat4">
                {[['未处理', '32'], ['待确认', '5'], ['本月违规', '0'], ['本年累计', '0']].map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
              </div>
              <div className="adm-stat4">
                {[['未处理', '0'], ['本月维修', '0'], ['本年累计维修', '0'], ['报修', '0']].map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
              </div>
            </div>
            <div className="eg-panel adm-compact">
              <h3>宿舍统计 / 入住人员性别</h3>
              <div className="adm-kpi6">
                {[['高管宿舍', '382', '个', '空置率 23%'], ['职员宿舍', '1746', '个', '空置率 41%'], ['普工宿舍', '3163', '个', '空置率 54%']].map(([k, v, u, s]) => (
                  <div className="adm-kpi4" key={k}><span>{k}</span><b>{v}</b><i>{u}</i><em style={{ display: 'block', fontStyle: 'normal', fontSize: 9, color: '#8fb2d9' }}>{s}</em></div>
                ))}
              </div>
              <div className="adm-gender">
                <span><i />入住男性 1934人 <b>66%</b></span>
                <span><i />入住女性 1017人 <b>34%</b></span>
              </div>
            </div>
          </section>
          <aside className="eg-right">
            <div className="eg-stats">
              {[['全部（件）', '525', 'blue'], ['在线（件）', '0', 'green'], ['故障（件）', '0', 'gold'], ['离线（件）', '525', 'red']].map(([k, v, t]) => (
                <div className={`eg-stat eg-stat--${t}`} key={k}><span>{k}</span><b>{v}</b><i /></div>
              ))}
            </div>
            <div className="eg-actions">
              {actions.map(([l, k]) => <button key={k} onClick={() => setPage(k)}>{l}</button>)}
            </div>
          </aside>
        </Stage>
      )
    }

    if (page === 'live') {
      const rows = [
        ['高科工业C-04-28', '职工宿舍', '混合宿舍', '0', '4', '4', '-', '-', '-', '-'],
        ['高科工业C-04-23', '职工宿舍', '混合宿舍', '0', '6', '6', '-', '-', '-', '-'],
        ['高科工业C-04-09', '职工宿舍', '混合宿舍', '0', '4', '4', '-', '-', '-', '-'],
        ['高科工业C-02-44', '普工宿舍', '混合宿舍', '0', '7', '7', '-', '-', '-', '-'],
        ['高科工业C-02-43', '职工宿舍', '混合宿舍', '0', '6', '6', '-', '-', '-', '-'],
        ['高科工业C-02-41', '职工宿舍', '混合宿舍', '0', '6', '6', '-', '-', '-', '-'],
        ['高科工业C-02-39', '普工宿舍', '混合宿舍', '0', '8', '8', '-', '-', '-', '-'],
        ['高科工业C-02-37', '职工宿舍', '混合宿舍', '0', '4', '4', '-', '-', '-', '-'],
        ['高科工业C-02-35', '职工宿舍', '混合宿舍', '0', '6', '6', '-', '-', '-', '-'],
        ['高科工业C-02-33', '职工宿舍', '混合宿舍', '0', '4', '4', '-', '-', '-', '-']
      ]
      return (
        <Light crumb="智慧宿舍" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="楼栋："><Select /></Field><Field label="楼层："><Select /></Field><Field label="宿舍号："><Input placeholder="请输入" /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <div className="eg2-info"><i />宿舍数量：<b>1489</b>间 ｜ 可容纳人数：<b>5541</b>人 ｜ 入住人数：<b>2984</b>人 ｜ 空闲床位：<b>2557</b>张 ｜ 入住率：<b>53.85%</b><Btn onClick={() => setPage('livePerson')}>切 换</Btn></div>
            <Table
              minWidth={1180}
              cols={['宿舍号', '宿舍类型', '宿舍性质', '在宿人数', '共有床位', '空闲床位', '本期电费（元）', '本期水费（元）', '本期房租（元）', '室长', '操作'].map((l) => ({ label: l, width: l === '操作' ? '160px' : '100px' }))}
              rows={rows.map((r) => [...r, <span className="adm-ops">{link('在住详情', () => notify('在住详情'))}{link('历史情况', () => notify('历史情况'))}</span>])}
            />
            <Pager total={1489} pageSize={20} pages={75} />
          </Card>
        </Light>
      )
    }

    if (page === 'livePerson') {
      const rows = [
        ['2610265030', '张林辉', '未知', '', '-', '智慧4栋-17-06', '01', '2026-10-27'],
        ['L2610260054', '陈海灵', '女', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-12-18', '05', '2026-10-27'],
        ['2610270010', '蒋芳芳', '未知', '', '-', '智慧4栋-12-15', '05', '2026-10-27'],
        ['2610270011', '张梦婷', '未知', '', '-', '智慧4栋-12-15', '03', '2026-10-27'],
        ['L2610260047', '唐李君', '女', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-12-12', '06', '2026-10-27'],
        ['L2610260038', '张志丽', '女', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-12-09', '07', '2026-10-27'],
        ['L2610260037', '张佳琪', '女', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-12-09', '01', '2026-10-27'],
        ['L2610260048', '崔晶晶', '女', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-11-16', '08', '2026-10-27'],
        ['L2610260049', '胡苏瑶', '女', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-11-02', '03', '2026-10-27'],
        ['L2610260043', '吴亦凡', '女', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-11-01', '07', '2026-10-27']
      ]
      return (
        <Light crumb="智慧宿舍" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="工号："><Input placeholder="请输入" /></Field><Field label="姓名："><Input placeholder="请输入" /></Field><Field label="性别："><Select /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn><Btn onClick={() => setPage('live')}>切 换</Btn></div>
            </div>
            <Table
              minWidth={1180}
              cols={['序号', '工号', '姓名', '性别', '部门', '联系方式', '所在宿舍', '床号', '入住时间'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '部门' ? 'minmax(240px,2fr)' : '110px' }))}
              rows={rows.map((r, i) => [String(i + 1), ...r])}
            />
            <Pager total={2878} pageSize={20} pages={144} />
          </Card>
        </Light>
      )
    }

    if (page === 'change') {
      const rows = [
        ['M220506001', '李子龙', '未知', '-', '-', '智慧4栋-05-17', '-', '-', ''],
        ['L2410280049', '庹小松', '男', '制造中心-制造二部-非A后焊生产部-智慧园3栋5楼生产组-临时拉L', '-', '智慧4栋-09-04', '-', '-', ''],
        ['L2409090002', '张宇涛', '男', '制造中心-制造二部-A-SMT生产部-智慧园1栋3楼SMT-临时拉L', '-', '智慧4栋-03-06', '-', '-', ''],
        ['L2409090002', '张宇涛', '男', '制造中心-制造二部-A-SMT生产部-智慧园1栋3楼SMT-临时拉L', '-', '智慧4栋-09-17', '-', '智慧4栋-03-05', '2024-10-23'],
        ['L2408300003', '钟辉煌', '男', '制造中心-制造二部-A-SMT生产部-智慧园1栋3楼SMT-临时拉L', '-', '智慧4栋-03-06', '-', '-', ''],
        ['L2408290037', '黄锦林', '男', '制造中心-制造二部-A-SMT生产部-智慧园1栋3楼SMT-临时拉L', '-', '智慧4栋-03-05', '-', '-', ''],
        ['L2408280030', '黄明亮', '男', '制造中心-制造二部-A-SMT生产部-智慧园1栋3楼SMT-临时拉L', '-', '智慧4栋-09-16', '-', '-', ''],
        ['L2408250086', '张玉龙', '男', '制造中心-制造二部-非A后焊生产部-智慧园3栋5楼生产组-临时拉L', '-', '智慧4栋-03-04', '-', '-', ''],
        ['L2408250085', '金东珂', '男', '制造中心-制造二部-非A后焊生产部-智慧园3栋5楼生产组-临时拉L', '-', '智慧4栋-03-04', '-', '-', ''],
        ['L2408250077', '杨傢元', '男', '制造中心-制造二部-非A后焊生产部-智慧园3栋5楼生产组-临时拉L', '-', '智慧4栋-09-16', '-', '-', '']
      ]
      return (
        <Light crumb="智慧宿舍" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="工号："><Input placeholder="请输入" /></Field><Field label="姓名："><Input placeholder="请输入" /></Field><Field label="性别："><Select /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <div className="adm-toolbar"><b>换宿列表</b></div>
            <Table minWidth={1180} cols={['序号', '工号', '姓名', '性别', '部门', '联系方式', '原宿舍', '原宿舍入住时间', '现宿舍', '换房入住时间'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '部门' ? 'minmax(220px,1.6fr)' : '110px' }))} rows={rows.map((r, i) => [String(i + 1), ...r])} />
            <Pager total={2184} pageSize={10} pages={219} />
          </Card>
        </Light>
      )
    }

    if (page === 'return') {
      const rows = [
        ['L2610260041', '杨冉婷', '女', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-12-09', '2026-10-26', '2026-10-27'],
        ['L2610260040', '胡亦婷', '女', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-12-09', '2026-10-26', '2026-10-27'],
        ['L2610140027', '赖泳妮', '女', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-12-15', '2026-10-14', '2026-10-27'],
        ['L2610140024', '覃小容', '女', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-12-12', '2026-10-20', '2026-10-27'],
        ['L2609180061', '陈忆林', '男', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-03-16', '2026-09-19', '2026-10-27'],
        ['L2609180060', '蒲鹏飞', '男', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-03-16', '2026-09-19', '2026-10-27'],
        ['L2609180059', '柳继虎', '男', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-03-16', '2026-09-18', '2026-10-27'],
        ['L2609180058', '刘休胜', '男', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-03-16', '2026-09-19', '2026-10-27'],
        ['L2609180057', '罗元蓬', '男', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-03-16', '2026-09-18', '2026-10-27'],
        ['L2609180056', '梁志豪', '男', '制造中心-深圳制造部-非A后焊生产部-智慧园3栋6楼生产组-临时拉L', '-', '智慧4栋-09-02', '2026-09-18', '2026-10-27']
      ]
      return (
        <Light crumb="智慧宿舍" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="楼栋："><Select /></Field><Field label="楼层："><Select /></Field><Field label="时间范围："><Input placeholder="请选择时间" /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <div className="eg2-info"><i />退宿人数：<b>22359</b>人 ｜ 退宿性别占比：<b>62.53%男 31.28%女</b></div>
            <Table minWidth={1120} cols={['序号', '工号', '姓名', '性别', '部门', '联系方式', '宿舍号', '入住时间', '退房时间'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '部门' ? 'minmax(220px,1.6fr)' : '110px' }))} rows={rows.map((r, i) => [String(i + 1), ...r])} />
            <Pager total={22359} pageSize={10} pages={2236} />
          </Card>
        </Light>
      )
    }

    if (page === 'appraising') {
      const rows = [
        ['135栋-11-07', '男生宿舍', '职工宿舍', '2024-10-08 11:01:01', '管理员', '测试'],
        ['智慧4栋-04-18', '男生宿舍', '普工宿舍', '2025-02-17 10:54:21', '管理员', '法式大餐v水电费jw'],
        ['智慧4栋-03-01', '男生宿舍', '普工宿舍', '2025-03-07 09:50:52', '管理员', '333'],
        ['135栋-03-02', '男生宿舍', '职工宿舍', '2025-03-11 15:42:31', '管理员', '0310测试'],
        ['135栋-11-07', '男生宿舍', '职工宿舍', '2025-03-12 14:09:33', '管理员', '测试'],
        ['135栋-03-02', '男生宿舍', '职工宿舍', '2025-03-13 10:24:19', '管理员', '测试'],
        ['中洲华府-30-09', '女生宿舍', '人才房', '2025-03-19 11:02:17', '管理员', '4# 10F 中洲华府-30-09'],
        ['18栋-04-05', '女生宿舍', '职工宿舍', '2025-09-05 11:39:24', '管理员', 'xxxxxxxxx']
      ]
      return (
        <Light crumb="智慧宿舍" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="楼栋："><Select /></Field><Field label="楼层："><Select /></Field><Field label="时间范围："><Input placeholder="请选择时间" /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <div className="adm-toolbar"><b>评优列表</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增评优')}>新 增</Btn></div></div>
            <Table minWidth={1000} cols={['序号', '宿舍号', '宿舍性质', '宿舍类型', '评优日期', '评优人', '评优意见', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '230px' : '110px' }))} rows={rows.map((r, i) => [String(i + 1), ...r, <span className="adm-ops">{link('人员信息', () => notify('人员信息'))}{link('修改', () => notify('修改'))}{link('删除', () => notify('删除'), true)}</span>])} />
            <Pager total={8} pageSize={10} pages={1} />
          </Card>
        </Light>
      )
    }

    if (page === 'violation') {
      const rows = Array.from({ length: 10 }).map((_, i) => [
        String(i + 1), ['羊台苑4栋-31-05', '智慧4栋-04-18', '智慧4栋-03-02', '18栋-11-01', '智慧4栋-03-02', '135栋-11-07', '18栋-07-04', '135栋-11-07', '135栋-11-07', '135栋-11-07'][i],
        '男生宿舍', i < 5 ? '普工宿舍' : '职工宿舍', '宿舍巡检测试', '宁乘龙', ['-', '123456', '测试违规原因', '-', '-', '0703测试数据', '111', '短信提醒', '来不来短信', '怎么会报错'][i],
        '2025-08-28 18:42:54', i === 9 ? '-' : '已超期', i === 9 ? '已整改' : '未整改'
      ])
      return (
        <Light crumb="智慧宿舍" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="楼栋："><Select /></Field><Field label="楼层："><Select /></Field><Field label="宿舍号："><Input placeholder="请输入" /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <div className="eg2-tabs">{['违规待整改', '违规历史', '本月三次违规宿舍', '设置整改期限'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
            <Table minWidth={1200} cols={['序号', '宿舍号', '宿舍性质', '宿舍类型', '巡检任务', '巡检人', '违规原因', '巡检日期', '最后整改时间倒计时', '状态', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '150px' : '110px' }))} rows={rows.map((r) => [...r, <span className="adm-ops">{link('人员信息', () => notify('人员信息'))}</span>])} />
            <Pager total={37} pageSize={10} pages={4} />
          </Card>
        </Light>
      )
    }

    if (page === 'repair') {
      return (
        <Light crumb="智慧宿舍" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="宿舍号："><Input placeholder="请输入" /></Field><Field label="宿舍性质："><Input placeholder="请输入" /></Field><Field label="宿舍类型："><Select /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <div className="eg2-tabs">{['报修整改时间', '整改历史'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
            <Table cols={['序号', '宿舍号', '宿舍性质', '宿舍类型', '报修人', '报修人联系方式', '报修说明', '报修日期', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '130px' : 'minmax(0,1fr)' }))} rows={[['1', '1111', '-', '-', '-', '-', '-', '-', link('报修图影', () => notify('报修图影'))]]} />
            <Pager total={1} pageSize={10} pages={1} />
          </Card>
        </Light>
      )
    }

    if (page === 'fee') {
      return (
        <Light crumb="智慧宿舍" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="时间："><Input placeholder="请选择时间" /></Field><Field label="宿舍号："><Input placeholder="请输入" /></Field><Field label="宿舍性质："><Select /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <div className="eg2-tabs">{['上月费用', '往期费用'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
            <div className="eg2-info"><i />上月电费:应缴 <b>0</b>元/0人　上月水费:应缴 <b>0</b>元/0人　房租:应缴 <b>0</b>元/0人</div>
            <Table minWidth={1400} cols={['序号', '宿舍号', '宿舍性质', '宿舍类型', '水、电、房租小计', '费用时间', '电费', '水费', '房租', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : 'minmax(0,1fr)' }))} rows={[]} />
            <Pager total={0} pageSize={10} pages={1} />
          </Card>
        </Light>
      )
    }

    if (page === 'analysis') {
      return (
        <Light crumb="智慧宿舍" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-tabs">{['入住人员分析', '用电趋势分析', '宿舍统计分析'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
            <div className="eg2-filters eg2-filters--wrap"><Field label="本月："><Select /></Field><Field label="选择月份："><Input placeholder="请选择月份" /></Field></div>
            <div className="adm-office-kpi" style={{ gridTemplateColumns: 'repeat(4,minmax(0,1fr))' }}>
              {[['在住人数', '2878', '人'], ['男性人数', '1862', '人'], ['女性人数', '979', '人'], ['总床位数', '5624', '个'], ['空闲床位数', '2619', '个'], ['入住率', '53.43', '%']].map(([k, v, u]) => <div key={k}><span>{k}</span><b>{v}<i>{u}</i></b></div>)}
            </div>
          </Card>
          <div className="adm-office-charts">
            <Card><div className="adm-card__head"><b>在住人员概况</b></div><div className="adm-chart">暂无数据</div></Card>
            <Card><div className="adm-card__head"><b>入住人数趋势分析</b></div><div className="adm-chart">暂无数据</div></Card>
          </div>
        </Light>
      )
    }

    if (page === 'report') {
      return (
        <Light crumb="智慧宿舍" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="adm-office-kpi" style={{ gridTemplateColumns: 'repeat(4,minmax(0,1fr))' }}>
              {[['总床位数', '25930', '个'], ['已入住', '1518', '人'], ['空床位数', '24412', '个'], ['空置率', '95', '%']].map(([k, v, u]) => <div key={k}><span>{k}</span><b>{v}<i>{u}</i></b></div>)}
            </div>
            <div className="eg2-tabs" style={{ marginTop: 12 }}>{['分项列表', '合计列表'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
            <div className="eg2-filters eg2-filters--wrap"><Field label="园区："><Select /></Field><Field label="宿舍类型："><Select /></Field><Field label="楼栋："><Input placeholder="请输入" /></Field><div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn onClick={() => notify('导出')}>导 出</Btn></div></div>
            <Table minWidth={1300} cols={['板块', '园区', '宿舍类型', '楼栋', '普工宿舍', '职员宿舍', '2人间', '单间', '一房一厅', '两房一厅', '三房一厅', '合计'].map((l) => ({ label: l, width: '110px' }))} rows={[]} />
          </Card>
        </Light>
      )
    }

    if (page === 'activity') {
      const rows = [
        ['就发布2小时测试', '2025-09-08 12:00:00', '2025-09-19 14:00:00', '已过期'],
        ['直接新增过期的', '2025-09-08 17:07:44', '2025-09-18 13:57:28', '已过期'],
        ['测试', '2025-06-18 14:06:02', '2025-06-18 15:00:00', '已过期'],
        ['4月9日才发生', '2025-04-09 09:00:00', '2025-04-09 17:03:39', '已过期'],
        ['新增未开始的', '2025-04-09 17:08:28', '2025-04-17 17:08:31', '已过期'],
        ['进行中2', '2025-04-08 17:10:10', '2025-04-08 18:10:13', '已过期'],
        ['进行中3', '2025-04-08 17:18:28', '2025-04-09 20:10:32', '已过期'],
        ['555', '2025-04-22 17:20:42', '2025-04-25 17:20:45', '已过期'],
        ['2222', '2025-04-02 16:57:08', '2025-04-07 16:57:11', '已过期'],
        ['建活动建活动建活动', '2025-04-08 16:43:13', '2025-04-08 16:43:14', '已过期']
      ]
      return (
        <Light crumb="智慧宿舍" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-filters"><Field label="关键字："><Input placeholder="请输入" /></Field><div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="primary" onClick={() => notify('新建活动')}>新 建</Btn></div></div>
            <Table cols={['序号', '发布信息内容', '发布时间', '结束时间', '状态', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '150px' : 'minmax(0,1fr)' }))} rows={rows.map((r, i) => [String(i + 1), ...r, <span className="adm-ops">{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}</span>])} />
            <Pager total={16} pageSize={10} pages={1} />
          </Card>
        </Light>
      )
    }

    // device page
    if (page === 'device') {
      return (
        <Light crumb="智慧宿舍" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-region"><span className="eg2-region__label">一级区域：</span><Pills list={regions} /></div>
            <div className="eg2-region"><span className="eg2-region__label">二级区域：</span><Pills list={['全部', '楼栋']} /></div>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="设备编号："><Input placeholder="请输入" /></Field>
              <Field label="设备名称："><Input placeholder="请输入" /></Field>
              <Field label="设备状态："><Select /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn></div>
            </div>
            <div className="eg2-toolbar"><span>设备数量 <b>525</b> 个 <em>|</em> 在线<b>0</b>个 离线<b>525</b>个</span></div>
            <Table minWidth={980} cols={['序号', '设备编号', '设备名称', '设备类型', '设备位置', '设备状态', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '130px' : 'minmax(0,1fr)' }))} rows={[]} />
            <Pager total={525} pageSize={10} pages={53} />
          </Card>
        </Light>
      )
    }

    return <AlarmPage crumb="智慧宿舍" onBack={() => setPage('dashboard')} />
  })()

  return <AdminShell tab="智慧服务" menu={serviceMenu} active="dorm" onMenu={onMenu}>{body}</AdminShell>
}

/* ========================================================= 智慧充电桩 */
export function ChargingModule({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'dashboard')
  useEffect(() => setPage(init || 'dashboard'), [init])
  const onMenu = useServiceNav('charging', setPage)
  const { notify } = useUi()

  const body = (() => {
    if (page === 'dashboard') {
      return (
        <Stage title="智慧充电桩">
          <div className="adm-chip" style={{ left: '34%', top: '8%' }}>
            <span className="adm-chip__label">B2</span>
            <span className="adm-chip__vals"><span>0</span><span>0</span><span>0</span></span>
          </div>
          <div className="adm-chip" style={{ left: '47%', top: '19%' }}>
            <span className="adm-chip__label">B3</span>
            <span className="adm-chip__vals"><span>0</span><span>0</span><span>0</span></span>
          </div>
          <section className="eg-panels">
            <div className="eg-panel">
              <h3>今日概况</h3>
              <div className="adm-kpi6">
                {[['充电桩数量', '100', '个'], ['充电枪数量', '200', '个'], ['在冲充电枪数量', '100', '个'], ['空闲充电枪数量', '100', '个'], ['今日使用人数', '0', '人'], ['今日充电费用', '0', '元']].map(([k, v, u]) => <div className="adm-kpi4" key={k}><span>{k}</span><b>{v}</b><i>{u}</i></div>)}
              </div>
            </div>
            <div className="eg-panel">
              <h3>今日异常告警</h3>
              <div className="adm-stat4">{[['告警总数', '0'], ['待处理', '0'], ['已处理', '0'], ['无需处理', '0']].map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div>
              <div className="adm-minihead" style={{ gridTemplateColumns: '1fr 1.4fr .7fr 1fr' }}><span>告警类型</span><span>告警内容</span><span>督办状态</span><span>更新时间</span></div>
              <EmptyArt tone="dark" text="暂无数据" />
            </div>
          </section>
          <aside className="eg-right">
            <div className="eg-stats">{[['全部（件）', '132', 'blue'], ['在线（件）', '0', 'green'], ['故障（件）', '0', 'gold'], ['离线（件）', '132', 'red']].map(([k, v, t]) => <div className={`eg-stat eg-stat--${t}`} key={k}><span>{k}</span><b>{v}</b><i /></div>)}</div>
            <div className="eg-actions">
              {[['设备管理', 'device'], ['充电记录', 'records'], ['告警管理', 'alarm'], ['充电桩使用趋势', 'trend'], ['设备日志', 'log']].map(([l, k]) => <button key={k} onClick={() => setPage(k)}>{l}</button>)}
            </div>
          </aside>
        </Stage>
      )
    }

    if (page === 'device') {
      const rows = [
        ['1000054$23$1$20794', '1$11$8074', 'B区101', '未启用', '离线'],
        ['1000054$23$1$20093', '1$11$2213', 'B区101', '未启用', '离线'],
        ['1000054$23$1$20773', '1$10$7167', 'B区101', '未启用', '离线'],
        ['13062509065', '测试车载主机1', 'B区101', '未启用', '离线'],
        ['4KTAP3', '1栋4F电表4KTAP3', 'B区101', '未启用', '离线'],
        ['4KTAP3', '1栋4F电表4KTAP3', 'B区101', '未启用', '离线'],
        ['12ZAP1', '1栋2F电表12ZAP1', 'B区101', '未启用', '离线'],
        ['12ZAP1', '1栋2F电表12ZAP1', 'B区101', '未启用', '离线'],
        ['33AP1', '3栋3F电表33AP1', 'B区101', '未启用', '离线'],
        ['33AP1', '3栋3F电表33AP1', 'B区101', '未启用', '离线']
      ]
      return (
        <Light crumb="智慧充电桩" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-tabs">{['充电桩', '充电枪'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
            <div className="eg2-region"><span className="eg2-region__label">所属位置：</span><Pills list={['全部', '负二楼', '负三楼']} /></div>
            <div className="eg2-region"><span className="eg2-region__label">开放状态：</span><Pills list={['全部', '启用', '未启用', '停用']} /></div>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="设备状态："><Select /></Field><Field label="充电桩名称："><Input placeholder="请输入" /></Field><Field label="车位号："><Input placeholder="请输入" /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn></div>
            </div>
            <Table minWidth={980} cols={['序号', '充电桩编号', '充电桩名称', '位置', '车位号', '开放状态', '设备状态', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '220px' : '120px' }))} rows={rows.map((r, i) => [String(i + 1), ...r, <span className="adm-ops">{link('重绑摄像头', () => notify('重绑摄像头'))}{link('查看枪信息', () => notify('查看枪信息'))}</span>])} />
            <Pager total={10} pageSize={10} pages={1} />
          </Card>
        </Light>
      )
    }

    if (page === 'records') {
      const rows = [
        ['CP0773', '15806301393870692261', 'f341daca', '充电中', 'bdf304cc', '537570', 'CP0773', 'CG2608', '交流', '5'],
        ['CP6038', '1-7713247783811070924', '09665d9f', '订单超时', '1e534a1d', '758735', 'CP6038', 'CG2952', '直流', '20'],
        ['CP7098', '1-7610374275430273876', 'a73911ff', '订单超时', 'b8a6baa2', '342923', 'CP7098', 'CG1096', '交流', '14'],
        ['CP2695', '16385684499276329024', 'cb6e65db', '充电结束', '8fe20b13', '711824', 'CP2695', 'CG0397', '直流', '23'],
        ['CP3420', '1-5950720438775690965', '41407dbc', '充电中', '766e47b6', '638268', 'CP3420', 'CG0855', '直流', '13'],
        ['CP9410', '12510049361419208695', 'bd0fdb70', '充电中', 'aa4e4ffb', '318041', 'CP9410', 'CG1715', '交流', '3'],
        ['CP6308', '1172552438732893166', '6b9737f3', '充电中', 'c9282f08', '159574', 'CP6308', 'CG6391', '直流', '12'],
        ['CP6035', '17247314392728779754', '3b74080b', '订单超时', '97b697ab', '922929', 'CP6035', 'CG0690', '直流', '10'],
        ['CP9585', '1-2753537072151003371', 'ce7b3328', '充电结束', 'ac6c8c22', '64814', 'CP9585', 'CG4206', '直流', '8'],
        ['CP9375', '12226352672562370601', '2affa7d1', '订单超时', 'f0bb5756', '766338', 'CP9375', 'CG0694', '直流', '1']
      ]
      return (
        <Light crumb="智慧充电桩" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-region"><span className="eg2-region__label">所属位置：</span><Pills list={['全部', '负二楼', '负三楼']} /></div>
            <div className="eg2-region"><span className="eg2-region__label">订单状态：</span><Pills list={['全部', '准备充电', '充电中', '充电结束', '订单超时']} /></div>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="用户手机号："><Input placeholder="请输入" /></Field><Field label="开始时间："><Input placeholder="请选择" /></Field><Field label="结束时间："><Input placeholder="请选择" /></Field><Field label="充电金额："><Input placeholder="请输入" /></Field><Field label="启动方式："><Select /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('收起')}>收起 ∧</Btn></div>
            </div>
            <Table minWidth={1500} cols={['序号', '用户手机号', '卡号', '订单状态', '订单号', '流水号', '位置', '车位号', '充电桩编码', '枪编码', '枪类型', '时长(分钟)', '充电电量(Kw)', '充电金额(元)', '微信支付金额(元)', '结束原因', '下单时间', '结束时间'].map((l) => ({ label: l, width: l === '序号' ? '50px' : '110px' }))} rows={rows.map((r, i) => [String(i + 1), ...r])} />
            <Pager total={1000} pageSize={10} pages={100} />
          </Card>
        </Light>
      )
    }

    if (page === 'alarm') return <AlarmPage crumb="智慧充电桩" onBack={() => setPage('dashboard')} />

    if (page === 'trend') {
      return (
        <Light crumb="智慧充电桩" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-tabs">{['今日', '本周', '本月', '全年'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
            <div className="eg2-filters eg2-filters--wrap"><Field label="充电桩编码："><Input placeholder="请输入" /></Field><Field label="充电枪编码："><Input placeholder="请输入" /></Field><Field label="启动方式："><Select /></Field></div>
            <div className="adm-office-kpi" style={{ gridTemplateColumns: 'repeat(3,minmax(0,1fr))' }}>
              {[['充电人次（次）', '1000'], ['充电度数（度）', '49947.36'], ['支付金额（总）', '49502.99']].map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
            </div>
          </Card>
          <div className="adm-office-charts">
            <Card><div className="adm-card__head"><b>充电人次趋势分析</b></div><div className="adm-chart">暂无数据</div></Card>
            <Card><div className="adm-card__head"><b>充电金额趋势分析</b></div><div className="adm-chart">暂无数据</div></Card>
          </div>
          <Card><div className="adm-toolbar"><b>充电桩人次排行榜(TOP10)</b></div><Table cols={['排名', '充电桩编码', '充电人次', '充电度数', '支付金额'].map((l) => ({ label: l, width: 'minmax(0,1fr)' }))} rows={[]} /></Card>
        </Light>
      )
    }

    // log
    return (
      <Light crumb="智慧充电桩" onBack={() => setPage('dashboard')}>
        <Card>
          <div className="eg2-tabs">{['充电桩', '充电枪'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
          <div className="eg2-region"><span className="eg2-region__label">所属位置：</span><Pills list={['全部', '负二楼', '负三楼']} /></div>
          <div className="eg2-filters eg2-filters--wrap"><Field label="设备名称："><Input placeholder="请输入" /></Field><Field label="设备变更状态："><Select /></Field><Field label="上报时间："><Input placeholder="请选择时间" /></Field><div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn></div></div>
          <Table cols={['序号', '设备名称', '设备编号', '所属位置', '设备变更状态', '上报时间'].map((l) => ({ label: l, width: 'minmax(0,1fr)' }))} rows={[]} />
          <Pager total={0} pageSize={10} pages={1} />
        </Card>
      </Light>
    )
  })()

  return <AdminShell tab="智慧服务" menu={serviceMenu} active="charging" onMenu={onMenu}>{body}</AdminShell>
}

/* ========================================================= 多媒体设备管理 */
export function MediaModule({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'dashboard')
  useEffect(() => setPage(init || 'dashboard'), [init])
  const onMenu = useServiceNav('media', setPage)
  const { notify } = useUi()

  const body = (() => {
    if (page === 'dashboard') {
      return (
        <Stage title="多媒体设备管理">
          <div className="adm-chip" style={{ left: '63%', top: '2%' }}>
            <span className="adm-chip__label">4#</span>
            <span className="adm-chip__vals"><span>0</span><span>0</span><span>201</span></span>
          </div>
          <section className="eg-panels">
            <div className="eg-panel">
              <h3>告警</h3>
              <div className="adm-stat4">{[['告警总数', '0'], ['待处理', '0'], ['已处理', '0'], ['无需处理', '0']].map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div>
              <div className="adm-minihead" style={{ gridTemplateColumns: '1fr 1.4fr .7fr 1fr' }}><span>告警类型</span><span>告警内容</span><span>状态</span><span>更新时间</span></div>
              <EmptyArt tone="dark" text="暂无数据" />
            </div>
          </section>
          <aside className="eg-right">
            <div className="eg-stats">{[['全部（件）', '201', 'blue'], ['在线（件）', '0', 'green'], ['故障（件）', '0', 'gold'], ['离线（件）', '201', 'red']].map(([k, v, t]) => <div className={`eg-stat eg-stat--${t}`} key={k}><span>{k}</span><b>{v}</b><i /></div>)}</div>
            <div className="eg-actions"><button onClick={() => setPage('device')}>设备管理</button><button onClick={() => setPage('alarm')}>告警管理</button></div>
          </aside>
        </Stage>
      )
    }

    if (page === 'device') {
      return (
        <Light crumb="多媒体设备管理" onBack={() => setPage('dashboard')}>
          <Card>
            <div className="eg2-tabs">{['信息发布设备管理', '广播设备管理', '设备运行日志'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
            <div className="eg2-region"><span className="eg2-region__label">一级区域：</span><Pills list={regions} /></div>
            <div className="eg2-region"><span className="eg2-region__label">二级区域：</span><Pills list={['全部', '楼栋']} /></div>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="设备编号："><Input placeholder="请输入" /></Field><Field label="设备名称："><Input placeholder="请输入" /></Field><Field label="设备状态："><Select /></Field>
              <div className="eg2-filters__btns"><Btn onClick={() => notify('已重置')}>重 置</Btn><Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn><Btn kind="link" onClick={() => notify('展开')}>展开 ∨</Btn></div>
            </div>
            <div className="eg2-toolbar"><span>设备数量 <b>201</b> 个 <em>|</em> 在线<b>0</b>个 离线<b>201</b>个</span></div>
            <Table minWidth={980} cols={['序号', '设备编号', '设备名称', '区域位置', '详细位置', '长*宽', '设备状态', '设备标签'].map((l) => ({ label: l, width: l === '序号' ? '50px' : 'minmax(0,1fr)' }))} rows={[]} />
            <Pager total={201} pageSize={10} pages={21} />
          </Card>
        </Light>
      )
    }

    return <AlarmPage crumb="多媒体设备管理" onBack={() => setPage('dashboard')} />
  })()

  return <AdminShell tab="智慧服务" menu={serviceMenu} active="media" onMenu={onMenu}>{body}</AdminShell>
}

/* ========================================================= 会议室 / 广播 / 厕所（原型暂无数据页） */
export function ServiceSimpleModule({ module }: { module: 'conference' | 'broadcast' | 'toilet' }) {
  const [, setPage] = useState('dashboard')
  const { closeView } = useUi()
  const onMenu = useServiceNav(module === 'conference' ? 'conf' : module === 'broadcast' ? 'broadcast' : 'toilet', setPage)
  const title = module === 'conference' ? '智慧会议室' : module === 'broadcast' ? '广播系统' : '智慧厕所'
  return (
    <AdminShell tab="智慧服务" menu={serviceMenu} active={module === 'conference' ? 'conf' : module === 'broadcast' ? 'broadcast' : 'toilet'} onMenu={onMenu}>
      <div className="adm-light">
        <Crumb items={[{ label: '首页', onClick: closeView }, { label: title }]} />
        <Card>
          <div className="adm-toolbar"><b>{title}</b></div>
          <div className="adm-empty">暂无数据</div>
        </Card>
      </div>
    </AdminShell>
  )
}
