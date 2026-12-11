import { useEffect, useState } from 'react'
import { useUi } from '../../ui/UiProvider'
import { AdminShell, Crumb, Pager, Table, link, type SideItem } from './AdminShell'
import { Btn, Card, Field, Input, Select } from './EntranceGuardSubPages'
import './adminModules.css'

const menu: SideItem[] = [
  { key: 'overview', label: '通行概览' },
  { key: 'record', label: '识别记录', expandable: true },
  { key: 'recordInternal', label: '内部人员', level: 1 },
  { key: 'recordStranger', label: '陌生人', level: 1 },
  { key: 'person', label: '人员管理', expandable: true },
  { key: 'personInternal', label: '内部人员', level: 1 },
  { key: 'personGroup', label: '人员分组', level: 1 },
  { key: 'attendance', label: '考勤管理' },
  { key: 'device', label: '设备管理', expandable: true },
  { key: 'deviceList', label: '设备列表', level: 1 },
  { key: 'deviceCategory', label: '设备分类', level: 1 },
  { key: 'deviceGroup', label: '设备分组', level: 1 },
  { key: 'remoteOpen', label: '远程开门', level: 1 },
  { key: 'devicePermission', label: '设备权限', level: 1 },
  { key: 'access', label: '通行管理', expandable: true },
  { key: 'accessAuth', label: '通行授权', level: 1 },
  { key: 'accessRule', label: '通行规则', level: 1 },
  { key: 'accessProgress', label: '授权进度', level: 1 },
  { key: 'visitor', label: '访客管理', expandable: true },
  { key: 'visitorList', label: '访客列表', level: 1 },
  { key: 'visitorBlack', label: '访客黑名单', level: 1 },
  { key: 'visitorRecords', label: '到访记录', level: 1 },
  { key: 'visitorArea', label: '来访区域', level: 1 },
  { key: 'content', label: '内容管理', expandable: true },
  { key: 'contentText', label: '文字推送', level: 1 },
  { key: 'contentVoice', label: '语音推送', level: 1 },
  { key: 'contentImage', label: '图片推送', level: 1 }
]

const pageTitle: Record<string, string> = {
  recordInternal: '内部人员',
  recordStranger: '陌生人',
  personInternal: '内部人员',
  personGroup: '人员分组',
  attendance: '考勤管理',
  deviceList: '设备列表',
  deviceCategory: '设备分类',
  deviceGroup: '设备分组',
  remoteOpen: '远程开门',
  devicePermission: '设备权限',
  accessAuth: '通行授权',
  accessRule: '通行规则',
  accessProgress: '授权进度',
  visitorList: '访客列表',
  visitorBlack: '访客黑名单',
  visitorRecords: '到访记录',
  visitorArea: '来访区域',
  contentText: '文字推送',
  contentVoice: '语音推送',
  contentImage: '图片推送'
}

const parentOf: Record<string, string> = {
  recordInternal: 'record', recordStranger: 'record',
  personInternal: 'person', personGroup: 'person',
  deviceList: 'device', deviceCategory: 'device', deviceGroup: 'device', remoteOpen: 'device', devicePermission: 'device',
  accessAuth: 'access', accessRule: 'access', accessProgress: 'access',
  visitorList: 'visitor', visitorBlack: 'visitor', visitorRecords: 'visitor', visitorArea: 'visitor',
  contentText: 'content', contentVoice: 'content', contentImage: 'content'
}
const parentLabel: Record<string, string> = {
  record: '识别记录', person: '人员管理', device: '设备管理', access: '通行管理', visitor: '访客管理', content: '内容管理'
}

const areas = ['全部', '总部智慧园区', '光明园区', '惠州园区', '南京园区', '南昌园区', '苏州园区', '博罗园区', '水贝园区', '兰溪园区', '龙岗园区', '泰嘉乐园区', '宜昌园区', '义乌园区', '嵊州园区', '杭州湾园区', '印度', '越南', '南京园区']

