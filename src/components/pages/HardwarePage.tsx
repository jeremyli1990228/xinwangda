import { useEffect, useState } from 'react'
import { AlertTriangle, BellRing, CloudOff, FileClock, Server } from 'lucide-react'
import { useUi } from '../../ui/UiProvider'
import { AdminShell, Crumb, EmptyArt, Pager, StatDot, Table, link } from './AdminShell'
import { Btn, Card, Field, Input, Select } from './EntranceGuardSubPages'
import { opsMenu, useOpsMenu } from './SmartOperationsPages'
import './adminModules.css'

export default function HardwarePage({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'dashboard')
  useEffect(() => setPage(init || 'dashboard'), [init])
  const { closeView, notify, navigate } = useUi()
  const opsMenuClick = useOpsMenu()

  const onMenu = (key: string) => {
    if (key === 'hardware') navigate({ name: 'hardware', page: 'dashboard' })
    else opsMenuClick(key)
  }

  return (
    <AdminShell tab="智慧运营" menu={opsMenu} active="hardware" onMenu={onMenu} wideNav>
      {page === 'dashboard' ? (
        <HardwareDashboard />
      ) : page === 'system' ? (
        <SystemList onBack={() => navigate({ name: 'hardware', page: 'dashboard' })} />
      ) : page === 'warning' ? (
        <WarningList onBack={() => navigate({ name: 'hardware', page: 'dashboard' })} />
      ) : page === 'msg' ? (
        <MsgList onBack={() => navigate({ name: 'hardware', page: 'dashboard' })} />
      ) : (
        <div className="adm-light">
          <Crumb items={[{ label: '首页', onClick: closeView }, { label: page === 'english' ? '测试英文' : '物联中心' }]} />
          <Card>
            <div className="adm-toolbar"><b>{page === 'english' ? '测试英文' : '物联中心'}</b></div>
            <EmptyArt text={page === 'english' ? '暂无数据' : '物联中心模块将于下一阶段复刻'} />
          </Card>
        </div>
      )}
    </AdminShell>
  )

  function HardwareDashboard() {
    const [rankTab, setRankTab] = useState(0)
    const [trendTab, setTrendTab] = useState(0)

    return (
      <div className="adm-light">
        <Crumb items={[{ label: '首页', onClick: closeView }, { label: '硬件管理' }]} />
        <div className="adm-dash">
          <section className="adm-card">
            <div className="adm-card__head">
              <b>当前系统情况</b>
            </div>
            <div className="adm-sys-kpis">
              {[
                ['系统数量', '3', 'blue'],
                ['在线', '1', 'green'],
                ['离线', '2', 'gray'],
                ['服务中断', '0', 'gold']
              ].map(([label, val, tone]) => (
                <div className="adm-sys-kpi" key={label} onClick={() => navigate({ name: 'hardware', page: 'system' })}>
                  <span className="adm-sys-kpi__label">
                    <i className={`adm-diamond${tone === 'blue' ? '' : ' adm-diamond--' + tone}`} />
                    {label}
                  </span>
                  <div className="adm-sys-kpi__val">
                    {val}
                    <i>个</i>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="adm-card">
            <div className="adm-card__head">
              <b>今日告警情况</b>
            </div>
            <div className="adm-alarms">
              <div className="adm-alarm" onClick={() => navigate({ name: 'hardware', page: 'warning' })}>
                <span className="adm-alarm__ico">
                  <BellRing size={17} />
                </span>
                <div>
                  <span>告警总数</span>
                  <b>
                    0<i>个</i>
                  </b>
                </div>
              </div>
              <div className="adm-alarm" onClick={() => navigate({ name: 'hardware', page: 'msg' })}>
                <span className="adm-alarm__ico adm-alarm__ico--gold">
                  <FileClock size={17} />
                </span>
                <div>
                  <span>推送记录</span>
                  <b>
                    0<i>次</i>
                  </b>
                </div>
              </div>
            </div>
          </section>

          <section className="adm-card">
            <div className="adm-card__head">
              <b>系统告警次数排行</b>
              <span className="adm-pills">
                {['本月', '本年'].map((t, i) => (
                  <button key={t} className={`adm-pill${i === rankTab ? ' is-active' : ''}`} onClick={() => setRankTab(i)}>
                    {t}
                  </button>
                ))}
              </span>
            </div>
            <div className="adm-rank-tiles">
              <div className="adm-rank-tile">
                <div>
                  <span>离线次数</span>
                  <b>
                    0<i>次</i>
                  </b>
                </div>
                <span className="adm-rank-tile__ico">
                  <CloudOff size={18} />
                </span>
              </div>
              <div className="adm-rank-tile adm-rank-tile--gold">
                <div>
                  <span>服务中断次数</span>
                  <b>
                    0<i>次</i>
                  </b>
                </div>
                <span className="adm-rank-tile__ico">
                  <AlertTriangle size={18} />
                </span>
              </div>
            </div>
            <div className="adm-rank-split">
              <div className="adm-rank-panel">
                <div className="adm-rank-panel__title">系统离线次数排名</div>
                <EmptyArt text="暂无数据" />
              </div>
              <div className="adm-rank-panel">
                <div className="adm-rank-panel__title">系统服务中断次数排名</div>
                <EmptyArt text="暂无数据" />
              </div>
            </div>
          </section>

          <section className="adm-card">
            <div className="adm-card__head">
              <b>系统告警趋势分析</b>
              <span className="adm-pills">
                {['本月', '本年'].map((t, i) => (
                  <button key={t} className={`adm-pill${i === trendTab ? ' is-active' : ''}`} onClick={() => setTrendTab(i)}>
                    {t}
                  </button>
                ))}
              </span>
            </div>
            <div className="adm-trend__stat">
              <span className="adm-alarm__ico adm-alarm__ico--gold">
                <Server size={16} />
              </span>
              <div>
                <span>全部告警数量</span>
                <b>
                  0<i>个</i>
                </b>
              </div>
            </div>
            <div className="adm-trend__chart">
              <div className="adm-trend__legend">
                <i />
                异常告警次数
              </div>
            </div>
          </section>
        </div>
      </div>
    )
  }

  function SystemList({ onBack }: { onBack: () => void }) {
    const rows = [
      [
        '1',
        'ces001',
        '测试系统111',
        'http://www.baidu.com',
        '点链',
        '2026-12-10 15:03:22',
        <StatDot text="在线" tone="on" />,
        <span className="adm-ops">
          {link('编辑', () => notify('打开系统编辑窗口'), false)}
          {link('查看', () => notify('查看系统详情'))}
          {link('巡检记录', () => notify('查看巡检记录'))}
          {link('删除', () => notify('确认删除该系统？'), true)}
        </span>
      ],
      [
        '2',
        'ces001',
        '测试系统111',
        'http://www.baidu.com',
        '点链',
        '2026-12-10 15:03:22',
        <StatDot text="在线" tone="on" />,
        <span className="adm-ops">
          {link('编辑', () => notify('打开系统编辑窗口'))}
          {link('查看', () => notify('查看系统详情'))}
          {link('巡检记录', () => notify('查看巡检记录'))}
          {link('删除', () => notify('确认删除该系统？'), true)}
        </span>
      ]
    ]

    return (
      <div className="adm-light">
        <Crumb items={[{ label: '首页', onClick: closeView }, { label: '硬件管理', onClick: onBack }]} />
        <div className="adm-pagehead">
          <button className="adm-back" onClick={onBack}>
            返回上一页
          </button>
        </div>
        <Card>
          <div className="eg2-filters eg2-filters--wrap">
            <Field label="系统编号：">
              <Input placeholder="请输入" />
            </Field>
            <Field label="系统名称：">
              <Input placeholder="请输入" />
            </Field>
            <Field label="供应商：">
              <Select />
            </Field>
            <div className="eg2-filters__btns">
              <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
              <Btn kind="primary" onClick={() => notify('查询完成：共 2 条系统记录')}>
                查 询
              </Btn>
              <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>
                展开 ∨
              </Btn>
            </div>
          </div>
        </Card>
        <Card>
          <div className="adm-toolbar">
            <b>系统列表</b>
            <div className="adm-toolbar__right">
              <Btn kind="primary" onClick={() => notify('打开新增系统窗口')}>
                新 增
              </Btn>
            </div>
          </div>
          <Table
            cols={[
              { label: '序号', width: '56px' },
              { label: '系统编号', width: '110px' },
              { label: '系统名称', width: '150px' },
              { label: '系统监控地址', width: 'minmax(200px,1.5fr)' },
              { label: '供应商', width: '90px' },
              { label: '最近巡检时间', width: '170px' },
              { label: '系统状态', width: '90px' },
              { label: '操作', width: '250px' }
            ]}
            rows={rows}
          />
          <Pager total={2} pageSize={20} />
        </Card>
      </div>
    )
  }

  function WarningList({ onBack }: { onBack: () => void }) {
    const row = [
      '1',
      'slzyq031',
      '智慧能源系统（森辉）',
      'http://zhyq-uat.sunwoda.com:80801',
      '各硬件系统服务离线或中断告警',
      '欣旺达智慧园区，您好,于2026年02月06日11时46分35秒离线http://zhyq-uat.sunwoda.com:80801智慧能源系统（森辉），请及时处理！',
      '管理员,耿华',
      '耿华',
      '安全部门',
      '企微',
      '部分查阅',
      '是',
      '-',
      '否',
      '2026-02-06',
      '-',
      link('查看', () => notify('查看告警详情'))
    ]

    return (
      <div className="adm-light">
        <Crumb items={[{ label: '首页', onClick: closeView }, { label: '硬件管理', onClick: onBack }]} />
        <Card>
          <div className="eg2-filters eg2-filters--wrap">
            <Field label="告警编号："><Input placeholder="请输入" /></Field>
            <Field label="设备编码："><Input placeholder="请输入" /></Field>
            <Field label="所在区域："><Input placeholder="请输入" /></Field>
            <Field label="告警信息："><Input placeholder="请输入" /></Field>
            <Field label="告警类型："><Select /></Field>
            <Field label="推送人员："><Select /></Field>
            <Field label="推送方式："><Select /></Field>
            <Field label="告警消息查阅状态："><Select /></Field>
            <Field label="是否回执："><Select /></Field>
            <Field label="是否回执超时："><Select /></Field>
            <Field label="告警时间：">
              <span className="adm-daterange">
                <Input placeholder="开始日期" />
                <em>~</em>
                <Input placeholder="结束日期" />
              </span>
            </Field>
            <div className="eg2-filters__btns">
              <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
              <Btn kind="primary" onClick={() => notify('查询完成：共 1 条告警')}>查 询</Btn>
              <Btn kind="link" onClick={() => notify('收起筛选条件')}>收起 ∧</Btn>
            </div>
          </div>
          <div className="eg2-info">
            <i />
            告警消息: 待回执<b>1</b>个 <em>|</em> 未查阅<b>0</b>个
            <Btn onClick={() => notify('正在导出告警数据…')}>导 出</Btn>
          </div>
          <Table
            minWidth={2180}
            cols={[
              { label: '序号', width: '56px' },
              { label: '告警编号', width: '120px' },
              { label: '所属系统', width: '170px' },
              { label: '系统地址', width: '210px' },
              { label: '告警类型', width: '190px' },
              { label: '告警消息', width: '340px' },
              { label: '推送人员', width: '110px' },
              { label: '责任人', width: '90px' },
              { label: '管理部门', width: '100px' },
              { label: '推送方式', width: '90px' },
              { label: '告警消息查阅状态', width: '120px' },
              { label: '是否回执', width: '90px' },
              { label: '回执内容', width: '90px' },
              { label: '是否回执超时', width: '110px' },
              { label: '告警时间', width: '120px' },
              { label: '回执时间', width: '110px' },
              { label: '操作', width: '80px' }
            ]}
            rows={[row]}
          />
          <Pager total={1} pageSize={20} pages={1} />
        </Card>
      </div>
    )
  }

  function MsgList({ onBack }: { onBack: () => void }) {
    const rows = [
      ['1', 'zbzhyq001', '2告警', '2离线', '2', '2026-06-17 16:58:38', '短信', link('查看', () => notify('查看推送消息'))],
      ['2', 'zbzhyq001', '5告警', '5离线', '5', '2026-06-17 16:58:05', '短信', link('查看', () => notify('查看推送消息'))]
    ]

    return (
      <div className="adm-light">
        <Crumb items={[{ label: '首页', onClick: closeView }, { label: '硬件管理', onClick: onBack }]} />
        <Card>
          <div className="eg2-filters eg2-filters--wrap">
            <Field label="告警编号："><Input placeholder="请输入" /></Field>
            <Field label="消息标题："><Input placeholder="请输入" /></Field>
            <Field label="消息类型："><Select /></Field>
            <Field label="推送内容："><Input placeholder="请输入" /></Field>
            <Field label="消息接收人："><Input placeholder="请输入" /></Field>
            <Field label="发送时间："><Input placeholder="请选择时间" /></Field>
            <div className="eg2-filters__btns">
              <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
              <Btn kind="primary" onClick={() => notify('查询完成：共 2 条推送记录')}>查 询</Btn>
              <Btn kind="link" onClick={() => notify('收起筛选条件')}>收起 ∧</Btn>
            </div>
          </div>
          <div className="adm-toolbar">
            <b>消息推送列表</b>
            <div className="adm-toolbar__right">
              <Btn onClick={() => notify('正在导出推送消息…')}>导 出</Btn>
            </div>
          </div>
          <Table
            cols={[
              { label: '序号', width: '56px' },
              { label: '告警编号', width: '130px' },
              { label: '消息标题', width: '150px' },
              { label: '推送内容', width: 'minmax(220px,2fr)' },
              { label: '消息接收人', width: '140px' },
              { label: '发送时间', width: '190px' },
              { label: '发送方式', width: '110px' },
              { label: '操作', width: '90px' }
            ]}
            rows={rows}
          />
          <Pager total={2} pageSize={20} pages={1} />
        </Card>
      </div>
    )
  }
}


