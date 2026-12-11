import { useEffect, useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  Home,
  SlidersHorizontal,
  Cloud,
  Folder,
  Database,
  MessageSquare,
  Youtube,
  FileText,
  ArrowLeftRight,
  ShieldCheck,
  Settings,
  ChevronDown,
  ChevronRight,
  Menu,
  RefreshCw,
  Bell,
  Server,
  Cpu,
  HardDrive,
  Layers,
  Video,
  Wifi,
  Box
} from 'lucide-react'
import { useUi } from '../../ui/UiProvider'
import './iot.css'

type IotChild = { key: string; label: string }
type IotMenu = { key: string; label: string; icon: LucideIcon; children?: IotChild[] }

const iotMenu: IotMenu[] = [
  { key: 'workplace', label: '平台首页', icon: Home },
  {
    key: 'device',
    label: '设备管理',
    icon: SlidersHorizontal,
    children: [
      { key: 'deviceGroup', label: '分组' },
      { key: 'deviceCategory', label: '产品分类' },
      { key: 'deviceProduct', label: '产品管理' },
      { key: 'deviceInstance', label: '设备清单' },
      { key: 'deviceGateway', label: '网关' },
      { key: 'deviceLocation', label: '地理位置' },
      { key: 'deviceSpace', label: '空间信息' }
    ]
  },
  {
    key: 'network',
    label: '设备接入',
    icon: Cloud,
    children: [
      { key: 'networkDashboard', label: '运维大盘' },
      { key: 'networkCertificate', label: '证书管理' },
      { key: 'networkProtocol', label: '协议管理' },
      { key: 'networkType', label: '网络组件' },
      { key: 'networkGateway', label: '网关服务' },
      { key: 'networkPlugin', label: '插件管理' }
    ]
  },
  {
    key: 'event',
    label: '事件中心',
    icon: Folder,
    children: [
      { key: 'eventConfig', label: '事件配置' },
      { key: 'eventLog', label: '事件日志' },
      { key: 'ruleInstance', label: '规则实例' },
      { key: 'eventLevel', label: '事件等级' },
      { key: 'eventType', label: '事件类型' }
    ]
  },
  {
    key: 'data',
    label: '数据采集',
    icon: Database,
    children: [
      { key: 'dataChannel', label: '通道管理' },
      { key: 'dataCollector', label: '采集器' }
    ]
  },
  {
    key: 'notice',
    label: '通知管理',
    icon: MessageSquare,
    children: [
      { key: 'noticeConfig', label: '通知配置' },
      { key: 'noticeTemplate', label: '通知模板' }
    ]
  },
  {
    key: 'gateway',
    label: '视频网关',
    icon: Youtube,
    children: [
      { key: 'gatewayConfig', label: '视频配置' },
      { key: 'gatewayLive', label: '实时预览' }
    ]
  },
  {
    key: 'log',
    label: '日志管理',
    icon: FileText,
    children: [
      { key: 'logApi', label: '接口日志' },
      { key: 'logError', label: '错误日志' },
      { key: 'logAdminApi', label: '管理员接口日志' },
      { key: 'logAdminError', label: '管理员错误日志' }
    ]
  },
  {
    key: 'flow',
    label: '数据流转',
    icon: ArrowLeftRight,
    children: [
      { key: 'dataSource', label: '数据源管理' },
      { key: 'dataDestination', label: '数据目的地' },
      { key: 'dataRule', label: '数据流转规则' }
    ]
  },
  {
    key: 'authority',
    label: '权限管理',
    icon: ShieldCheck,
    children: [
      { key: 'authorityRole', label: '角色管理' },
      { key: 'authorityDataScope', label: '数据权限' },
      { key: 'authorityApiScope', label: '接口权限' }
    ]
  },
  {
    key: 'system',
    label: '系统管理',
    icon: Settings,
    children: [
      { key: 'systemDept', label: '机构管理' },
      { key: 'systemPost', label: '岗位管理' },
      { key: 'systemDict', label: '系统字典' },
      { key: 'systemDictBiz', label: '业务字典' },
      { key: 'systemMenu', label: '菜单管理' },
      { key: 'systemSecurity', label: '安全设置' },
      { key: 'systemParam', label: '参数管理' },
      { key: 'systemClient', label: '应用管理' },
      { key: 'systemRegion', label: '行政区划' }
    ]
  }
]

const parentOf: Record<string, string> = {}
for (const m of iotMenu) for (const c of m.children || []) parentOf[c.key] = m.key

const pageLabel: Record<string, string> = { workplace: '平台首页', profile: '个人设置' }
for (const m of iotMenu) {
  pageLabel[m.key] = m.label
  for (const c of m.children || []) pageLabel[c.key] = c.label
}

export default function IotPlatformPage({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'workplace')
  useEffect(() => setPage(init || 'workplace'), [init])
  const { navigate } = useUi()

  return (
    <IotShell page={page} onGo={(key) => navigate({ name: 'iot', page: key })}>
      {page === 'workplace' ? (
        <IotHome />
      ) : page === 'deviceInstance' ? (
        <DeviceInstance />
      ) : page === 'networkDashboard' ? (
        <NetworkDashboard />
      ) : page === 'gatewayLive' ? (
        <GatewayLive />
      ) : page === 'systemSecurity' ? (
        <SecurityForm />
      ) : page === 'profile' ? (
        <ProfileForm />
      ) : (
        <IotList page={page} />
      )}
    </IotShell>
  )
}

