import { useEffect, useState } from 'react'
import { useUi } from '../../ui/UiProvider'
import { AdminShell, Crumb, EmptyArt, Pager, Table, link, useClock, type SideItem } from './AdminShell'
import { Btn, Card, Field, Input, Select, regions } from './EntranceGuardSubPages'
import './adminModules.css'

const menu: SideItem[] = [
  { key: 'security', label: '智慧安防' },
  { key: 'patrol', label: '智慧巡更' },
  { key: 'fire', label: '智慧消防' },
  { key: 'emergency', label: '应急指挥调度', expandable: true },
  { key: 'emergencyEvent', label: '应急事件/演练', level: 1 },
  { key: 'emergencyPlan', label: '应急预案', level: 1 },
  { key: 'emergencyResource', label: '应急资源', level: 1 },
  { key: 'rfid', label: 'RFID物联网防盗' },
  { key: 'blackwhite', label: '黑白名单识别', expandable: true },
  { key: 'personRecognition', label: '人员识别', level: 1 },
  { key: 'strangerDetection', label: '陌生人检测', level: 1 }
]

const pageTitle: Record<string, string> = {
  device: '设备管理',
  video: '监控视频',
  trajectory: '人/车辆轨迹',
  keyArea: '重点区域管理',
  alarm: '安防告警',
  patrol: '智慧巡更',
  fire: '智慧消防',
  rfid: 'RFID物联网防盗',
  emergencyEvent: '应急事件/演练',
  emergencyPlan: '应急预案',
  emergencyResource: '应急资源',
  personRecognition: '人员识别',
  strangerDetection: '陌生人检测'
}

const subTitle: Record<string, string> = {
  patrolPlan: '巡更计划管理',
  patrolRecord: '巡更记录',
  patrolPoint: '巡更点位管理',
  patrolAlarm: '巡更告警',
  fireDevice: '设备管理',
  fireRealtime: '实时监测',
  fireHistory: '监测历史',
  fireAlarm: '消防报警',
  fireLinkage: '联动历史',
  fireKeyArea: '重点区域管理',
  fireEscape: '逃生门/通道管理',
  fireFault: '消防故障历史',
  fireLedger: '消防设备台账',
  fireMaintain: '消防维保任务',
  firePush: '告警消息推送',
  rfidDevice: '设备管理',
  rfidAsset: '资产信息',
  rfidAlarm: '防盗告警'
}

const subParent: Record<string, string> = {
  patrolPlan: 'patrol', patrolRecord: 'patrol', patrolPoint: 'patrol', patrolAlarm: 'patrol',
  fireDevice: 'fire', fireRealtime: 'fire', fireHistory: 'fire', fireAlarm: 'fire',
  fireLinkage: 'fire', fireKeyArea: 'fire', fireEscape: 'fire', fireFault: 'fire',
  fireLedger: 'fire', fireMaintain: 'fire', firePush: 'fire',
  rfidDevice: 'rfid', rfidAsset: 'rfid', rfidAlarm: 'rfid'
}

const listCols: Record<string, string[]> = {
  patrolPlan: ['序号', '计划名称', '巡更路线', '巡更人', '开始时间', '结束时间', '状态', '操作'],
  patrolRecord: ['序号', '计划名称', '巡更人', '巡更点位', '开始时间', '结束时间', '状态', '操作'],
  patrolPoint: ['序号', '点位名称', '所属区域', '点位类型', '设备编号', '状态', '操作'],
  patrolAlarm: ['序号', '告警编号', '告警信息', '点位名称', '告警时间', '状态', '操作'],
  fireDevice: ['序号', '设备编号', '设备名称', '设备类型', '安装位置', '状态', '操作'],
  fireRealtime: ['序号', '设备编号', '设备名称', '监测指标', '实时值', '状态', '更新时间', '操作'],
  fireHistory: ['序号', '设备编号', '监测指标', '监测值', '采集时间', '状态', '操作'],
  fireAlarm: ['序号', '告警编号', '告警类型', '告警信息', '告警时间', '状态', '操作'],
  fireLinkage: ['序号', '联动编号', '联动事件', '联动设备', '触发时间', '状态', '操作'],
  fireKeyArea: ['序号', '区域名称', '区域类型', '设备数量', '负责人', '状态', '操作'],
  fireEscape: ['序号', '通道名称', '所属区域', '门状态', '设备状态', '更新时间', '操作'],
  fireFault: ['序号', '故障编号', '设备编号', '故障信息', '故障时间', '状态', '操作'],
  fireLedger: ['序号', '设备编号', '设备名称', '设备类型', '所属区域', '启用时间', '状态', '操作'],
  fireMaintain: ['序号', '任务名称', '设备名称', '维保类型', '开始时间', '结束时间', '状态', '操作'],
  firePush: ['序号', '消息标题', '推送内容', '推送人员', '发送时间', '状态', '操作'],
  rfidDevice: ['序号', '设备编号', '设备名称', '安装位置', '在线状态', '操作'],
  rfidAsset: ['序号', '资产编号', '资产名称', '资产类型', '所属区域', '状态', '操作'],
  rfidAlarm: ['序号', '告警编号', '告警信息', '告警时间', '状态', '操作']
}

const videoDevices = [
  ['其他', '817', '12483', '13300个'],
  ['园区1栋', '2', '0', '2个'],
  ['动环摄像头', '0', '4', '4个'],
  ['重点区域摄像机', '4', '6', '10个'],
  ['长线111', '0', '4', '4个'],
  ['214125', '0', '1', '1个'],
  ['12315', '0', '2', '2个'],
  ['设备测试1', '0', '1', '1个'],
  ['10002_opp@', '3', '0', '3个'],
  ['园区2栋', '1', '0', '1个'],
  ['园区出入口-人脸识别机', '5', '3', '8个'],
  ['园区4栋', '1', '0', '1个'],
  ['高空抛物摄像机', '2', '0', '2个'],
  ['反向寻车摄像机', '2', '0', '2个'],
  ['数字电梯摄像机', '6', '4', '10个'],
  ['园区3栋', '0', '1', '1个']
]