export default function FaceRecognitionPage({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'overview')
  useEffect(() => setPage(init || 'overview'), [init])
  const { closeView, notify, navigate } = useUi()

  const go = (key: string) => navigate({ name: 'face', page: key })
  const onMenu = (key: string) => {
    if (key === 'record') go('recordInternal')
    else if (key === 'person') go('personInternal')
    else if (key === 'device') go('deviceList')
    else if (key === 'access') go('accessAuth')
    else if (key === 'visitor') go('visitorList')
    else if (key === 'content') go('contentText')
    else go(key)
  }
  const activeKey = page === 'overview' ? 'overview' : parentOf[page] || page

  const body = (() => {
    if (page === 'overview') return <Overview />
    if (page === 'recordInternal' || page === 'recordStranger') return <RecordPage page={page} notify={notify} />
    if (page === 'personInternal') return <PersonListPage notify={notify} />
    if (page === 'attendance') return <AttendancePage notify={notify} />
    if (page === 'deviceList') return <DeviceListPage notify={notify} />
    return <GenericFaceList page={page} notify={notify} />
  })()

  return (
    <AdminShell tab="人脸识别" menu={menu} active={activeKey} onMenu={onMenu}>
      {page === 'overview' ? (
        body
      ) : (
        <div className="adm-light">
          <Crumb
            items={[
              { label: '首页', onClick: closeView },
              ...(parentOf[page] ? [{ label: parentLabel[parentOf[page]], onClick: () => go(parentOf[page]) }] : []),
              { label: pageTitle[page] || '' }
            ]}
          />
          {body}
        </div>
      )}
    </AdminShell>
  )
}

