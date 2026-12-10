import { useState } from 'react'
import { useUi } from '../../ui/UiProvider'
import { AdminShell, Crumb, EmptyArt, Pager, Table, link, useClock, type SideItem } from './AdminShell'
import { Btn, Card, Field, Input, Select, regions } from './EntranceGuardSubPages'
import './adminModules.css'

const menu: SideItem[] = [
  { key: 'security', label: '智慧安防' },
  { key: 'patrol', label: '智慧巡更' },
  { key: 'fire', label: '智慧消防' },
  { key: 'emergency', label: '应急指挥调度' },
  { key: 'rfid', label: 'RFID物联网防盗' },
  { key: 'blackwhite', label: '黑白名单识别' }
]

const pageTitle: Record<string, string> = {
  device: '设备管理',
  video: '监控视频',
  trajectory: '人/车辆轨迹',
  keyArea: '重点区域管理',
  alarm: '安防告警'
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
  const { closeView, notify } = useUi()
  const clock = useClock()

  const open = (key: string) => {
    if (pageTitle[key]) setPage(key)
  }
  const onMenu = (key: string) => {
    if (key === 'security') setPage('dashboard')
    else notify(`正在打开「${menu.find((m) => m.key === key)?.label}」…`)
  }

  return (
    <AdminShell tab="数智安全" menu={menu} active="security" onMenu={onMenu}>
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
        <VideoMirror onBack={() => setPage('dashboard')} />
      ) : (
        <div className="adm-light">
          <Crumb
            items={[
              { label: '首页', onClick: closeView },
              { label: '智慧安防', onClick: () => setPage('dashboard') },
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