const chips = [
  ['2#', '890', '0', '202', '52%', '4%'],
  ['3#', '137', '0', '234', '64%', '27%'],
  ['4#', '214', '0', '62', '76%', '30%'],
  ['地下停车场', '41', '0', '75', '61%', '44%'],
  ['地下楼层', '50', '0', '354', '62%', '55%'],
  ['1#', '288', '0', '968', '38%', '51%'],
  ['园区中庭', '0', '0', '0', '47%', '62%'],
  ['主干道路', '0', '0', '0', '76%', '62%'],
  ['楼栋外墙', '0', '0', '0', '30%', '70%'],
  ['电子围栏', '0', '0', '0', '37%', '79%'],
  ['出入通道', '0', '0', '0', '64%', '70%']
]

export default function SecurityPage({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'dashboard')
  useEffect(() => setPage(init || 'dashboard'), [init])
  const { closeView, notify, navigate } = useUi()
  const clock = useClock()

  const go = (key: string) => navigate({ name: 'security', page: key })
  const open = (key: string) => go(key)
  const onMenu = (key: string) => {
    if (key === 'security') go('dashboard')
    else if (key === 'emergency') go('emergencyEvent')
    else if (key === 'blackwhite') go('personRecognition')
    else go(key)
  }

  const activeKey = page === 'dashboard' ? 'security' : subParent[page] || page

  return (
    <AdminShell tab="数智安全" menu={menu} active={activeKey} onMenu={onMenu}>
      {page === 'dashboard' ? (
        <div className="adm-main">
          <div className="adm-sub">
            <div className="adm-sub__brand">
              <b>SUNWODA</b>
              <i>欣旺达</i>
            </div>
            <div className="adm-sub__title">智慧安防</div>
            <div className="adm-sub__right">
              <label className="eg-search">
                <input placeholder="搜索设备 / 区域" />
              </label>
              <span className="eg-clock">{clock.time}</span>
            </div>
          </div>

          <main className="eg-stage adm-stage">
            <div className="adm-mapblur adm-mapblur--clean" aria-hidden="true" />
            <div className="adm-map adm-map--clean" aria-hidden="true" />
            <div className="adm-mapshade" aria-hidden="true" />

            {chips.map(([label, a, b, c, left, top]) => (
              <div className="adm-chip" key={label} style={{ left, top }}>
                <span className="adm-chip__label">{label}</span>
                <span className="adm-chip__vals">
                  <span>{a}</span>
                  <span>{b}</span>
                  <span>{c}</span>
                </span>
              </div>
            ))}
            <div className="adm-chip adm-chip--info" style={{ left: '43%', top: '6%' }}>
              <span className="adm-chip__label">重大区域</span>
              <span className="adm-chip__line">
                点位数量<b>15</b>个
              </span>
              <span className="adm-chip__line">
                点位摄像头<b>22</b>个
              </span>
            </div>

            <section className="eg-panels">
              <div className="eg-panel">
                <h3>今日告警</h3>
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
                {[
                  ['高空抛物告警', '0'],
                  ['三无人员告警', '0']
                ].map(([t, v]) => (
                  <div className="adm-warnpair" key={t}>
                    <div className="adm-warnpair__head">
                      {t}
                      <b>{v}</b>件
                    </div>
                    <div className="adm-warnpair__body">
                      <span>
                        待处理<b>0</b>个
                      </span>
                      <span>
                        已处理<b>0</b>个
                      </span>
                    </div>
                  </div>
                ))}
                <div className="adm-minihead" style={{ gridTemplateColumns: '1fr 1.4fr .7fr 1fr', marginTop: 7 }}>
                  <span>告警类型</span>
                  <span>告警内容</span>
                  <span>状态</span>
                  <span>更新时间</span>
                </div>
                <EmptyArt tone="dark" text="暂无数据" />
              </div>

              <div className="eg-panel">
                <h3>视频监控设备</h3>
                <div className="adm-vlist">
                  <div className="adm-vlist__row adm-vlist__row--head">
                    <span>区域</span>
                    <span>在线(个)</span>
                    <span>离线(个)</span>
                    <span>其他</span>
                  </div>
                  {videoDevices.map((r) => (
                    <div className="adm-vlist__row" key={r[0]}>
                      <span>{r[0]}</span>
                      <span>{r[1]}</span>
                      <span>{r[2]}</span>
                      <span>{r[3]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <aside className="eg-right">
              <div className="eg-stats">
                {[
                  ['全部（件）', '13344', 'blue'],
                  ['在线（件）', '840', 'green'],
                  ['故障（件）', '0', 'gold'],
                  ['离线（件）', '12504', 'red']
                ].map(([k, v, tone]) => (
                  <div className={`eg-stat eg-stat--${tone}`} key={k}>
                    <span>{k}</span>
                    <b>{v}</b>
                    <i />
                  </div>
                ))}
              </div>
              <div className="eg-actions">
                {[
                  ['设备管理', 'device'],
                  ['监控视频', 'video'],
                  ['人/车辆轨迹', 'trajectory'],
                  ['重点区域管理', 'keyArea'],
                  ['安防告警', 'alarm']
                ].map(([label, key]) => (
                  <button key={key} onClick={() => open(key)}>
                    {label}
                  </button>
                ))}
              </div>
            </aside>
          </main>
        </div>
      ) : page === 'video' ? (
        <VideoMirror onBack={() => go('dashboard')} />
      ) : page === 'patrol' ? (
        <PatrolDashboard onOpen={open} onBack={() => go('dashboard')} />
      ) : page === 'fire' ? (
        <FireDashboard onOpen={open} onBack={() => go('dashboard')} />
      ) : page === 'rfid' ? (
        <RfidDashboard onOpen={open} onBack={() => go('dashboard')} />
      ) : page === 'emergencyEvent' || page === 'emergencyPlan' || page === 'emergencyResource' ? (
        <div className="adm-light">
          <Crumb items={[{ label: '首页', onClick: closeView }, { label: '应急指挥调度', onClick: () => go('emergencyEvent') }, { label: pageTitle[page] }]} />
          <EmergencyPage page={page} notify={notify} />
        </div>
      ) : page === 'personRecognition' || page === 'strangerDetection' ? (
        <div className="adm-light">
          <Crumb items={[{ label: '首页', onClick: closeView }, { label: '黑白名单识别', onClick: () => go('personRecognition') }, { label: pageTitle[page] }]} />
          <FaceRecordPage page={page} notify={notify} />
        </div>
      ) : subTitle[page] ? (
        <div className="adm-light">
          <Crumb items={[{ label: '首页', onClick: closeView }, { label: pageTitle[subParent[page]], onClick: () => go(subParent[page]) }, { label: subTitle[page] }]} />
          <GenericListPage page={page} notify={notify} />
        </div>
      ) : (
        <div className="adm-light">
          <Crumb
            items={[
              { label: '首页', onClick: closeView },
              { label: '智慧安防', onClick: () => go('dashboard') },
              { label: pageTitle[page] || '' }
            ]}
          />
          {page === 'device' && <DevicePage notify={notify} />}
          {page === 'keyArea' && <KeyAreaPage notify={notify} />}
          {page === 'alarm' && <AlarmPage notify={notify} />}
          {page === 'trajectory' && <TrajectoryPage notify={notify} />}
        </div>
      )}
    </AdminShell>
  )
}

/* ---------------- 设备管理 ---------------- */
function DevicePage({ notify }: { notify: (m: string) => void }) {
  const devices = [
    ['1000027$1$0$99', '3#-7F-SP32货梯3通道', '在线', '3#', '7F'],
    ['1000027$1$0$114', '3#9F-SP-9', '在线', '3#', '9F'],
    ['1000027$1$0$113', '3#-9F-SP-6', '在线', '3#', '9F'],
    ['1000027$1$0$97', '3#-7F-SP29物料房', '在线', '3#', '7F'],
    ['1000027$1$0$112', '3#-9F-SP-14', '离线', '3#', '9F'],
    ['1000027$1$0$96', '3#-7F-SP27', '在线', '3#', '7F'],
    ['1000027$1$0$111', '3#-9F-SP-16', '在线', '3#', '9F'],
    ['1000027$1$0$95', '3#-7F-SP28-1货梯厅', '在线', '3#', '7F'],
    ['1000027$1$0$110', '3#-9F-SP-2', '在线', '3#', '9F'],
    ['1000027$1$0$93', '3#6F-SP-12-客梯进车', '在线', '3#', '6F']
  ]
  return (
    <Card>
      <div className="eg2-tabs">
        {['设备管理', '设备运行日志'].map((t, i) => (
          <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>
            {t}
          </button>
        ))}
      </div>
      <div className="eg2-region">
        <span className="eg2-region__label">一级区域：</span>
        <div className="eg2-pills">
          {regions.map((r, i) => (
            <button key={r} className={`eg2-pill${i === 0 ? ' is-active' : ''}`}>
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="eg2-region">
        <span className="eg2-region__label">二级区域：</span>
        <div className="eg2-pills">
          {['全部', '楼栋'].map((r, i) => (
            <button key={r} className={`eg2-pill${i === 0 ? ' is-active' : ''}`}>
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="eg2-filters eg2-filters--wrap">
        <Field label="设备编号："><Input placeholder="请输入" /></Field>
        <Field label="设备名称："><Input placeholder="请输入" /></Field>
        <Field label="设备类型："><Select /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：设备数量 13344 个，在线 840 个，离线 12504 个')}>查 询</Btn>
          <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
        </div>
      </div>
      <div className="eg2-toolbar">
        <span>
          设备数量 <b>13344</b> 个 <em>|</em> 在线<b>840</b>个 离线<b>12504</b>个
        </span>
      </div>
      <Table
        minWidth={1100}
        cols={[
          { label: '序号', width: '50px' },
          { label: '设备编号', width: '150px' },
          { label: '设备名称', width: 'minmax(200px,1.4fr)' },
          { label: '设备类型', width: '130px' },
          { label: '设备型号', width: '80px' },
          { label: '设备状态', width: '80px' },
          { label: '所属楼栋', width: '70px' },
          { label: '所属楼层', width: '70px' },
          { label: '设备所属区域', width: '100px' },
          { label: '操作', width: '110px' }
        ]}
        rows={devices.map((d, i) => [
          String(i + 1),
          d[0],
          d[1],
          '大华视频监控',
          '-',
          d[2],
          d[3],
          d[4],
          '-',
          <span className="adm-ops">{link('查看监控', () => notify('正在打开监控画面…'))}</span>
        ])}
      />
      <Pager total={13344} pageSize={10} pages={1335} />
    </Card>
  )
}

/* ---------------- 重点区域管理 ---------------- */
function KeyAreaPage({ notify }: { notify: (m: string) => void }) {
  const rowsData: [string, string, string, string, string][] = [
    ['呜呜呜', '1F', '1', '李成维', '2026-02-04 17:25:59'],
    ['212', 'B2', '2', '管理员', '2025-04-08 14:13:21'],
    ['1231', '-', '0', '管理员', '2024-08-20 11:24:49'],
    ['打石头间', '1F', '0', '管理员', '2024-08-19 11:55:03'],
    ['打石头间', '2F', '0', '管理员', '2024-08-19 11:54:51'],
    ['打石头间', '-', '1', '管理员', '2024-08-19 11:54:37'],
    ['0815测试区域', '东侧', '1', '-', '2024-08-15 14:11:41'],
    ['测试重点', '-', '2', '管理员', '2024-07-31 15:26:32'],
    ['油墨坊', '3F', '2', '管理员', '2024-07-31 15:15:10'],
    ['测试123', '-', '2', '管理员', '2024-07-30 19:43:32']
  ]
  return (
    <Card>
      <div className="eg2-filters">
        <Field label="点位名称："><Input placeholder="请输入" /></Field>
        <Field label="点位所在区域："><Select /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成：共 22 个点位')}>查 询</Btn>
        </div>
      </div>
      <div className="adm-toolbar">
        <b>重点区域列表</b>
        <div className="adm-toolbar__right">
          <Btn kind="primary" onClick={() => notify('打开新增点位窗口')}>新 增</Btn>
        </div>
      </div>
      <Table
        minWidth={1080}
        cols={[
          { label: '序号', width: '56px' },
          { label: '点位名称', width: '160px' },
          { label: '点位所在区域', width: '140px' },
          { label: '摄像头数量', width: '110px' },
          { label: '创建人信息', width: '120px' },
          { label: '创建日期', width: '170px' },
          { label: '报警次数', width: '90px' },
          { label: '操作', width: '330px' }
        ]}
        rows={rowsData.map((r, i) => [
          String(i + 1),
          r[0],
          r[1],
          r[2],
          r[3],
          r[4],
          '-',
          <span className="adm-ops">
            {Number(r[2]) > 0 && link('查看摄像头', () => notify('查看点位摄像头'))}
            {Number(r[2]) > 0 && link('重绑摄像头', () => notify('打开重绑摄像头窗口'))}
            {link('编辑', () => notify('打开点位编辑窗口'))}
            {link('删除', () => notify('确认删除该点位？'), true)}
          </span>
        ])}
      />
      <Pager total={22} pageSize={10} pages={3} />
    </Card>
  )
}

/* ---------------- 安防告警 ---------------- */
function AlarmPage({ notify }: { notify: (m: string) => void }) {
  const events: [string, string, string, string, string, string, string][] = [
    ['swrygj1000047$1$0$471103611', '1000047$1$0$47', '1#9F-SP42-北侧通道', '三无人员告警', '部分查阅', '2026-11-03', '查看'],
    ['swrygj1000047$1$0$471103245', '1000047$1$0$47', '1#9F-SP42-北侧通道', '三无人员告警', '未查阅', '2026-11-03', '查看'],
    ['swrygj1000047$1$0$481103658', '1000047$1$0$48', '1#9F-SP30-厕所门口', '三无人员告警', '部分查阅', '2026-11-03', '查看'],
    ['swrygj1000047$1$0$481103633', '1000047$1$0$48', '1#9F-SP30-厕所门口', '三无人员告警', '未查阅', '2026-11-03', '查看'],
    ['swrygj1000047$1$0$471103974', '1000047$1$0$47', '1#9F-SP42-北侧通道', '三无人员告警', '未查阅', '2026-11-03', '查看'],
    ['swrygj1000047$1$0$481103703', '1000047$1$0$48', '1#9F-SP30-厕所门口', '三无人员告警', '未查阅', '2026-11-03', '查看'],
    ['swrygj1000047$1$0$481103271', '1000047$1$0$48', '1#9F-SP30-厕所门口', '三无人员告警', '未查阅', '2026-11-03', '查看'],
    ['swrygj1000047$1$0$471103382', '1000047$1$0$47', '1#9F-SP42-北侧通道', '三无人员告警', '未查阅', '2026-11-03', '查看'],
    ['swrygj1000047$1$0$471103257', '1000047$1$0$47', '1#9F-SP42-北侧通道', '三无人员告警', '未查阅', '2026-11-03', '查看'],
    ['swrygj1000047$1$0$471103914', '1000047$1$0$47', '1#9F-SP42-北侧通道', '三无人员告警', '部分查阅', '2026-11-03', '查看']
  ]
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
          <Btn kind="primary" onClick={() => notify('查询完成：共 233792 条告警')}>查 询</Btn>
          <Btn kind="link" onClick={() => notify('收起筛选条件')}>收起 ∧</Btn>
        </div>
      </div>
      <div className="eg2-info">
        <i />
        告警消息: 待回执<b>208404</b>个 <em>|</em> 未查阅<b>233735</b>个
        <Btn onClick={() => notify('正在导出告警数据…')}>导 出</Btn>
      </div>
      <Table
        minWidth={2380}
        cols={[
          { label: '序号', width: '56px' },
          { label: '告警编号', width: '220px' },
          { label: '告警设备编号', width: '150px' },
          { label: '告警设备名称', width: '190px' },
          { label: '告警类型', width: '120px' },
          { label: '告警级别', width: '90px' },
          { label: '告警消息', width: '340px' },
          { label: '推送人员', width: '100px' },
          { label: '责任人', width: '80px' },
          { label: '管理部门', width: '90px' },
          { label: '推送方式', width: '80px' },
          { label: '告警消息查阅状态', width: '130px' },
          { label: '是否回执', width: '90px' },
          { label: '回执内容', width: '90px' },
          { label: '是否回执超时', width: '110px' },
          { label: '告警时间', width: '110px' },
          { label: '回执时间', width: '100px' },
          { label: '操作', width: '80px' }
        ]}
        rows={events.map((e, i) => [
          String(i + 1),
          e[0],
          e[1],
          e[2],
          e[3],
          'test',
          `设备名称【${e[2]}】于${e[5]} 03:22:18，触发预警！【当前：报警状态为报警产生，告警阈值:报警状态等于报警产生】`,
          '黄雪梅',
          '耿华',
          '安全部门',
          '企微',
          e[4],
          '未回执',
          '-',
          '否',
          e[5],
          '-',
          link('查看', () => notify('查看告警详情'))
        ])}
      />
      <Pager total={233792} pageSize={10} pages={23380} />
    </Card>
  )
}

/* ---------------- 监控视频 ---------------- */
function VideoMirror({ onBack }: { onBack: () => void }) {
  const categories = [
    '反向寻车摄像机',
    '高空抛物摄像机',
    '重点区域摄像机',
    '数字电梯摄像机',
    '园区出入口-人脸识别机',
    '动环摄像头',
    '园区1栋',
    '园区2栋',
    '园区3栋',
    '园区4栋'
  ]
  const cams = [
    '3#-7F-SP32货梯3通道',
    '3#9F-SP-9',
    '3#-9F-SP-6',
    '3#-7F-SP29物料房',
    '3#-9F-SP-14',
    '3#-7F-SP27',
    '3#-9F-SP-16',
    '3#-7F-SP28-1货梯厅',
    '3#-9F-SP-2',
    '3#6F-SP-12-客梯进车'
  ]
  return (
    <div className="adm-video-page">
      <aside className="adm-video-side">
        <h5>区域</h5>
        {regions.map((r, i) => (
          <button key={r} className={`adm-video-side__item${i === 0 ? ' is-active' : ''}`}>
            {r}
          </button>
        ))}
      </aside>
      <aside className="adm-video-side adm-video-side--narrow">
        <h5>摄像头分类</h5>
        {categories.map((c, i) => (
          <button key={c} className={`adm-video-side__item${i === 2 ? ' is-active' : ''}`}>
            {c}
          </button>
        ))}
      </aside>
      <aside className="adm-video-side">
        <h5>摄像头名称</h5>
        <div className="adm-video-camsearch">
          <input placeholder="摄像头搜索" />
        </div>
        {cams.map((c, i) => (
          <button key={c} className={`adm-video-side__item${i === 0 ? ' is-active' : ''}`}>
            {c}
          </button>
        ))}
        <div className="adm-video-hint">1 / 1335</div>
      </aside>
      <main className="adm-video-main">
        <div className="adm-video-head">
          <b>视频监控</b>
          <span className="adm-video-head__right">
            <button className="adm-video-side__item" onClick={onBack}>
              返回
            </button>
          </span>
        </div>
        <div className="adm-video-wall">
          <div className="adm-video-tile">
            <em>摄像头</em>~请选择具体的摄像头~
          </div>
          <div className="adm-video-tile" />
          <div className="adm-video-tile" />
          <div className="adm-video-tile" />
        </div>
      </main>
    </div>
  )
}

/* ---------------- 人/车辆轨迹 ---------------- */
function TrajectoryPage({ notify }: { notify: (m: string) => void }) {
  const [tab, setTab] = useState(0)
  return (
    <>
      <Card>
        <div className="eg2-tabs">
          {['人员轨迹', '车辆轨迹'].map((t, i) => (
            <button key={t} className={`eg2-tab${i === tab ? ' is-active' : ''}`} onClick={() => setTab(i)}>
              {t}
            </button>
          ))}
        </div>
        <div className="adm-steps">
          {[
            ['步骤一', '搜索人员'],
            ['步骤二', '选择时间'],
            ['步骤三', '搜索结果']
          ].map(([a, b], i) => (
            <div className={`adm-step${i > 0 ? ' adm-step--muted' : ''}`} key={a}>
              <b>{i + 1}</b>
              <span>
                {a} <em style={{ fontStyle: 'normal', color: '#8a99af' }}>{b}</em>
              </span>
            </div>
          ))}
        </div>
      </Card>
      <div className="adm-split adm-split--cards" style={{ paddingTop: 10 }}>
        <div className="adm-searchcard" style={{ flex: 1, margin: 0 }}>
          <h4>按员工搜索</h4>
          <div className="eg2-filters eg2-filters--wrap">
            <Field label="工号："><Input placeholder="请输入" /></Field>
            <Field label="姓名："><Input placeholder="请输入" /></Field>
            <Field label="部门："><Select /></Field>
          </div>
          <div style={{ marginTop: 10 }}>
            <Btn kind="primary" onClick={() => notify('已按员工条件查询')}>查 询</Btn>
          </div>
        </div>
        <div className="adm-searchcard" style={{ flex: 1, margin: 0 }}>
          <h4>按访客搜索</h4>
          <div className="eg2-filters eg2-filters--wrap">
            <Field label="姓名："><Input placeholder="请输入" /></Field>
            <Field label="身份证号："><Input placeholder="请输入" /></Field>
            <Field label="手机号："><Input placeholder="请输入" /></Field>
          </div>
          <div style={{ marginTop: 10 }}>
            <Btn kind="primary" onClick={() => notify('已按访客条件查询')}>查 询</Btn>
          </div>
        </div>
        <div className="adm-searchcard" style={{ flex: 1, margin: 0 }}>
          <h4>按图像搜索</h4>
          <div style={{ padding: '10px 0 18px', color: '#8a99af', fontSize: 12 }}>上传人脸或车辆图像进行检索</div>
          <Btn kind="primary" onClick={() => notify('请选择需要检索的图像')}>下一步</Btn>
        </div>
      </div>
    </>
  )
}

/* ========================================================= 智慧巡更 */
function PatrolDashboard({ onOpen }: { onOpen: (k: string) => void; onBack: () => void }) {
  const clock = useClock()
  const points = ['1#', '3#', '2#', '4#', '地下楼层', '地下停车场', '主干道路', '园区中庭', '出入通道']
  const pos = [
    ['62%', '42%'], ['84%', '30%'], ['56%', '10%'], ['92%', '38%'],
    ['80%', '58%'], ['70%', '54%'], ['93%', '58%'], ['60%', '52%'], ['80%', '68%']
  ]
  return (
    <div className="adm-main">
      <div className="adm-sub">
        <div className="adm-sub__brand"><b>SUNWODA</b><i>欣旺达</i></div>
        <div className="adm-sub__title">智慧巡更</div>
        <div className="adm-sub__right">
          <label className="eg-search"><input placeholder="搜索点位 / 巡更人" /></label>
          <span className="eg-clock">{clock.time}</span>
        </div>
      </div>
      <main className="eg-stage adm-stage">
        <div className="adm-mapblur adm-mapblur--clean" aria-hidden="true" />
        <div className="adm-map adm-map--clean" aria-hidden="true" />
        <div className="adm-mapshade" aria-hidden="true" />
        {points.map((p, i) => (
          <div className="adm-chip adm-chip--info" key={p} style={{ left: pos[i][0], top: pos[i][1] }}>
            <span className="adm-chip__label">{p} · 0个点位</span>
            <span className="adm-chip__line">重点点位：0（个）</span>
            <span className="adm-chip__line">普通点位：0（个）</span>
          </div>
        ))}
        <section className="eg-panels">
          <div className="eg-panel">
            <h3>今日巡更计划</h3>
            <div className="adm-kpi3">
              <div><span>今日巡更计划</span><b>0<i>个</i></b><em><span>已巡更 0个</span><span>待巡更 0个</span></em></div>
              <div><span>今日巡更点位</span><b>0<i>个</i></b><em><span>重点区域 0个</span></em></div>
              <div><span>今日告警</span><b>0<i>个</i></b><em><span>待处理 0个</span></em></div>
            </div>
          </div>
          <div className="eg-panel">
            <h3>当前巡更中 <span className="adm-panel__sub">巡更人：</span></h3>
            <div className="adm-videobox">暂无视频</div>
          </div>
          <div className="eg-panel">
            <h3>今日历史巡更</h3>
            <div className="adm-minihead" style={{ gridTemplateColumns: '1.2fr 1fr 1fr 1fr' }}>
              <span>巡更人</span><span>巡更路线</span><span>开始时间</span><span>状态</span>
            </div>
            <EmptyArt tone="dark" text="暂无数据" />
          </div>
        </section>
        <aside className="eg-right">
          <div className="eg-actions">
            {[['巡更计划管理', 'patrolPlan'], ['巡更记录', 'patrolRecord'], ['巡更点位管理', 'patrolPoint'], ['巡更告警', 'patrolAlarm']].map(([l, k]) => (
              <button key={k} onClick={() => onOpen(k)}>{l}</button>
            ))}
          </div>
        </aside>
      </main>
    </div>
  )
}

/* ========================================================= 智慧消防 */
function FireDashboard({ onOpen }: { onOpen: (k: string) => void; onBack: () => void }) {
  const clock = useClock()
  const chips = [
    ['1#', '0', '0', '0', '20%', '58%'], ['3#', '0', '0', '1', '53%', '30%'],
    ['2#', '0', '0', '0', '39%', '8%'], ['4#', '0', '0', '1', '70%', '30%'],
    ['地下楼层', '0', '0', '0', '56%', '58%'], ['地下停车场', '0', '0', '0', '50%', '46%'],
    ['主干道路', '0', '0', '0', '74%', '60%'], ['园区中庭', '0', '0', '0', '44%', '50%'],
    ['出入通道', '0', '0', '0', '56%', '66%']
  ] as const
  const maintain = [['测试', '973'], ['维保任务0528', '921'], ['111111', '221'], ['测试新增和删除', '152'], ['测试', '9'], ['测试临时增加设备', '9']]
  return (
    <div className="adm-main">
      <div className="adm-sub">
        <div className="adm-sub__brand"><b>SUNWODA</b><i>欣旺达</i></div>
        <div className="adm-sub__title">智慧消防</div>
        <div className="adm-sub__right">
          <label className="eg-search"><input placeholder="搜索设备 / 区域" /></label>
          <span className="eg-clock">{clock.time}</span>
        </div>
      </div>
      <main className="eg-stage adm-stage">
        <div className="adm-mapblur adm-mapblur--clean" aria-hidden="true" />
        <div className="adm-map adm-map--clean" aria-hidden="true" />
        <div className="adm-mapshade" aria-hidden="true" />
        {chips.map(([label, a, b, c, left, top]) => (
          <div className="adm-chip" key={label} style={{ left, top }}>
            <span className="adm-chip__label">{label}</span>
            <span className="adm-chip__vals"><span>{a}</span><span>{b}</span><span>{c}</span></span>
          </div>
        ))}
        <section className="eg-panels">
          <div className="eg-panel">
            <h3>今日消防设备告警</h3>
            <div className="adm-stat4">
              {[['告警总数', '0'], ['待处理', '0'], ['已处理', '0'], ['无需处理', '0']].map(([k, v]) => (
                <div key={k}><span>{k}</span><b>{v}</b></div>
              ))}
            </div>
            <div className="adm-minihead" style={{ gridTemplateColumns: '1fr 1.4fr .7fr 1fr' }}>
              <span>告警类型</span><span>告警内容</span><span>状态</span><span>更新时间</span>
            </div>
            <EmptyArt tone="dark" text="暂无数据" />
          </div>
          <div className="eg-panel">
            <h3>维保提醒</h3>
            <div className="adm-kpi2">
              <div className="adm-kpi4"><span>待维保设备</span><b>0<i>个</i></b></div>
              <div className="adm-kpi4"><span>待结束维保任务</span><b>6<i>个</i></b></div>
            </div>
            <div className="adm-vlist adm-vlist--maintain">
              <div className="adm-vlist__row adm-vlist__row--head"><span>名称</span><span>维保类型</span><span>状态</span><span>距离结束时间</span></div>
              {maintain.map(([n, d]) => (
                <div className="adm-vlist__row" key={n + d}><span>{n}</span><span /><span /><span>{d}</span></div>
              ))}
            </div>
          </div>
        </section>
        <aside className="eg-right">
          <div className="eg-stats">
            {[['全部（件）', '9561', 'blue'], ['在线（件）', '9561', 'green'], ['故障（件）', '13', 'gold'], ['离线（件）', '0', 'red']].map(([k, v, t]) => (
              <div className={`eg-stat eg-stat--${t}`} key={k}><span>{k}</span><b>{v}</b><i /></div>
            ))}
          </div>
          <div className="eg-actions">
            {[
              ['设备管理', 'fireDevice'], ['实时监测', 'fireRealtime'], ['监测历史', 'fireHistory'], ['消防报警', 'fireAlarm'],
              ['联动历史', 'fireLinkage'], ['重点区域管理', 'fireKeyArea'], ['逃生门/通道管理', 'fireEscape'],
              ['消防故障历史', 'fireFault'], ['消防设备台账', 'fireLedger'], ['消防维保任务', 'fireMaintain'], ['告警消息推送', 'firePush']
            ].map(([l, k]) => <button key={k} onClick={() => onOpen(k)}>{l}</button>)}
          </div>
        </aside>
      </main>
    </div>
  )
}

/* ========================================================= RFID物联网防盗 */
function RfidDashboard({ onOpen }: { onOpen: (k: string) => void; onBack: () => void }) {
  const clock = useClock()
  const alarms = Array.from({ length: 9 }, () => ['用时90分钟', '待处理', '2023.09.10 14:25'])
  return (
    <div className="adm-main">
      <div className="adm-sub">
        <div className="adm-sub__brand"><b>SUNWODA</b><i>欣旺达</i></div>
        <div className="adm-sub__title">RFID物联网防盗管理</div>
        <div className="adm-sub__right">
          <label className="eg-search"><input placeholder="请输入设备编号" /></label>
          <span className="eg-clock">{clock.time}</span>
        </div>
      </div>
      <main className="eg-stage adm-stage">
        <div className="adm-mapblur adm-mapblur--clean" aria-hidden="true" />
        <div className="adm-map adm-map--clean" aria-hidden="true" />
        <div className="adm-mapshade" aria-hidden="true" />
        <span className="adm-dot adm-dot--red" style={{ left: '68%', top: '66%' }} />
        <span className="adm-dot adm-dot--green" style={{ left: '72%', top: '60%' }} />
        <span className="adm-dot adm-dot--gray" style={{ left: '64%', top: '60%' }} />
        <section className="eg-panels">
          <div className="eg-panel">
            <h3>选择时间</h3>
            <div className="adm-datebox">2026-10-16</div>
          </div>
          <div className="eg-panel">
            <h3>今资概况</h3>
            <div className="adm-kpi2">
              <div className="adm-kpi4"><span>资产数量</span><b>809</b></div>
              <div className="adm-kpi4"><span>库存不足预警数量</span><b>89<i>次</i></b></div>
              <div className="adm-kpi4"><span>库存过期预警数量</span><b>89<i>次</i></b></div>
              <div className="adm-kpi4"><span>今日告警</span><b>35<i>条</i></b></div>
            </div>
          </div>
          <div className="eg-panel">
            <h3>今日告警信息</h3>
            <div className="adm-stat4">
              {[['告警总数', '35'], ['待处理', '20'], ['已处理', '5'], ['待处理', '15']].map(([k, v], i) => (
                <div key={k + i}><span>{k}</span><b>{v}</b></div>
              ))}
            </div>
            <div className="adm-vlist adm-vlist--rfid">
              <div className="adm-vlist__row adm-vlist__row--head"><span>序号</span><span>告警信息</span><span>告警状态</span><span>告警时间</span></div>
              {alarms.map((r, i) => (
                <div className="adm-vlist__row" key={i}><span>{i + 1}</span><span>{r[0]}</span><span>{r[1]}</span><span>{r[2]}</span></div>
              ))}
            </div>
          </div>
        </section>
        <aside className="eg-right">
          <div className="eg-stats">
            {[['全部（件）', '20', 'blue'], ['在线（件）', '20', 'green'], ['故障（件）', '20', 'gold'], ['离线（件）', '20', 'red']].map(([k, v, t]) => (
              <div className={`eg-stat eg-stat--${t}`} key={k}><span>{k}</span><b>{v}</b><i /></div>
            ))}
          </div>
          <div className="eg-actions">
            {[['设备管理', 'rfidDevice'], ['资产信息', 'rfidAsset'], ['防盗告警', 'rfidAlarm']].map(([l, k]) => (
              <button key={k} onClick={() => onOpen(k)}>{l}</button>
            ))}
          </div>
        </aside>
      </main>
    </div>
  )
}

/* ========================================================= 应急指挥调度 */
function EmergencyPage({ page, notify }: { page: string; notify: (m: string) => void }) {
  if (page === 'emergencyEvent') {
    return (
      <Card>
        <div className="eg2-tabs">{['应急事件', '应急演练'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
        <div className="eg2-filters eg2-filters--wrap">
          <Field label="事件标题："><Input placeholder="请输入" /></Field>
          <Field label="预案等级："><Select /></Field>
          <Field label="火灾确认时间："><Input placeholder="请选择时间" /></Field>
          <div className="eg2-filters__btns">
            <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
            <Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn>
            <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
          </div>
        </div>
        <div className="adm-toolbar"><b>应急事件列表</b></div>
        <Table minWidth={1320} cols={['序号', '事件编号', '事件标题', '事件来源（告警编号）', '告警上报时间', '预案名称', '预案等级', '火灾确认时间', '火灾确认人员', '火灾结束时间', '事件状态', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '140px' : '120px' }))} rows={[
          ['1', '19950815F4HKEDFSDFSD002', '测试', '97', '2013-07-14 02:06:58', '前端测试', 'II级', '1995-08-15 21:22:52', '-', '1998-12-05 17:18:43', '79', <span className="adm-ops">{link('查看详情', () => notify('查看详情'))}{link('查看位置', () => notify('查看位置'))}</span>],
          ['2', '2023032001000002', '2栋1单元烟感设备火灾告警', '5246245', '2023-11-13 13:56:36', '前端测试', 'II级', '2023-11-13 13:57:10', '-', '-', '处理中', <span className="adm-ops">{link('查看详情', () => notify('查看详情'))}{link('查看位置', () => notify('查看位置'))}</span>]
        ]} />
        <Pager total={2} pageSize={10} pages={1} />
      </Card>
    )
  }
  if (page === 'emergencyPlan') {
    const rows = Array.from({ length: 5 }, (_, i) => [
      String(i + 1), i === 0 ? '3' : '删除用1', i === 0 ? 'II级' : 'I级', '测试数据小组',
      '1817745309494099970', i === 0 ? '吴金祥' : '宁乘龙', i === 0 ? '158****0740' : '139****5150',
      i === 0 ? '2024-08-19 09:34:18' : '2024-07-29 16:18:19', '启用 / 禁用',
      <span className="adm-ops">{link('修改', () => notify('修改预案'))}{link('删除', () => notify('删除预案'), true)}{link('附件下载', () => notify('下载附件'))}</span>
    ])
    return (
      <Card>
        <div className="eg2-filters eg2-filters--wrap">
          <Field label="预案名称："><Input placeholder="请输入" /></Field>
          <Field label="预案级别："><Select /></Field>
          <Field label="实施部门："><Select /></Field>
          <div className="eg2-filters__btns">
            <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
            <Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn>
            <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
          </div>
        </div>
        <div className="adm-toolbar"><b>预案列表</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增预案')}>新 增</Btn></div></div>
        <Table minWidth={1280} cols={['序号', '预案名称', '预案级别', '编制部门', '实施部门', '负责人', '负责人电话', '创建时间', '状态', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '190px' : '115px' }))} rows={rows} />
        <Pager total={15} pageSize={10} pages={2} />
      </Card>
    )
  }
  const rows = [
    ['1', '前端测试', '应急救援队伍', '10', '', '一楼一层'],
    ['2', '前端测试', '医疗救援队', '10', '测试数据小组', '2号楼1层'],
    ['3', '蓝天救援队', '应急救援', '4', '测试数据小组', '1#']
  ]
  return (
    <Card>
      <div className="eg2-tabs">{['应急队伍', '应急专家', '应急物资', '外部应急机构', '应急指挥人员'].map((t, i) => <button key={t} className={`eg2-tab${i === 0 ? ' is-active' : ''}`}>{t}</button>)}</div>
      <div className="eg2-filters eg2-filters--wrap">
        <Field label="队伍名称："><Input placeholder="请输入" /></Field>
        <Field label="队伍类型："><Input placeholder="请输入" /></Field>
        <Field label="所属部门："><Select /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn>
        </div>
      </div>
      <div className="adm-toolbar"><b>应急队伍列表</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增队伍')}>新 增</Btn><Btn onClick={() => notify('批量删除')}>批量删除</Btn><Btn onClick={() => notify('导出')}>导 出</Btn></div></div>
      <Table minWidth={1000} cols={['序号', '应急队伍名称', '队伍类型', '队伍人数', '所属部门', '负责区域', '操作'].map((l) => ({ label: l, width: l === '序号' ? '60px' : l === '操作' ? '170px' : 'minmax(0,1fr)' }))} rows={rows.map((r) => [...r, <span className="adm-ops">{link('详情', () => notify('查看详情'))}{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}</span>])} />
      <Pager total={3} pageSize={10} pages={1} />
    </Card>
  )
}

/* ========================================================= 黑白名单识别 */
function FaceRecordPage({ page, notify }: { page: string; notify: (m: string) => void }) {
  if (page === 'personRecognition') {
    const rows: (string | React.ReactNode)[][] = [
      ['1', '88%', '李旭 / 男 / 2105080125', '人员库-九楼-测试', '其他 / 2105080125', '9FJK04-电梯1 / 2025-11-19 14:24:40', '-', '正常'],
      ['2', '94%', '陈高平 / 男 / 2503170037', '人员库-九楼-测试', '其他 / 2503170037', '9FJK03-电梯2 / 2025-11-19 13:48:23', '-', '高兴'],
      ['3', '88%', '房瑞 / 男 / 170718084', '人员库-九楼-测试', '其他 / 170718084', '9FJK03-电梯2 / 2025-11-19 12:37:56', '-', '高兴'],
      ['4', '97%', '房瑞 / 男 / 170718084', '人员库-九楼-测试', '其他 / 170718084', '9FJK03-电梯2 / 2025-11-19 12:37:17', '-', '正常'],
      ['5', '96%', '房瑞 / 男 / 170718084', '人员库-九楼-测试', '其他 / 170718084', '9FJK04-电梯1 / 2025-11-19 12:37:20', '-', '正常'],
      ['6', '94%', '房瑞 / 男 / 170718084', '人员库-九楼-测试', '其他 / 170718084', '9FJK03-电梯2 / 2025-11-19 12:35:58', '-', '高兴'],
      ['7', '91%', '李华亮 / 男 / 2509170007', '人员库-九楼-测试', '其他 / 2509170007', '9FJK03-电梯2 / 2025-11-19 12:35:59', '-', '正常'],
      ['8', '95%', '陈潜 / 男 / 2205100106', '人员库-九楼-测试', '其他 / 2205100106', '9FJK04-电梯1 / 2025-11-19 12:32:43', '-', '正常']
    ]
    return (
      <Card>
        <div className="eg2-filters eg2-filters--wrap">
          <Field label="最小相似度："><Input placeholder="请输入 60-100 的整数" /></Field>
          <Field label="姓名："><Input placeholder="请输入姓名" /></Field>
          <Field label="所属人脸库："><Select /></Field>
          <div className="eg2-filters__btns">
            <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
            <Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn>
            <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
          </div>
        </div>
        <div className="adm-toolbar"><b /><div className="adm-toolbar__right"><Btn onClick={() => notify('导出识别记录')}>导 出</Btn></div></div>
        <Table minWidth={1180} cols={['序号', '相似度', '人员信息', '所属人脸库', '证件信息', '抓拍信息', '体温状态', '人脸特征', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '70px' : 'minmax(0,1fr)' }))} rows={rows.map((r) => [...r, link('详情', () => notify('查看详情'))])} />
        <Pager total={13} pageSize={10} pages={2} />
      </Card>
    )
  }
  const rows = Array.from({ length: 10 }, (_, i) => [
    String(i + 1), '未知 / -岁', `9FJK07-大门 / 2026-10-29 10:${String(56 - i).padStart(2, '0')}:2${i % 9}`, '陌生人', '-', '-'
  ])
  return (
    <Card>
      <div className="eg2-filters eg2-filters--wrap">
        <Field label="抓拍时间："><Input placeholder="请选择时间" /></Field>
        <Field label="抓拍地点："><Input placeholder="请输入" /></Field>
        <Field label="性别："><Select /></Field>
        <div className="eg2-filters__btns">
          <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
          <Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn>
          <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
        </div>
      </div>
      <div className="adm-toolbar"><b /><div className="adm-toolbar__right"><Btn onClick={() => notify('导出陌生人记录')}>导 出</Btn></div></div>
      <Table minWidth={1000} cols={['序号', '陌生人信息', '抓拍信息', '数据来源', '体温状态', '人脸特征', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '70px' : 'minmax(0,1fr)' }))} rows={rows.map((r) => [...r, link('详情', () => notify('查看详情'))])} />
      <Pager total={30} pageSize={10} pages={3} />
    </Card>
  )
}

/* ========================================================= 通用列表页 */
function GenericListPage({ page, notify }: { page: string; notify: (m: string) => void }) {
  const cols = listCols[page] || ['序号', '名称', '状态', '更新时间', '操作']
  const rows: (string | React.ReactNode)[][] = [
    ['1', '测试数据1', '正常', '2026-12-11 09:30:00', '启用'],
    ['2', '测试数据2', '正常', '2026-12-10 16:20:00', '启用'],
    ['3', '测试数据3', '停用', '2026-12-09 11:05:00', '停用']
  ].map((r) => {
    const cells: (string | React.ReactNode)[] = [r[0]]
    for (let i = 1; i < cols.length - 1; i += 1) cells.push(r[Math.min(i, r.length - 1)])
    cells.push(<span className="adm-ops">{link('查看', () => notify('查看详情'))}{link('编辑', () => notify('编辑'))}{link('删除', () => notify('删除'), true)}</span>)
    return cells
  })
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
      <div className="adm-toolbar"><b>{subTitle[page]}</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增')}>新 增</Btn><Btn onClick={() => notify('导出')}>导 出</Btn></div></div>
      <Table minWidth={1080} cols={cols.map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '150px' : 'minmax(0,1fr)' }))} rows={rows} />
      <Pager total={3} pageSize={10} pages={1} />
    </Card>
  )
}