/* ========================================================= 外壳 */
function IotShell({
  page,
  onGo,
  children
}: {
  page: string
  onGo: (k: string) => void
  children: React.ReactNode
}) {
  const [open, setOpen] = useState<string>(parentOf[page] || '')
  const [collapsed, setCollapsed] = useState(false)
  useEffect(() => setOpen(parentOf[page] || ''), [page])

  return (
    <div className="iot">
      <header className="iot-head">
        <div className="iot-head__brand">iot物联平台</div>
        <div className="iot-head__right">
          <span className="iot-head__user">G250220202</span>
        </div>
      </header>
      <aside className={`iot-side${collapsed ? ' is-collapsed' : ''}`}>
        <nav className="iot-menu">
          {iotMenu.map((m) => {
            const Icon = m.icon
            const isActive = page === m.key
            const hasChildren = !!m.children
            const isOpen = open === m.key
            return (
              <div key={m.key}>
                <button
                  className={`iot-item${isActive ? ' is-active' : ''}`}
                  title={m.label}
                  onClick={() => {
                    if (hasChildren) setOpen(isOpen ? '' : m.key)
                    else onGo(m.key)
                  }}
                >
                  <Icon size={16} />
                  {!collapsed && <span>{m.label}</span>}
                  {!collapsed && hasChildren && (isOpen ? <ChevronDown size={14} className="iot-item__arrow" /> : <ChevronRight size={14} className="iot-item__arrow" />)}
                </button>
                {hasChildren && isOpen && !collapsed && (
                  <div className="iot-sub">
                    {m.children!.map((c) => (
                      <button key={c.key} className={`iot-sub__item${page === c.key ? ' is-active' : ''}`} onClick={() => onGo(c.key)}>
                        {c.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </nav>
        <button className="iot-collapse" onClick={() => setCollapsed(!collapsed)}>
          <Menu size={14} />
          {!collapsed && <span>收起菜单</span>}
        </button>
      </aside>
      <main className={`iot-main${collapsed ? ' is-collapsed' : ''}`}>{children}</main>
    </div>
  )
}

/* ========================================================= 平台首页 */
function IotHome() {
  const kpis = [
    { label: '今日设备告警数', value: '0', unit: '个', tone: 'blue', icon: Bell },
    { label: '告警处理率', value: '0.03', unit: '%', tone: 'orange', icon: RefreshCw },
    { label: '今日数据量', value: '9683', unit: '条', tone: 'green', icon: Database },
    { label: '数据存储总量', value: '24.15', unit: '万(条)', tone: 'purple', icon: HardDrive }
  ]
  const products = [
    { name: '大华视频监控', count: 13343, pct: '49.19%', color: '#2f6df2' },
    { name: '大华消防火灾报警设备', count: 10004, pct: '36.88%', color: '#d9e6ff' },
    { name: '其他', count: 2044, pct: '7.53%', color: '#3fa9f5' },
    { name: '海威视-门禁产品', count: 740, pct: '2.73%', color: '#f5a623' },
    { name: '森森水表', count: 673, pct: '2.48%', color: '#22b573' }
  ]
  return (
    <div className="iot-page">
      <div className="iot-kpis">
        {kpis.map((k) => {
          const Icon = k.icon
          return (
            <div className="iot-kpi" key={k.label}>
              <div>
                <span>{k.label}</span>
                <b>{k.value}<i>{k.unit}</i></b>
              </div>
              <em className={`iot-kpi__icon iot-kpi__icon--${k.tone}`}><Icon size={20} /></em>
            </div>
          )
        })}
      </div>

      <div className="iot-row iot-row--chart">
        <div className="iot-card">
          <div className="iot-card__head">
            <b>设备消息</b>
            <div className="iot-seg">
              <button>当天</button>
              <button className="is-active">近7天</button>
              <span className="iot-range">2026-12-04 00:00　→　2026-12-11 10:46</span>
            </div>
          </div>
          <DeviceChart />
        </div>
        <div className="iot-card">
          <div className="iot-card__head"><b>设备在线率</b></div>
          <div className="iot-online">
            <div className="iot-ring iot-ring--online"><b>3.42</b><span>设备在线率</span></div>
            <div className="iot-online__nums">
              <div><span>设备总数</span><b>27128<i>个</i></b></div>
              <div><span>在线设备数</span><b>927<i>个</i></b></div>
            </div>
          </div>
        </div>
      </div>

      <div className="iot-row iot-row--bottom">
        <div className="iot-card">
          <div className="iot-card__head"><b>今日告警</b></div>
          <table className="iot-table">
            <thead><tr><th>排名</th><th>设备编码</th><th>告警事件名称</th><th>操作</th></tr></thead>
            <tbody>
              <tr><td colSpan={4}><div className="iot-empty">暂无数据</div></td></tr>
            </tbody>
          </table>
        </div>
        <div className="iot-card">
          <div className="iot-card__head"><b>产品分类占比</b></div>
          <div className="iot-products">
            <div className="iot-ring iot-ring--product"><b>138<i>个</i></b><span>产品总数</span></div>
            <ul>
              {products.map((p) => (
                <li key={p.name}>
                  <i style={{ background: p.color }} />
                  <div><span>{p.name}</span><em>{p.count}个　{p.pct}</em></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function DeviceChart() {
  return (
    <div className="iot-chart">
      <div className="iot-chart__y">{['11,004', '10,000', '8,000', '6,000', '4,000', '2,000', '0'].map((t) => <span key={t}>{t}</span>)}</div>
      <div className="iot-chart__body">
        <svg viewBox="0 0 720 200" preserveAspectRatio="none">
          <defs>
            <linearGradient id="iotArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dbe8ff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#eef4ff" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <path d="M0 198 L38 80 C60 46 78 34 110 30 L560 20 C590 20 600 24 612 40 L640 86 L660 150 L680 178 L720 190 L720 200 L0 200 Z" fill="url(#iotArea)" />
          <path d="M0 198 L38 80 C60 46 78 34 110 30 L560 20 C590 20 600 24 612 40 L640 86 L660 150 L680 178 L720 190" fill="none" stroke="#2f6df2" strokeWidth="2" />
        </svg>
        <div className="iot-chart__x">
          {['12-04 06:00', '12-05 06:00', '12-06 06:00', '12-07 06:00', '12-08 06:00', '12-09 06:00', '12-10 06:00', '12-11 06:00'].map((t) => <span key={t}>{t}</span>)}
        </div>
      </div>
    </div>
  )
}

/* ========================================================= 设备清单 */
const deviceRows = [
  ['1000027S1S05164', '3#GF-X23', '大华视频监控', '2026-11-30 08:32:00', '在线'],
  ['1000027S1S05163', '3#GF-X29', '大华视频监控', '2026-11-30 08:32:00', '在线'],
  ['1000027S1S05162', '3#GF-X28', '大华视频监控', '2026-11-30 08:32:00', '在线'],
  ['1000027S1S05161', '3#GF-X15', '大华视频监控', '2026-11-30 08:32:00', '在线'],
  ['1000027S1S05160', '3#GF-X24', '大华视频监控', '2026-11-30 08:32:00', '在线'],
  ['1000027S1S05159', '3#GF-X27', '大华视频监控', '2026-11-30 08:32:00', '在线'],
  ['1000027S1S05136', '3#GF-X19', '大华视频监控', '2026-11-30 08:32:00', '在线'],
  ['1000027S1S05135', '3#3F-SP-10-AGV充', '大华视频监控', '2026-11-30 08:32:00', '在线'],
  ['1000027S1S05134', '3#9-楼梯间JK01', '大华视频监控', '2026-11-30 08:32:00', '在线'],
  ['1000027S1S05133', '3#9F-楼梯JK02', '大华视频监控', '2026-11-30 08:32:00', '在线']
]

function DeviceInstance() {
  const kpis = [
    { label: '全部设备', value: '2.71', unit: '万(个)', icon: Server, tone: 'blue' },
    { label: '在线', value: '927', unit: '个', icon: Wifi, tone: 'green' },
    { label: '离线', value: '2.55', unit: '万(个)', icon: Cloud, tone: 'orange' },
    { label: '禁用', value: '1', unit: '个', icon: Box, tone: 'red' }
  ]
  return (
    <div className="iot-page">
      <div className="iot-card iot-devicebar">
        <div className="iot-devicebar__filter">
          <span>产品分类</span>
          <select><option>选择产品</option></select>
        </div>
        {kpis.map((k) => {
          const Icon = k.icon
          return (
            <div className="iot-devicebar__item" key={k.label}>
              <em className={`iot-kpi__icon iot-kpi__icon--${k.tone}`}><Icon size={18} /></em>
              <div><span>{k.label}</span><b>{k.value}<i>{k.unit}</i></b></div>
            </div>
          )
        })}
        <button className="iot-iconbtn"><RefreshCw size={16} /></button>
      </div>

      <div className="iot-card">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <select><option>设备编码</option><option>设备名称</option></select>
            <input placeholder="" />
            <button className="iot-btn iot-btn--primary">查 询</button>
            <button className="iot-btn">重 置</button>
          </div>
          <div className="iot-toolbar__right">
            <button className="iot-btn iot-btn--primary">+ 新增</button>
            <button className="iot-btn">其他批量操作 ▾</button>
            <button className="iot-btn">下载模板</button>
            <button className="iot-btn">导出设备</button>
            <button className="iot-btn">导入设备</button>
          </div>
        </div>
        <table className="iot-table iot-table--device">
          <thead><tr><th>设备CODE</th><th>设备名称</th><th>产品名称</th><th>注册时间</th><th>状态</th><th>说明</th><th>操作</th></tr></thead>
          <tbody>
            {deviceRows.map((r) => (
              <tr key={r[0]}>
                <td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
                <td><span className="iot-tag iot-tag--green">{r[4]}</span></td><td />
                <td className="iot-ops"><a>查看</a><a>编辑</a><a>禁用</a></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="iot-pager">
          <span>共 2605 条</span>
          <button disabled>‹</button>
          <button className="is-active">1</button>
          <button>2</button><button>3</button><button>4</button><button>5</button>
          <span>•••</span>
          <button>2605</button>
          <button>›</button>
          <select><option>10 条/页</option></select>
        </div>
      </div>
    </div>
  )
}

/* ========================================================= 运维大盘 */
function NetworkDashboard() {
  const cards = [
    { label: '网关服务', value: '6', unit: '个', icon: Server, tone: 'blue' },
    { label: '在线服务', value: '5', unit: '个', icon: Wifi, tone: 'green' },
    { label: '接入设备', value: '27128', unit: '个', icon: Cpu, tone: 'orange' },
    { label: '今日消息', value: '9683', unit: '条', icon: Layers, tone: 'purple' }
  ]
  return (
    <div className="iot-page">
      <div className="iot-kpis">
        {cards.map((k) => {
          const Icon = k.icon
          return (
            <div className="iot-kpi" key={k.label}>
              <div><span>{k.label}</span><b>{k.value}<i>{k.unit}</i></b></div>
              <em className={`iot-kpi__icon iot-kpi__icon--${k.tone}`}><Icon size={20} /></em>
            </div>
          )
        })}
      </div>
      <div className="iot-row iot-row--chart">
        <div className="iot-card">
          <div className="iot-card__head"><b>接入趋势</b></div>
          <DeviceChart />
        </div>
        <div className="iot-card">
          <div className="iot-card__head"><b>服务状态</b></div>
          <ul className="iot-status">
            {[['MQTT 接入服务', '运行中'], ['HTTP 接入服务', '运行中'], ['TCP 接入服务', '运行中'], ['UDP 接入服务', '未启动'], ['视频网关服务', '运行中'], ['数据流转服务', '运行中']].map(([n, s]) => (
              <li key={n}><span>{n}</span><em className={s === '运行中' ? 'is-on' : 'is-off'}>{s}</em></li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

/* ========================================================= 实时预览 */
function GatewayLive() {
  return (
    <div className="iot-page">
      <div className="iot-card">
        <div className="iot-card__head"><b>实时预览</b><span className="iot-muted">共 6 路视频</span></div>
        <div className="iot-videos">
          {Array.from({ length: 6 }, (_, i) => (
            <div className="iot-video" key={i}>
              <Video size={26} />
              <span>通道 {i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ========================================================= 安全设置 */
function SecurityForm() {
  return (
    <div className="iot-page">
      <div className="iot-card">
        <div className="iot-card__head"><b>安全设置</b></div>
        <div className="iot-form">
          <label>密码最小长度<input defaultValue="8" /></label>
          <label>密码复杂度<select><option>数字 + 字母</option><option>数字 + 字母 + 符号</option></select></label>
          <label>登录失败锁定次数<input defaultValue="5" /></label>
          <label>会话超时时间（分钟）<input defaultValue="30" /></label>
          <div className="iot-form__btns"><button className="iot-btn iot-btn--primary">保 存</button><button className="iot-btn">重 置</button></div>
        </div>
      </div>
    </div>
  )
}

/* ========================================================= 个人设置 */
function ProfileForm() {
  return (
    <div className="iot-page">
      <div className="iot-card">
        <div className="iot-card__head"><b>个人设置</b></div>
        <div className="iot-form">
          <label>账号<input defaultValue="G250220202" /></label>
          <label>姓名<input defaultValue="蒙文宝" /></label>
          <label>手机号<input defaultValue="158****0740" /></label>
          <label>邮箱<input placeholder="请输入邮箱" /></label>
          <div className="iot-form__btns"><button className="iot-btn iot-btn--primary">保 存</button></div>
        </div>
      </div>
    </div>
  )
}

/* ========================================================= 通用列表 */
type ListCfg = { title: string; filters: string[]; cols: string[]; rows?: string[][] }

const listCfg: Record<string, ListCfg> = {
  deviceGroup: { title: '分组', filters: ['分组名称'], cols: ['分组名称', '设备数量', '创建时间'] },
  deviceCategory: { title: '产品分类', filters: ['分类名称'], cols: ['分类名称', '产品数量', '创建时间'] },
  deviceProduct: { title: '产品管理', filters: ['产品名称', '产品分类'], cols: ['产品名称', '产品分类', '设备数量', '创建时间'] },
  deviceGateway: { title: '网关', filters: ['网关名称', '网关编号'], cols: ['网关名称', '网关编号', '所属产品', '状态', '创建时间'] },
  deviceLocation: { title: '地理位置', filters: ['位置名称'], cols: ['位置名称', '详细地址', '设备数量', '创建时间'] },
  deviceSpace: { title: '空间信息', filters: ['空间名称'], cols: ['空间名称', '所属位置', '设备数量', '创建时间'] },
  networkCertificate: { title: '证书管理', filters: ['证书名称'], cols: ['证书名称', '证书类型', '到期时间', '状态'] },
  networkProtocol: { title: '协议管理', filters: ['协议名称'], cols: ['协议名称', '协议类型', '版本', '状态'] },
  networkType: { title: '网络组件', filters: ['组件名称'], cols: ['组件名称', '组件类型', '状态', '创建时间'] },
  networkGateway: { title: '网关服务', filters: ['服务名称'], cols: ['服务名称', '服务地址', '端口', '状态'] },
  networkPlugin: { title: '插件管理', filters: ['插件名称'], cols: ['插件名称', '版本', '类型', '状态'] },
  eventConfig: { title: '事件配置', filters: ['事件名称', '事件等级', '事件类型'], cols: ['事件名称', '事件类型', '事件等级', '状态', '创建时间'] },
  eventLog: { title: '事件日志', filters: ['事件名称', '设备编码'], cols: ['事件名称', '设备编码', '事件等级', '发生时间', '状态'] },
  ruleInstance: { title: '规则实例', filters: ['规则名称'], cols: ['规则名称', '关联事件', '状态', '创建时间'] },
  eventLevel: { title: '事件等级', filters: ['等级名称'], cols: ['等级名称', '等级颜色', '描述', '状态'] },
  eventType: { title: '事件类型', filters: ['类型名称'], cols: ['类型名称', '类型编码', '描述', '状态'] },
  dataChannel: { title: '通道管理', filters: ['通道名称', '采集器'], cols: ['通道名称', '采集器', '协议', '状态', '创建时间'] },
  dataCollector: { title: '采集器', filters: ['采集器名称'], cols: ['采集器名称', 'IP地址', '通道数', '状态'] },
  noticeConfig: { title: '通知配置', filters: ['配置名称', '通知类型'], cols: ['配置名称', '通知方式', '接收人', '状态'] },
  noticeTemplate: { title: '通知模板', filters: ['模版名称', '通知类型'], cols: ['模板名称', '通知类型', '标题', '状态', '更新时间'] },
  gatewayConfig: { title: '视频配置', filters: ['设备编码', '设备名称'], cols: ['网关名称', '设备编码', '通道数', '在线状态'] },
  logApi: { title: '接口日志', filters: ['服务id', '请求接口'], cols: ['操作人', '接口地址', '请求方式', '耗时', '操作时间'] },
  logError: { title: '错误日志', filters: ['错误信息'], cols: ['错误信息', '接口地址', '发生时间'] },
  logAdminApi: { title: '管理员接口日志', filters: ['服务id', '请求接口'], cols: ['操作人', '接口地址', '请求方式', '耗时', '操作时间'] },
  logAdminError: { title: '管理员错误日志', filters: ['错误信息'], cols: ['错误信息', '接口地址', '发生时间'] },
  dataSource: { title: '数据源管理', filters: ['数据源名称', '数据类型'], cols: ['数据源名称', '类型', '地址', '状态'] },
  dataDestination: { title: '数据目的地', filters: ['名称', '流转方式'], cols: ['目的地名称', '类型', '地址', '状态'] },
  dataRule: { title: '数据流转规则', filters: ['规则名称', '状态'], cols: ['规则名称', '数据源', '目的地', '状态', '创建时间'] },
  authorityRole: { title: '角色管理', filters: ['角色名称', '角色别名'], cols: ['角色名称', '角色编码', '成员数', '状态', '创建时间'] },
  authorityDataScope: { title: '数据权限', filters: ['角色名称'], cols: ['角色名称', '数据范围', '创建时间'] },
  authorityApiScope: { title: '接口权限', filters: ['角色名称'], cols: ['角色名称', '接口权限', '更新时间'] },
  systemDept: { title: '机构管理', filters: ['机构名称', '机构类型'], cols: ['机构名称', '负责人', '联系电话', '状态', '创建时间'] },
  systemPost: { title: '岗位管理', filters: ['岗位名称', '岗位编码'], cols: ['岗位名称', '岗位编码', '排序', '状态', '创建时间'] },
  systemDict: { title: '系统字典', filters: ['字典名称'], cols: ['字典名称', '字典编码', '类型', '状态'] },
  systemDictBiz: { title: '业务字典', filters: ['字典名称'], cols: ['字典名称', '字典编码', '业务模块', '状态'] },
  systemMenu: { title: '菜单管理', filters: ['菜单名称'], cols: ['菜单名称', '路由地址', '权限标识', '排序', '状态'] },
  systemParam: { title: '参数管理', filters: ['参数名称', '参数键'], cols: ['参数名称', '参数键', '参数值', '状态'] },
  systemClient: { title: '应用管理', filters: ['应用名称'], cols: ['应用名称', '应用编码', '密钥', '状态'] },
  systemRegion: { title: '行政区划', filters: ['区域名称'], cols: ['区域名称', '区域编码', '层级', '状态'] }
}

type ExactCfg = { cols: string[]; rows: string[][]; ops?: string[]; total?: string; empty?: string; noAdd?: boolean }

const exactCfg: Record<string, ExactCfg> = {
  networkCertificate: {
    cols: ['名称', '类型', '描述'],
    rows: [['Pentest', 'PEM', 'Pentest']],
    ops: ['编辑', '删除'],
    total: '共 1 条记录 第 1/1页'
  },
  networkProtocol: {
    cols: ['名称', '类型', '描述'],
    rows: [['Pentest', 'PEM', 'Pentest']],
    ops: ['编辑', '删除'],
    total: '共 1 条记录 第 1/1页'
  },
  networkPlugin: {
    cols: ['插件名称', '版本', '插件类型', '文件路径', '创建时间'],
    rows: [
      ['Pentest', '-', '普通类', 'http://192.168.12.19:8258', '2025-08-08 10:37:51'],
      ['安科瑞mudbus-tcp插件', '-', '工业类', '', '2024-09-12 11:55:17'],
      ['大华插件pullData修复版本', '1.5.4', '普通类', '', '2024-08-26 16:48:30'],
      ['大华查看遗漏数量', '1.5.3', '普通类', '', '2024-08-26 16:16:54'],
      ['大华0814-bak', '1.4', '普通类', '', '2024-08-14 16:59:21'],
      ['中天-GPS系统-JT808-2013', '1.0.0', '普通类', '', '2024-07-15 10:15:43']
    ],
    ops: ['编辑', '删除']
  },
  eventConfig: {
    cols: ['事件名称', '事件等级', '事件类型', '触发类型', '事件状态', '创建时间'],
    rows: [
      ['陌生人告警', 'test', '一般事件类型', '设备触发', '已启动', '2026-06-15 13:56:02'],
      ['海威达门禁_设备离线', '一般事件等级', '一般事件类型', '设备触发', '已启动', '2025-06-18 17:50:41'],
      ['云天励飞', '一般事件等级', '一般事件类型', '设备触发', '已启动', '2025-02-08 11:30:41'],
      ['考勤机离线告警', '一般事件等级', '一般事件类型', '设备触发', '已启动', '2025-01-20 17:01:30']
    ],
    ops: ['查看', '停用']
  },
  eventLog: {
    cols: ['事件名称', '事件类型', '事件等级', '触发方式', '告警时间', '处理状态'],
    rows: [
      ['考勤机离线告警', '一般事件类型', '一般事件等级', '设备触发', '2026-04-30 11:39:07', '未处理'],
      ['考勤机离线告警', '一般事件类型', '一般事件等级', '设备触发', '2026-04-30 11:39:07', '未处理'],
      ['考勤机离线告警', '一般事件类型', '一般事件等级', '设备触发', '2026-04-30 11:39:07', '未处理']
    ],
    ops: ['详情', '处理']
  },
  eventLevel: {
    cols: ['等级名称', '来源', '事件数量', '说明'],
    rows: [['一般事件等级', '-', '13', ''], ['test', '-', '1', '']],
    ops: ['编辑', '删除']
  },
  eventType: {
    cols: ['类型', '来源', '事件数量', '说明'],
    rows: [['shijian_skg', '', '1241', '0'], ['一般事件类型', '-', '14', '']],
    ops: ['编辑', '添加子类型', '删除']
  },
  dataChannel: {
    cols: ['通道名称', '插件', '说明'],
    rows: [['test', '安科瑞mudbus-tcp插件', '-'], ['安科瑞电表', '安科瑞mudbus-tcp插件', '-']],
    ops: ['查看', '编辑', '采集设备', '删除']
  },
  dataCollector: {
    cols: ['采集器名称', '采集器状态', '日志存储', '说明'],
    rows: [['12P03-1', '未启用', '开启', '-'], ['12P02-1', '未启用', '开启', '-'], ['2G11', '未启用', '开启', '-']],
    ops: ['启用', '编辑', '删除', '运行状态', '变量管理']
  },
  noticeConfig: {
    cols: ['配置名称', '通知类型', '服务商'],
    rows: [
      ['邮件通知', '邮件通知', '默认'],
      ['阿里云短信对接配置', '短信通知', '阿里云'],
      ['阿里云语音配置', '语音通知', '阿里云'],
      ['邮件测试通知告警', '邮件通知', '默认'],
      ['钉钉测试通知告警', '钉钉群通知', '默认']
    ],
    ops: ['编辑', '删除', '通知记录'],
    total: '共 5 条记录 第 1/1页'
  },
  noticeTemplate: {
    cols: ['模版名称', '通知类型', '服务商'],
    rows: [
      ['邮件通知模板', '邮件通知', '默认'],
      ['测试语音', '语音通知', '阿里云'],
      ['测试阿里云语音', '语音通知', '阿里云'],
      ['测试阿里云短信', '短信通知', '阿里云']
    ],
    ops: ['编辑', '删除'],
    total: '共 4 条记录 第 1/1页'
  },
  gatewayConfig: {
    cols: ['设备编码', '设备名称', '设备状态', '业务节点', '产品分类', '产品名称'],
    rows: [
      ['1000027$1$0$164', '3#6F-X23', '在线', '6F', '大华视频监控', '大华视频监控'],
      ['1000027$1$0$136', '3#6F-X19', '在线', '6F', '大华视频监控', '大华视频监控'],
      ['1000038$1$0$120', 'AF1-2-OASP002', '在线', '', '大华视频监控', '大华视频监控'],
      ['1000027$1$0$133', '3#9F-楼梯JK02', '在线', '', '大华视频监控', '大华视频监控']
    ],
    ops: ['查看']
  },
  logApi: {
    cols: ['服务id', '服务host', '服务ip', '软件环境', '日志名', '请求方法', '请求接口', '日志时间'],
    rows: [],
    ops: [],
    empty: '暂无数据',
    noAdd: true
  },
  logError: {
    cols: ['服务ID', '主机名', '服务器IP地址', '请求方法', '请求接口', '日志时间'],
    rows: [],
    ops: [],
    empty: '暂无数据',
    noAdd: true
  },
  logAdminApi: {
    cols: ['服务id', '服务host', '服务ip', '软件环境', '日志名', '请求方法', '请求接口', '日志时间'],
    noAdd: true,
    rows: [
      ['iot-user', 'localhost.localdomain', '172.20.0.1:8102', 'dev', '用户修改', 'POST', '/update', '2025-08-18 15:10:36'],
      ['iot-rule', 'localhost.localdomain', '172.21.0.1:8117', 'dev', '新增或修改流转规则', 'POST', '/data_flow_relation/submit', '2025-08-18 13:49:22'],
      ['iot-network', 'localhost.localdomain', '172.20.0.1:8122', 'dev', '网络组件', 'POST', '/network/update', '2025-08-18 11:20:05']
    ],
    ops: ['查看']
  },
  logAdminError: {
    cols: ['服务ID', '主机名', '服务器IP地址', '请求方法', '请求接口', '日志时间'],
    rows: [],
    ops: [],
    empty: '暂无数据',
    noAdd: true
  },
  dataSource: {
    cols: ['数据源ID', '数据源名称', '数据类型', '创建时间'],
    rows: [
      ['1855881101428396033', '门禁信息', '产品', '2024-11-11 15:51:50'],
      ['1838490626216169473', '日志推送-all', '产品', '2024-09-24 16:08:17'],
      ['1815317622770634753', '大华抓拍测试', '产品', '2024-07-22 17:27:03'],
      ['1812765220133670914', '能耗实时数据', '产品', '2024-07-15 16:24:43'],
      ['1805854753104596994', 'iot推送-刷卡机', '产品', '2024-06-26 14:44:59']
    ],
    ops: ['编辑', '删除']
  },
  dataDestination: {
    cols: ['目的地ID', '名称', '流转方式', '创建时间', '说明'],
    rows: [
      ['1953634548029853697', 'PentestHTTP', 'http', '2025-08-08 09:49:08', 'test'],
      ['1953373289132855298', 'PentestTCP', 'tcp', '2025-08-07 16:30:59', 'Pentest'],
      ['1838490830357139457', '日志推送-all', 'kafka', '2024-09-24 16:09:06', '业务平台日志推送'],
      ['1815318074937577473', '大华抓拍测试', 'kafka', '2024-07-22 17:28:51', '-']
    ],
    ops: ['编辑', '删除']
  },
  dataRule: {
    cols: ['规则ID', '规则名称', '数据源', '数据目的地', '状态', '创建时间', '说明'],
    rows: [
      ['1964945958919737345', 'test', '门禁信息', '日志推送-all', '未启动', '2025-09-08 14:56:38', 'test'],
      ['1953374355471732737', 'PTDataStream', '门禁信息', 'test11, PentestTCP', '未启动', '2025-08-07 16:35:13', '-'],
      ['1952663144153223170', '日志推送-all', '日志推送-all', '日志推送-all', '已启动', '2025-08-05 17:29:07', '']
    ],
    ops: ['启动', '编辑', '流转记录', '删除']
  },
  authorityRole: {
    cols: ['租户ID', '角色名称', '角色别名', '排序'],
    rows: [],
    ops: [],
    empty: '暂无数据',
    total: '共 0 条记录 第 1/1页'
  },
  authorityDataScope: {
    cols: ['菜单名称', '菜单编号', '菜单别名', '路由地址', '排序'],
    rows: [
      ['首页', 'dashboard-workplace', 'dashboard-workplace', '/business/dashboard/workplace', '1'],
      ['设备管理', 'device', 'menu', '/business/device', '2'],
      ['设备接入', 'network', 'menu', '/business/network', '3'],
      ['事件中心', 'event-center', 'menu', '/business/event-center', '4']
    ],
    ops: ['配置'],
    noAdd: true
  },
  authorityApiScope: {
    cols: ['菜单名称', '菜单编号', '路由地址', '排序'],
    rows: [
      ['首页', 'dashboard-workplace', '/business/dashboard/workplace', '1'],
      ['设备管理', 'menu', '/business/device', '2'],
      ['设备接入', 'menu', '/business/network', '3'],
      ['事件中心', 'menu', '/business/event-center', '4'],
      ['数据采集', 'data', '/business/data', '5']
    ],
    ops: ['配置'],
    noAdd: true
  },
  systemDept: {
    cols: ['租户ID', '机构名称', '机构全称', '机构类型', '排序'],
    rows: [
      ['000000', '测试小组', '测试小组', '', '4'],
      ['000000', '安全部门', '安全部门', '', '1'],
      ['000000', '行政部门', '行政部门', '', '1'],
      ['000000', '信息中心', '信息中心', '', '0']
    ],
    ops: ['修改', '删除', '查看', '新增下级']
  },
  systemPost: {
    cols: ['租户ID', '岗位类型', '岗位编号', '岗位名称', '岗位排序'],
    rows: [
      ['000000', '高层', 'ceo', 'test', '1'],
      ['000000', '高层', 'coo', '首席运营官', '2'],
      ['000000', '高层', 'cfo', '首席财务官', '3'],
      ['000000', '高层', 'cto', '首席技术官', '4']
    ],
    ops: ['修改', '删除', '查看']
  },
  systemDict: {
    cols: ['字典名称', '字典编号', '是否封存', '排序'],
    rows: [
      ['性别', 'sex', '否', '1'],
      ['园区区域空间性质', 'park_area_property', '否', '1'],
      ['预案等级', 'sunwoda.planLevel', '否', '1'],
      ['供应商', 'gys', '是', '1'],
      ['告警类别变量', 'alarm_value', '否', '1']
    ],
    ops: ['修改', '查看', '列表']
  },
  systemDictBiz: {
    cols: ['字典名称', '字典编号', '是否封存', '排序'],
    rows: [
      ['LoRa', 'dictOverall', '否', '-1'],
      ['卫星', 'dictOverall', '否', '-1'],
      ['以太网', 'dictOverall', '否', '-1'],
      ['照明综合监管平台', 'dictProject', '否', '-1'],
      ['GSM/GPRS', 'dictOverall', '否', '-1']
    ],
    ops: ['修改', '查看', '列表']
  },
  systemMenu: {
    cols: ['菜单名称', '菜单图标', '菜单编号', '菜单别名', '路由地址', '排序'],
    rows: [
      ['新增', '', 'user_add', 'add', '/business/system/user/add', '1'],
      ['首页', 'dashboard-workplace', 'dashboard-workplace', 'menu', '/business/dashboard/workplace', '1'],
      ['修改', 'user_edit', 'edit', 'edit', '/business/system/user/edit', '2'],
      ['设备管理', 'device', 'menu', 'menu', '/business/device', '2']
    ],
    ops: ['修改', '删除', '查看']
  },
  systemParam: {
    cols: ['参数名称', '参数键名', '参数键值'],
    rows: [
      ['是否开启注册功能', 'account.registerUser', 'true'],
      ['租户默认账号额度', 'tenant.default.accountNumber', '100'],
      ['租户默认菜单集合', 'tenant.default.menuCode', ''],
      ['主系统显示名称', 'layout.title', 'Iot物联平台'],
      ['主系统Logo图片', 'layout.logo', ''],
      ['密码最大错误次数', 'passwordErrorsRestrictions', '5']
    ],
    ops: ['修改', '查看', '删除']
  },
  systemClient: {
    cols: ['客户端id', '客户端密钥', '授权范围', '授权类型', '回调地址', '令牌过期秒数'],
    rows: [
      ['sword', 'sword_secret', 'all', '', 'http://localhost:8888', '36000'],
      ['saber', 'saber_secret', 'all', '', 'http://localhost:8080', '36000']
    ],
    ops: ['修改', '删除', '查看']
  },
  deviceLocation: {
    cols: ['设备CODE', '名称'],
    rows: [
      ['1000027$1$0$164', '3#6F-X23'],
      ['1000027$1$0$163', '3#6F-X29'],
      ['1000027$1$0$162', '3#6F-X28'],
      ['1000027$1$0$161', '3#6F-X15'],
      ['1000027$1$0$160', '3#6F-X24']
    ],
    ops: ['详情', '禁用']
  }
}

function IotList({ page }: { page: string }) {
  const cfg = listCfg[page] || { title: pageLabel[page] || '', filters: ['关键字'], cols: ['名称', '状态', '创建时间'] }
  const ex = exactCfg[page]
  const cols = ex?.cols || cfg.cols
  const rows = ex?.rows || [
    ['测试数据1', '启用', '2026-12-11 09:30:00'],
    ['测试数据2', '启用', '2026-12-10 16:20:00'],
    ['测试数据3', '禁用', '2026-12-09 11:05:00']
  ]
  const ops = ex ? ex.ops || [] : ['查看', '编辑', '删除']
  const tag = (v: string) => {
    if (!['在线', '启用', '已启动', '是', '未启用', '未处理', '否', '禁用', '未启动'].includes(v)) return v
    const ok = ['在线', '启用', '已启动', '是'].includes(v)
    const warn = v === '未处理'
    return <span className={`iot-tag ${ok ? 'iot-tag--green' : warn ? 'iot-tag--orange' : 'iot-tag--gray'}`}>{v}</span>
  }
  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            {cfg.filters.map((f) => (
              <input key={f} placeholder={f} />
            ))}
            <button className="iot-btn iot-btn--primary">查 询</button>
            <button className="iot-btn">重 置</button>
          </div>
        </div>
      </div>
      <div className="iot-card">
        {!ex?.noAdd && (
          <div className="iot-toolbar">
            <div className="iot-toolbar__left">
              <button className="iot-btn iot-btn--primary">+ 新增</button>
            </div>
          </div>
        )}
        <table className="iot-table">
          <thead>
            <tr>
              {cols.map((c) => <th key={c}>{c}</th>)}
              {ops.length > 0 && <th>操作</th>}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr><td colSpan={cols.length + (ops.length ? 1 : 0)}><div className="iot-empty">{ex?.empty || '暂无数据'}</div></td></tr>
            ) : rows.map((r, i) => (
              <tr key={i}>
                {cols.map((c, ci) => (
                  <td key={c}>{c === '状态' || c === '处理状态' || c === '事件状态' || c === '采集器状态' || c === '是否封存' ? tag(r[ci] || '') : (r[ci] ?? '')}</td>
                ))}
                {ops.length > 0 && <td className="iot-ops">{ops.map((o) => <a key={o}>{o}</a>)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="iot-pager">
          <span>{ex?.total || `共 ${rows.length} 条记录 第 1/1页`}</span>
          <button disabled>‹</button>
          <button className="is-active">1</button>
          <button disabled>›</button>
          <select><option>10 条/页</option></select>
        </div>
      </div>
    </div>
  )
}