/* ========================================================= 通行概览 */
function Overview() {
  const { closeView } = useUi()
  const card = (title: string, children: React.ReactNode) => (
    <div className="face-card">
      <div className="face-card__title">{title}</div>
      {children}
    </div>
  )
  return (
    <div className="adm-light face-page">
      <Crumb items={[{ label: '首页', onClick: closeView }, { label: '通行概览' }]} />
      <div className="face-filter">
        <span>日期筛选</span>
        <button className="is-active">今日</button>
        <button>本周</button>
        <button>本月</button>
        <span className="face-filter__range">开始日期 ~ 结束日期</span>
        <Btn kind="primary" onClick={() => undefined}>查 询</Btn>
        <Btn>重 置</Btn>
        <span className="face-filter__code">G250220202</span>
      </div>
      <div className="face-row face-row--3">
        {card('内部人员总览', (
          <div className="face-kpis4">
            {[['今日通行', '0', '人次'], ['进场', '0', '人次'], ['出场', '0', '人次'], ['今日考勤', '0', '人次']].map(([k, v, u]) => (
              <div key={k}><span>{k}</span><b>{v}<i>{u}</i></b><em>环比昨日 -</em></div>
            ))}
          </div>
        ))}
        {card('外部人员总览', (
          <div className="face-kpis2">
            {[['今日访客', '0', '人次'], ['今日陌生人', '0', '人次']].map(([k, v, u]) => (
              <div key={k}><span>{k}</span><b>{v}<i>{u}</i></b><em>环比昨日 -</em></div>
            ))}
          </div>
        ))}
        {card('员工总数', (
          <div className="face-kpis2">
            <div><span>在职人员总数</span><b>75568<i>人</i></b><em>今日增加 144人</em></div>
            <div><span>离职人员总数</span><b>29297<i>人</i></b><em>今日增加 人</em></div>
          </div>
        ))}
      </div>
      <div className="face-row face-row--2">
        {card('访客人员总览', (
          <div className="face-kpis4">
            {[['今日访客', '0', '人次'], ['今日拜访', '0', '人次'], ['在访人数', '0', '人'], ['离访人数', '0', '人']].map(([k, v, u]) => (
              <div key={k}><span>{k}</span><b>{v}<i>{u}</i></b><em>环比昨日 -</em></div>
            ))}
          </div>
        ))}
        {card('设备实时状态统计', (
          <div className="face-device">
            <div className="face-device__total"><span>设备总数</span><b>24<i>台</i></b></div>
            <div><span>在线</span><b className="is-green">1<i>台</i></b><em>在线率 4.17%</em></div>
            <div><span>离线</span><b className="is-gray">23<i>台</i></b><em>离线率 95.83%</em></div>
            <div><span>告警</span><b>0<i>台</i></b><em>今日新增 0.00%</em></div>
            <div><span>故障</span><b>0<i>台</i></b><em>故障率 0.00%</em></div>
          </div>
        ))}
      </div>
      <div className="face-row face-row--4">
        {card('人员通行方式统计', (
          <div className="face-way">
            {[['远程开门', '0'], ['二维码开门', '0'], ['刷卡开门', '0'], ['人脸开门', '0']].map(([k, v]) => (
              <div key={k}><span>{k}</span><b>{v}<i>次</i></b></div>
            ))}
          </div>
        ))}
        {card('来访原因统计', (
          <div className="face-donutwrap">
            <div className="face-donut face-donut--blue"><b>185</b><span>单位</span></div>
            <ul className="face-legend">
              {[['会议', '4.86%'], ['商务洽谈', '1.08%'], ['参观', '0.00%'], ['培训学习', '0.54%'], ['其他', '93.51%']].map(([k, v]) => (
                <li key={k}><i />{k}<em>{v}</em></li>
              ))}
            </ul>
          </div>
        ))}
        {card('人员类型统计', (
          <div className="face-donutwrap">
            <div className="face-donut face-donut--type"><b>0</b><span>总人数</span></div>
            <ul className="face-legend">
              {[['内部人员', '0.00%'], ['访客', '0.00%'], ['vip', '0.00%'], ['供应商', '0.00%']].map(([k, v]) => (
                <li key={k}><i />{k}<em>{v}</em></li>
              ))}
            </ul>
          </div>
        ))}
        {card('门禁设备类型统计', (
          <div className="face-empty">暂无数据</div>
        ))}
      </div>
      <div className="face-row face-row--2">
        {card('人员通行时间趋势分析', <div className="face-chart" />)}
        {card('门禁设备通行排行榜', (
          <Table cols={['排名', '门禁名称', '空间位置', '方向', '通行次数', '占比'].map((l) => ({ label: l, width: 'minmax(0,1fr)' }))} rows={[]} />
        ))}
      </div>
    </div>
  )
}

/* ========================================================= 识别记录 */
function RecordPage({ page, notify }: { page: string; notify: (m: string) => void }) {
  const isPerson = page === 'recordInternal'
  const cols = isPerson
    ? ['序号', '识别头像', '人脸头像', '人员姓名', '人员类型', '设备名称', '设备类型', '设备方向', '工号', '识别时间', '操作']
    : ['序号', '识别头像', '设备名称', '设备类型', '设备位置', '设备方向', '体温', '识别时间', '操作']
  return (
    <div className="face-layout">
      <aside className="face-tree">
        <div className="face-tree__head"><b>空间位置</b><span>全部</span></div>
        <div className="face-tree__search">关键字搜索</div>
        {areas.map((a, i) => (
          <div className={`face-tree__item${i === 0 ? ' is-active' : ''}`} key={a + i}>{a}</div>
        ))}
      </aside>
      <div className="face-main">
        <Card>
          <div className="face-cardtitle"><b>{isPerson ? '内部人员' : '陌生人'}</b><Btn onClick={() => notify('导出')}>导 出</Btn></div>
          <div className="eg2-filters eg2-filters--wrap">
            {isPerson ? (
              <>
                <Field label="人员姓名："><Input placeholder="输入人员姓名" /></Field>
                <Field label="识别时间："><Input placeholder="2026-12-11 ~ 2026-12-11" /></Field>
                <Field label="工号："><Input placeholder="请输入工号" /></Field>
              </>
            ) : (
              <>
                <Field label="设备名称："><Input placeholder="输入设备名称" /></Field>
                <Field label="识别时间："><Input placeholder="2026-12-11 ~ 2026-12-11" /></Field>
                <Field label="设备类型："><Select /></Field>
              </>
            )}
            <div className="eg2-filters__btns">
              <Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn>
              <Btn onClick={() => notify('已重置')}>重 置</Btn>
            </div>
          </div>
          <Table minWidth={1180} cols={cols.map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '70px' : 'minmax(0,1fr)' }))} rows={[]} />
          <Pager total={0} pageSize={10} pages={1} />
        </Card>
      </div>
    </div>
  )
}

/* ========================================================= 人员管理 */
function PersonListPage({ notify }: { notify: (m: string) => void }) {
  return (
    <div className="face-layout">
      <aside className="face-tree">
        <div className="face-tree__head"><b>组织架构</b><span>全部</span></div>
        <div className="face-tree__search">关键字搜索</div>
        {['全部', '总部智慧园区', '光明园区', '惠州园区', '南京园区'].map((a, i) => (
          <div className={`face-tree__item${i === 0 ? ' is-active' : ''}`} key={a}>{a}</div>
        ))}
      </aside>
      <div className="face-main">
        <Card>
          <div className="face-cardtitle"><b>员工授权列表</b><div className="face-btns"><Btn>导出权限</Btn><Btn>导 出</Btn><Btn>上 传</Btn><Btn kind="primary">新 增</Btn><Btn>删 除</Btn><Btn>授 权</Btn><Btn>解 除</Btn></div></div>
          <div className="eg2-filters eg2-filters--wrap">
            <Field label="姓名："><Input placeholder="输入姓名" /></Field>
            <Field label="手机号码："><Input placeholder="输入手机号码" /></Field>
            <Field label="工号："><Input placeholder="请输入工号" /></Field>
            <div className="eg2-filters__btns">
              <Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn>
              <Btn onClick={() => notify('已重置')}>重 置</Btn>
            </div>
          </div>
          <Table minWidth={1180} cols={['序号', '姓名', '工号', '手机号', '部门', '人脸数', '设备数', '授权状态', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '110px' : 'minmax(0,1fr)' }))} rows={[]} />
          <Pager total={0} pageSize={10} pages={1} />
        </Card>
      </div>
    </div>
  )
}

/* ========================================================= 考勤管理 */
function AttendancePage({ notify }: { notify: (m: string) => void }) {
  return (
    <div className="face-layout">
      <aside className="face-tree">
        <div className="face-tree__head"><b>空间位置</b><span>全部</span></div>
        <div className="face-tree__search">关键字搜索</div>
        {areas.map((a, i) => <div className={`face-tree__item${i === 0 ? ' is-active' : ''}`} key={a + i}>{a}</div>)}
      </aside>
      <div className="face-main">
        <Card>
          <div className="eg2-filters eg2-filters--wrap">
            <Field label="设备名称："><Input placeholder="输入设备名称" /></Field>
            <Field label="姓名："><Input placeholder="输入姓名" /></Field>
            <Field label="工号："><Input placeholder="请输入工号" /></Field>
            <div className="eg2-filters__btns">
              <Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn>
              <Btn onClick={() => notify('已重置')}>重 置</Btn>
            </div>
          </div>
          <Table minWidth={1100} cols={['序号', '设备ID', '设备名称', '设备位置', '设备类型', '设备方向', '授权人数', '设备状态', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '90px' : 'minmax(0,1fr)' }))} rows={[]} />
          <Pager total={0} pageSize={10} pages={1} />
        </Card>
      </div>
    </div>
  )
}

/* ========================================================= 设备列表 */
function DeviceListPage({ notify }: { notify: (m: string) => void }) {
  return (
    <div className="face-layout">
      <aside className="face-tree">
        <div className="face-tree__head"><b>空间位置</b><span>全部</span></div>
        <div className="face-tree__search">关键字搜索</div>
        {areas.map((a, i) => <div className={`face-tree__item${i === 0 ? ' is-active' : ''}`} key={a + i}>{a}</div>)}
      </aside>
      <div className="face-main">
        <Card>
          <div className="face-cardtitle"><b>设备列表</b><div className="face-btns"><Btn>配 置</Btn><Btn>导 出</Btn><Btn>上 传</Btn><Btn kind="primary">新 增</Btn></div></div>
          <div className="eg2-filters eg2-filters--wrap">
            <Field label="设备ID："><Input placeholder="输入设备ID" /></Field>
            <Field label="设备名称："><Input placeholder="输入设备名称" /></Field>
            <Field label="设备状态："><Select /></Field>
            <div className="eg2-filters__btns">
              <Btn kind="primary" onClick={() => notify('查询完成')}>查 询</Btn>
              <Btn onClick={() => notify('已重置')}>重 置</Btn>
            </div>
          </div>
          <Table minWidth={1100} cols={['序号', '设备ID', '设备名称', '设备位置', '设备类型', '设备方向', '授权人数', '设备状态', '操作'].map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '90px' : 'minmax(0,1fr)' }))} rows={[]} />
          <Pager total={0} pageSize={10} pages={1} />
        </Card>
      </div>
    </div>
  )
}

/* ========================================================= 通用列表页 */
function GenericFaceList({ page, notify }: { page: string; notify: (m: string) => void }) {
  const title = pageTitle[page] || ''
  const colsMap: Record<string, string[]> = {
    personGroup: ['序号', '分组名称', '人员数量', '创建时间', '操作'],
    deviceCategory: ['序号', '分类名称', '设备数量', '创建时间', '操作'],
    deviceGroup: ['序号', '分组名称', '设备数量', '创建时间', '操作'],
    remoteOpen: ['序号', '设备名称', '设备位置', '开门状态', '操作时间', '操作'],
    devicePermission: ['序号', '设备名称', '授权人员', '授权时间', '状态', '操作'],
    accessAuth: ['序号', '人员姓名', '授权设备', '生效时间', '失效时间', '状态', '操作'],
    accessRule: ['序号', '规则名称', '适用设备', '生效时段', '状态', '操作'],
    accessProgress: ['序号', '任务名称', '授权人数', '完成人数', '进度', '状态', '操作'],
    visitorList: ['序号', '访客姓名', '访客单位', '来访事由', '来访时间', '状态', '操作'],
    visitorBlack: ['序号', '姓名', '证件号码', '加入原因', '加入时间', '操作'],
    visitorRecords: ['序号', '访客姓名', '被访人', '到访时间', '离开时间', '状态', '操作'],
    visitorArea: ['序号', '区域名称', '可访问设备', '状态', '操作'],
    contentText: ['序号', '标题', '推送内容', '推送设备', '状态', '更新时间', '操作'],
    contentVoice: ['序号', '语音名称', '语音内容', '推送设备', '状态', '更新时间', '操作'],
    contentImage: ['序号', '图片名称', '推送设备', '状态', '更新时间', '操作']
  }
  const cols = colsMap[page] || ['序号', '名称', '状态', '更新时间', '操作']
  const rows = [
    ['1', '测试数据1', '正常', '2026-12-11 09:30:00'],
    ['2', '测试数据2', '正常', '2026-12-10 16:20:00'],
    ['3', '测试数据3', '停用', '2026-12-09 11:05:00']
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
      <div className="adm-toolbar"><b>{title}</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增')}>新 增</Btn><Btn onClick={() => notify('导出')}>导 出</Btn></div></div>
      <Table minWidth={1040} cols={cols.map((l) => ({ label: l, width: l === '序号' ? '50px' : l === '操作' ? '150px' : 'minmax(0,1fr)' }))} rows={rows} />
      <Pager total={3} pageSize={10} pages={1} />
    </Card>
  )
}
