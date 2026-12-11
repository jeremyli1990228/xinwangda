import { useEffect, useState, type ReactNode } from 'react'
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
  ArrowLeft,
  ShieldCheck,
  Settings,
  ChevronDown,
  ChevronRight,
  Menu,
  RefreshCw,
  Bell,
  Server,
  Router,
  HardDrive,
  Video,
  Wifi,
  Box,
  Search,
  Plus,
  Play,
  Camera,
  Maximize,
  Volume2,
  Upload,
  Eye,
  Copy,
  Sparkles,
  Pencil,
  Trash
} from 'lucide-react'
import { useUi } from '../../ui/UiProvider'
import { IotCheckTree, IotDrawer, IotField, IotInput, IotModal, IotSelect, IotTabs, IotTextarea } from './iotWidgets'
import { iotListSpecs, type ListSpec } from './iotSpecs'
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
      ) : page === 'deviceGroup' ? (
        <DeviceTree />
      ) : page === 'deviceInstance' ? (
        <DeviceInstance />
      ) : page === 'deviceCategory' ? (
        <CategoryPage />
      ) : page === 'deviceProduct' ? (
        <ProductPage />
      ) : page === 'deviceSpace' ? (
        <SpacePage />
      ) : page === 'systemRegion' ? (
        <RegionPage />
      ) : page === 'deviceGateway' ? (
        <GatewayPage />
      ) : page === 'deviceLocation' ? (
        <DeviceLocation />
      ) : page === 'ruleInstance' ? (
        <RuleInstancePage />
      ) : page === 'gatewayConfig' ? (
        <VideoConfigPage />
      ) : page === 'logAdminApi' ? (
        <AdminApiLogPage />
      ) : page === 'authorityDataScope' ? (
        <ScopePage kind="data" />
      ) : page === 'authorityApiScope' ? (
        <ScopePage kind="api" />
      ) : page === 'systemDept' ? (
        <DeptPage />
      ) : page === 'systemPost' ? (
        <PostPage />
      ) : page === 'systemDict' ? (
        <DictPage kind="system" />
      ) : page === 'systemDictBiz' ? (
        <DictPage kind="biz" />
      ) : page === 'systemMenu' ? (
        <MenuPage />
      ) : page === 'systemClient' ? (
        <ClientPage />
      ) : page === 'networkDashboard' ? (
        <NetworkDashboard />
      ) : page === 'networkType' ? (
        <NetworkTypePage />
      ) : page === 'gatewayLive' ? (
        <GatewayLive />
      ) : page === 'eventConfig' ? (
        <EventConfigPage />
      ) : page === 'eventType' ? (
        <EventTypePage />
      ) : page === 'eventLog' ? (
        <EventLogPage />
      ) : page === 'dataCollector' ? (
        <CollectorPage />
      ) : page === 'noticeConfig' ? (
        <NoticeConfigPage />
      ) : page === 'noticeTemplate' ? (
        <NoticeTemplatePage />
      ) : page === 'authorityRole' ? (
        <RolePage />
      ) : page === 'systemSecurity' ? (
        <SecurityForm />
      ) : page === 'profile' ? (
        <ProfileForm />
      ) : (
        <IotList key={page} page={page} />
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
  children: ReactNode
}) {
  const [open, setOpen] = useState<string>(parentOf[page] || '')
  const [collapsed, setCollapsed] = useState(false)
  const [userOpen, setUserOpen] = useState(false)
  const { navigate, notify } = useUi()
  useEffect(() => setOpen(parentOf[page] || ''), [page])

  return (
    <div className="iot">
      <header className="iot-head">
        <div className="iot-head__brand" onClick={() => onGo('workplace')}>iot物联平台</div>
        <div className="iot-head__right">
          <button className="iot-head__user" onClick={() => setUserOpen(!userOpen)}>G250220202</button>
          {userOpen && (
            <ul className="iot-head__menu">
              <li onClick={() => { setUserOpen(false); navigate({ name: 'iot', page: 'profile' }) }}>个人设置</li>
              <li onClick={() => { setUserOpen(false); notify('已退出登录（演示）') }}>退出登录</li>
            </ul>
          )}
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

/* ========================================================= 通用工具 */
type Row = Record<string, string>

const nowText = () => {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

function StatusTag({ value }: { value: string }) {
  if (!value) return <span>{value}</span>
  const ok = ['在线', '启用', '已启用', '已启动', '运行中', '是', '成功', '已处理'].includes(value)
  const warn = ['未处理', '离线', '失败'].includes(value)
  const tone = ok ? 'green' : warn ? 'orange' : 'gray'
  return <span className={`iot-tag iot-tag--${tone}`}>{value}</span>
}

function useToast() {
  const [toast, setToast] = useState<string | null>(null)
  const show = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(null), 2400)
  }
  return { toast, show }
}

function ToastBox({ msg }: { msg: string | null }) {
  if (!msg) return null
  return <div className="iot-toast">{msg}</div>
}

/* ========================================================= 平台首页 */
function IotHome() {
  const [range, setRange] = useState('近7天')
  const { notify } = useUi()
  const kpis = [
    { label: '今日设备告警数', value: '0', unit: '个', tone: 'blue', icon: Bell },
    { label: '告警处理率', value: '0.03', unit: '%', tone: 'orange', icon: RefreshCw },
    { label: '今日数据量', value: '1.04', unit: '万(条)', tone: 'green', icon: Database },
    { label: '数据存储总量', value: '24.22', unit: '万(条)', tone: 'purple', icon: HardDrive }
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
              <button className={range === '当天' ? 'is-active' : ''} onClick={() => setRange('当天')}>当天</button>
              <button className={range === '近7天' ? 'is-active' : ''} onClick={() => setRange('近7天')}>近7天</button>
              <span className="iot-range">{range === '当天' ? '2026-12-11 00:00　→　2026-12-11 11:32' : '2026-12-04 00:00　→　2026-12-11 11:32'}</span>
            </div>
          </div>
          <DeviceChart range={range} />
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
          <div className="iot-card__head"><b>今日告警</b><button className="iot-linkbtn" onClick={() => notify('今日暂无告警')}>查看全部</button></div>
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

function DeviceChart({ range = '近7天' }: { range?: string }) {
  const x = range === '当天'
    ? ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00']
    : ['12-04', '12-05', '12-06', '12-07', '12-08', '12-09', '12-10', '12-11']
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
          {x.map((t) => <span key={t}>{t}</span>)}
        </div>
      </div>
    </div>
  )
}

/* ========================================================= 设备分组 */
type GroupNode = { id: string; name: string; children?: GroupNode[] }

const groupTreeData: GroupNode[] = [
  {
    id: '2125833703765688322',
    name: '海康智能门锁',
    children: [
      { id: 'g-lock-office', name: '门锁-办公区' },
      { id: 'g-lock-dorm', name: '门锁-宿舍区' }
    ]
  },
  { id: '2101919848253734914', name: '梯控摄像头' },
  {
    id: '2100134465786449921',
    name: '动环摄像头',
    children: [{ id: 'g-power-a', name: '动环-A栋' }]
  },
  { id: '1813151856956805122', name: '海威达-总部园区食堂刷卡设备' },
  { id: '1803625154639564801', name: '考勤-人脸识别设备' },
  { id: '1803625129477935106', name: '门禁-人脸识别机' },
  { id: '1803625106421846017', name: '园区出入口-人脸识别机' },
  { id: '1803625047156330498', name: '海威达出入一卡通' },
  { id: '1803625015711633410', name: '海威达宿舍门锁' }
]

const groupDevices: Row[] = [
  { 设备CODE: '1000027$1$0$164', 名称: '3#6F-X23', 产品名称: '大华视频监控', 状态: '在线' },
  { 设备CODE: '1000027$1$0$163', 名称: '3#6F-X29', 产品名称: '大华视频监控', 状态: '在线' },
  { 设备CODE: '1000027$1$0$162', 名称: '3#6F-X28', 产品名称: '大华视频监控', 状态: '在线' }
]

function DeviceTree() {
  const { toast, show } = useToast()
  const [groups, setGroups] = useState<GroupNode[]>(groupTreeData)
  const [expanded, setExpanded] = useState<string[]>(['2125833703765688322', '2100134465786449921'])
  const [activeId, setActiveId] = useState('2125833703765688322')
  const [keyword, setKeyword] = useState('')
  const [devKey, setDevKey] = useState('')
  const [devices, setDevices] = useState<Row[]>(groupDevices)
  const [devSel, setDevSel] = useState<string[]>([])
  const [modal, setModal] = useState<null | { kind: 'group' | 'confirm' | 'bind' | 'detail'; title: string; row?: Row; id?: string; parentId?: string; child?: boolean; unbindAll?: boolean }>(null)
  const [form, setForm] = useState({ name: '', desc: '' })
  const [picked, setPicked] = useState<string[]>([])

  const flatten = (nodes: GroupNode[], depth: number): { node: GroupNode; depth: number }[] => {
    const out: { node: GroupNode; depth: number }[] = []
    nodes.forEach((n) => {
      if (!keyword || n.name.includes(keyword)) out.push({ node: n, depth })
      if (n.children && expanded.includes(n.id)) out.push(...flatten(n.children, depth + 1))
    })
    return out
  }
  const rows = flatten(groups, 0)
  const findName = (id: string): string => {
    let name = ''
    const walk = (nodes: GroupNode[]) => nodes.forEach((n) => { if (n.id === id) name = n.name; else if (n.children) walk(n.children) })
    walk(groups)
    return name
  }

  const updateNode = (nodes: GroupNode[], id: string, next: GroupNode): GroupNode[] =>
    nodes.map((n) => (n.id === id ? { ...n, name: next.name } : n.children ? { ...n, children: updateNode(n.children, id, next) } : n))
  const removeNode = (nodes: GroupNode[], id: string): GroupNode[] =>
    nodes.filter((n) => n.id !== id).map((n) => (n.children ? { ...n, children: removeNode(n.children, id) } : n))
  const addChild = (nodes: GroupNode[], parentId: string, node: GroupNode): GroupNode[] =>
    nodes.map((n) => (n.id === parentId ? { ...n, children: [...(n.children || []), node] } : n.children ? { ...n, children: addChild(n.children, parentId, node) } : n))

  const openGroup = (node?: GroupNode, child = false, parentId?: string) => {
    setForm({ name: node ? node.name : '', desc: '' })
    setModal({ kind: 'group', title: child ? '新增子分组' : node ? '编辑设备分组' : '新建设备分组', id: node?.id, child, parentId })
  }

  const saveGroup = () => {
    if (!form.name.trim()) { show('名称不能为空'); return }
    if (modal?.id && !modal.child) {
      setGroups(updateNode(groups, modal.id, { id: modal.id, name: form.name }))
    } else {
      const node = { id: 'g' + Date.now(), name: form.name }
      if (modal?.parentId) {
        setGroups(addChild(groups, modal.parentId, node))
        setExpanded([...expanded, modal.parentId])
      } else {
        setGroups([...groups, node])
      }
      setActiveId(node.id)
    }
    setModal(null)
    show('操作成功')
  }

  const selectedDevices = devices.filter((d) => devSel.includes(d['设备CODE']))

  return (
    <div className="iot-page">
      <div className="iot-split">
        <section className="iot-card iot-split__left">
          <div className="iot-card__head"><b>分组</b></div>
          <div className="iot-mini-filter">
            <IotInput placeholder="请输入名称" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
            <button className="iot-iconbtn"><Search size={15} /></button>
            <button className="iot-btn iot-btn--primary" onClick={() => openGroup()}><Plus size={13} /> 新增</button>
          </div>
          <table className="iot-table iot-table--tree">
            <thead><tr><th style={{ width: 56 }}>序号</th><th>名称</th><th style={{ width: 210 }}>操作</th></tr></thead>
            <tbody>
              {rows.length === 0 ? (
                <tr><td colSpan={3}><div className="iot-empty">暂无数据</div></td></tr>
              ) : rows.map(({ node, depth }, i) => (
                <tr key={node.id} className={activeId === node.id ? 'is-selected' : ''} onClick={() => setActiveId(node.id)}>
                  <td>{i + 1}</td>
                  <td>
                    <span className="iot-treecell" style={{ paddingLeft: depth * 22 }}>
                      {node.children && node.children.length > 0 ? (
                        <button className="iot-expand" onClick={(e) => { e.stopPropagation(); setExpanded(expanded.includes(node.id) ? expanded.filter((k) => k !== node.id) : [...expanded, node.id]) }}>
                          {expanded.includes(node.id) ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                        </button>
                      ) : (
                        <i className="iot-expand iot-expand--placeholder" />
                      )}
                      {node.name}
                    </span>
                  </td>
                  <td className="iot-ops">
                    <a onClick={(e) => { e.stopPropagation(); openGroup(node) }}>编辑</a>
                    <a onClick={(e) => { e.stopPropagation(); openGroup(undefined, true, node.id) }}>新增子分组</a>
                    <a onClick={(e) => { e.stopPropagation(); setModal({ kind: 'confirm', title: '确认删除分组？', id: node.id }) }}>删除</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="iot-card iot-split__right">
          <div className="iot-card__head">
            <b>{findName(activeId) || '设备列表'}</b>
            <div className="iot-card__tools">
              <IotInput placeholder="请输入名称" value={devKey} onChange={(e) => setDevKey(e.target.value)} />
              <button className="iot-iconbtn"><Search size={15} /></button>
              <button className="iot-btn" disabled={devSel.length === 0} onClick={() => {
                if (devSel.length === 0) { show('请先选择设备'); return }
                setDevices(devices.filter((d) => !devSel.includes(d['设备CODE'])))
                setDevSel([])
                show('解绑成功')
              }}>解绑</button>
              <button className="iot-btn" onClick={() => setModal({ kind: 'confirm', title: '确认解绑？', unbindAll: true })}>解绑全部</button>
              <button className="iot-btn iot-btn--primary" onClick={() => { setPicked([]); setModal({ kind: 'bind', title: '绑定设备' }) }}>绑定设备</button>
            </div>
          </div>
          <table className="iot-table">
            <thead>
              <tr>
                <th style={{ width: 42 }}><input type="checkbox" checked={devSel.length === devices.length && devices.length > 0} onChange={() => setDevSel(devSel.length === devices.length ? [] : devices.map((d) => d['设备CODE']))} /></th>
                <th>CODE</th><th>名称</th><th>产品名称</th><th>状态</th><th style={{ width: 140 }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {devices.filter((d) => !devKey || d['名称'].includes(devKey)).length === 0 ? (
                <tr><td colSpan={6}><div className="iot-empty">暂无数据</div></td></tr>
              ) : devices.filter((d) => !devKey || d['名称'].includes(devKey)).map((d, i) => (
                <tr key={d['设备CODE']}>
                  <td><input type="checkbox" checked={devSel.includes(d['设备CODE'])} onChange={() => setDevSel(devSel.includes(d['设备CODE']) ? devSel.filter((k) => k !== d['设备CODE']) : [...devSel, d['设备CODE']])} /></td>
                  <td>{d['设备CODE']}</td>
                  <td>{d['名称']}</td>
                  <td>{d['产品名称']}</td>
                  <td><StatusTag value={d['状态']} /></td>
                  <td className="iot-ops">
                    <a onClick={() => setModal({ kind: 'detail', title: '设备详情', row: d })}>详情</a>
                    <a onClick={() => {
                      const next = devices.slice()
                      next[i] = { ...d, 状态: d['状态'] === '在线' ? '禁用' : '在线' }
                      setDevices(next)
                      show(d['状态'] === '在线' ? '操作成功' : '操作成功')
                    }}>{d['状态'] === '在线' ? '禁用' : '启用'}</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="iot-pager">
            <span>共 {devices.length} 条记录 第 1/1页</span>
            <button disabled>‹</button><button className="is-active">1</button><button disabled>›</button>
            <select><option>10 条/页</option></select>
          </div>
        </section>
      </div>

      <IotModal
        open={!!modal}
        title={modal?.title || ''}
        width={modal?.kind === 'bind' ? 640 : 480}
        onClose={() => setModal(null)}
        footer={
          modal?.kind === 'confirm' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                if (modal.unbindAll) {
                  setDevices([])
                  setDevSel([])
                } else if (modal.id) {
                  setGroups(removeNode(groups, modal.id))
                }
                setModal(null)
                show(modal.unbindAll ? '解绑成功' : '删除成功!')
              }}>确定</button>
            </>
          ) : (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                if (modal?.kind === 'group') saveGroup()
                else if (modal?.kind === 'bind') {
                  if (picked.length === 0) { show('未选择需要绑定的设备'); return }
                  const add = groupDevices.filter((d) => picked.includes(d['设备CODE']))
                  const exists = new Set(devices.map((d) => d['设备CODE']))
                  setDevices([...devices, ...add.filter((d) => !exists.has(d['设备CODE']))])
                  setModal(null)
                  show('绑定成功')
                } else setModal(null)
              }}>{modal?.kind === 'bind' ? '确定' : '提交'}</button>
            </>
          )
        }
      >
        {modal?.kind === 'group' && (
          <div className="iot-form-grid">
            <IotField label="名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="请输入名称" /></IotField>
            <IotField label="描述" wide><IotTextarea rows={3} value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} placeholder="请输入描述" /></IotField>
          </div>
        )}
        {modal?.kind === 'confirm' && <p className="iot-confirm-text">{modal.title}{selectedDevices.length > 0 && !modal.unbindAll ? '' : ''}</p>}
        {modal?.kind === 'bind' && (
          <table className="iot-table">
            <thead><tr><th style={{ width: 44 }} />
              <th>设备CODE</th><th>设备名称</th><th>产品名称</th><th>状态</th></tr></thead>
            <tbody>
              {groupDevices.map((d) => (
                <tr key={d['设备CODE']}>
                  <td><input type="checkbox" checked={picked.includes(d['设备CODE'])} onChange={() => setPicked(picked.includes(d['设备CODE']) ? picked.filter((k) => k !== d['设备CODE']) : [...picked, d['设备CODE']])} /></td>
                  <td>{d['设备CODE']}</td><td>{d['名称']}</td><td>{d['产品名称']}</td><td><StatusTag value={d['状态']} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {modal?.kind === 'detail' && modal.row && <DetailGrid row={modal.row} />}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 设备清单 */
const instanceRows: Row[] = [
  ['1000027S1S05164', '3#GF-X23', '大华视频监控', '2026-11-30 08:32:00', '在线', ''],
  ['1000027S1S05163', '3#GF-X29', '大华视频监控', '2026-11-30 08:32:00', '在线', ''],
  ['1000027S1S05162', '3#GF-X28', '大华视频监控', '2026-11-30 08:32:00', '在线', ''],
  ['1000027S1S05161', '3#GF-X15', '大华视频监控', '2026-11-30 08:32:00', '在线', ''],
  ['1000027S1S05160', '3#GF-X24', '大华视频监控', '2026-11-30 08:32:00', '在线', ''],
  ['1000027S1S05159', '3#GF-X27', '大华视频监控', '2026-11-30 08:32:00', '在线', ''],
  ['1000027S1S05136', '3#GF-X19', '大华视频监控', '2026-11-30 08:32:00', '在线', ''],
  ['1000027S1S05135', '3#3F-SP-10-AGV充', '大华视频监控', '2026-11-30 08:32:00', '在线', ''],
  ['1000027S1S05134', '3#9-楼梯间JK01', '大华视频监控', '2026-11-30 08:32:00', '在线', ''],
  ['1000027S1S05133', '3#9F-楼梯JK02', '大华视频监控', '2026-11-30 08:32:00', '在线', '']
].map(([code, name, product, time, status, desc]) => ({ 设备CODE: code, 设备名称: name, 产品名称: product, 注册时间: time, 状态: status, 说明: desc }))

function DeviceInstance() {
  const { toast, show } = useToast()
  const [rows, setRows] = useState<Row[]>(instanceRows)
  const [sel, setSel] = useState<string[]>([])
  const [editIdx, setEditIdx] = useState(-1)
  const [modal, setModal] = useState<null | { kind: 'form' | 'view' | 'confirm' | 'import'; title: string; idx?: number; batch?: string }>(null)
  const [form, setForm] = useState({ code: '', name: '', product: '大华视频监控', desc: '' })
  const [batchOpen, setBatchOpen] = useState(false)
  const [downOpen, setDownOpen] = useState(false)

  const openAdd = () => {
    setEditIdx(-1)
    setForm({ code: '', name: '', product: '大华视频监控', desc: '' })
    setModal({ kind: 'form', title: '新增设备' })
  }
  const openEdit = (row: Row, idx: number) => {
    setEditIdx(idx)
    setForm({ code: row['设备CODE'], name: row['设备名称'], product: row['产品名称'], desc: row['说明'] || '' })
    setModal({ kind: 'form', title: '编辑设备' })
  }
  const save = () => {
    if (!form.code.trim() || !form.name.trim()) { show('请填写必填项'); return }
    const next = rows.slice()
    if (editIdx >= 0) next[editIdx] = { ...next[editIdx], 设备CODE: form.code, 设备名称: form.name, 产品名称: form.product, 说明: form.desc }
    else next.unshift({ 设备CODE: form.code, 设备名称: form.name, 产品名称: form.product, 注册时间: nowText(), 状态: '在线', 说明: form.desc })
    setRows(next)
    setModal(null)
    show('保存成功')
  }
  const batchAction = (label: string) => {
    setBatchOpen(false)
    if (sel.length === 0) { show('未勾选任何设备'); return }
    setModal({ kind: 'confirm', title: label === '删除选中设备' ? '确定删除选中设备么' : label === '同步设备状态' ? '确定同步设备真实状态?' : `确定要改变所选设备的状态么`, batch: label })
  }
  const runBatch = () => {
    const label = modal?.batch || ''
    if (label === '删除选中设备') {
      const dis = rows.filter((r) => sel.includes(r['设备CODE']) && r['状态'] === '禁用')
      if (dis.length === 0) { show('未包含已禁用的设备，无法删除'); setModal(null); return }
      setRows(rows.filter((r) => !sel.includes(r['设备CODE']) || r['状态'] !== '禁用'))
    } else if (label === '启用选中设备') {
      setRows(rows.map((r) => (sel.includes(r['设备CODE']) ? { ...r, 状态: '在线' } : r)))
    } else if (label === '禁用选中设备') {
      setRows(rows.map((r) => (sel.includes(r['设备CODE']) ? { ...r, 状态: '禁用' } : r)))
    } else if (label === '同步设备状态') {
      setRows(rows.map((r) => (sel.includes(r['设备CODE']) ? { ...r, 状态: '在线' } : r)))
    }
    setSel([])
    setModal(null)
    show('操作成功')
  }

  return (
    <div className="iot-page">
      <div className="iot-card iot-devicebar">
        <div className="iot-devicebar__filter">
          <span>产品分类</span>
          <select><option>选择产品</option><option>大华视频监控</option><option>海威视-门禁产品</option></select>
        </div>
        {[
          ['全部设备', '2.71', '万(个)', 'blue', Server],
          ['在线', '927', '个', 'green', Wifi],
          ['离线', '2.55', '万(个)', 'orange', Cloud],
          ['禁用', '1', '个', 'red', Box]
        ].map(([label, val, unit, tone, Icon]) => {
          const I = Icon as LucideIcon
          return (
            <div className="iot-devicebar__item" key={label as string}>
              <em className={`iot-kpi__icon iot-kpi__icon--${tone}`}><I size={18} /></em>
              <div><span>{label as string}</span><b>{val as string}<i>{unit as string}</i></b></div>
            </div>
          )
        })}
        <button className="iot-iconbtn" onClick={() => show('刷新成功')}><RefreshCw size={16} /></button>
      </div>

      <div className="iot-card">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <select className="iot-input iot-input--sm"><option>设备编码</option><option>设备名称</option></select>
            <input className="iot-input iot-input--sm" placeholder="" />
            <button className="iot-btn iot-btn--primary" onClick={() => show('查询完成')}>查 询</button>
            <button className="iot-btn" onClick={() => show('已重置')}>重 置</button>
          </div>
          <div className="iot-toolbar__right">
            <button className="iot-btn iot-btn--primary" onClick={openAdd}>+ 新增</button>
            <div className="iot-drop">
              <button className="iot-btn" onClick={() => setBatchOpen(!batchOpen)}>其他批量操作 ▾</button>
              {batchOpen && (
                <ul className="iot-drop__menu">
                  {['改变状态', '启用选中设备', '禁用选中设备', '同步设备状态', '删除选中设备'].map((b) => (
                    <li key={b} onClick={() => batchAction(b)}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className="iot-drop">
              <button className="iot-btn" onClick={() => setDownOpen(!downOpen)}>下载 ▾</button>
              {downOpen && (
                <ul className="iot-drop__menu">
                  <li onClick={() => { setDownOpen(false); show('设备导入模板.xlsx 下载中') }}>下载模板</li>
                  <li onClick={() => { setDownOpen(false); show('导出设备.xlsx 生成中') }}>导出设备</li>
                </ul>
              )}
            </div>
            <button className="iot-btn" onClick={() => setModal({ kind: 'import', title: '导入设备' })}>导入设备</button>
          </div>
        </div>
        <table className="iot-table iot-table--device">
          <thead>
            <tr>
              <th style={{ width: 42 }}><input type="checkbox" checked={sel.length === rows.length && rows.length > 0} onChange={() => setSel(sel.length === rows.length ? [] : rows.map((r) => r['设备CODE']))} /></th>
              <th>设备CODE</th><th>设备名称</th><th>产品名称</th><th>注册时间</th><th>状态</th><th>说明</th><th>操作</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r['设备CODE']}>
                <td><input type="checkbox" checked={sel.includes(r['设备CODE'])} onChange={() => setSel(sel.includes(r['设备CODE']) ? sel.filter((k) => k !== r['设备CODE']) : [...sel, r['设备CODE']])} /></td>
                <td>{r['设备CODE']}</td><td>{r['设备名称']}</td><td>{r['产品名称']}</td><td>{r['注册时间']}</td>
                <td><StatusTag value={r['状态']} /></td><td>{r['说明']}</td>
                <td className="iot-ops">
                  <a onClick={() => setModal({ kind: 'view', title: '设备详情', idx: i })}>查看</a>
                  <a onClick={() => openEdit(r, i)}>编辑</a>
                  <a onClick={() => {
                    const next = rows.slice()
                    if (r['状态'] === '禁用') {
                      next[i] = { ...r, 状态: '在线' }
                      setRows(next)
                      show('操作成功')
                    } else setModal({ kind: 'confirm', title: '确认禁用设备？', idx: i, batch: '禁用' })
                  }}>{r['状态'] === '禁用' ? '启用' : '禁用'}</a>
                  <a onClick={() => setModal({ kind: 'confirm', title: '确认删除？', idx: i, batch: '删除' })}>删除</a>
                </td>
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

      <IotModal
        open={!!modal}
        title={modal?.title || ''}
        width={modal?.kind === 'form' ? 560 : 480}
        onClose={() => setModal(null)}
        footer={
          modal?.kind === 'view' ? (
            <button className="iot-btn iot-btn--primary" onClick={() => setModal(null)}>关闭</button>
          ) : modal?.kind === 'import' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => { setModal(null); show('数据导入成功!') }}>确定</button>
            </>
          ) : (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                if (modal?.kind === 'form') save()
                else if (modal?.batch === '删除') {
                  setRows(rows.filter((_, k) => k !== modal.idx))
                  setModal(null)
                  show('操作成功')
                } else if (modal?.batch === '禁用') {
                  const next = rows.slice()
                  if (modal.idx !== undefined) next[modal.idx] = { ...next[modal.idx], 状态: '禁用' }
                  setRows(next)
                  setModal(null)
                  show('操作成功')
                } else if (modal?.batch) runBatch()
                else setModal(null)
              }}>确定</button>
            </>
          )
        }
      >
        {modal?.kind === 'form' && (
          <div className="iot-form-grid">
            <IotField label="设备CODE" required><IotInput value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="请输入设备CODE" /></IotField>
            <IotField label="设备名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="请输入设备名称" /></IotField>
            <IotField label="产品名称"><IotSelect options={['大华视频监控', '海威视-门禁产品', '森森水表']} value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })} /></IotField>
            <IotField label="说明" wide><IotTextarea rows={3} value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} /></IotField>
          </div>
        )}
        {modal?.kind === 'view' && modal.idx !== undefined && <DetailGrid row={rows[modal.idx]} />}
        {modal?.kind === 'confirm' && (
          <>
            <p className="iot-confirm-text">{modal.title}</p>
            {modal.batch === '删除' && <p className="iot-confirm-sub">删除后设备将无法恢复</p>}
          </>
        )}
        {modal?.kind === 'import' && (
          <div className="iot-uploadbox">
            <p>将文件拖到此处，或点击上传</p>
            <span>支持 .xlsx 格式，单次最多 1000 条</span>
          </div>
        )}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 网关 */
type GwDevice = { code: string; name: string; status: '在线' | '离线'; disabled: boolean }
type Gateway = { id: string; code: string; name: string; status: '启用' | '禁用'; product?: string; devices: GwDevice[] }

const makeDevices = (names: string[], status: '在线' | '离线' = '离线'): GwDevice[] =>
  names.map((n) => ({ code: n, name: n, status, disabled: false }))

const gatewaySeed: Gateway[] = [
  { id: '1834078971017302022', code: '1G01', name: '1G01', status: '启用', devices: makeDevices(['1G03', '1G04', '1G05', '1G06', '测试门禁12', '测试门禁21', '测试门禁22', '测试门禁23']) },
  { id: '1834078971017302023', code: '1G07', name: '1G07', status: '启用', devices: makeDevices(['1G09', '1G10', '1G11']) },
  {
    id: '1834078971017302024',
    code: '1G12',
    name: '1G12',
    status: '启用',
    devices: makeDevices([
      '1栋4F电表4KTAP3', '1栋2F电表12ZAP1', '1栋2F电表12ZAP2', '1栋4F电表14ZAL3', '1栋2F电表12ZAL1', '1栋5F电表15ZAP1',
      ...Array.from({ length: 60 }, (_, i) => `1栋电表${16 + i}`)
    ])
  },
  { id: '1834078971017302025', code: '1G16', name: '1G16', status: '启用', devices: makeDevices(['12P01-1', '12P02-1', '12P04-1', '12P04-2', '12P04-3', '12P04-4', ...Array.from({ length: 12 }, (_, i) => `12P${String(5 + i).padStart(2, '0')}-1`)]) },
  { id: '1834078971017302026', code: '1G20', name: '1G20', status: '启用', devices: makeDevices(['12P03-1', '15P01-1', '15P02-1', '15P03-1', '15P04-1', '15P04-2', ...Array.from({ length: 18 }, (_, i) => `15P${String(5 + i).padStart(2, '0')}-1`)]) },
  { id: '1834078971017302027', code: '2G01', name: '2G01', status: '启用', devices: makeDevices(['3栋3F电表33AP1', '3栋3F电表33AL1', '3栋3F电表33XFKX2', '3栋4F电表4ZAP', '3栋4F电表34AP1', '3栋4F电表34AL1', ...Array.from({ length: 48 }, (_, i) => `2G01-设备${i + 1}`)]) },
  { id: '1834078971017302028', code: '2G05', name: '2G05', status: '启用', devices: makeDevices(['3栋5F电表5ZAP', '3栋7F电表7ZAP', '3栋6F电表6ZAP', '22P01-1', '22P02-1', '22P03-1', ...Array.from({ length: 150 }, (_, i) => `2G05-设备${i + 1}`)]) },
  { id: '1834078971017302029', code: '2G09', name: '2G09', status: '启用', devices: makeDevices(['24P01-1', '24P02-1', '24P03-1', '24P03-2', '24P03-3', '24P03-4', ...Array.from({ length: 12 }, (_, i) => `24P${String(4 + i).padStart(2, '0')}-1`)]) },
  { id: '1834078971017302030', code: 'HWD-GATEWAY0001', name: '海威达01网关服务', status: '禁用', product: '海威达-人脸识别-石龙仔网关', devices: makeDevices(['测试人脸设备234HWD', 'Test_HWD0509', '光明招商科技园C区5栋7楼-2勤'], '在线') },
  { id: '1834078971017302031', code: 'YTLF-GATEWAY0001', name: '云天励飞01网关服务', status: '禁用', devices: [
    ...makeDevices(['智慧园区14楼测试机', '云天14楼测试机2号'], '离线'),
    ...makeDevices(['云天14楼测试机3号'], '在线'),
    ...makeDevices(['云天14楼测试机2号'], '离线'),
    ...makeDevices(['云天14楼测试机2号'], '在线')
  ] },
  { id: '1834078971017302032', code: 'MAXVISION-GATEWAY0001', name: '盛视01网关服务', status: '禁用', devices: makeDevices(['盛视11F测试机', '盛视14楼测试机'], '在线') },
  { id: '1834078971017302033', code: 'HIK-GATEWAY0001', name: '海康01网关服务', status: '禁用', devices: makeDevices(['山东-再生材料1号门禁'], '在线') },
  { id: '1834078971017302034', code: 'HANVON-GATEWAY0001', name: '汉王01网关服务', status: '禁用', devices: makeDevices(['11楼汉王测试设备'], '在线') }
]

const LOG_TOTALS: Record<string, number> = { 属性上报: 133498, 功能调用: 3210, 事件上报: 866, 上下线: 142 }

const gwLogBase = new Date('2026-01-09T17:09:58').getTime()
const gwLogTime = (i: number) => {
  const d = new Date(gwLogBase - i * 30000)
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

function GatewayPage() {
  const { toast, show } = useToast()
  const [gateways, setGateways] = useState<Gateway[]>(gatewaySeed)
  const [keyword, setKeyword] = useState('')
  const [applied, setApplied] = useState('')
  const [detailId, setDetailId] = useState('')
  const [page, setPage] = useState(1)
  const [size, setSize] = useState(8)
  const [jump, setJump] = useState('')

  const detail = gateways.find((g) => g.id === detailId)

  if (detail) {
    return (
      <GatewayDetail
        gateway={detail}
        onBack={() => setDetailId('')}
      />
    )
  }

  const filteredGateways = gateways.filter((g) => !applied || g.code.includes(applied) || g.name.includes(applied))
  const pages = Math.max(1, Math.ceil(filteredGateways.length / size))
  const pageCards = filteredGateways.slice((page - 1) * size, page * size)

  const goPage = (n: number) => {
    setPage(Math.min(Math.max(1, n), pages))
    setJump('')
  }

  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar iot-toolbar--compact">
          <div className="iot-toolbar__left">
            <span className="iot-filter-label">网关名称：</span>
            <IotInput className="iot-input iot-input--sm iot-input--gwsearch" value={keyword} onChange={(e) => setKeyword(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { setApplied(keyword); setPage(1) } }} />
            <button className="iot-iconbtn iot-gwsearch__btn" onClick={() => { setApplied(keyword); setPage(1) }}><Search size={15} /></button>
            <button className="iot-iconbtn iot-gwsearch__reload" onClick={() => { setKeyword(''); setApplied(''); setPage(1); show('刷新成功') }}><RefreshCw size={15} /></button>
          </div>
        </div>
      </div>

      <div className="iot-gwgrid">
        {pageCards.length === 0 ? (
          <div className="iot-empty iot-gwgrid__empty">暂无数据</div>
        ) : pageCards.map((g) => (
          <GatewayCard
            key={g.id}
            gateway={g}
            onOpen={() => setDetailId(g.id)}
            onToggleDevice={(code, disabled) => {
              setGateways(gateways.map((x) =>
                x.id === g.id
                  ? { ...x, devices: x.devices.map((d) => (d.code === code ? { ...d, disabled } : d)) }
                  : x
              ))
              show('操作成功')
            }}
            onRemoveDevice={(code) => {
              setGateways(gateways.map((x) =>
                x.id === g.id ? { ...x, devices: x.devices.filter((d) => d.code !== code) } : x
              ))
              show('删除成功')
            }}
          />
        ))}
      </div>

      <div className="iot-gwpager">
        <span>共 {filteredGateways.length} 条记录</span>
        <span>第 {page}/{pages}页</span>
        <button disabled={page <= 1} onClick={() => goPage(page - 1)}>‹</button>
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <button key={n} className={page === n ? 'is-active' : ''} onClick={() => goPage(n)}>{n}</button>
        ))}
        <button disabled={page >= pages} onClick={() => goPage(page + 1)}>›</button>
        <select value={size} onChange={(e) => { setSize(Number(e.target.value)); setPage(1) }}>
          {[8, 16, 24].map((n) => <option key={n} value={n}>{n} 条/页</option>)}
        </select>
        <span>跳至</span>
        <input className="iot-gwpager__jump" value={jump} onChange={(e) => setJump(e.target.value.replace(/\D/g, ''))} onKeyDown={(e) => { if (e.key === 'Enter' && jump) goPage(Number(jump)) }} />
        <span>页</span>
      </div>
      <ToastBox msg={toast} />
    </div>
  )
}

function GatewayCard({
  gateway,
  onOpen,
  onToggleDevice,
  onRemoveDevice
}: {
  gateway: Gateway
  onOpen: () => void
  onToggleDevice: (code: string, disabled: boolean) => void
  onRemoveDevice: (code: string) => void
}) {
  const [page, setPage] = useState(1)
  const [size, setSize] = useState(6)
  const [confirm, setConfirm] = useState<string | null>(null)
  const pages = Math.max(1, Math.ceil(gateway.devices.length / size))
  const list = gateway.devices.slice((page - 1) * size, page * size)

  return (
    <section className="iot-gwcard">
      <div className="iot-gwcard__head">
        <Router size={20} className="iot-gwcard__icon" />
        <span className="iot-gwcard__titles">
          <em>{gateway.code}</em>
          <a onClick={onOpen}>{gateway.name}</a>
        </span>
        <span className={`iot-gwcard__status iot-tag ${gateway.status === '启用' ? 'iot-tag--green' : 'iot-tag--red'}`}>{gateway.status}</span>
      </div>
      <div className="iot-gwcard__devices">
        {list.map((d) => {
          const action = d.disabled ? '启用' : gateway.status === '禁用' ? '删除' : '禁用'
          return (
            <div className="iot-gwdev" key={d.code}>
              <Box size={12} className="iot-gwdev__icon" />
              <span className="iot-gwdev__name">{d.name}</span>
              <span className="iot-gwdev__status">
                <i className={`iot-gwdev__dot${d.status === '在线' && !d.disabled ? ' is-on' : d.disabled ? ' is-off' : ''}`} />
                {d.disabled ? '禁用' : d.status}
              </span>
              <a className="iot-gwdev__act" onClick={() => setConfirm(confirm === d.code ? null : d.code)}>{action}</a>
              {confirm === d.code && (
                <div className="iot-popconfirm">
                  <span>{action === '启用' ? '确认启用？' : action === '删除' ? '确认删除？' : '确认禁用设备？'}</span>
                  <button onClick={() => setConfirm(null)}>取 消</button>
                  <button className="is-primary" onClick={() => {
                    if (action === '删除') onRemoveDevice(d.code)
                    else onToggleDevice(d.code, !d.disabled)
                    setConfirm(null)
                  }}>确 定</button>
                </div>
              )}
            </div>
          )
        })}
      </div>
      {pages > 1 && (
        <div className="iot-gwcard__pager">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)}>‹</button>
          <span className="iot-gwcard__pages">
            {Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map((n) => (
              <button key={n} className={page === n ? 'is-active' : ''} onClick={() => setPage(n)}>{n}</button>
            ))}
            {pages > 5 && <span>•••</span>}
            {pages > 5 && <button className={page === pages ? 'is-active' : ''} onClick={() => setPage(pages)}>{pages}</button>}
          </span>
          <button disabled={page >= pages} onClick={() => setPage(page + 1)}>›</button>
          {pages > 5 && (
            <select value={size} onChange={(e) => { setSize(Number(e.target.value)); setPage(1) }}>
              {[6, 12, 24].map((n) => <option key={n} value={n}>{n} 条/页</option>)}
            </select>
          )}
        </div>
      )}
    </section>
  )
}

function GatewayDetail({ gateway, onBack }: { gateway: Gateway; onBack: () => void }) {
  const { toast, show } = useToast()
  const [tab, setTab] = useState('实例信息')
  const [editing, setEditing] = useState(false)
  const [info, setInfo] = useState({
    product: gateway.product || '安科瑞子表',
    deviceType: '网关子设备',
    access: '插件接入',
    network: '',
    gatewayService: gateway.name,
    bindGateway: gateway.code,
    created: '2024-09-12 11:57:57',
    lastOnline: '2026-04-30 09:32:21',
    park: '总部智慧园区-地下楼层-B1',
    coordinate: '',
    location: '地下楼层-B1',
    desc: '2#高压离心空压机'
  })
  const [mqttOpen, setMqttOpen] = useState(false)
  const [tagOpen, setTagOpen] = useState(false)
  const [productOpen, setProductOpen] = useState(false)
  const [execOpen, setExecOpen] = useState(false)
  const [tag, setTag] = useState('')
  const [diagnosing, setDiagnosing] = useState(false)

  /* 物模型 */
  const [modelTab, setModelTab] = useState('属性定义')
  const [props, setProps] = useState<PropRow[]>([])
  const [funcs, setFuncs] = useState<FuncRow[]>([])
  const [events, setEvents] = useState<EventRow[]>([])
  const [tags, setTags] = useState<TagRow[]>([])
  const [jsonOpen, setJsonOpen] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const [drawer, setDrawer] = useState<null | { kind: 'prop' | 'func' | 'event' | 'tag'; title: string; idx?: number }>(null)
  const [propForm, setPropForm] = useState({ id: '', name: '', type: 'string', readonly: '否', desc: '' })
  const [funcForm, setFuncForm] = useState({ id: '', name: '', async: '是', desc: '', inputs: [] as string[], outputs: [] as string[] })
  const [eventForm, setEventForm] = useState({ id: '', name: '', level: '普通', type: 'string', desc: '' })
  const [tagForm, setTagForm] = useState({ id: '', name: '', type: 'string', desc: '' })

  /* 日志管理 */
  const [logType, setLogType] = useState('属性上报')
  const [logQuery, setLogQuery] = useState({ type: '属性上报', start: '', end: '' })
  const [logStart, setLogStart] = useState('')
  const [logEnd, setLogEnd] = useState('')
  const [logPage, setLogPage] = useState(1)
  const [logSize, setLogSize] = useState(10)
  const [logJump, setLogJump] = useState('')
  const [logItem, setLogItem] = useState<null | { type: string; time: string; content: string }>(null)

  const status = gateway.status === '禁用' ? '离线' : gateway.devices.some((d) => d.status === '在线') ? '在线' : '离线'

  const openDrawer = (kind: 'prop' | 'func' | 'event' | 'tag', idx?: number) => {
    if (kind === 'prop') setPropForm(idx !== undefined ? { ...props[idx] } : { id: '', name: '', type: 'string', readonly: '否', desc: '' })
    if (kind === 'func') {
      const r = idx !== undefined ? funcs[idx] : { id: '', name: '', async: '是', desc: '', inputs: [], outputs: [] }
      setFuncForm({ ...r, inputs: [...r.inputs], outputs: [...r.outputs] })
    }
    if (kind === 'event') setEventForm(idx !== undefined ? { ...events[idx] } : { id: '', name: '', level: '普通', type: 'string', desc: '' })
    if (kind === 'tag') setTagForm(idx !== undefined ? { ...tags[idx] } : { id: '', name: '', type: 'string', desc: '' })
    setDrawer({ kind, title: `${idx !== undefined ? '编辑' : '添加'}${kind === 'prop' ? '属性' : kind === 'func' ? '功能定义' : kind === 'event' ? '事件定义' : '标签定义'}`, idx })
  }

  const saveDrawer = () => {
    if (!drawer) return
    if (drawer.kind === 'prop') {
      if (!propForm.id.trim() || !propForm.name.trim()) { show('属性标识和名称为必填项'); return }
      const next = props.slice()
      if (drawer.idx !== undefined) next[drawer.idx] = propForm
      else next.push(propForm)
      setProps(next)
    } else if (drawer.kind === 'func') {
      if (!funcForm.id.trim() || !funcForm.name.trim()) { show('功能标识和名称为必填项'); return }
      const next = funcs.slice()
      if (drawer.idx !== undefined) next[drawer.idx] = funcForm
      else next.push(funcForm)
      setFuncs(next)
    } else if (drawer.kind === 'event') {
      if (!eventForm.id.trim() || !eventForm.name.trim()) { show('事件标识和名称为必填项'); return }
      const next = events.slice()
      if (drawer.idx !== undefined) next[drawer.idx] = eventForm
      else next.push(eventForm)
      setEvents(next)
    } else {
      if (!tagForm.id.trim() || !tagForm.name.trim()) { show('标签标识和名称为必填项'); return }
      const next = tags.slice()
      if (drawer.idx !== undefined) next[drawer.idx] = tagForm
      else next.push(tagForm)
      setTags(next)
    }
    setDrawer(null)
    show('保存成功')
  }

  const modelRows = modelTab === '属性定义' ? props : modelTab === '功能定义' ? funcs : modelTab === '事件定义' ? events : tags

  const logTotal = LOG_TOTALS[logQuery.type] ?? 0
  const logPages = Math.max(1, Math.ceil(logTotal / logSize))
  const logRows = Array.from({ length: Math.max(0, Math.min(logSize, logTotal - (logPage - 1) * logSize)) }, (_, i) => {
    const gi = (logPage - 1) * logSize + i
    return { type: logQuery.type, time: gwLogTime(gi), content: '' }
  })
  const logPageBtns: (number | '...')[] = (() => {
    const arr: (number | '...')[] = []
    if (logPages <= 7) {
      for (let i = 1; i <= logPages; i++) arr.push(i)
    } else {
      const start = Math.max(1, Math.min(logPage - 2, logPages - 4))
      if (start > 1) arr.push(1, '...')
      for (let i = start; i < start + 5 && i <= logPages; i++) arr.push(i)
      if (start + 4 < logPages) arr.push('...', logPages)
    }
    return arr
  })()
  const goLogPage = (n: number) => {
    setLogPage(Math.min(Math.max(1, n), logPages))
    setLogJump('')
  }

  return (
    <div className="iot-page">
      <div className="iot-card iot-pd">
        <div className="iot-pd__head">
          <button className="iot-iconbtn" onClick={onBack}><ArrowLeft size={16} /></button>
          <div className="iot-pd__icon"><span className="iot-dotlogo"><i /><i /><i /><i /></span></div>
          <div className="iot-pd__title">
            <div>
              <b>{gateway.name}</b>
              <span className={`iot-tag ${status === '在线' ? 'iot-tag--green' : 'iot-tag--orange'}`}>{status}</span>
            </div>
            <span className="iot-gd__meta">
              CODE: {gateway.code}
              <a className="iot-gd__copy" title="复制CODE" onClick={() => { navigator.clipboard?.writeText(gateway.code); show('复制成功') }}><Copy size={12} /></a>
              <i className="iot-gd__dot" />
              产品：{info.product}
              <a onClick={() => setProductOpen(true)}><Eye size={13} /></a>
            </span>
          </div>
          <button className="iot-iconbtn" onClick={() => show('刷新成功')}><RefreshCw size={16} /></button>
        </div>

        <div className="iot-pd__tabs">
          {['实例信息', '运行状态', '物模型', '设备功能', '日志管理', '设备诊断'].map((t) => (
            <button key={t} className={tab === t ? 'is-active' : ''} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>

        {tab === '实例信息' && (
          <div className="iot-pd__panel">
            <h4 className="iot-subtitle">设备信息</h4>
            <div className="iot-gd__grid">
              {[
                ['产品名称', info.product], ['设备类型', info.deviceType], ['接入方式', info.access], ['网络组件', info.network],
                ['网关服务', info.gatewayService], ['绑定网关', info.bindGateway], ['创建时间', info.created], ['最后上线时间', info.lastOnline],
                ['所属园区', info.park], ['坐标', info.coordinate], ['设备位置', info.location]
              ].map(([k, v]) => (
                <div className="iot-gd__field" key={k}>
                  <span>{k}</span>
                  {editing && (k === '设备类型' || k === '所属园区' || k === '设备位置' || k === '绑定网关') ? (
                    <IotInput value={v} onChange={(e) => setInfo({ ...info, [k === '设备类型' ? 'deviceType' : k === '所属园区' ? 'park' : k === '设备位置' ? 'location' : 'bindGateway']: e.target.value })} />
                  ) : (
                    <IotInput disabled value={v} />
                  )}
                </div>
              ))}
              <div className="iot-gd__field iot-gd__field--wide">
                <span>说明</span>
                {editing ? <IotInput value={info.desc} onChange={(e) => setInfo({ ...info, desc: e.target.value })} /> : <IotInput disabled value={info.desc} />}
              </div>
            </div>
            <div className="iot-form__btns">
              {editing ? (
                <>
                  <button className="iot-btn iot-btn--primary" onClick={() => { setEditing(false); show('保存成功') }}>保 存</button>
                  <button className="iot-btn" onClick={() => setEditing(false)}>取 消</button>
                </>
              ) : (
                <button className="iot-btn iot-btn--primary" onClick={() => setEditing(true)}>编 辑</button>
              )}
            </div>

            <div className="iot-gd__sectionhead"><h4 className="iot-subtitle">配置</h4><a onClick={() => setMqttOpen(true)}>编辑</a></div>
            <p className="iot-gd__configtitle">MQTT认证配置</p>
            <div className="iot-gd__configrow">
              <IotInput disabled value="username" />
              <IotInput disabled value="password" />
            </div>

            <div className="iot-gd__sectionhead"><h4 className="iot-subtitle">标签</h4><a onClick={() => setTagOpen(true)}>编辑</a></div>
            <div className="iot-gd__tags">{tag ? <span className="iot-tag iot-tag--gray">{tag}</span> : <span className="iot-muted">暂无标签</span>}</div>
          </div>
        )}

        {tab === '运行状态' && (
          <div className="iot-pd__panel">
            <div className="iot-toolbar">
              <div className="iot-toolbar__left">
                <span className="iot-muted">设备运行状态实时数据</span>
              </div>
              <div className="iot-toolbar__right">
                <button className="iot-btn" onClick={() => show('刷新成功')}><RefreshCw size={13} /> 刷新</button>
              </div>
            </div>
            <table className="iot-table">
              <thead><tr><th>属性</th><th>值</th><th>更新时间</th></tr></thead>
              <tbody>
                <tr><td>设备状态</td><td><StatusTag value={status} /></td><td>2026-04-30 09:32:21</td></tr>
                <tr><td>信号强度</td><td>-</td><td>2026-04-30 09:32:21</td></tr>
                <tr><td>最后上线时间</td><td>2026-04-30 09:32:21</td><td>2026-04-30 09:32:21</td></tr>
                <tr><td>网关服务</td><td>{info.gatewayService}</td><td>2026-04-30 09:32:21</td></tr>
              </tbody>
            </table>
          </div>
        )}

        {tab === '物模型' && (
          <div className="iot-pd__panel">
            <div className="iot-pd__modelwrap">
              <div className="iot-pd__modelbar">
                <div className="iot-pd__subtabs">
                  {['属性定义', '功能定义', '事件定义', '标签定义'].map((t) => (
                    <button key={t} className={modelTab === t ? 'is-active' : ''} onClick={() => setModelTab(t)}>{t}</button>
                  ))}
                </div>
                <div className="iot-pd__modeltools">
                  <button className="iot-btn" onClick={() => setImportOpen(true)}>快速导入</button>
                  <button className="iot-btn" onClick={() => setJsonOpen(true)}>查看物模型</button>
                </div>
              </div>

              <div className="iot-pd__modelhead">
                <b>{modelTab}</b>
                <button className="iot-btn iot-btn--primary" onClick={() => openDrawer(modelTab === '属性定义' ? 'prop' : modelTab === '功能定义' ? 'func' : modelTab === '事件定义' ? 'event' : 'tag')}><Plus size={13} /> 新增</button>
              </div>

              <table className="iot-table">
                <thead>
                  {modelTab === '属性定义' ? (
                    <tr><th>属性标识</th><th>属性名称</th><th>数据类型</th><th>是否只读</th><th>说明</th><th style={{ width: 130 }}>操作</th></tr>
                  ) : modelTab === '功能定义' ? (
                    <tr><th>功能标识</th><th>功能名称</th><th>是否异步</th><th>说明</th><th style={{ width: 130 }}>操作</th></tr>
                  ) : modelTab === '事件定义' ? (
                    <tr><th>事件标识</th><th>事件名称</th><th>事件级别</th><th>数据类型</th><th>说明</th><th style={{ width: 130 }}>操作</th></tr>
                  ) : (
                    <tr><th>标签标识</th><th>标签名称</th><th>数据类型</th><th>说明</th><th style={{ width: 130 }}>操作</th></tr>
                  )}
                </thead>
                <tbody>
                  {modelRows.length === 0 ? (
                    <tr><td colSpan={6}><div className="iot-empty">暂无数据</div></td></tr>
                  ) : modelTab === '属性定义' ? props.map((r, i) => (
                    <tr key={r.id + i}><td>{r.id}</td><td>{r.name}</td><td>{r.type}</td><td>{r.readonly}</td><td>{r.desc}</td>
                      <td className="iot-ops"><a onClick={() => openDrawer('prop', i)}>编辑</a><a onClick={() => { setProps(props.filter((_, k) => k !== i)); show('删除成功') }}>删除</a></td></tr>
                  )) : modelTab === '功能定义' ? funcs.map((r, i) => (
                    <tr key={r.id + i}><td>{r.id}</td><td>{r.name}</td><td>{r.async}</td><td>{r.desc}</td>
                      <td className="iot-ops"><a onClick={() => openDrawer('func', i)}>编辑</a><a onClick={() => { setFuncs(funcs.filter((_, k) => k !== i)); show('删除成功') }}>删除</a></td></tr>
                  )) : modelTab === '事件定义' ? events.map((r, i) => (
                    <tr key={r.id + i}><td>{r.id}</td><td>{r.name}</td><td>{r.level}</td><td>{r.type}</td><td>{r.desc}</td>
                      <td className="iot-ops"><a onClick={() => openDrawer('event', i)}>编辑</a><a onClick={() => { setEvents(events.filter((_, k) => k !== i)); show('删除成功') }}>删除</a></td></tr>
                  )) : tags.map((r, i) => (
                    <tr key={r.id + i}><td>{r.id}</td><td>{r.name}</td><td>{r.type}</td><td>{r.desc}</td>
                      <td className="iot-ops"><a onClick={() => openDrawer('tag', i)}>编辑</a><a onClick={() => { setTags(tags.filter((_, k) => k !== i)); show('删除成功') }}>删除</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === '设备功能' && (
          <div className="iot-pd__panel">
            <table className="iot-table">
              <thead><tr><th>功能标识</th><th>功能名称</th><th>是否异步</th><th>说明</th><th style={{ width: 90 }}>操作</th></tr></thead>
              <tbody>
                <tr><td>reboot</td><td>设备重启</td><td>是</td><td>远程重启网关设备</td><td className="iot-ops"><a onClick={() => setExecOpen(true)}>执行</a></td></tr>
              </tbody>
            </table>
          </div>
        )}

        {tab === '日志管理' && (
          <div className="iot-pd__panel">
            <div className="iot-logbar">
              <span className="iot-logbar__label">日志类型：</span>
              <IotSelect className="iot-input iot-input--sm iot-logbar__select" options={['属性上报', '功能调用', '事件上报', '上下线']} value={logType} onChange={(e) => setLogType(e.target.value)} />
              <span className="iot-logbar__label iot-logbar__datelabel">日期：</span>
              <div className="iot-logbar__range">
                <IotInput className="iot-input iot-input--sm iot-logbar__date" placeholder="开始时间" value={logStart} onChange={(e) => setLogStart(e.target.value)} />
                <span className="iot-logbar__tilde">-</span>
                <IotInput className="iot-input iot-input--sm iot-logbar__date" placeholder="结束时间" value={logEnd} onChange={(e) => setLogEnd(e.target.value)} />
              </div>
              <div className="iot-logbar__btns">
                <button className="iot-btn iot-btn--primary" onClick={() => { setLogQuery({ type: logType, start: logStart, end: logEnd }); setLogPage(1); setLogJump(''); show('查询完成') }}>查 询</button>
                <button className="iot-btn" onClick={() => { setLogType('属性上报'); setLogStart(''); setLogEnd(''); setLogQuery({ type: '属性上报', start: '', end: '' }); setLogPage(1); setLogJump(''); show('已重置') }}>重 置</button>
              </div>
            </div>
            <table className="iot-table iot-logtable">
              <thead><tr><th style={{ width: 200 }}>类型</th><th style={{ width: 220 }}>时间</th><th>内容</th><th style={{ width: 100 }}>操作</th></tr></thead>
              <tbody>
                {logRows.length === 0 ? (
                  <tr><td colSpan={4}><div className="iot-empty">暂无数据</div></td></tr>
                ) : logRows.map((r, i) => (
                  <tr key={i}>
                    <td>{r.type}</td>
                    <td>{r.time}</td>
                    <td className="iot-logtable__content">{r.content}</td>
                    <td className="iot-ops"><a onClick={() => setLogItem({ type: r.type, time: r.time, content: JSON.stringify({ gatewayCode: gateway.code, gatewayName: gateway.name, type: r.type, time: r.time, data: { voltage_a: 220.5, current_a: 1.28 } }, null, 2) })}>查看</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="iot-gwpager iot-logpager">
              <span>共 {logTotal} 条记录</span>
              <span>第 {logPage}/{logPages}页</span>
              <button disabled={logPage <= 1} onClick={() => goLogPage(logPage - 1)}>‹</button>
              {logPageBtns.map((n, i) => n === '...' ? (
                <span key={'d' + i} className="iot-logpager__dots">...</span>
              ) : (
                <button key={n} className={logPage === n ? 'is-active' : ''} onClick={() => goLogPage(n)}>{n}</button>
              ))}
              <button disabled={logPage >= logPages} onClick={() => goLogPage(logPage + 1)}>›</button>
              <select value={logSize} onChange={(e) => { setLogSize(Number(e.target.value)); setLogPage(1) }}>
                {[10, 20, 50, 100].map((n) => <option key={n} value={n}>{n} 条/页</option>)}
              </select>
              <span>跳至</span>
              <input className="iot-gwpager__jump" value={logJump} onChange={(e) => setLogJump(e.target.value.replace(/\D/g, ''))} onKeyDown={(e) => { if (e.key === 'Enter' && logJump) goLogPage(Number(logJump)) }} />
              <span>页</span>
            </div>
          </div>
        )}

        {tab === '设备诊断' && (
          <div className="iot-pd__panel">
            <div className="iot-inline">
              <button className="iot-btn iot-btn--primary" onClick={() => { setDiagnosing(true); show('诊断中...') }}>开始诊断</button>
            </div>
            <div className="iot-gd__diag">{diagnosing ? '网络连通性：正常\n平台接入：正常\n设备心跳：异常\n建议检查设备网络与网关配置。' : '点击“开始诊断”检测设备状态'}</div>
          </div>
        )}
      </div>

      <IotModal open={mqttOpen} title="MQTT认证配置" width={480} onClose={() => setMqttOpen(false)}
        footer={<>
          <button className="iot-btn" onClick={() => setMqttOpen(false)}>关闭</button>
          <button className="iot-btn iot-btn--primary" onClick={() => { setMqttOpen(false); show('保存成功') }}>保存</button>
        </>}
      >
        <div className="iot-form-grid iot-form-grid--single">
          <IotField label="MQTT用户名"><IotInput placeholder="请输入MQTT用户名" /></IotField>
          <IotField label="MQTT密码"><IotInput type="password" placeholder="请输入MQTT密码" /></IotField>
        </div>
      </IotModal>

      <IotModal open={tagOpen} title="编辑标签" width={420} onClose={() => setTagOpen(false)}
        footer={<>
          <button className="iot-btn" onClick={() => setTagOpen(false)}>取消</button>
          <button className="iot-btn iot-btn--primary" onClick={() => { setTagOpen(false); show('保存成功') }}>确定</button>
        </>}
      >
        <IotField label="标签" wide><IotInput value={tag} onChange={(e) => setTag(e.target.value)} placeholder="请输入标签" /></IotField>
      </IotModal>

      <IotModal open={productOpen} title="产品信息" width={560} onClose={() => setProductOpen(false)}
        footer={<button className="iot-btn iot-btn--primary" onClick={() => setProductOpen(false)}>关闭</button>}
      >
        <div className="iot-form-grid iot-form-grid--single">
          <IotField label="产品名称"><IotInput disabled value={info.product} /></IotField>
          <IotField label="产品分类"><IotInput disabled value="安防设备" /></IotField>
          <IotField label="设备类型"><IotInput disabled value={info.deviceType} /></IotField>
          <IotField label="网关接入类型"><IotInput disabled value="MQTT 服务端" /></IotField>
        </div>
      </IotModal>

      <IotModal open={execOpen} title="执行功能" width={460} onClose={() => setExecOpen(false)}
        footer={<>
          <button className="iot-btn" onClick={() => setExecOpen(false)}>取消</button>
          <button className="iot-btn iot-btn--primary" onClick={() => { setExecOpen(false); show('执行成功，请稍后查看设备状态') }}>执行</button>
        </>}
      >
        <p className="iot-confirm-text">功能：设备重启（是否异步：是）</p>
      </IotModal>

      <IotModal open={jsonOpen} title="查看物模型" width={720} onClose={() => setJsonOpen(false)}
        footer={<button className="iot-btn iot-btn--primary" onClick={() => setJsonOpen(false)}>关闭</button>}
      >
        <pre className="iot-code">{JSON.stringify({ properties: props, functions: funcs, events: events, tags: tags }, null, 2)}</pre>
      </IotModal>

      <IotModal open={importOpen} title="快速导入" width={560} onClose={() => setImportOpen(false)}
        footer={<>
          <button className="iot-btn" onClick={() => setImportOpen(false)}>关闭</button>
          <button className="iot-btn iot-btn--primary" onClick={() => { setImportOpen(false); show('保存成功') }}>保存</button>
        </>}
      >
        <div className="iot-uploadbox"><p>将文件拖到此处，或点击上传</p><span>支持 JSON 格式物模型文件</span></div>
      </IotModal>

      <IotModal open={!!logItem} title="日志详情" width={620} onClose={() => setLogItem(null)}
        footer={<button className="iot-btn iot-btn--primary" onClick={() => setLogItem(null)}>关闭</button>}
      >
        <div className="iot-form-grid iot-form-grid--single">
          <IotField label="日志类型"><IotInput disabled value={logItem?.type || ''} /></IotField>
          <IotField label="时间"><IotInput disabled value={logItem?.time || ''} /></IotField>
          <IotField label="内容"><IotTextarea rows={9} disabled value={logItem?.content || ''} /></IotField>
        </div>
      </IotModal>

      <IotDrawer open={!!drawer} title={drawer?.title || ''} width={720} onClose={() => setDrawer(null)}
        footer={<button className="iot-btn iot-btn--primary" onClick={saveDrawer}>保 存</button>}
      >
        {drawer?.kind === 'prop' && (
          <div className="iot-form-grid iot-form-grid--single">
            <IotField label="属性标识" required><IotInput value={propForm.id} onChange={(e) => setPropForm({ ...propForm, id: e.target.value })} placeholder="请输入属性标识" /></IotField>
            <IotField label="属性名称" required><IotInput value={propForm.name} onChange={(e) => setPropForm({ ...propForm, name: e.target.value })} placeholder="请输入属性名称" /></IotField>
            <IotField label="数据类型"><IotSelect options={['string', 'int', 'float', 'double', 'bool', 'enum']} value={propForm.type} onChange={(e) => setPropForm({ ...propForm, type: e.target.value })} /></IotField>
            <IotField label="是否只读">
              <div className="iot-radio-row">
                {['是', '否'].map((v) => (
                  <label key={v}><input type="radio" checked={propForm.readonly === v} onChange={() => setPropForm({ ...propForm, readonly: v })} />{v}</label>
                ))}
              </div>
            </IotField>
            <IotField label="说明"><IotTextarea rows={4} value={propForm.desc} onChange={(e) => setPropForm({ ...propForm, desc: e.target.value })} /></IotField>
          </div>
        )}
        {drawer?.kind === 'func' && (
          <div className="iot-form-grid iot-form-grid--single">
            <IotField label="功能标识" required><IotInput value={funcForm.id} onChange={(e) => setFuncForm({ ...funcForm, id: e.target.value })} placeholder="请输入功能标识" /></IotField>
            <IotField label="功能名称" required><IotInput value={funcForm.name} onChange={(e) => setFuncForm({ ...funcForm, name: e.target.value })} placeholder="请输入功能名称" /></IotField>
            <IotField label="是否异步">
              <div className="iot-radio-row">
                {['是', '否'].map((v) => (
                  <label key={v}><input type="radio" checked={funcForm.async === v} onChange={() => setFuncForm({ ...funcForm, async: v })} />{v}</label>
                ))}
              </div>
            </IotField>
            <IotField label="输入参数">
              <div className="iot-params">
                {funcForm.inputs.map((p, i) => (
                  <div className="iot-params__row" key={i}><IotInput value={p} onChange={(e) => { const n = funcForm.inputs.slice(); n[i] = e.target.value; setFuncForm({ ...funcForm, inputs: n }) }} /><button className="iot-linkbtn" onClick={() => setFuncForm({ ...funcForm, inputs: funcForm.inputs.filter((_, k) => k !== i) })}>删除</button></div>
                ))}
                <button className="iot-btn" onClick={() => setFuncForm({ ...funcForm, inputs: [...funcForm.inputs, ''] })}><Plus size={12} /> 添加参数</button>
              </div>
            </IotField>
            <IotField label="输出参数">
              <div className="iot-params">
                {funcForm.outputs.map((p, i) => (
                  <div className="iot-params__row" key={i}><IotInput value={p} onChange={(e) => { const n = funcForm.outputs.slice(); n[i] = e.target.value; setFuncForm({ ...funcForm, outputs: n }) }} /><button className="iot-linkbtn" onClick={() => setFuncForm({ ...funcForm, outputs: funcForm.outputs.filter((_, k) => k !== i) })}>删除</button></div>
                ))}
                <button className="iot-btn" onClick={() => setFuncForm({ ...funcForm, outputs: [...funcForm.outputs, ''] })}><Plus size={12} /> 添加参数</button>
              </div>
            </IotField>
            <IotField label="说明"><IotTextarea rows={3} value={funcForm.desc} onChange={(e) => setFuncForm({ ...funcForm, desc: e.target.value })} /></IotField>
          </div>
        )}
        {drawer?.kind === 'event' && (
          <div className="iot-form-grid iot-form-grid--single">
            <IotField label="事件标识" required><IotInput value={eventForm.id} onChange={(e) => setEventForm({ ...eventForm, id: e.target.value })} placeholder="请输入事件标识" /></IotField>
            <IotField label="事件名称" required><IotInput value={eventForm.name} onChange={(e) => setEventForm({ ...eventForm, name: e.target.value })} placeholder="请输入事件名称" /></IotField>
            <IotField label="事件级别">
              <div className="iot-radio-row">
                {['普通', '警告', '紧急'].map((v) => (
                  <label key={v}><input type="radio" checked={eventForm.level === v} onChange={() => setEventForm({ ...eventForm, level: v })} />{v}</label>
                ))}
              </div>
            </IotField>
            <IotField label="数据类型"><IotSelect options={['string', 'int', 'float', 'double', 'bool']} value={eventForm.type} onChange={(e) => setEventForm({ ...eventForm, type: e.target.value })} /></IotField>
            <IotField label="说明"><IotTextarea rows={4} value={eventForm.desc} onChange={(e) => setEventForm({ ...eventForm, desc: e.target.value })} /></IotField>
          </div>
        )}
        {drawer?.kind === 'tag' && (
          <div className="iot-form-grid iot-form-grid--single">
            <IotField label="标签标识" required><IotInput value={tagForm.id} onChange={(e) => setTagForm({ ...tagForm, id: e.target.value })} placeholder="请输入标签标识" /></IotField>
            <IotField label="标签名称" required><IotInput value={tagForm.name} onChange={(e) => setTagForm({ ...tagForm, name: e.target.value })} placeholder="请输入标签名称" /></IotField>
            <IotField label="数据类型"><IotSelect options={['string', 'int', 'float', 'bool']} value={tagForm.type} onChange={(e) => setTagForm({ ...tagForm, type: e.target.value })} /></IotField>
            <IotField label="说明"><IotTextarea rows={4} value={tagForm.desc} onChange={(e) => setTagForm({ ...tagForm, desc: e.target.value })} /></IotField>
          </div>
        )}
      </IotDrawer>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 地理位置 */
function DeviceLocation() {
  const { toast, show } = useToast()
  const [rows, setRows] = useState<Row[]>(groupDevices.map((d) => ({ ...d })))
  const [modal, setModal] = useState<null | { kind: 'map' | 'detail' | 'confirm'; title: string; idx?: number }>(null)
  const [layers, setLayers] = useState<string[]>(['区域面(bg)', '线/道路(road)', '标注(point)'])

  return (
    <div className="iot-page">
      <div className="iot-maplayout">
        <section className="iot-map">
          <img src={new URL('../../assets/map-campus-clean.jpg', import.meta.url).href} alt="园区地图" />
          <div className="iot-map__toolbar">
            <button className="iot-btn" onClick={() => setModal({ kind: 'map', title: '地图显示要素' })}>地图要素</button>
          </div>
          <div className="iot-map__panel">
            <b>信息面板</b>
            <p>园区道路 12 条　建筑物 8 栋</p>
            <p>已定位设备 3 个</p>
          </div>
        </section>
        <section className="iot-card iot-map__list">
          <div className="iot-card__head"><b>设备列表</b></div>
          <div className="iot-toolbar iot-toolbar--stack">
            <div className="iot-toolbar__left">
              <select className="iot-input iot-input--sm"><option>产品名称</option></select>
              <input className="iot-input iot-input--sm" placeholder="设备名称" />
              <input className="iot-input iot-input--sm" placeholder="设备code" />
              <button className="iot-btn iot-btn--primary" onClick={() => show('查询完成')}>查询</button>
              <button className="iot-btn" onClick={() => show('已重置')}>重置</button>
            </div>
          </div>
          <table className="iot-table">
            <thead><tr><th>设备CODE</th><th>名称</th><th>操作</th></tr></thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r['设备CODE']}>
                  <td>{r['设备CODE']}</td>
                  <td>{r['名称']}</td>
                  <td className="iot-ops">
                    <a onClick={() => setModal({ kind: 'detail', title: '设备信息', idx: i })}>详情</a>
                    <a onClick={() => setModal({ kind: 'confirm', title: r['状态'] === '在线' ? '确认禁用？' : '确认启用？', idx: i })}>{r['状态'] === '在线' ? '禁用' : '启用'}</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <IotModal open={!!modal} title={modal?.title || ''} width={modal?.kind === 'map' ? 420 : 520} onClose={() => setModal(null)}
        footer={
          <>
            <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
            <button className="iot-btn iot-btn--primary" onClick={() => {
              if (modal?.kind === 'confirm' && modal.idx !== undefined) {
                const next = rows.slice()
                next[modal.idx] = { ...next[modal.idx], 状态: next[modal.idx]['状态'] === '在线' ? '禁用' : '在线' }
                setRows(next)
                show('操作成功')
              } else if (modal?.kind === 'map') show('地图要素已更新')
              else show('操作成功')
              setModal(null)
            }}>确定</button>
          </>
        }
      >
        {modal?.kind === 'map' && (
          <div className="iot-check-list">
            {['区域面(bg)', '线/道路(road)', '标注(point)', '建筑物(building)'].map((l) => (
              <label key={l}>
                <input type="checkbox" checked={layers.includes(l)} onChange={() => setLayers(layers.includes(l) ? layers.filter((k) => k !== l) : [...layers, l])} />
                {l}
              </label>
            ))}
          </div>
        )}
        {modal?.kind === 'confirm' && <p className="iot-confirm-text">{modal.title}</p>}
        {modal?.kind === 'detail' && modal.idx !== undefined && <DetailGrid row={rows[modal.idx]} />}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 产品分类（树形列表） */
type CatNode = { code: string; name: string; count: string; desc: string; children?: CatNode[] }

const catTree: CatNode[] = [
  {
    code: 'security',
    name: '安防设备',
    count: '126',
    desc: '',
    children: [
      { code: 'face_hw', name: '汉王-人脸识别设备', count: '3', desc: '' },
      { code: 'face_ss', name: '盛视-人脸识别设备', count: '2', desc: '' },
      { code: 'face_hwd', name: '海威达-人脸识别设备', count: '2', desc: '' }
    ]
  },
  {
    code: 'power',
    name: '动环设备',
    count: '18',
    desc: '',
    children: [{ code: 'test2026', name: '1测试20261126', count: '0', desc: '' }]
  },
  { code: 'energy', name: '能耗设备', count: '16', desc: '' },
  { code: 'video', name: '视频设备', count: '13343', desc: '' }
]

function CategoryPage() {
  const { toast, show } = useToast()
  const [tree, setTree] = useState<CatNode[]>(catTree)
  const [expanded, setExpanded] = useState<string[]>(['security', 'power'])
  const [keyword, setKeyword] = useState('')
  const [modal, setModal] = useState<null | { kind: 'form' | 'confirm' | 'view'; title: string; parent?: string; code?: string; row?: CatNode }>(null)
  const [form, setForm] = useState({ name: '', code: '', desc: '' })

  const findNode = (nodes: CatNode[], code: string): CatNode | null => {
    for (const n of nodes) {
      if (n.code === code) return n
      if (n.children) {
        const f = findNode(n.children, code)
        if (f) return f
      }
    }
    return null
  }

  const updateNode = (nodes: CatNode[], code: string, fn: (n: CatNode) => CatNode): CatNode[] =>
    nodes.map((n) => {
      if (n.code === code) return fn(n)
      if (n.children) return { ...n, children: updateNode(n.children, code, fn) }
      return n
    })

  const removeNode = (nodes: CatNode[], code: string): CatNode[] =>
    nodes.filter((n) => n.code !== code).map((n) => (n.children ? { ...n, children: removeNode(n.children, code) } : n))

  const addChild = (nodes: CatNode[], parent: string, node: CatNode): CatNode[] =>
    nodes.map((n) => (n.code === parent ? { ...n, children: [...(n.children || []), node] } : n.children ? { ...n, children: addChild(n.children, parent, node) } : n))

  const openForm = (parent?: string, row?: CatNode) => {
    setForm({ name: row ? row.name : '', code: row ? row.code : '', desc: row ? row.desc : '' })
    setModal({ kind: 'form', title: row ? '编辑产品分类' : parent ? '新增子分类' : '新增产品分类', parent, code: row?.code, row })
  }

  const save = () => {
    if (!form.name.trim() || !form.code.trim()) { show('请填写分类名称和分类标识'); return }
    if (modal?.code && modal.kind === 'form' && modal.row) {
      setTree(updateNode(tree, modal.code, (n) => ({ ...n, name: form.name, code: form.code, desc: form.desc })))
    } else {
      const node = { code: form.code, name: form.name, count: '0', desc: form.desc }
      if (modal?.parent) setTree(addChild(tree, modal.parent, node))
      else setTree([...tree, node])
    }
    setModal(null)
    show('保存成功')
  }

  const match = (n: CatNode): boolean => !keyword || n.name.includes(keyword) || n.code.includes(keyword) || (n.children || []).some(match)
  const flat: { node: CatNode; depth: number }[] = []
  const walk = (nodes: CatNode[], depth: number) => {
    nodes.filter(match).forEach((n) => {
      flat.push({ node: n, depth })
      if (n.children && expanded.includes(n.code)) walk(n.children, depth + 1)
    })
  }
  walk(tree, 0)

  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <IotInput className="iot-input iot-input--sm" placeholder="请输入名称" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
            <button className="iot-iconbtn"><Search size={15} /></button>
          </div>
          <div className="iot-toolbar__right">
            <button className="iot-btn iot-btn--primary" onClick={() => openForm()}><Plus size={13} /> 新增</button>
          </div>
        </div>
      </div>
      <div className="iot-card">
        <table className="iot-table iot-table--tree">
          <thead><tr><th>标识</th><th>名称</th><th>产品数量</th><th>说明</th><th style={{ width: 220 }}>操作</th></tr></thead>
          <tbody>
            {flat.length === 0 ? (
              <tr><td colSpan={5}><div className="iot-empty">暂无数据</div></td></tr>
            ) : flat.map(({ node, depth }) => (
              <tr key={node.code}>
                <td>{node.code}</td>
                <td>
                  <span className="iot-treecell" style={{ paddingLeft: depth * 22 }}>
                    {node.children && node.children.length > 0 ? (
                      <button className="iot-expand" onClick={() => setExpanded(expanded.includes(node.code) ? expanded.filter((k) => k !== node.code) : [...expanded, node.code])}>
                        {expanded.includes(node.code) ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                      </button>
                    ) : (
                      <i className="iot-expand iot-expand--placeholder" />
                    )}
                    {node.name}
                  </span>
                </td>
                <td>{node.count}</td>
                <td>{node.desc}</td>
                <td className="iot-ops">
                  <a onClick={() => openForm(undefined, node)}>编辑</a>
                  <a onClick={() => openForm(node.code)}>添加子分类</a>
                  <a onClick={() => setModal({ kind: 'confirm', title: '确认删除？', code: node.code })}>删除</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="iot-pager">
          <span>共 {flat.length} 条记录 第 1/1页</span>
          <button disabled>‹</button><button className="is-active">1</button><button disabled>›</button>
          <select><option>10 条/页</option></select>
        </div>
      </div>

      <IotModal open={!!modal} title={modal?.title || ''} width={480} onClose={() => setModal(null)}
        footer={modal?.kind === 'confirm' ? (
          <>
            <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
            <button className="iot-btn iot-btn--primary" onClick={() => {
              if (modal.code) setTree(removeNode(tree, modal.code))
              setModal(null)
              show('删除成功')
            }}>确定</button>
          </>
        ) : (
          <>
            <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
            <button className="iot-btn iot-btn--primary" onClick={save}>提交</button>
          </>
        )}
      >
        {modal?.kind === 'confirm' && <p className="iot-confirm-text">确认删除？</p>}
        {modal?.kind === 'form' && (
          <div className="iot-form-grid iot-form-grid--single">
            {modal.parent && <p className="iot-hint">上级分类：{findNode(tree, modal.parent)?.name}</p>}
            <IotField label="分类名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="请输入分类名称" /></IotField>
            <IotField label="分类标识" required><IotInput value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="请输入分类标识" /></IotField>
            <IotField label="描述"><IotTextarea rows={3} value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} placeholder="请输入描述" /></IotField>
          </div>
        )}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 产品管理 */
type Product = {
  id: string
  name: string
  category: string
  org: string
  gatewayType: string
  deviceType: string
  gatewayService: string
  downService: string
  desc: string
  status: '已启用' | '未启用'
  online: string
  total: string
  industrial?: boolean
}

const productSeed: Product[] = [
  { id: '2125847922267504641', name: '测试1126-门禁1', category: '测试20261126-01', org: '测试数据小组', gatewayType: 'HTTP 服务端', deviceType: '网关子设备', gatewayService: '大华-人脸识别-石龙仔网关', downService: '测试httpserver', desc: 'sasddasd', status: '已启用', online: '0', total: '3' },
  { id: '2119731837225082881', name: '通动环', category: '动环设备', org: '信息中心', gatewayType: 'MQTT 服务端', deviceType: '直连设备', gatewayService: 'MQTT服务', downService: '', desc: '', status: '已启用', online: '87', total: '87' },
  { id: '2117046735128080385', name: '617测试设备', category: '测试分类', org: '测试数据小组', gatewayType: 'MQTT 服务端', deviceType: '网关设备', gatewayService: 'MQTT服务', downService: '', desc: '', status: '未启用', online: '-', total: '0', industrial: true },
  { id: '2108623974527180802', name: '测试数据', category: '安防设备', org: '测试数据小组', gatewayType: 'MQTT 服务端', deviceType: '直连设备', gatewayService: 'MQTT服务', downService: '', desc: '', status: '已启用', online: '0', total: '1' },
  { id: '2106755199766757378', name: '汉王-人脸识别-石龙仔设备', category: '安防设备', org: '信息中心', gatewayType: 'MQTT 服务端', deviceType: '网关子设备', gatewayService: '汉王网关', downService: '', desc: '', status: '已启用', online: '0', total: '1' },
  { id: '2106755087180439554', name: '汉王-人脸识别-石龙仔网关', category: '安防设备', org: '信息中心', gatewayType: 'MQTT 服务端', deviceType: '网关设备', gatewayService: '汉王网关', downService: '', desc: '', status: '已启用', online: '0', total: '1' },
  { id: '2106754585617690626', name: '盛视-人脸识别-石龙仔设备', category: '安防设备', org: '信息中心', gatewayType: 'MQTT 服务端', deviceType: '网关子设备', gatewayService: '盛视网关', downService: '', desc: '', status: '已启用', online: '0', total: '2' },
  { id: '2106754473874161666', name: '盛视-人脸识别-石龙仔网关', category: '安防设备', org: '信息中心', gatewayType: 'MQTT 服务端', deviceType: '网关设备', gatewayService: '盛视网关', downService: '', desc: '', status: '已启用', online: '0', total: '1' }
]

function ProductCardIcon() {
  return (
    <span className="iot-productcard__icon">
      <span className="iot-dotlogo"><i /><i /><i /><i /></span>
    </span>
  )
}

function ProductPage() {
  const { toast, show } = useToast()
  const [products, setProducts] = useState<Product[]>(productSeed)
  const [view, setView] = useState<'list' | 'add' | 'detail'>('list')
  const [selectedId, setSelectedId] = useState('')
  const [name, setName] = useState('')
  const [cat, setCat] = useState('')
  const [devType, setDevType] = useState('')
  const [more, setMore] = useState(false)
  const [pageNo, setPageNo] = useState(1)

  const selected = products.find((p) => p.id === selectedId) || null

  if (view === 'add') {
    return (
      <ProductAdd
        onBack={() => setView('list')}
        onSave={(p) => {
          setProducts([p, ...products])
          setView('list')
          show('保存成功')
        }}
      />
    )
  }

  if (view === 'detail' && selected) {
    return (
      <ProductDetail
        product={selected}
        onBack={() => setView('list')}
        onChange={(p) => setProducts(products.map((x) => (x.id === p.id ? p : x)))}
      />
    )
  }

  const filtered = products.filter(
    (p) =>
      (!name || p.name.includes(name)) &&
      (!cat || p.category === cat) &&
      (!devType || p.deviceType === devType)
  )

  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar iot-toolbar--wrap">
          <div className="iot-toolbar__left">
            <IotInput className="iot-input iot-input--sm" placeholder="产品名称" value={name} onChange={(e) => setName(e.target.value)} />
            <IotSelect className="iot-input iot-input--sm" options={['测试20261126-01', '动环设备', '测试分类', '安防设备']} placeholder="产品分类" value={cat} onChange={(e) => setCat(e.target.value)} />
            <IotSelect className="iot-input iot-input--sm" options={['直连设备', '网关子设备', '网关设备', '级联设备']} placeholder="设备类型" value={devType} onChange={(e) => setDevType(e.target.value)} />
            <button className="iot-btn iot-btn--primary" onClick={() => show('查询完成')}>查 询</button>
            <button className="iot-btn" onClick={() => { setName(''); setCat(''); setDevType(''); show('已重置') }}>重 置</button>
            <button className="iot-linkbtn" onClick={() => setMore(!more)}>展开 {more ? 'up' : 'down'}</button>
          </div>
        </div>
        {more && (
          <div className="iot-toolbar iot-toolbar--wrap" style={{ marginTop: 10 }}>
            <div className="iot-toolbar__left">
              <IotSelect className="iot-input iot-input--sm" options={['MQTT 服务端', 'HTTP 服务端', 'TCP 服务端']} placeholder="网关接入类型" />
              <IotSelect className="iot-input iot-input--sm" options={['已启用', '未启用']} placeholder="状态" />
            </div>
          </div>
        )}
      </div>

      <div className="iot-card">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left" />
          <div className="iot-toolbar__right">
            <button className="iot-btn iot-btn--primary" onClick={() => setView('add')}><Plus size={13} /> 新增</button>
            <button className="iot-btn" onClick={() => show('导出任务已创建，文件生成中...')}>导 出</button>
          </div>
        </div>

        <div className="iot-productgrid">
          {filtered.map((p) => (
            <div className="iot-productcard" key={p.id} onClick={() => { setSelectedId(p.id); setView('detail') }}>
              <span className="iot-productcard__grip">⠿</span>
              <span className={`iot-productcard__status iot-tag ${p.status === '已启用' ? 'iot-tag--green' : 'iot-tag--orange'}`}>{p.status}</span>
              <ProductCardIcon />
              <b title={p.name}>{p.name}</b>
              <div className="iot-productcard__count">
                <a onClick={(e) => { e.stopPropagation(); show(`查看「${p.name}」下的设备`) }}>{p.online}</a>
                <span> / {p.total}</span>
              </div>
              <span className="iot-productcard__type">{p.deviceType}</span>
            </div>
          ))}
        </div>

        <div className="iot-pager">
          <span>共 138 条记录 第 {pageNo}/18页</span>
          <button disabled={pageNo <= 1} onClick={() => setPageNo(pageNo - 1)}>‹</button>
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} className={pageNo === n ? 'is-active' : ''} onClick={() => setPageNo(n)}>{n}</button>
          ))}
          <span>•••</span>
          <button className={pageNo === 18 ? 'is-active' : ''} onClick={() => setPageNo(18)}>18</button>
          <button disabled={pageNo >= 18} onClick={() => setPageNo(pageNo + 1)}>›</button>
          <select><option>8 条/页</option></select>
        </div>
      </div>
      <ToastBox msg={toast} />
    </div>
  )
}

function ProductAdd({ onBack, onSave }: { onBack: () => void; onSave: (p: Product) => void }) {
  const { toast, show } = useToast()
  const [askBack, setAskBack] = useState(false)
  const [form, setForm] = useState({
    name: '',
    org: '',
    category: '',
    gatewayType: '',
    gatewayService: '',
    downService: '',
    deviceType: '',
    desc: ''
  })

  const save = () => {
    if (form.name.trim().length < 3) { show('产品名称不少于3个字符'); return }
    if (!form.org) { show('请选择所属机构'); return }
    if (!form.category) { show('请选择产品分类'); return }
    if (!form.gatewayType) { show('网关接入类型必选'); return }
    if (!form.deviceType) { show('请选择设备类型'); return }
    onSave({
      id: String(Date.now()),
      name: form.name,
      category: form.category,
      org: form.org,
      gatewayType: form.gatewayType,
      deviceType: form.deviceType,
      gatewayService: form.gatewayService,
      downService: form.downService,
      desc: form.desc,
      status: '未启用',
      online: '0',
      total: '0'
    })
  }

  return (
    <div className="iot-page">
      <div className="iot-card">
        <div className="iot-pd__head">
          <button className="iot-iconbtn" onClick={() => setAskBack(true)}><ArrowLeft size={16} /></button>
          <b className="iot-pd__name">添加产品</b>
        </div>
        <div className="iot-pd__panel">
          <div className="iot-pd__formgrid">
            <IotField label="产品名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="请输入产品名称" /></IotField>
            <IotField label="所属机构" required><IotSelect options={['测试数据小组', '信息中心', '安全部门', '行政部门']} placeholder="请选择所属机构" value={form.org} onChange={(e) => setForm({ ...form, org: e.target.value })} /></IotField>
            <IotField label="产品分类" required><IotSelect options={['测试20261126-01', '动环设备', '测试分类', '安防设备', '能耗设备', '视频设备']} placeholder="请选择产品分类" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></IotField>
            <IotField label="网关接入类型" required><IotSelect options={['MQTT 服务端', 'HTTP 服务端', 'TCP 服务端', '自定义']} placeholder="请选择网关接入类型" value={form.gatewayType} onChange={(e) => setForm({ ...form, gatewayType: e.target.value })} /></IotField>
            <IotField label="网关服务"><IotInput value={form.gatewayService} onChange={(e) => setForm({ ...form, gatewayService: e.target.value })} placeholder="请选择网关服务" /></IotField>
            <IotField label="下行网关服务"><IotInput value={form.downService} onChange={(e) => setForm({ ...form, downService: e.target.value })} placeholder="请选择下行网关服务" /></IotField>
            <IotField label="设备类型" required><IotSelect options={['直连设备', '网关子设备', '网关设备', '级联设备']} placeholder="请选择设备类型" value={form.deviceType} onChange={(e) => setForm({ ...form, deviceType: e.target.value })} /></IotField>
            <IotField label="说明" wide><IotTextarea rows={3} maxLength={100} value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} placeholder="请输入说明" /></IotField>
            <IotField label="图标" wide>
              <div className="iot-inline">
                <div className="iot-pd__icon"><Box size={20} /></div>
                <button className="iot-btn" onClick={() => show('上传成功')}><Upload size={13} /> 更换图片</button>
              </div>
            </IotField>
          </div>
          <div className="iot-form__btns">
            <button className="iot-btn" onClick={() => setAskBack(true)}>返 回</button>
            <button className="iot-btn iot-btn--primary" onClick={save}>保 存</button>
          </div>
        </div>
      </div>

      <IotModal open={askBack} title="提示" width={420} onClose={() => setAskBack(false)}
        footer={<>
          <button className="iot-btn" onClick={() => setAskBack(false)}>取消</button>
          <button className="iot-btn iot-btn--primary" onClick={onBack}>确定</button>
        </>}
      >
        <p className="iot-confirm-text">信息未保存，是否返回页面？</p>
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

type PropRow = { id: string; name: string; type: string; readonly: string; desc: string }
type FuncRow = { id: string; name: string; async: string; desc: string; inputs: string[]; outputs: string[] }
type EventRow = { id: string; name: string; level: string; type: string; desc: string }
type TagRow = { id: string; name: string; type: string; desc: string }

function ProductDetail({
  product,
  onBack,
  onChange
}: {
  product: Product
  onBack: () => void
  onChange: (p: Product) => void
}) {
  const { toast, show } = useToast()
  const [tab, setTab] = useState('产品信息')
  const [modelTab, setModelTab] = useState('属性定义')
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ ...product })
  const [askStatus, setAskStatus] = useState(false)
  const [askReset, setAskReset] = useState(false)
  const [jsonOpen, setJsonOpen] = useState(false)
  const [devicesOpen, setDevicesOpen] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const [mqttOpen, setMqttOpen] = useState(false)
  const [mapOpen, setMapOpen] = useState(false)
  const [drawer, setDrawer] = useState<null | { kind: 'prop' | 'func' | 'event' | 'tag'; title: string; idx?: number }>(null)
  const [propForm, setPropForm] = useState({ id: '', name: '', type: 'string', readonly: '否', desc: '' })
  const [funcForm, setFuncForm] = useState({ id: '', name: '', async: '是', desc: '', inputs: [] as string[], outputs: [] as string[] })
  const [eventForm, setEventForm] = useState({ id: '', name: '', level: '普通', type: 'string', desc: '' })
  const [tagForm, setTagForm] = useState({ id: '', name: '', type: 'string', desc: '' })
  const [props, setProps] = useState<PropRow[]>([{ id: 'cpu', name: 'cpu1', type: 'string', readonly: '否', desc: '' }])
  const [funcs, setFuncs] = useState<FuncRow[]>([{ id: 'add_face', name: '添加人脸', async: '是', desc: '而我若', inputs: [], outputs: [] }])
  const [events, setEvents] = useState<EventRow[]>([
    { id: 'snap_info', name: '抓拍事件', level: '普通', type: 'string', desc: '上报抓拍事件内容123' },
    { id: 'alarm_info', name: '告警事件', level: '普通', type: 'string', desc: '告警事件' }
  ])
  const [tags, setTags] = useState<TagRow[]>([])

  const saveInfo = () => {
    onChange({ ...form })
    setEditing(false)
    show('保存成功')
  }

  const openDrawer = (kind: 'prop' | 'func' | 'event' | 'tag', idx?: number) => {
    if (kind === 'prop') {
      const r = idx !== undefined ? props[idx] : { id: '', name: '', type: 'string', readonly: '否', desc: '' }
      setPropForm({ ...r })
    }
    if (kind === 'func') {
      const r = idx !== undefined ? funcs[idx] : { id: '', name: '', async: '是', desc: '', inputs: [], outputs: [] }
      setFuncForm({ ...r, inputs: [...r.inputs], outputs: [...r.outputs] })
    }
    if (kind === 'event') {
      const r = idx !== undefined ? events[idx] : { id: '', name: '', level: '普通', type: 'string', desc: '' }
      setEventForm({ ...r })
    }
    if (kind === 'tag') {
      const r = idx !== undefined ? tags[idx] : { id: '', name: '', type: 'string', desc: '' }
      setTagForm({ ...r })
    }
    setDrawer({ kind, title: `${idx !== undefined ? '编辑' : '添加'}${kind === 'prop' ? '属性' : kind === 'func' ? '功能定义' : kind === 'event' ? '事件定义' : '标签定义'}`, idx })
  }

  const saveDrawer = () => {
    if (!drawer) return
    if (drawer.kind === 'prop') {
      if (!propForm.id.trim() || !propForm.name.trim()) { show('属性标识和名称为必填项'); return }
      const next = props.slice()
      if (drawer.idx !== undefined) next[drawer.idx] = propForm
      else next.push(propForm)
      setProps(next)
    } else if (drawer.kind === 'func') {
      if (!funcForm.id.trim() || !funcForm.name.trim()) { show('功能标识和名称为必填项'); return }
      const next = funcs.slice()
      if (drawer.idx !== undefined) next[drawer.idx] = funcForm
      else next.push(funcForm)
      setFuncs(next)
    } else if (drawer.kind === 'event') {
      if (!eventForm.id.trim() || !eventForm.name.trim()) { show('事件标识和名称为必填项'); return }
      const next = events.slice()
      if (drawer.idx !== undefined) next[drawer.idx] = eventForm
      else next.push(eventForm)
      setEvents(next)
    } else {
      if (!tagForm.id.trim() || !tagForm.name.trim()) { show('标签标识和名称为必填项'); return }
      const next = tags.slice()
      if (drawer.idx !== undefined) next[drawer.idx] = tagForm
      else next.push(tagForm)
      setTags(next)
    }
    setDrawer(null)
    show('保存成功')
  }

  const delModel = (kind: string, idx: number) => {
    if (kind === 'prop') setProps(props.filter((_, i) => i !== idx))
    if (kind === 'func') setFuncs(funcs.filter((_, i) => i !== idx))
    if (kind === 'event') setEvents(events.filter((_, i) => i !== idx))
    if (kind === 'tag') setTags(tags.filter((_, i) => i !== idx))
    show('删除成功')
  }

  const modelRows =
    modelTab === '属性定义' ? props : modelTab === '功能定义' ? funcs : modelTab === '事件定义' ? events : tags

  return (
    <div className="iot-page">
      <div className="iot-card iot-pd">
        <div className="iot-pd__head">
          <button className="iot-iconbtn" onClick={onBack}><ArrowLeft size={16} /></button>
          <div className="iot-pd__icon"><span className="iot-dotlogo"><i /><i /><i /><i /></span></div>
          <div className="iot-pd__title">
            <div>
              <b>{product.name}</b>
              <span className={`iot-tag ${product.status === '已启用' ? 'iot-tag--green' : 'iot-tag--orange'}`}>{product.status}</span>
            </div>
            <span className="iot-pd__count">{product.total} (个) <a onClick={() => setDevicesOpen(true)}><Eye size={13} /></a></span>
          </div>
          <div className="iot-pd__actions">
            {product.gatewayType === 'MQTT 服务端' && <button className="iot-btn" onClick={() => setMqttOpen(true)}>配 置</button>}
            <button className="iot-btn iot-btn--primary" onClick={() => setAskStatus(true)}>{product.status === '已启用' ? '停 用' : '启 用'}</button>
          </div>
        </div>

        <div className="iot-pd__tabs">
          {['产品信息', '物模型', ...(product.industrial ? ['物模型映射'] : [])].map((t) => (
            <button key={t} className={tab === t ? 'is-active' : ''} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>

        {tab === '产品信息' && (
          <div className="iot-pd__panel">
            <div className="iot-pd__formgrid">
              <IotField label="产品ID"><IotInput disabled value={product.id} /></IotField>
              <IotField label="产品名称"><IotInput disabled={!editing} value={editing ? form.name : product.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></IotField>
              <IotField label="产品分类">
                {editing ? <IotSelect options={['测试20261126-01', '动环设备', '测试分类', '安防设备']} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /> : <IotInput disabled value={product.category} />}
              </IotField>
              <IotField label="所属机构">
                {editing ? <IotSelect options={['测试数据小组', '信息中心', '安全部门']} value={form.org} onChange={(e) => setForm({ ...form, org: e.target.value })} /> : <IotInput disabled value={product.org} />}
              </IotField>
              <IotField label="设备类型">
                {editing ? <IotSelect options={['直连设备', '网关子设备', '网关设备', '级联设备']} value={form.deviceType} onChange={(e) => setForm({ ...form, deviceType: e.target.value })} /> : <IotInput disabled value={product.deviceType} />}
              </IotField>
              <IotField label="网关接入类型">
                {editing ? <IotSelect options={['MQTT 服务端', 'HTTP 服务端', 'TCP 服务端']} value={form.gatewayType} onChange={(e) => setForm({ ...form, gatewayType: e.target.value })} /> : <IotInput disabled value={product.gatewayType} />}
              </IotField>
              <IotField label="网关服务"><IotInput disabled={!editing} value={editing ? form.gatewayService : product.gatewayService} onChange={(e) => setForm({ ...form, gatewayService: e.target.value })} /></IotField>
              <IotField label="下行网关服务"><IotInput disabled={!editing} value={editing ? form.downService : product.downService} onChange={(e) => setForm({ ...form, downService: e.target.value })} /></IotField>
              <IotField label="说明" wide><IotTextarea rows={2} disabled={!editing} maxLength={100} value={editing ? form.desc : product.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} /></IotField>
              <IotField label="图标" wide>
                <div className="iot-inline">
                  <div className="iot-pd__icon"><Box size={18} /></div>
                  <button className="iot-btn" onClick={() => show('上传成功')}><Upload size={13} /> 更换图片</button>
                </div>
              </IotField>
            </div>
            <div className="iot-form__btns">
              {editing ? (
                <>
                  <button className="iot-btn iot-btn--primary" onClick={saveInfo}>保 存</button>
                  <button className="iot-btn" onClick={() => { setForm({ ...product }); setEditing(false) }}>取 消</button>
                </>
              ) : (
                <button className="iot-btn iot-btn--primary" onClick={() => { setForm({ ...product }); setEditing(true) }}>编 辑</button>
              )}
            </div>
          </div>
        )}

        {tab === '物模型' && (
          <div className="iot-pd__panel">
            <div className="iot-pd__modelbar">
              <div className="iot-pd__subtabs">
                {['属性定义', '功能定义', '事件定义', '标签定义'].map((t) => (
                  <button key={t} className={modelTab === t ? 'is-active' : ''} onClick={() => setModelTab(t)}>{t}</button>
                ))}
              </div>
              <div className="iot-pd__modeltools">
                <button className="iot-btn" onClick={() => setAskReset(true)}>重置设备物模型</button>
                <button className="iot-btn" onClick={() => setImportOpen(true)}>快速导入</button>
                <button className="iot-btn" onClick={() => setJsonOpen(true)}>查看物模型</button>
              </div>
            </div>

            <div className="iot-pd__modelhead">
              <b>{modelTab}</b>
              <button className="iot-btn iot-btn--primary" onClick={() => openDrawer(modelTab === '属性定义' ? 'prop' : modelTab === '功能定义' ? 'func' : modelTab === '事件定义' ? 'event' : 'tag')}><Plus size={13} /> 新增</button>
            </div>

            <table className="iot-table">
              <thead>
                {modelTab === '属性定义' ? (
                  <tr><th>属性标识</th><th>属性名称</th><th>数据类型</th><th>是否只读</th><th>说明</th><th style={{ width: 130 }}>操作</th></tr>
                ) : modelTab === '功能定义' ? (
                  <tr><th>功能标识</th><th>名称</th><th>是否异步</th><th>描述</th><th style={{ width: 130 }}>操作</th></tr>
                ) : modelTab === '事件定义' ? (
                  <tr><th>事件标识</th><th>名称</th><th>事件级别</th><th>描述</th><th style={{ width: 130 }}>操作</th></tr>
                ) : (
                  <tr><th>标签标识</th><th>名称</th><th>数据类型</th><th>描述</th><th style={{ width: 130 }}>操作</th></tr>
                )}
              </thead>
              <tbody>
                {modelRows.length === 0 ? (
                  <tr><td colSpan={6}><div className="iot-empty">暂无数据</div></td></tr>
                ) : modelTab === '属性定义' ? props.map((r, i) => (
                  <tr key={r.id + i}><td>{r.id}</td><td>{r.name}</td><td>{r.type}</td><td>{r.readonly}</td><td>{r.desc}</td>
                    <td className="iot-ops"><a onClick={() => openDrawer('prop', i)}>编辑</a><a onClick={() => delModel('prop', i)}>删除</a></td></tr>
                )) : modelTab === '功能定义' ? funcs.map((r, i) => (
                  <tr key={r.id + i}><td>{r.id}</td><td>{r.name}</td><td>{r.async}</td><td>{r.desc}</td>
                    <td className="iot-ops"><a onClick={() => openDrawer('func', i)}>编辑</a><a onClick={() => delModel('func', i)}>删除</a></td></tr>
                )) : modelTab === '事件定义' ? events.map((r, i) => (
                  <tr key={r.id + i}><td>{r.id}</td><td>{r.name}</td><td>{r.level}</td><td>{r.desc}</td>
                    <td className="iot-ops"><a onClick={() => openDrawer('event', i)}>编辑</a><a onClick={() => delModel('event', i)}>删除</a></td></tr>
                )) : tags.map((r, i) => (
                  <tr key={r.id + i}><td>{r.id}</td><td>{r.name}</td><td>{r.type}</td><td>{r.desc}</td>
                    <td className="iot-ops"><a onClick={() => openDrawer('tag', i)}>编辑</a><a onClick={() => delModel('tag', i)}>删除</a></td></tr>
                ))}
              </tbody>
            </table>
            <div className="iot-pager">
              <span>共 {modelRows.length} 条记录 第 1/1页</span>
              <button disabled>‹</button><button className="is-active">1</button><button disabled>›</button>
            </div>
          </div>
        )}

        {tab === '物模型映射' && (
          <div className="iot-pd__panel">
            <div className="iot-toolbar">
              <div className="iot-toolbar__left">
                <button className="iot-btn" onClick={() => show('编辑配置')}>编辑配置</button>
              </div>
              <div className="iot-toolbar__right">
                <button className="iot-btn iot-btn--primary" onClick={() => setMapOpen(true)}>批量映射</button>
              </div>
            </div>
            <table className="iot-table">
              <thead><tr><th>物模型类型</th><th>采集器名称</th><th>变量名称</th><th>属性/事件名称</th><th>属性/事件标识</th><th style={{ width: 100 }}>操作</th></tr></thead>
              <tbody><tr><td colSpan={6}><div className="iot-empty">暂无数据</div></td></tr></tbody>
            </table>
          </div>
        )}
      </div>

      <IotModal open={askStatus} title="提示" width={420} onClose={() => setAskStatus(false)}
        footer={<>
          <button className="iot-btn" onClick={() => setAskStatus(false)}>取消</button>
          <button className="iot-btn iot-btn--primary" onClick={() => {
            onChange({ ...product, status: product.status === '已启用' ? '未启用' : '已启用' })
            setAskStatus(false)
            show('操作成功')
          }}>确定</button>
        </>}
      >
        <p className="iot-confirm-text">{product.status === '已启用' ? '确认停用？' : '确认启用？'}</p>
      </IotModal>

      <IotModal open={askReset} title="提示" width={420} onClose={() => setAskReset(false)}
        footer={<>
          <button className="iot-btn" onClick={() => setAskReset(false)}>取消</button>
          <button className="iot-btn iot-btn--primary" onClick={() => { setAskReset(false); show('重置成功') }}>确定</button>
        </>}
      >
        <p className="iot-confirm-text">确认重置设备物模型？</p>
      </IotModal>

      <IotModal open={jsonOpen} title="查看物模型" width={720} onClose={() => setJsonOpen(false)}
        footer={<button className="iot-btn iot-btn--primary" onClick={() => setJsonOpen(false)}>关闭</button>}
      >
        <pre className="iot-code">{JSON.stringify({ properties: props, functions: funcs, events: events, tags: tags }, null, 2)}</pre>
      </IotModal>

      <IotModal open={importOpen} title="快速导入" width={560} onClose={() => setImportOpen(false)}
        footer={<>
          <button className="iot-btn" onClick={() => setImportOpen(false)}>关闭</button>
          <button className="iot-btn iot-btn--primary" onClick={() => { setImportOpen(false); show('保存成功') }}>保存</button>
        </>}
      >
        <div className="iot-uploadbox"><p>将文件拖到此处，或点击上传</p><span>支持 JSON 格式物模型文件</span></div>
      </IotModal>

      <IotModal open={mqttOpen} title="MQTT认证配置" width={480} onClose={() => setMqttOpen(false)}
        footer={<>
          <button className="iot-btn" onClick={() => setMqttOpen(false)}>关闭</button>
          <button className="iot-btn iot-btn--primary" onClick={() => { setMqttOpen(false); show('保存成功') }}>保存</button>
        </>}
      >
        <div className="iot-form-grid iot-form-grid--single">
          <IotField label="MQTT用户名"><IotInput placeholder="请输入MQTT用户名" /></IotField>
          <IotField label="MQTT密码"><IotInput type="password" placeholder="请输入MQTT密码" /></IotField>
        </div>
      </IotModal>

      <IotModal open={mapOpen} title="批量映射" width={880} onClose={() => setMapOpen(false)}
        footer={<>
          <button className="iot-btn" onClick={() => setMapOpen(false)}>取消</button>
          <button className="iot-btn iot-btn--primary" onClick={() => { setMapOpen(false); show('保存成功') }}>确定</button>
        </>}
      >
        <div className="iot-maplayout-inner">
          <div className="iot-maptree">
            <b>通道</b>
            {['test', '安科瑞电表'].map((c) => <div key={c} className="iot-maptree__node">{c}</div>)}
          </div>
          <div className="iot-mapbody">
            <button className="iot-btn" onClick={() => show('请选中属性定义或事件定义后选择对应变量！')}>添加到属性</button>
            <b>属性定义</b>
            <table className="iot-table"><thead><tr><th>采集器</th><th>变量名称</th><th>操作</th></tr></thead><tbody><tr><td colSpan={3}><div className="iot-empty">暂无数据</div></td></tr></tbody></table>
            <button className="iot-btn" onClick={() => show('请选中属性定义或事件定义后选择对应变量！')}>添加到事件</button>
            <b>事件定义</b>
            <table className="iot-table"><thead><tr><th>采集器</th><th>变量名称</th><th>操作</th></tr></thead><tbody><tr><td colSpan={3}><div className="iot-empty">暂无数据</div></td></tr></tbody></table>
          </div>
        </div>
      </IotModal>

      <IotDrawer open={!!drawer} title={drawer?.title || ''} width={720} onClose={() => setDrawer(null)}
        footer={<button className="iot-btn iot-btn--primary" onClick={saveDrawer}>保 存</button>}
      >
        {drawer?.kind === 'prop' && (
          <div className="iot-form-grid iot-form-grid--single">
            <IotField label="属性标识" required><IotInput value={propForm.id} onChange={(e) => setPropForm({ ...propForm, id: e.target.value })} placeholder="请输入属性标识" /></IotField>
            <IotField label="属性名称" required><IotInput value={propForm.name} onChange={(e) => setPropForm({ ...propForm, name: e.target.value })} placeholder="请输入属性名称" /></IotField>
            <IotField label="数据类型"><IotSelect options={['string', 'int', 'float', 'double', 'bool', 'enum']} value={propForm.type} onChange={(e) => setPropForm({ ...propForm, type: e.target.value })} /></IotField>
            <IotField label="是否只读">
              <div className="iot-radio-row">
                {['是', '否'].map((v) => (
                  <label key={v}><input type="radio" checked={propForm.readonly === v} onChange={() => setPropForm({ ...propForm, readonly: v })} />{v}</label>
                ))}
              </div>
            </IotField>
            <IotField label="描述"><IotTextarea rows={4} value={propForm.desc} onChange={(e) => setPropForm({ ...propForm, desc: e.target.value })} /></IotField>
          </div>
        )}
        {drawer?.kind === 'func' && (
          <div className="iot-form-grid iot-form-grid--single">
            <IotField label="功能标识" required><IotInput value={funcForm.id} onChange={(e) => setFuncForm({ ...funcForm, id: e.target.value })} placeholder="请输入功能标识" /></IotField>
            <IotField label="功能名称" required><IotInput value={funcForm.name} onChange={(e) => setFuncForm({ ...funcForm, name: e.target.value })} placeholder="请输入功能名称" /></IotField>
            <IotField label="是否异步">
              <div className="iot-radio-row">
                {['是', '否'].map((v) => (
                  <label key={v}><input type="radio" checked={funcForm.async === v} onChange={() => setFuncForm({ ...funcForm, async: v })} />{v}</label>
                ))}
              </div>
            </IotField>
            <IotField label="输入参数">
              <div className="iot-params">
                {funcForm.inputs.map((p, i) => (
                  <div className="iot-params__row" key={i}><IotInput value={p} onChange={(e) => { const n = funcForm.inputs.slice(); n[i] = e.target.value; setFuncForm({ ...funcForm, inputs: n }) }} /><button className="iot-linkbtn" onClick={() => setFuncForm({ ...funcForm, inputs: funcForm.inputs.filter((_, k) => k !== i) })}>删除</button></div>
                ))}
                <button className="iot-btn" onClick={() => setFuncForm({ ...funcForm, inputs: [...funcForm.inputs, ''] })}><Plus size={12} /> 添加参数</button>
              </div>
            </IotField>
            <IotField label="输出参数">
              <div className="iot-params">
                {funcForm.outputs.map((p, i) => (
                  <div className="iot-params__row" key={i}><IotInput value={p} onChange={(e) => { const n = funcForm.outputs.slice(); n[i] = e.target.value; setFuncForm({ ...funcForm, outputs: n }) }} /><button className="iot-linkbtn" onClick={() => setFuncForm({ ...funcForm, outputs: funcForm.outputs.filter((_, k) => k !== i) })}>删除</button></div>
                ))}
                <button className="iot-btn" onClick={() => setFuncForm({ ...funcForm, outputs: [...funcForm.outputs, ''] })}><Plus size={12} /> 添加参数</button>
              </div>
            </IotField>
            <IotField label="描述"><IotTextarea rows={3} value={funcForm.desc} onChange={(e) => setFuncForm({ ...funcForm, desc: e.target.value })} /></IotField>
          </div>
        )}
        {drawer?.kind === 'event' && (
          <div className="iot-form-grid iot-form-grid--single">
            <IotField label="事件标识" required><IotInput value={eventForm.id} onChange={(e) => setEventForm({ ...eventForm, id: e.target.value })} placeholder="请输入事件标识" /></IotField>
            <IotField label="事件名称" required><IotInput value={eventForm.name} onChange={(e) => setEventForm({ ...eventForm, name: e.target.value })} placeholder="请输入事件名称" /></IotField>
            <IotField label="事件级别">
              <div className="iot-radio-row">
                {['普通', '警告', '紧急'].map((v) => (
                  <label key={v}><input type="radio" checked={eventForm.level === v} onChange={() => setEventForm({ ...eventForm, level: v })} />{v}</label>
                ))}
              </div>
            </IotField>
            <IotField label="数据类型"><IotSelect options={['string', 'int', 'float', 'double', 'bool']} value={eventForm.type} onChange={(e) => setEventForm({ ...eventForm, type: e.target.value })} /></IotField>
            <IotField label="描述"><IotTextarea rows={4} value={eventForm.desc} onChange={(e) => setEventForm({ ...eventForm, desc: e.target.value })} /></IotField>
          </div>
        )}
        {drawer?.kind === 'tag' && (
          <div className="iot-form-grid iot-form-grid--single">
            <IotField label="标签标识" required><IotInput value={tagForm.id} onChange={(e) => setTagForm({ ...tagForm, id: e.target.value })} placeholder="请输入标签标识" /></IotField>
            <IotField label="标签名称" required><IotInput value={tagForm.name} onChange={(e) => setTagForm({ ...tagForm, name: e.target.value })} placeholder="请输入标签名称" /></IotField>
            <IotField label="数据类型"><IotSelect options={['string', 'int', 'float', 'bool']} value={tagForm.type} onChange={(e) => setTagForm({ ...tagForm, type: e.target.value })} /></IotField>
            <IotField label="描述"><IotTextarea rows={4} value={tagForm.desc} onChange={(e) => setTagForm({ ...tagForm, desc: e.target.value })} /></IotField>
          </div>
        )}
      </IotDrawer>

      <IotModal open={devicesOpen} title={`${product.name} - 设备列表`} width={680} onClose={() => setDevicesOpen(false)}
        footer={<button className="iot-btn iot-btn--primary" onClick={() => setDevicesOpen(false)}>关闭</button>}
      >
        <table className="iot-table">
          <thead><tr><th>设备CODE</th><th>设备名称</th><th>状态</th><th style={{ width: 90 }}>操作</th></tr></thead>
          <tbody>
            {groupDevices.map((d) => (
              <tr key={d['设备CODE']}>
                <td>{d['设备CODE']}</td><td>{d['名称']}</td><td><StatusTag value={d['状态']} /></td>
                <td className="iot-ops"><a onClick={() => show('查看设备详情')}>详情</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 空间信息 */
type SpaceNode = { id: string; name: string; children?: SpaceNode[] }

const spaceTree: SpaceNode[] = [
  {
    id: 'park',
    name: '总部智慧园区',
    children: [
      { id: 'a', name: 'A栋', children: [{ id: 'a1', name: 'A栋1层' }, { id: 'a6', name: 'A栋6层' }] },
      { id: 'b', name: 'B栋', children: [{ id: 'b1', name: 'B栋1层' }, { id: 'b3', name: 'B栋3层' }] },
      { id: 'c', name: 'C栋', children: [{ id: 'c1', name: 'C栋1层' }] },
      { id: 'dorm', name: '宿舍区' }
    ]
  }
]

function SpacePage() {
  const { toast, show } = useToast()
  const [expanded, setExpanded] = useState<string[]>(['park', 'a', 'b'])
  const [spaceId, setSpaceId] = useState('a6')
  const [spaceKey, setSpaceKey] = useState('')
  const [leftOpen, setLeftOpen] = useState(true)
  const [devices, setDevices] = useState<Row[]>([
    { 设备CODE: '1000027$1$0$164', 设备名称: '3#6F-X23', 产品名称: '大华视频监控', 状态: '在线' },
    { 设备CODE: '1000027$1$0$163', 设备名称: '3#6F-X29', 产品名称: '大华视频监控', 状态: '在线' },
    { 设备CODE: '1000027$1$0$162', 设备名称: '3#6F-X28', 产品名称: '大华视频监控', 状态: '在线' }
  ])
  const [sel, setSel] = useState<string[]>([])
  const [modal, setModal] = useState<null | { kind: 'bind' | 'detail'; title: string; row?: Row }>(null)
  const [bindPicked, setBindPicked] = useState<string[]>([])

  const findSpace = (nodes: SpaceNode[], id: string): SpaceNode | null => {
    for (const n of nodes) {
      if (n.id === id) return n
      if (n.children) {
        const f = findSpace(n.children, id)
        if (f) return f
      }
    }
    return null
  }

  const renderTree = (nodes: SpaceNode[], depth: number): ReactNode =>
    nodes
      .filter((n) => !spaceKey || n.name.includes(spaceKey))
      .map((n) => (
        <div key={n.id} className="iot-spacetree__group">
          <div className={`iot-spacetree__node${spaceId === n.id ? ' is-active' : ''}`} style={{ paddingLeft: 8 + depth * 18 }} onClick={() => setSpaceId(n.id)}>
            {n.children && n.children.length > 0 ? (
              <button className="iot-expand" onClick={(e) => { e.stopPropagation(); setExpanded(expanded.includes(n.id) ? expanded.filter((k) => k !== n.id) : [...expanded, n.id]) }}>
                {expanded.includes(n.id) ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
              </button>
            ) : (
              <i className="iot-expand iot-expand--placeholder" />
            )}
            <span>{n.name}</span>
          </div>
          {n.children && expanded.includes(n.id) && renderTree(n.children, depth + 1)}
        </div>
      ))

  const doUnbind = () => {
    if (sel.length === 0) { show('请先选择设备'); return }
    setDevices(devices.filter((d) => !sel.includes(d['设备CODE'])))
    setSel([])
    show('解绑成功')
  }

  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar iot-toolbar--compact">
          <div className="iot-toolbar__left">
            <IotSelect className="iot-input iot-input--sm" options={['设备CODE', '设备名称']} />
            <IotInput className="iot-input iot-input--sm" placeholder="请输入" />
            <button className="iot-iconbtn"><Search size={15} /></button>
          </div>
        </div>
      </div>

      <div className={`iot-space${leftOpen ? '' : ' is-collapsed'}`}>
        <section className="iot-card iot-space__left">
          <div className="iot-card__head"><b>空间信息</b></div>
          <div className="iot-mini-filter">
            <IotInput placeholder="请输入" value={spaceKey} onChange={(e) => setSpaceKey(e.target.value)} />
            <button className="iot-iconbtn"><Search size={15} /></button>
          </div>
          <div className="iot-spacetree">{renderTree(spaceTree, 0)}</div>
        </section>

        <section className="iot-card iot-space__right">
          <div className="iot-card__head">
            <b>关联设备列表</b>
            <button className="iot-linkbtn" onClick={() => setLeftOpen(!leftOpen)}>{leftOpen ? '收起' : '展开'}</button>
          </div>
          <div className="iot-toolbar">
            <div className="iot-toolbar__left">
              <IotSelect className="iot-input iot-input--sm" options={['请选择', 'A栋6层', 'B栋1层', 'C栋1层']} value={findSpace(spaceTree, spaceId)?.name || '请选择'} onChange={() => undefined} />
              <button className="iot-btn" onClick={doUnbind}>解绑</button>
              <button className="iot-btn iot-btn--primary" onClick={() => { setBindPicked([]); setModal({ kind: 'bind', title: '绑定设备' }) }}>绑定设备</button>
            </div>
          </div>
          <table className="iot-table">
            <thead>
              <tr>
                <th style={{ width: 42 }}><input type="checkbox" checked={sel.length === devices.length && devices.length > 0} onChange={() => setSel(sel.length === devices.length ? [] : devices.map((d) => d['设备CODE']))} /></th>
                <th>设备CODE</th><th>设备名称</th><th>产品名称</th><th>状态</th><th style={{ width: 130 }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {devices.length === 0 ? (
                <tr><td colSpan={6}><div className="iot-empty">暂无数据</div></td></tr>
              ) : devices.map((d) => (
                <tr key={d['设备CODE']}>
                  <td><input type="checkbox" checked={sel.includes(d['设备CODE'])} onChange={() => setSel(sel.includes(d['设备CODE']) ? sel.filter((k) => k !== d['设备CODE']) : [...sel, d['设备CODE']])} /></td>
                  <td>{d['设备CODE']}</td><td>{d['设备名称']}</td><td>{d['产品名称']}</td><td><StatusTag value={d['状态']} /></td>
                  <td className="iot-ops">
                    <a onClick={() => setModal({ kind: 'detail', title: '设备详情', row: d })}>详情</a>
                    <a onClick={() => { setDevices(devices.filter((x) => x['设备CODE'] !== d['设备CODE'])); show('解绑成功') }}>解绑</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="iot-pager">
            <span>共 {devices.length} 条记录 第 1/1页</span>
            <button disabled>‹</button><button className="is-active">1</button><button disabled>›</button>
            <select><option>10 条/页</option></select>
          </div>
        </section>
      </div>

      <IotModal open={!!modal} title={modal?.title || ''} width={modal?.kind === 'bind' ? 640 : 680} onClose={() => setModal(null)}
        footer={modal?.kind === 'bind' ? (
          <>
            <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
            <button className="iot-btn iot-btn--primary" onClick={() => {
              if (bindPicked.length === 0) { show('未选择需要绑定的设备'); return }
              const add = groupDevices.filter((d) => bindPicked.includes(d['设备CODE']))
              const exists = new Set(devices.map((d) => d['设备CODE']))
              setDevices([...devices, ...add.filter((d) => !exists.has(d['设备CODE']))])
              setModal(null)
              show('绑定成功')
            }}>确定</button>
          </>
        ) : (
          <button className="iot-btn iot-btn--primary" onClick={() => setModal(null)}>关闭</button>
        )}
      >
        {modal?.kind === 'bind' && (
          <table className="iot-table">
            <thead><tr><th style={{ width: 42 }} /><th>设备CODE</th><th>设备名称</th><th>产品名称</th><th>状态</th></tr></thead>
            <tbody>
              {groupDevices.map((d) => (
                <tr key={d['设备CODE']}>
                  <td><input type="checkbox" checked={bindPicked.includes(d['设备CODE'])} onChange={() => setBindPicked(bindPicked.includes(d['设备CODE']) ? bindPicked.filter((k) => k !== d['设备CODE']) : [...bindPicked, d['设备CODE']])} /></td>
                  <td>{d['设备CODE']}</td><td>{d['名称']}</td><td>{d['产品名称']}</td><td><StatusTag value={d['状态']} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {modal?.kind === 'detail' && modal.row && (
          <>
            <h4 className="iot-subtitle">基本信息</h4>
            <div className="iot-detail-grid">
              {[
                ['设备名称', modal.row['设备名称']], ['设备状态', modal.row['状态']], ['设备编码', modal.row['设备CODE']],
                ['产品名称', modal.row['产品名称']], ['设备类型', '直连设备'], ['网关服务', 'MQTT服务'],
                ['创建时间', '2025-11-20 09:12:00'], ['最后上线时间', '2026-12-11 11:30:00'],
                ['所属园区', '总部智慧园区'], ['设备位置', findSpace(spaceTree, spaceId)?.name || '-'], ['运行状态', '正常']
              ].map(([k, v]) => (
                <div key={k}><span>{k}</span><b>{v}</b></div>
              ))}
            </div>
            <h4 className="iot-subtitle">空间信息</h4>
            <div className="iot-detail-grid">
              <div><span>空间信息</span><b>{findSpace(spaceTree, spaceId)?.name}</b></div>
              <div><span>打点状态</span><b>已打点</b></div>
            </div>
            <h4 className="iot-subtitle">关联设备列表</h4>
            <table className="iot-table">
              <thead><tr><th>设备CODE</th><th>设备名称</th><th>状态</th></tr></thead>
              <tbody><tr><td>{modal.row['设备CODE']}</td><td>{modal.row['设备名称']}</td><td><StatusTag value="在线" /></td></tr></tbody>
            </table>
          </>
        )}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 行政区划（树形列表） */
const regionAreas = [
  '总部智慧园区', '光明园区', '壆岗园区', '测试园区', '正荣园区', '南京园区', '南岗园区', '燕罗园区',
  '博罗园区', '水田园区', '兰禾园区', '龙炎园区', '多喜乐园区', '宜居园区', '格永兴园区', '义乌园区',
  '德阳园区', '东莞锋威', '越南园区', '印度', '西丽园区', '禹州园区', '茂名园区', '惠州锋威园区',
  '赣州园区', '浙江锋威园区', '东莞锋威园区', '浙江欢朋园区', '程诚电子'
]

function RegionPage() {
  const { toast, show } = useToast()
  const [active, setActive] = useState('总部智慧园区')
  const [form, setForm] = useState({ parentCode: '', parentName: '', code: '', name: '', desc: '' })
  const [uploaded, setUploaded] = useState(false)

  return (
    <div className="iot-page">
      <div className="iot-region">
        <aside className="iot-card iot-region__tree">
          {regionAreas.map((a) => (
            <div key={a} className={`iot-region__item${active === a ? ' is-active' : ''}`} onClick={() => setActive(a)}>
              <i className="iot-region__dot" />{a}
            </div>
          ))}
        </aside>
        <section className="iot-card iot-region__form">
          <div className="iot-form-grid iot-form-grid--single iot-region__fields">
            <IotField label="上级空间编码" required><IotInput value={form.parentCode} onChange={(e) => setForm({ ...form, parentCode: e.target.value })} placeholder="请输入上级空间编码" /></IotField>
            <IotField label="上级空间名称" required><IotInput value={form.parentName} onChange={(e) => setForm({ ...form, parentName: e.target.value })} placeholder="请输入上级空间名称" /></IotField>
            <IotField label="区域空间编码" required><IotInput value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="请输入区域空间编码" /></IotField>
            <IotField label="区域空间名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="请输入区域空间名称" /></IotField>
            <IotField label="空间用途描述" required><IotTextarea rows={3} value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} placeholder="请输入空间用途描述" /></IotField>
            <IotField label="空间平面图">
              <div className="iot-region__upload" onClick={() => { setUploaded(true); show('上传成功') }}>
                {uploaded ? <span>已上传平面图</span> : <Plus size={18} />}
              </div>
            </IotField>
          </div>
          <div className="iot-form__btns">
            <button className="iot-btn iot-btn--primary" onClick={() => { if (!form.code.trim() || !form.name.trim()) { show('请填写区域空间编码和名称'); return } show('保存成功') }}>保 存</button>
          </div>
        </section>
      </div>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 运维大盘 */
function NetworkDashboard() {
  const [graph, setGraph] = useState('请选择')
  const { toast, show } = useToast()
  return (
    <div className="iot-page">
      <div className="iot-dashrow">
        <div className="iot-card iot-dashcard">
          <div className="iot-card__head">
            <b>设备在线率分析</b>
            <span className="iot-dashcard__range">近一月</span>
          </div>
          <div className="iot-chart-empty">
            <span className="iot-loading-dots"><i /><i /><i /></span>
          </div>
        </div>
        <div className="iot-card iot-dashcard">
          <div className="iot-card__head"><b>设备活跃度分析</b></div>
          <div className="iot-chart-empty">
            <span className="iot-chart-empty__axis" />
          </div>
        </div>
        <div className="iot-card iot-dashcard">
          <div className="iot-card__head"><b>近7日高频事件分析</b></div>
          <table className="iot-table">
            <thead><tr><th>事件名称</th><th>发生次数</th><th>事件等级</th><th style={{ width: 80 }}>操作</th></tr></thead>
            <tbody>
              <tr><td colSpan={4}><div className="iot-empty">暂无数据</div></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="iot-dashmap">
        <img src={new URL('../../assets/map-campus-clean.jpg', import.meta.url).href} alt="园区地图" />
        <button className="iot-dashmap__full" title="全屏" onClick={() => show('已进入全屏')}>
          <Maximize size={16} />
        </button>
        <div className="iot-dashmap__graph">
          <span>图形类型:</span>
          <select value={graph} onChange={(e) => setGraph(e.target.value)}>
            <option>请选择</option>
            <option>热力图</option>
            <option>点聚合图</option>
            <option>散点图</option>
          </select>
        </div>
        <div className="iot-dashmap__legend">
          <span><i className="is-on" />在线 927</span>
          <span><i className="is-off" />离线 26201</span>
        </div>
        <div className="iot-dashmap__zoom">
          <button onClick={() => show('放大')}>+</button>
          <button onClick={() => show('缩小')}>−</button>
        </div>
      </div>
      <ToastBox msg={toast} />
    </div>
  )
}
type NetComp = {
  uid: string
  name: string
  count: number
  protocol: string
  status: '启用' | '未启用'
  threads: string
  host: string
  port: string
  tls: '是' | '否'
  cert: string
  maxMsg: string
  desc: string
}

const NET_PROTOCOL: Record<string, string> = {
  HTTP客户端: 'HTTP_CLIENT',
  MQTT客户端: 'MQTT_CLIENT',
  MQTT服务: 'MQTT_SERVER',
  TCP服务: 'TCP_SERVER',
  CoAP客户端: 'COAP_CLIENT',
  HTTP服务: 'HTTP_SERVER',
  CoAP服务: 'COAP_SERVER',
  UDP服务: 'UDP_SERVER'
}

const netFormEmpty = { name: '', type: '', desc: '', threads: '2', host: '', port: '', tls: '否' as '是' | '否', cert: '', maxMsg: '' }

const netCompSeed: NetComp[] = [
  { name: '测试MQTT', count: 0, protocol: 'MQTT_SERVER', status: '未启用' },
  { name: '1测试20261126', count: 0, protocol: 'HTTP_CLIENT', status: '未启用' },
  { name: '汉王-人脸识别-石龙仔-网络组件', count: 1, protocol: 'HTTP_SERVER', status: '启用' },
  { name: '盛视-人脸识别-石龙仔-网络组件', count: 1, protocol: 'HTTP_SERVER', status: '启用' },
  { name: '大华-人脸识别-石龙仔-网络组件', count: 1, protocol: 'HTTP_SERVER', status: '启用' },
  { name: '海威达-人脸识别-石龙仔网络组件', count: 1, protocol: 'HTTP_SERVER', status: '启用' },
  { name: '海康-人脸识别-石龙仔网关组件', count: 1, protocol: 'HTTP_SERVER', status: '启用' },
  { name: '云天http-server-石龙仔园区', count: 1, protocol: 'HTTP_SERVER', status: '启用' },
  { name: 'PentestCompoment', count: 0, protocol: 'TCP_SERVER', status: '未启用' },
  { name: 'PentestCompoment', count: 0, protocol: 'TCP_SERVER', status: '启用' },
  { name: 'http测试网络组件', count: 0, protocol: 'HTTP_CLIENT', status: '未启用' },
  { name: 'coap服务组件', count: 1, protocol: 'COAP_SERVER', status: '启用' },
  { name: 'COAP客户端组件', count: 1, protocol: 'COAP_CLIENT', status: '启用' },
  { name: '测试coap', count: 0, protocol: 'COAP_SERVER', status: '未启用' },
  { name: '测试udp组件', count: 1, protocol: 'UDP_SERVER', status: '启用' },
  { name: '测试TCP', count: 1, protocol: 'TCP_SERVER', status: '启用' },
  { name: 'mqtt服务端测试', count: 1, protocol: 'MQTT_SERVER', status: '启用' },
  { name: 'mqtt组件测试', count: 1, protocol: 'MQTT_CLIENT', status: '未启用' },
  { name: '测试coap', count: 1, protocol: 'COAP_SERVER', status: '启用' },
  { name: 'http-server', count: 1, protocol: 'HTTP_SERVER', status: '启用' },
  { name: 'test', count: 1, protocol: 'HTTP_CLIENT', status: '启用' },
  { name: '安科瑞组件', count: 0, protocol: 'TCP_SERVER', status: '启用' },
  { name: '星纵-数据采集组件', count: 1, protocol: 'MQTT_CLIENT', status: '启用' },
  { name: '规则引擎-星纵网关', count: 1, protocol: 'MQTT_CLIENT', status: '未启用' },
  { name: '星纵物联MQTT组件', count: 0, protocol: 'MQTT_SERVER', status: '未启用' },
  { name: 'JT808Tcp组件', count: 0, protocol: 'TCP_SERVER', status: '启用' },
  { name: '森辉计量设备网络组件', count: 1, protocol: 'HTTP_CLIENT', status: '启用' },
  { name: '环境设备网络组件', count: 1, protocol: 'HTTP_CLIENT', status: '启用' },
  { name: '海威达门禁设备网络组件', count: 1, protocol: 'HTTP_CLIENT', status: '启用' },
  { name: '人脸门禁网络组件', count: 1, protocol: 'HTTP_CLIENT', status: '启用' },
  { name: '考勤设备网络组件', count: 1, protocol: 'HTTP_CLIENT', status: '启用' }
].map((c, i) => ({ uid: 'nc' + i, name: c.name, count: c.count, protocol: c.protocol, status: c.status as '启用' | '未启用', threads: '2', host: '127.0.0.1', port: '2201', tls: '否' as const, cert: '', maxMsg: '', desc: '' }))

function NetworkTypePage() {
  const { toast, show } = useToast()
  const [rows, setRows] = useState<NetComp[]>(netCompSeed)
  const [typeTab, setTypeTab] = useState('全部')
  const [keyword, setKeyword] = useState('')
  const [applied, setApplied] = useState('')
  const [page, setPage] = useState(1)
  const [size, setSize] = useState(8)
  const [jump, setJump] = useState('')
  const [confirm, setConfirm] = useState<null | { uid: string; action: '启动' | '停止' | '删除' }>(null)
  const [modal, setModal] = useState<null | { kind: 'add' | 'edit' | 'debug'; idx?: number }>(null)
  const [form, setForm] = useState(netFormEmpty)
  const [debugData, setDebugData] = useState({ payload: '', result: '', response: '' })

  const filtered = rows.filter((c) => {
    const okType = typeTab === '全部' || c.protocol === NET_PROTOCOL[typeTab]
    const okName = !applied || c.name.toLowerCase().includes(applied.toLowerCase())
    return okType && okName
  })
  const pages = Math.max(1, Math.ceil(filtered.length / size))
  const pageRows = filtered.slice((page - 1) * size, page * size)
  const goPage = (n: number) => {
    setPage(Math.min(Math.max(1, n), pages))
    setJump('')
  }
  const netTypeName = (protocol: string) => Object.keys(NET_PROTOCOL).find((k) => NET_PROTOCOL[k] === protocol) || ''
  const openAdd = () => {
    setForm(netFormEmpty)
    setModal({ kind: 'add' })
  }
  const openEdit = (idx: number) => {
    const c = rows[idx]
    setForm({ name: c.name, type: netTypeName(c.protocol), desc: c.desc, threads: c.threads, host: c.host, port: c.port, tls: c.tls, cert: c.cert, maxMsg: c.maxMsg })
    setModal({ kind: 'edit', idx })
  }
  const openDebug = (idx: number) => {
    setDebugData({ payload: '', result: '', response: '' })
    setModal({ kind: 'debug', idx })
  }
  const save = () => {
    if (!form.name.trim()) { show('请输入组件名称'); return }
    if (!form.type) { show('请选择组件类型'); return }
    if (modal?.kind === 'add') {
      setRows([{ uid: 'nc' + Date.now(), name: form.name, count: 0, protocol: NET_PROTOCOL[form.type], status: '未启用', threads: form.threads || '2', host: form.host || '127.0.0.1', port: form.port || '2201', tls: form.tls, cert: form.cert, maxMsg: form.maxMsg, desc: form.desc }, ...rows])
      setPage(1)
    } else if (modal?.kind === 'edit' && modal.idx !== undefined) {
      setRows(rows.map((c, i) => (i === modal.idx ? { ...c, name: form.name, threads: form.threads, host: form.host, port: form.port, tls: form.tls, cert: form.cert, maxMsg: form.maxMsg, desc: form.desc } : c)))
    }
    setModal(null)
    show('保存成功')
  }
  const runDebug = () => {
    if (!debugData.payload.trim()) { show('请输入推送数据'); return }
    setDebugData({ ...debugData, result: '成功', response: '{\n  "code": 200,\n  "message": "success"\n}' })
    show('调试成功')
  }
  const doConfirm = () => {
    if (!confirm) return
    if (confirm.action === '删除') {
      setRows(rows.filter((c) => c.uid !== confirm.uid))
      show('删除成功')
    } else {
      setRows(rows.map((c) => (c.uid === confirm.uid ? { ...c, status: confirm.action === '启动' ? '启用' : '未启用' } : c)))
      show('操作成功')
    }
    setConfirm(null)
  }

  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard iot-netfilter">
        <div className="iot-typetabs iot-typetabs--plain">
          <span>组件类型：</span>
          {['全部', 'HTTP客户端', 'MQTT客户端', 'MQTT服务', 'TCP服务', 'CoAP客户端', 'HTTP服务', 'CoAP服务', 'UDP服务'].map((t) => (
            <button key={t} className={typeTab === t ? 'is-active' : ''} onClick={() => { setTypeTab(t); setPage(1) }}>{t}</button>
          ))}
        </div>
        <div className="iot-netbar">
          <button className="iot-btn iot-btn--primary" onClick={openAdd}><Plus size={13} /> 新增</button>
          <span className="iot-netbar__label">配置名称：</span>
          <IotInput className="iot-input iot-input--sm iot-netbar__input" placeholder="请输入配置名称" value={keyword} onChange={(e) => setKeyword(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { setApplied(keyword.trim()); setPage(1) } }} />
          <button className="iot-btn iot-btn--primary" onClick={() => { setApplied(keyword.trim()); setPage(1) }}>查 询</button>
        </div>
      </div>

      <div className="iot-netgrid">
        {pageRows.map((c) => {
          const idx = rows.indexOf(c)
          const actions: ('启动' | '停止' | '编辑' | '调试' | '删除')[] = c.status === '启用' ? ['停止', '编辑', '调试'] : ['启动', '编辑', '调试', '删除']
          return (
            <section className="iot-netcard" key={c.uid}>
              <div className="iot-netcard__head">
                <span className="iot-netcard__handle"><i /><i /><i /><i /><i /><i /></span>
                <span className={`iot-netcard__status ${c.status === '启用' ? 'is-on' : 'is-off'}`}>{c.status}</span>
              </div>
              <div className="iot-netcard__body">
                <span className="iot-netcard__icon"><i /><i /><i /><i /></span>
                <div className="iot-netcard__name" title={c.name}>{c.name}</div>
                <div className="iot-netcard__count"><a onClick={() => show(`查看网关服务（${c.count}）`)}>{c.count}</a></div>
                <span className="iot-netcard__protocol">{c.protocol}</span>
              </div>
              <div className="iot-netmenu">
                {actions.map((a) => (
                  <button key={a} onClick={() => {
                    if (a === '编辑') openEdit(idx)
                    else if (a === '调试') openDebug(idx)
                    else setConfirm({ uid: c.uid, action: a })
                  }}>{a}</button>
                ))}
              </div>
              {confirm?.uid === c.uid && (
                <div className="iot-netpop">
                  <p>{confirm.action === '删除' ? '确定删除此组件吗？' : `确认${confirm.action}吗?`}</p>
                  <div className="iot-netpop__btns">
                    <button onClick={() => setConfirm(null)}>取 消</button>
                    <button className="is-primary" onClick={doConfirm}>确 定</button>
                  </div>
                </div>
              )}
            </section>
          )
        })}
      </div>

      {filtered.length > size && (
        <div className="iot-gwpager iot-netpager">
          <button disabled={page <= 1} onClick={() => goPage(page - 1)}>‹</button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button key={n} className={page === n ? 'is-active' : ''} onClick={() => goPage(n)}>{n}</button>
          ))}
          <button disabled={page >= pages} onClick={() => goPage(page + 1)}>›</button>
          <select value={size} onChange={(e) => { setSize(Number(e.target.value)); setPage(1) }}>
            {[8, 16, 32, 64].map((n) => <option key={n} value={n}>{n} 条/页</option>)}
          </select>
          <span>跳至</span>
          <input className="iot-gwpager__jump" value={jump} onChange={(e) => setJump(e.target.value.replace(/\D/g, ''))} onKeyDown={(e) => { if (e.key === 'Enter' && jump) goPage(Number(jump)) }} />
          <span>页</span>
        </div>
      )}

      <IotModal open={!!modal && modal.kind !== 'debug'} title={modal?.kind === 'edit' ? '编辑网络组件' : '新建网络组件'} width={640} onClose={() => setModal(null)}
        footer={<>
          <button className="iot-btn" onClick={() => setModal(null)}>取 消</button>
          <button className="iot-btn iot-btn--primary" onClick={save}>保 存</button>
        </>}
      >
        {modal?.kind === 'add' && (
          <div className="iot-form-grid">
            <IotField label="组件名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="请输入" /></IotField>
            <IotField label="组件类型" required><IotSelect options={Object.keys(NET_PROTOCOL)} placeholder="请选择" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} /></IotField>
            <IotField label="描述(最多100字符)" wide><IotTextarea rows={3} maxLength={100} value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} placeholder="请输入" /></IotField>
          </div>
        )}
        {modal?.kind === 'edit' && (
          <div className="iot-form-grid">
            <IotField label="组件名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="请输入" /></IotField>
            <IotField label="组件类型" required><IotInput disabled value={form.type} /></IotField>
            <IotField label="线程数"><IotInput value={form.threads} onChange={(e) => setForm({ ...form, threads: e.target.value })} /></IotField>
            <IotField label="HOST" required><IotInput value={form.host} onChange={(e) => setForm({ ...form, host: e.target.value })} placeholder="请输入" /></IotField>
            <IotField label="端口" required><IotInput value={form.port} onChange={(e) => setForm({ ...form, port: e.target.value })} placeholder="请输入" /></IotField>
            <IotField label="TLS">
              <div className="iot-radio-row">
                {['是', '否'].map((v) => (
                  <label key={v}><input type="radio" checked={form.tls === v} onChange={() => setForm({ ...form, tls: v as '是' | '否' })} />{v}</label>
                ))}
              </div>
            </IotField>
            <IotField label="证书"><IotSelect options={['默认证书']} placeholder="请选择" value={form.cert} onChange={(e) => setForm({ ...form, cert: e.target.value })} /></IotField>
            <IotField label="最大消息长度"><IotInput value={form.maxMsg} onChange={(e) => setForm({ ...form, maxMsg: e.target.value })} /></IotField>
            <IotField label="描述(最多100字符)" wide><IotTextarea rows={3} maxLength={100} value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} placeholder="请输入" /></IotField>
          </div>
        )}
      </IotModal>

      <IotModal open={modal?.kind === 'debug'} title="组件调试" width={640} onClose={() => setModal(null)}
        footer={<>
          <button className="iot-btn" onClick={() => setModal(null)}>取 消</button>
          <button className="iot-btn iot-btn--primary" onClick={() => { setModal(null); show('调试完成') }}>确 定</button>
        </>}
      >
        <div className="iot-form-grid iot-form-grid--single">
          <IotField label="组件类型" required>
            <div className="iot-inline iot-inline--fill">
              <IotInput disabled value={modal?.idx !== undefined ? netTypeName(rows[modal.idx]?.protocol || '') : ''} />
              <button className="iot-btn iot-btn--primary" onClick={runDebug}>调 试</button>
            </div>
          </IotField>
          <IotField label="推送数据" required><IotInput value={debugData.payload} onChange={(e) => setDebugData({ ...debugData, payload: e.target.value })} /></IotField>
          <IotField label="调试结果"><IotInput disabled value={debugData.result} /></IotField>
          <IotField label="返回内容"><IotTextarea rows={5} disabled value={debugData.response} /></IotField>
        </div>
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 实时预览 */
function GatewayLive() {
  const { toast, show } = useToast()
  const [split, setSplit] = useState(4)
  const [selected, setSelected] = useState(3)
  const [nodeOpen, setNodeOpen] = useState(true)
  const [clearAsk, setClearAsk] = useState(false)
  const count = split === 1 ? 1 : split === 4 ? 4 : split === 9 ? 9 : 16

  return (
    <div className="iot-live">
      <div className="iot-live__main">
        <div className={`iot-live__grid iot-live__grid--${split}`}>
          {Array.from({ length: count }, (_, i) => (
            <div key={i} className={`iot-live__cell${selected === i ? ' is-active' : ''}`} onClick={() => setSelected(i)}>
              <Video size={38} />
              <span>暂无内容</span>
            </div>
          ))}
        </div>
        <div className="iot-live__toolbar">
          <div className="iot-inline">
            <button className="iot-iconbtn" title="关闭" onClick={() => show('已关闭全部预览')}>✕</button>
            <span className="iot-live__dots"><i /><i /><i /><i /></span>
          </div>
          <div className="iot-inline">
            <button className={`iot-live__layout${split === 4 ? ' is-active' : ''}`} onClick={() => setSplit(4)}><i /><i /><i /><i /></button>
            <button className={`iot-live__layout${split === 9 ? ' is-active' : ''}`} onClick={() => setSplit(9)}><i /><i /><i /><i /><i /><i /><i /><i /><i /></button>
          </div>
        </div>
      </div>

      <aside className="iot-live__side">
        <section className="iot-card iot-live__panel">
          <div className="iot-live__panelhead"><b>设备列表</b><a onClick={() => setClearAsk(true)}>清空播放记录</a></div>
          <div className="iot-live__search">
            <IotInput className="iot-input iot-input--sm" placeholder="请输入设备/空间区域名称" />
            <Search size={13} />
          </div>
          <div className="iot-live__node" onClick={() => setNodeOpen(!nodeOpen)}>
            {nodeOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
            <Box size={13} /> 总部智慧园区 (0/0)
          </div>
        </section>
        <section className="iot-card iot-live__panel iot-live__panel--play">
          <div className="iot-live__panelhead"><b>播放信息</b></div>
          <div className="iot-live__empty"><Video size={34} /><span>暂无内容</span></div>
        </section>
      </aside>

      <IotModal open={clearAsk} title="提示" width={420} onClose={() => setClearAsk(false)}
        footer={<>
          <button className="iot-btn" onClick={() => setClearAsk(false)}>取 消</button>
          <button className="iot-btn iot-btn--primary" onClick={() => { setClearAsk(false); show('已清空播放记录') }}>确 定</button>
        </>}
      >
        <p className="iot-confirm-text">确认清空播放记录？</p>
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 事件配置 */
type Trigger = { device: string; kind: string; prop: string; op: string; value: string }
type Action = { kind: string; target: string }

function EventConfigPage() {
  const spec = iotListSpecs.eventConfig
  const { toast, show } = useToast()
  const [rows, setRows] = useState<Row[]>(() => spec.rows.map((r) => Object.fromEntries(spec.columns.map((c, i) => [c, r[i] || '']))))
  const [keyword, setKeyword] = useState('')
  const [modal, setModal] = useState<null | { kind: 'form' | 'view' | 'confirm' | 'execute'; title: string; idx?: number; op?: string }>(null)
  const [form, setForm] = useState({ name: '', level: '一般事件等级', type: '一般事件类型', desc: '', trigger: '设备触发', cron: '', debounce: '关闭', time: '', unit: '分钟' })
  const [triggers, setTriggers] = useState<Trigger[]>([{ device: '', kind: '属性', prop: '', op: '等于(=)', value: '' }])
  const [actions, setActions] = useState<Action[]>([{ kind: '消息通知', target: '邮件通知' }])
  const [failActions, setFailActions] = useState<Action[]>([])

  const openAdd = () => {
    setForm({ name: '', level: '一般事件等级', type: '一般事件类型', desc: '', trigger: '设备触发', cron: '', debounce: '关闭', time: '', unit: '分钟' })
    setTriggers([{ device: '', kind: '属性', prop: '', op: '等于(=)', value: '' }])
    setActions([{ kind: '消息通知', target: '邮件通知' }])
    setFailActions([])
    setModal({ kind: 'form', title: '新增事件配置' })
  }
  const save = () => {
    if (!form.name.trim()) { show('事件名称不能为空'); return }
    const next = rows.slice()
    const row: Row = { 事件名称: form.name, 事件等级: form.level, 事件类型: form.type, 触发类型: form.trigger, 事件状态: '已启动', 创建时间: nowText() }
    if (modal?.idx !== undefined) next[modal.idx] = { ...next[modal.idx], ...row }
    else next.unshift(row)
    setRows(next)
    setModal(null)
    show('保存成功')
  }

  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <IotInput className="iot-input iot-input--sm" placeholder="事件名称" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
            <IotSelect className="iot-input iot-input--sm" options={['一般事件等级', 'test']} placeholder="事件等级" />
            <IotSelect className="iot-input iot-input--sm" options={['一般事件类型', 'shijian_skg']} placeholder="事件类型" />
            <button className="iot-btn iot-btn--primary" onClick={() => show('查询完成')}>查 询</button>
            <button className="iot-btn" onClick={() => setKeyword('')}>重 置</button>
          </div>
        </div>
      </div>
      <div className="iot-card">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <button className="iot-btn iot-btn--primary" onClick={openAdd}>+ 新增</button>
          </div>
        </div>
        <table className="iot-table">
          <thead><tr>{spec.columns.map((c) => <th key={c}>{c}</th>)}<th>操作</th></tr></thead>
          <tbody>
            {rows.filter((r) => !keyword || r['事件名称'].includes(keyword)).map((r, i) => (
              <tr key={r['事件名称'] + i}>
                {spec.columns.map((c) => (
                  <td key={c}>
                    {c === '事件状态' ? <span className={`iot-tag ${r[c] === '已启动' ? 'iot-tag--green' : 'iot-tag--gray'}`}>{r[c]}</span> : r[c]}
                  </td>
                ))}
                <td className="iot-ops">
                  <a onClick={() => setModal({ kind: 'view', title: '查看事件配置', idx: i })}>查看</a>
                  <a onClick={() => {
                    setForm({ name: r['事件名称'], level: r['事件等级'], type: r['事件类型'], desc: '', trigger: r['触发类型'], cron: '', debounce: '关闭', time: '', unit: '分钟' })
                    setModal({ kind: 'form', title: '编辑事件配置', idx: i })
                  }}>编辑</a>
                  <a onClick={() => setModal({ kind: 'confirm', title: r['事件状态'] === '已启动' ? '确认停用？' : '确认启动？', idx: i, op: r['事件状态'] === '已启动' ? '停用' : '启用' })}>{r['事件状态'] === '已启动' ? '停用' : '启用'}</a>
                  <a onClick={() => { setModal({ kind: 'execute', title: '执行事件', idx: i }) }}>执行</a>
                  <a onClick={() => setModal({ kind: 'confirm', title: '确认删除？', idx: i, op: '删除' })}>删除</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <IotModal open={!!modal} title={modal?.title || ''} width={modal?.kind === 'form' ? 780 : 560} onClose={() => setModal(null)}
        footer={
          modal?.kind === 'view' ? (
            <button className="iot-btn iot-btn--primary" onClick={() => setModal(null)}>关闭</button>
          ) : (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                if (modal?.kind === 'form') save()
                else if (modal?.kind === 'confirm' && modal.idx !== undefined) {
                  if (modal.op === '删除') setRows(rows.filter((_, i) => i !== modal.idx))
                  else {
                    const next = rows.slice()
                    next[modal.idx] = { ...next[modal.idx], 事件状态: next[modal.idx]['事件状态'] === '已启动' ? '已停止' : '已启动' }
                    setRows(next)
                  }
                  show('操作成功')
                  setModal(null)
                } else setModal(null)
              }}>确定</button>
            </>
          )
        }
      >
        {modal?.kind === 'form' && (
          <div className="iot-eventform">
            <h4 className="iot-subtitle">基础信息</h4>
            <div className="iot-form-grid">
              <IotField label="事件名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="输入事件名称" /></IotField>
              <IotField label="事件等级"><IotSelect options={['一般事件等级', 'test']} value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} /></IotField>
              <IotField label="事件类型"><IotSelect options={['一般事件类型', 'shijian_skg']} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} /></IotField>
              <IotField label="说明" wide><IotTextarea rows={2} value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} /></IotField>
            </div>

            <h4 className="iot-subtitle">触发条件</h4>
            <div className="iot-radio-row">
              {['设备触发', '定时触发', '手动触发'].map((t) => (
                <label key={t}><input type="radio" checked={form.trigger === t} onChange={() => setForm({ ...form, trigger: t })} />{t}</label>
              ))}
            </div>
            {form.trigger === '设备触发' && (
              <div className="iot-builder">
                {triggers.map((t, i) => (
                  <div className="iot-builder__row" key={i}>
                    <IotSelect options={['3#6F-X23', '3#6F-X29', 'A栋大堂']} placeholder="请选择设备" value={t.device} onChange={(e) => { const n = triggers.slice(); n[i] = { ...t, device: e.target.value }; setTriggers(n) }} />
                    <IotSelect options={['属性', '事件']} value={t.kind} onChange={(e) => { const n = triggers.slice(); n[i] = { ...t, kind: e.target.value }; setTriggers(n) }} />
                    <IotInput placeholder="选择类型，如：属性/事件" value={t.prop} onChange={(e) => { const n = triggers.slice(); n[i] = { ...t, prop: e.target.value }; setTriggers(n) }} />
                    <IotSelect options={['等于(=)', '不等于(!=)', '大于等于(≥)', '小于等于(≤)']} value={t.op} onChange={(e) => { const n = triggers.slice(); n[i] = { ...t, op: e.target.value }; setTriggers(n) }} />
                    <IotInput placeholder="过滤条件值" value={t.value} onChange={(e) => { const n = triggers.slice(); n[i] = { ...t, value: e.target.value }; setTriggers(n) }} />
                    <button className="iot-linkbtn" onClick={() => setTriggers(triggers.filter((_, k) => k !== i))}>删除</button>
                  </div>
                ))}
                <button className="iot-btn" onClick={() => setTriggers([...triggers, { device: '', kind: '属性', prop: '', op: '等于(=)', value: '' }])}>+ 新增触发器</button>
              </div>
            )}
            {form.trigger === '定时触发' && (
              <div className="iot-form-grid">
                <IotField label="Cron表达式" wide>
                  <div className="iot-inline">
                    <IotInput value={form.cron} onChange={(e) => setForm({ ...form, cron: e.target.value })} placeholder="请输入Cron表达式" />
                    <button className="iot-btn" onClick={() => setForm({ ...form, cron: '0 0 8 * * ?' })}>选取生成cron表达式</button>
                  </div>
                </IotField>
              </div>
            )}
            {form.trigger === '手动触发' && <p className="iot-hint">完成配置后手动触发，无需填写</p>}

            <h4 className="iot-subtitle">告警防抖</h4>
            <div className="iot-inline">
              <IotSelect options={['关闭', '连续告警防抖', '非连续告警防抖']} value={form.debounce} onChange={(e) => setForm({ ...form, debounce: e.target.value })} />
              {form.debounce !== '关闭' && (
                <>
                  <IotInput type="number" placeholder="时间" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
                  <IotSelect options={['分钟', '小时']} value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} />
                </>
              )}
            </div>

            <h4 className="iot-subtitle">执行动作</h4>
            <p className="iot-hint">若满足触发条件，执行以下动作：</p>
            <ActionBuilder actions={actions} setActions={setActions} />
            <p className="iot-hint">若未满足触发条件，执行以下动作：</p>
            <ActionBuilder actions={failActions} setActions={setFailActions} />
          </div>
        )}
        {modal?.kind === 'view' && modal.idx !== undefined && (
          <>
            <DetailGrid row={rows[modal.idx]} />
            <h4 className="iot-subtitle">触发条件</h4>
            <p className="iot-view-line">设备触发：设备离线 等于(=) 1</p>
            <h4 className="iot-subtitle">执行动作</h4>
            <p className="iot-view-line">消息通知：邮件通知</p>
          </>
        )}
        {modal?.kind === 'confirm' && <p className="iot-confirm-text">{modal.title}</p>}
        {modal?.kind === 'execute' && <p className="iot-confirm-text">执行成功! 正在执行下发到设备，可能存在时延...</p>}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

function ActionBuilder({ actions, setActions }: { actions: Action[]; setActions: (a: Action[]) => void }) {
  return (
    <div className="iot-builder">
      {actions.map((a, i) => (
        <div className="iot-builder__row" key={i}>
          <IotSelect options={['消息通知', '事件转发', '指令下发', '告警解除']} value={a.kind} onChange={(e) => { const n = actions.slice(); n[i] = { ...a, kind: e.target.value }; setActions(n) }} />
          <IotInput placeholder="参数名称" value={a.target} onChange={(e) => { const n = actions.slice(); n[i] = { ...a, target: e.target.value }; setActions(n) }} />
          <button className="iot-linkbtn" onClick={() => setActions(actions.filter((_, k) => k !== i))}>删除</button>
        </div>
      ))}
      <button className="iot-btn" onClick={() => setActions([...actions, { kind: '消息通知', target: '' }])}>+ 新增执行动作</button>
    </div>
  )
}

/* ========================================================= 事件类型（树形列表） */
type TypeNode = { id: string; name: string; source: string; count: string; desc: string; children?: TypeNode[] }

const eventTypeTree: TypeNode[] = [
  {
    id: 't-general',
    name: '一般事件类型',
    source: '-',
    count: '14',
    desc: '',
    children: [
      { id: 't-offline', name: '设备离线', source: '-', count: '6', desc: '' },
      { id: 't-access', name: '门禁异常', source: '-', count: '8', desc: '' }
    ]
  },
  { id: 't-skg', name: 'shijian_skg', source: '', count: '1241', desc: '0' }
]

function EventTypePage() {
  const { toast, show } = useToast()
  const [tree, setTree] = useState<TypeNode[]>(eventTypeTree)
  const [expanded, setExpanded] = useState<string[]>(['t-general'])
  const [keyword, setKeyword] = useState('')
  const [modal, setModal] = useState<null | { kind: 'form' | 'confirm'; title: string; id?: string; parentId?: string; row?: TypeNode }>(null)
  const [form, setForm] = useState({ name: '', source: '', desc: '' })

  const updateNode = (nodes: TypeNode[], id: string, next: TypeNode): TypeNode[] =>
    nodes.map((n) => (n.id === id ? { ...next, children: n.children } : n.children ? { ...n, children: updateNode(n.children, id, next) } : n))
  const removeNode = (nodes: TypeNode[], id: string): TypeNode[] =>
    nodes.filter((n) => n.id !== id).map((n) => (n.children ? { ...n, children: removeNode(n.children, id) } : n))
  const addChild = (nodes: TypeNode[], parentId: string, node: TypeNode): TypeNode[] =>
    nodes.map((n) => (n.id === parentId ? { ...n, children: [...(n.children || []), node] } : n.children ? { ...n, children: addChild(n.children, parentId, node) } : n))

  const openForm = (row?: TypeNode, parentId?: string) => {
    setForm({ name: row ? row.name : '', source: row ? row.source : '', desc: row ? row.desc : '' })
    setModal({ kind: 'form', title: row ? '编辑事件类型' : parentId ? '添加子类型' : '新增事件类型', id: row?.id, parentId, row })
  }
  const save = () => {
    if (!form.name.trim()) { show('请输入类型名称'); return }
    if (modal?.id) {
      setTree(updateNode(tree, modal.id, { id: modal.id, name: form.name, source: form.source, count: modal.row?.count || '0', desc: form.desc }))
    } else {
      const node = { id: 't' + Date.now(), name: form.name, source: form.source, count: '0', desc: form.desc }
      if (modal?.parentId) {
        setTree(addChild(tree, modal.parentId, node))
        setExpanded([...expanded, modal.parentId])
      } else setTree([...tree, node])
    }
    setModal(null)
    show('保存成功')
  }

  const flat: { node: TypeNode; depth: number }[] = []
  const walk = (nodes: TypeNode[], depth: number) => {
    nodes.filter((n) => !keyword || n.name.includes(keyword)).forEach((n) => {
      flat.push({ node: n, depth })
      if (n.children && expanded.includes(n.id)) walk(n.children, depth + 1)
    })
  }
  walk(tree, 0)

  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <IotInput className="iot-input iot-input--sm" placeholder="类型" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
            <IotInput className="iot-input iot-input--sm" placeholder="来源" />
            <button className="iot-btn iot-btn--primary" onClick={() => show('查询完成')}>查 询</button>
            <button className="iot-btn" onClick={() => setKeyword('')}>重 置</button>
          </div>
          <div className="iot-toolbar__right">
            <button className="iot-btn iot-btn--primary" onClick={() => openForm()}>+ 新增</button>
          </div>
        </div>
      </div>
      <div className="iot-card">
        <table className="iot-table iot-table--tree">
          <thead><tr><th>类型</th><th>来源</th><th>事件数量</th><th>说明</th><th style={{ width: 230 }}>操作</th></tr></thead>
          <tbody>
            {flat.map(({ node, depth }) => (
              <tr key={node.id}>
                <td>
                  <span className="iot-treecell" style={{ paddingLeft: depth * 22 }}>
                    {node.children && node.children.length > 0 ? (
                      <button className="iot-expand" onClick={() => setExpanded(expanded.includes(node.id) ? expanded.filter((k) => k !== node.id) : [...expanded, node.id])}>
                        {expanded.includes(node.id) ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                      </button>
                    ) : (
                      <i className="iot-expand iot-expand--placeholder" />
                    )}
                    {node.name}
                  </span>
                </td>
                <td>{node.source}</td><td>{node.count}</td><td>{node.desc}</td>
                <td className="iot-ops">
                  <a onClick={() => openForm(node)}>编辑</a>
                  {depth === 0 && <a onClick={() => openForm(undefined, node.id)}>添加子类型</a>}
                  <a onClick={() => setModal({ kind: 'confirm', title: '确认删除？', id: node.id })}>删除</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="iot-pager">
          <span>共 {flat.length} 条记录 第 1/1页</span>
          <button disabled>‹</button><button className="is-active">1</button><button disabled>›</button>
          <select><option>10 条/页</option></select>
        </div>
      </div>

      <IotModal open={!!modal} title={modal?.title || ''} width={480} onClose={() => setModal(null)}
        footer={modal?.kind === 'confirm' ? (
          <>
            <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
            <button className="iot-btn iot-btn--primary" onClick={() => { if (modal.id) setTree(removeNode(tree, modal.id)); setModal(null); show('删除成功') }}>确定</button>
          </>
        ) : (
          <>
            <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
            <button className="iot-btn iot-btn--primary" onClick={save}>确定</button>
          </>
        )}
      >
        {modal?.kind === 'confirm' && <p className="iot-confirm-text">确认删除？</p>}
        {modal?.kind === 'form' && (
          <div className="iot-form-grid iot-form-grid--single">
            <IotField label="类型名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="请输入类型名称" /></IotField>
            <IotField label="来源"><IotInput value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} placeholder="请输入来源" /></IotField>
            <IotField label="说明"><IotTextarea rows={3} value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} /></IotField>
          </div>
        )}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 事件日志 */
function EventLogPage() {
  const spec = iotListSpecs.eventLog
  const { toast, show } = useToast()
  const [rows, setRows] = useState<Row[]>(() => spec.rows.map((r) => Object.fromEntries(spec.columns.map((c, i) => [c, r[i] || '']))))
  const [modal, setModal] = useState<null | { kind: 'detail' | 'process'; title: string; idx?: number }>(null)
  const [result, setResult] = useState('')

  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar iot-toolbar--wrap">
          <IotInput className="iot-input iot-input--sm" placeholder="请输入事件名称" />
          <IotSelect className="iot-input iot-input--sm" options={['一般事件等级', 'test']} placeholder="请选择事件等级" />
          <IotSelect className="iot-input iot-input--sm" options={['一般事件类型', 'shijian_skg']} placeholder="请选择事件类型" />
          <IotInput className="iot-input iot-input--sm" type="datetime-local" />
          <IotSelect className="iot-input iot-input--sm" options={['未处理', '已处理', '系统自动处理']} placeholder="事件状态" />
          <button className="iot-btn iot-btn--primary" onClick={() => show('查询完成')}>查询</button>
          <button className="iot-btn" onClick={() => show('已重置')}>重置</button>
        </div>
      </div>
      <div className="iot-card">
        <table className="iot-table">
          <thead><tr>{spec.columns.map((c) => <th key={c}>{c}</th>)}<th>操作</th></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {spec.columns.map((c) => (
                  <td key={c}>{c === '处理状态' ? <StatusTag value={r[c]} /> : r[c]}</td>
                ))}
                <td className="iot-ops">
                  <a onClick={() => setModal({ kind: 'detail', title: '事件详情', idx: i })}>详情</a>
                  <a onClick={() => { setResult(''); setModal({ kind: 'process', title: '告警处理结果', idx: i }) }}>处理</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="iot-pager"><span>共 {rows.length} 条数据</span><button disabled>‹</button><button className="is-active">1</button><button disabled>›</button></div>
      </div>

      <IotModal open={!!modal} title={modal?.title || ''} width={640} onClose={() => setModal(null)}
        footer={
          modal?.kind === 'process' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                if (!result.trim()) { show('请输入处理结果'); return }
                if (modal.idx !== undefined) {
                  const next = rows.slice()
                  next[modal.idx] = { ...next[modal.idx], 处理状态: '已处理' }
                  setRows(next)
                }
                setModal(null)
                show('保存成功')
              }}>确定</button>
            </>
          ) : (
            <button className="iot-btn iot-btn--primary" onClick={() => setModal(null)}>关闭</button>
          )
        }
      >
        {modal?.kind === 'detail' && modal.idx !== undefined && (
          <>
            <h4 className="iot-subtitle">事件信息</h4>
            <div className="iot-detail-grid">
              <div><span>事件名称</span><b>{rows[modal.idx]['事件名称']}</b></div>
              <div><span>时间</span><b>{rows[modal.idx]['告警时间']}</b></div>
              <div><span>事件等级</span><b>{rows[modal.idx]['事件等级']}</b></div>
              <div><span>事件类型</span><b>{rows[modal.idx]['事件类型']}</b></div>
              <div className="iot-detail-grid__wide"><span>事件内容</span><b>设备离线超过 5 分钟，触发离线告警</b></div>
            </div>
            <h4 className="iot-subtitle">设备信息</h4>
            <div className="iot-detail-grid">
              <div><span>产品名称</span><b>海威视-门禁产品</b></div>
              <div><span>设备编码</span><b>1000027$1$0$164</b></div>
              <div><span>设备名称</span><b>3#6F-X23</b></div>
              <div><span>所属机构</span><b>信息中心</b></div>
              <div><span>行政区划</span><b>深圳市南山区</b></div>
              <div><span>设备地址</span><b>A栋6层</b></div>
            </div>
            <h4 className="iot-subtitle">处理记录</h4>
            <table className="iot-table">
              <thead><tr><th>处理时间</th><th>处理人</th><th>处理结果</th></tr></thead>
              <tbody><tr><td>2026-04-30 11:45:00</td><td>管理员</td><td>已现场排查恢复</td></tr></tbody>
            </table>
          </>
        )}
        {modal?.kind === 'process' && (
          <IotField label="处理结果" required wide hint="处理结果不超过100个字符">
            <IotTextarea rows={4} value={result} maxLength={100} onChange={(e) => setResult(e.target.value)} placeholder="请输入处理结果" />
          </IotField>
        )}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 采集器 */
const collectorSeed = [
  { name: '12P03-1', status: '未启用', log: '开启' },
  { name: '12P02-1', status: '未启用', log: '开启' },
  { name: '12P01-1', status: '未启用', log: '开启' },
  { name: '2G11', status: '未启用', log: '开启' },
  { name: '2G09', status: '未启用', log: '开启' },
  { name: '2G08', status: '未启用', log: '开启' },
  { name: '2G07', status: '未启用', log: '开启' },
  { name: '2G05', status: '未启用', log: '开启' },
  { name: '2G04', status: '未启用', log: '开启' },
  { name: '2G03', status: '未启用', log: '开启' },
  { name: '2G01', status: '未启用', log: '开启' },
  { name: '1G23', status: '未启用', log: '开启' },
  { name: '1G18', status: '未启用', log: '开启' }
]

function CollectorPage() {
  const { toast, show } = useToast()
  const [rows, setRows] = useState<Row[]>(collectorSeed.map((r) => ({ 采集器名称: r.name, 采集器状态: r.status, 日志存储: r.log, 说明: '-' })))
  const [variableRow, setVariableRow] = useState<Row | null>(null)
  const [modal, setModal] = useState<null | { kind: 'form' | 'confirm' | 'runtime'; title: string; idx?: number }>(null)
  const [form, setForm] = useState({ channel: 'test', name: '', log: '开启', desc: '' })
  const [kw, setKw] = useState('')
  const [stateFilter, setStateFilter] = useState('')
  const [applied, setApplied] = useState({ kw: '', state: '' })
  const [treeKw, setTreeKw] = useState('')
  const [page, setPage] = useState(1)
  const size = 10

  if (variableRow) return <VariablePage collector={variableRow['采集器名称']} onBack={() => setVariableRow(null)} />

  const filtered = rows.filter((r) =>
    (!applied.kw || r['采集器名称'].toLowerCase().includes(applied.kw.toLowerCase())) &&
    (!applied.state || r['采集器状态'] === applied.state)
  )
  const pages = Math.max(1, Math.ceil(filtered.length / size))
  const pageRows = filtered.slice((page - 1) * size, page * size)
  const treeItems = ['test', 'test', 'test', 'test', 'test', 'test'].filter((t) => !treeKw || t.includes(treeKw))

  return (
    <div className="iot-page">
      <div className="iot-collector">
        <aside className="iot-card iot-collector__tree">
          <div className="iot-collector__search">
            <IotInput className="iot-input iot-input--sm" placeholder="请输入" value={treeKw} onChange={(e) => setTreeKw(e.target.value)} />
            <Search size={13} />
          </div>
          <div className="iot-tree">
            <div className="iot-tree__root"><i className="iot-tree__dot" />安科瑞电表</div>
            {treeItems.map((t, i) => (
              <div className="iot-tree__item" key={i}>
                <span>{t}</span>
                <a onClick={() => show('编辑节点')}><Pencil size={12} /></a>
              </div>
            ))}
          </div>
        </aside>

        <div className="iot-collector__main">
          <div className="iot-card iot-filtercard">
            <div className="iot-toolbar">
              <div className="iot-toolbar__left">
                <span className="iot-filter-label">采集器名称：</span>
                <IotInput className="iot-input iot-input--sm" placeholder="请输入" value={kw} onChange={(e) => setKw(e.target.value)} />
                <span className="iot-filter-label" style={{ marginLeft: 24 }}>采集器状态：</span>
                <IotSelect className="iot-input iot-input--sm iot-sel--160" options={['未启用', '启用']} placeholder="请选择" value={stateFilter} onChange={(e) => setStateFilter(e.target.value)} />
              </div>
              <div className="iot-toolbar__right">
                <button className="iot-btn" onClick={() => { setKw(''); setStateFilter(''); setApplied({ kw: '', state: '' }); setPage(1) }}>重 置</button>
                <button className="iot-btn iot-btn--primary" onClick={() => { setApplied({ kw: kw.trim(), state: stateFilter }); setPage(1) }}>查 询</button>
              </div>
            </div>
          </div>

          <div className="iot-card">
            <div className="iot-toolbar">
              <div className="iot-toolbar__left">
                <button className="iot-btn iot-btn--primary" onClick={() => { setForm({ channel: 'test', name: '', log: '开启', desc: '' }); setModal({ kind: 'form', title: '新增采集器' }) }}><Plus size={13} /> 新增</button>
              </div>
            </div>
            <table className="iot-table">
              <thead><tr><th>采集器名称</th><th>采集器状态</th><th>日志存储</th><th>说明</th><th style={{ width: 300 }}>操作</th></tr></thead>
              <tbody>
                {pageRows.map((r) => {
                  const i = rows.indexOf(r)
                  return (
                    <tr key={r['采集器名称'] + i}>
                      <td>{r['采集器名称']}</td>
                      <td><span className={`iot-statedot ${r['采集器状态'] === '启用' ? 'is-on' : 'is-off'}`}>{r['采集器状态']}</span></td>
                      <td><span className={`iot-statedot ${r['日志存储'] === '开启' ? 'is-on' : 'is-off'}`}>{r['日志存储']}</span></td>
                      <td>{r['说明']}</td>
                      <td className="iot-ops">
                        <a onClick={() => {
                          const next = rows.slice()
                          next[i] = { ...r, 采集器状态: r['采集器状态'] === '未启用' ? '启用' : '未启用' }
                          setRows(next)
                          show(r['采集器状态'] === '未启用' ? '启用成功' : '停用成功')
                        }}>{r['采集器状态'] === '未启用' ? '启用' : '停用'}</a>
                        <a onClick={() => { setForm({ channel: 'test', name: r['采集器名称'], log: r['日志存储'], desc: r['说明'] }); setModal({ kind: 'form', title: '编辑采集器', idx: i }) }}>编辑</a>
                        <a onClick={() => setModal({ kind: 'confirm', title: '确认删除该点位？', idx: i })}>删除</a>
                        <a onClick={() => setModal({ kind: 'runtime', title: '运行状态', idx: i })}>运行状态</a>
                        <a onClick={() => setVariableRow(r)}>变量管理</a>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <div className="iot-gwpager iot-netpager">
              <span>共 {filtered.length} 条记录</span><span>第 {page}/{pages}页</span>
              <button disabled={page <= 1} onClick={() => setPage(page - 1)}>‹</button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button key={n} className={page === n ? 'is-active' : ''} onClick={() => setPage(n)}>{n}</button>
              ))}
              <button disabled={page >= pages} onClick={() => setPage(page + 1)}>›</button>
              <select defaultValue="10" onChange={(e) => { setPage(1); void e }}><option>10 条/页</option><option>20 条/页</option></select>
            </div>
          </div>
        </div>
      </div>

      <IotModal open={!!modal} title={modal?.title || ''} width={modal?.kind === 'runtime' ? 640 : 520} onClose={() => setModal(null)}
        footer={
          modal?.kind === 'confirm' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => { if (modal.idx !== undefined) setRows(rows.filter((_, i) => i !== modal.idx)); setModal(null); show('删除成功') }}>确定</button>
            </>
          ) : modal?.kind === 'runtime' ? (
            <button className="iot-btn iot-btn--primary" onClick={() => setModal(null)}>关闭</button>
          ) : (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                if (!form.name.trim()) { show('请输入采集器名称'); return }
                const next = rows.slice()
                const row = { 采集器名称: form.name, 采集器状态: '未启用', 日志存储: form.log, 说明: form.desc }
                if (modal?.idx !== undefined) next[modal.idx] = row
                else next.push(row)
                setRows(next)
                setModal(null)
                show('保存成功')
              }}>确定</button>
            </>
          )
        }
      >
        {modal?.kind === 'form' && (
          <div className="iot-form-grid">
            <IotField label="所属通道" required><IotSelect options={['test', '安科瑞电表']} value={form.channel} onChange={(e) => setForm({ ...form, channel: e.target.value })} /></IotField>
            <IotField label="采集器名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="请输入采集器名称" /></IotField>
            <IotField label="日志存储"><IotSelect options={['开启', '未开启']} value={form.log} onChange={(e) => setForm({ ...form, log: e.target.value })} /></IotField>
            <IotField label="说明" wide><IotTextarea rows={3} value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} /></IotField>
          </div>
        )}
        {modal?.kind === 'confirm' && <p className="iot-confirm-text">{modal.title}</p>}
        {modal?.kind === 'runtime' && (
          <>
            <div className="iot-detail-grid">
              <div><span>采集器名称</span><b>{modal.idx !== undefined ? rows[modal.idx]['采集器名称'] : ''}</b></div>
              <div><span>运行状态</span><b>运行正常</b></div>
              <div><span>最后采集时间</span><b>2026-12-11 11:30:12</b></div>
              <div><span>今日采集次数</span><b>1,286</b></div>
            </div>
            <h4 className="iot-subtitle">采集信息</h4>
            <table className="iot-table">
              <thead><tr><th>时间</th><th>类型</th><th>状态</th><th>报文内容</th></tr></thead>
              <tbody>
                <tr><td>11:30:12</td><td>心跳</td><td><StatusTag value="成功" /></td><td>0x01 0x03 0x00 0x00</td></tr>
                <tr><td>11:30:02</td><td>数据</td><td><StatusTag value="成功" /></td><td>0x01 0x03 0x04 0x12</td></tr>
              </tbody>
            </table>
          </>
        )}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

function VariablePage({ collector, onBack }: { collector: string; onBack: () => void }) {
  const { toast, show } = useToast()
  const [rows, setRows] = useState<Row[]>([
    { 变量标识: 'voltage_a', 变量名称: 'A相电压', 变量地址: '40001', 数据类型: 'float', 读写权限: '只读', 单位: 'V', 远程写入: '否', 缩放因子: '1', 交换字节: 'AB' },
    { 变量标识: 'current_a', 变量名称: 'A相电流', 变量地址: '40003', 数据类型: 'float', 读写权限: '只读', 单位: 'A', 远程写入: '否', 缩放因子: '1', 交换字节: 'AB' }
  ])
  const [modal, setModal] = useState<null | { kind: 'form' | 'confirm' | 'import' | 'batch'; title: string; idx?: number }>(null)
  const [form, setForm] = useState({ id: '', name: '', addr: '', type: 'float', rw: '只读', unit: '', factor: '1', swap: 'AB' })
  const [sel, setSel] = useState<string[]>([])

  const save = () => {
    if (!form.id.trim() || !form.name.trim()) { show('请填写必填项'); return }
    const next = rows.slice()
    const row = { 变量标识: form.id, 变量名称: form.name, 变量地址: form.addr, 数据类型: form.type, 读写权限: form.rw, 单位: form.unit, 远程写入: '否', 缩放因子: form.factor, 交换字节: form.swap }
    if (modal?.idx !== undefined) next[modal.idx] = row
    else next.push(row)
    setRows(next)
    setModal(null)
    show('保存成功')
  }

  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <button className="iot-btn" onClick={onBack}>← 返回</button>
            <b className="iot-title-inline">变量管理</b>
            <span className="iot-muted">采集器名称：{collector}</span>
          </div>
        </div>
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <IotInput className="iot-input iot-input--sm" placeholder="请输入变量标识" />
            <button className="iot-btn iot-btn--primary" onClick={() => show('查询完成')}>查询</button>
            <button className="iot-btn" onClick={() => show('已重置')}>重置</button>
          </div>
          <div className="iot-toolbar__right">
            <button className="iot-btn iot-btn--primary" onClick={() => { setForm({ id: '', name: '', addr: '', type: 'float', rw: '只读', unit: '', factor: '1', swap: 'AB' }); setModal({ kind: 'form', title: '新增变量' }) }}>+ 新增</button>
            <button className="iot-btn" onClick={() => setModal({ kind: 'import', title: '变量导入' })}>导入</button>
            <button className="iot-btn" onClick={() => show(sel.length > 0 ? `已导出 ${sel.length} 条变量` : '变量导出中...')}>导出</button>
            <button className="iot-btn" disabled={sel.length === 0} onClick={() => setModal({ kind: 'batch', title: '确认删除？' })}>批量删除{sel.length > 0 ? `（${sel.length}）` : ''}</button>
          </div>
        </div>
      </div>
      <div className="iot-card">
        <table className="iot-table">
          <thead><tr><th style={{ width: 42 }}><input type="checkbox" checked={sel.length === rows.length && rows.length > 0} onChange={() => setSel(sel.length === rows.length ? [] : rows.map((r) => r['变量标识']))} /></th><th>变量标识</th><th>变量名称</th><th>变量地址</th><th>数据类型</th><th>读写权限</th><th>单位</th><th>远程写入</th><th>缩放因子</th><th>交换字节</th><th>操作</th></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r['变量标识']}>
                <td><input type="checkbox" checked={sel.includes(r['变量标识'])} onChange={() => setSel(sel.includes(r['变量标识']) ? sel.filter((k) => k !== r['变量标识']) : [...sel, r['变量标识']])} /></td>
                <td>{r['变量标识']}</td><td>{r['变量名称']}</td><td>{r['变量地址']}</td><td>{r['数据类型']}</td><td>{r['读写权限']}</td><td>{r['单位']}</td><td>{r['远程写入']}</td><td>{r['缩放因子']}</td><td>{r['交换字节']}</td>
                <td className="iot-ops">
                  <a onClick={() => { setForm({ id: r['变量标识'], name: r['变量名称'], addr: r['变量地址'], type: r['数据类型'], rw: r['读写权限'], unit: r['单位'], factor: r['缩放因子'], swap: r['交换字节'] }); setModal({ kind: 'form', title: '编辑变量', idx: i }) }}>编辑</a>
                  <a onClick={() => setModal({ kind: 'confirm', title: '确认删除该点位？', idx: i })}>删除</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <IotModal open={!!modal} title={modal?.title || ''} width={560} onClose={() => setModal(null)}
        footer={
          modal?.kind === 'confirm' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => { if (modal.idx !== undefined) setRows(rows.filter((_, i) => i !== modal.idx)); setModal(null); show('删除成功') }}>确定</button>
            </>
          ) : modal?.kind === 'batch' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                setRows(rows.filter((r) => !sel.includes(r['变量标识'])))
                setSel([])
                setModal(null)
                show('删除成功')
              }}>确定</button>
            </>
          ) : modal?.kind === 'import' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => { setModal(null); show('数据导入成功!') }}>确定</button>
            </>
          ) : (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={save}>确定</button>
            </>
          )
        }
      >
        {modal?.kind === 'form' && (
          <div className="iot-form-grid">
            <IotField label="变量标识" required><IotInput value={form.id} onChange={(e) => setForm({ ...form, id: e.target.value })} /></IotField>
            <IotField label="变量名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></IotField>
            <IotField label="变量地址"><IotInput value={form.addr} onChange={(e) => setForm({ ...form, addr: e.target.value })} /></IotField>
            <IotField label="数据类型"><IotSelect options={['float', 'int', 'bool', 'string']} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} /></IotField>
            <IotField label="读写权限"><IotSelect options={['只读', '读写']} value={form.rw} onChange={(e) => setForm({ ...form, rw: e.target.value })} /></IotField>
            <IotField label="单位"><IotInput value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} /></IotField>
            <IotField label="缩放因子"><IotInput value={form.factor} onChange={(e) => setForm({ ...form, factor: e.target.value })} /></IotField>
            <IotField label="交换字节"><IotSelect options={['AB', 'BA']} value={form.swap} onChange={(e) => setForm({ ...form, swap: e.target.value })} /></IotField>
          </div>
        )}
        {modal?.kind === 'confirm' && <p className="iot-confirm-text">{modal.title}</p>}
        {modal?.kind === 'batch' && <p className="iot-confirm-text">确定删除选中的 {sel.length} 条变量吗？</p>}
        {modal?.kind === 'import' && (
          <div className="iot-uploadbox">
            <p>将文件拖到此处，或点击上传</p>
            <span>支持 EXCEL 文件，点击下载文件模版</span>
          </div>
        )}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 通知配置 */
function NoticeConfigPage() {
  const spec = iotListSpecs.noticeConfig
  const { toast, show } = useToast()
  const [rows, setRows] = useState<Row[]>(() => spec.rows.map((r) => Object.fromEntries(spec.columns.map((c, i) => [c, r[i] || '']))))
  const [typeTab, setTypeTab] = useState('全部')
  const [kw, setKw] = useState('')
  const [applied, setApplied] = useState({ type: '全部', kw: '' })
  const filtered = rows.filter((r) =>
    (applied.type === '全部' || r['通知类型'] === applied.type) &&
    (!applied.kw || r['配置名称'].toLowerCase().includes(applied.kw.toLowerCase()))
  )
  const [modal, setModal] = useState<null | { kind: 'form' | 'confirm' | 'records' | 'debug'; title: string; idx?: number }>(null)
  const [base, setBase] = useState({ name: '', type: '邮件通知', provider: '默认' })
  const [extra, setExtra] = useState<Record<string, string>>({})
  const [recordTab, setRecordTab] = useState('通知记录')

  const save = () => {
    if (!base.name.trim()) { show('请输入配置名称'); return }
    const next = rows.slice()
    const row = { 配置名称: base.name, 通知类型: base.type, 服务商: base.provider }
    if (modal?.idx !== undefined) next[modal.idx] = row
    else next.unshift(row)
    setRows(next)
    setModal(null)
    show('保存成功')
  }

  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-typetabs iot-typetabs--plain">
          <span>通知类型：</span>
          {['全部', '邮件通知', '钉钉群通知', '短信通知', '语音通知'].map((t) => (
            <button key={t} className={typeTab === t ? 'is-active' : ''} onClick={() => { setTypeTab(t); setApplied({ ...applied, type: t }) }}>{t}</button>
          ))}
        </div>
        <div className="iot-ntfsearch">
          <span className="iot-filter-label">配置名称：</span>
          <span className="iot-inputicon">
            <IotInput className="iot-input iot-input--sm" placeholder="请输入配置名称" value={kw} onChange={(e) => setKw(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') setApplied({ type: typeTab, kw: kw.trim() }) }} />
            <a onClick={() => setApplied({ type: typeTab, kw: kw.trim() })}><Search size={13} /></a>
          </span>
        </div>
      </div>
      <div className="iot-card">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <button className="iot-btn iot-btn--primary" onClick={() => { setBase({ name: '', type: '邮件通知', provider: '默认' }); setExtra({}); setModal({ kind: 'form', title: '新增通知配置' }) }}>+ 新增</button>
          </div>
        </div>
        <table className="iot-table">
          <thead><tr><th>配置名称</th><th>通知类型</th><th>服务商</th><th style={{ width: 190 }}>操作</th></tr></thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={4}><div className="iot-empty">暂无数据</div></td></tr>
            ) : filtered.map((r) => {
              const i = rows.indexOf(r)
              return (
                <tr key={r['配置名称'] + i}>
                  <td>{r['配置名称']}</td><td>{r['通知类型']}</td><td>{r['服务商']}</td>
                  <td className="iot-ops">
                    <a onClick={() => { setBase({ name: r['配置名称'], type: r['通知类型'], provider: r['服务商'] }); setExtra({}); setModal({ kind: 'form', title: '编辑通知配置', idx: i }) }}>编辑</a>
                    <a onClick={() => setModal({ kind: 'confirm', title: '确认删除？', idx: i })}>删除</a>
                    <a onClick={() => { setRecordTab('通知记录'); setModal({ kind: 'records', title: '通知记录' }) }}>通知记录</a>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <div className="iot-gwpager iot-netpager">
          <span>共 {filtered.length} 条记录</span><span>第 1/1页</span>
          <button disabled>‹</button><button className="is-active">1</button><button disabled>›</button>
          <select defaultValue="10"><option>10 条/页</option><option>20 条/页</option></select>
        </div>
      </div>

      <IotModal open={!!modal} title={modal?.title || ''} width={modal?.kind === 'records' ? 680 : 560} onClose={() => setModal(null)}
        footer={
          modal?.kind === 'records' ? (
            <button className="iot-btn iot-btn--primary" onClick={() => setModal(null)}>关闭</button>
          ) : modal?.kind === 'confirm' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => { if (modal.idx !== undefined) setRows(rows.filter((_, i) => i !== modal.idx)); setModal(null); show('删除成功') }}>确定</button>
            </>
          ) : (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={save}>确定</button>
            </>
          )
        }
      >
        {modal?.kind === 'form' && (
          <div className="iot-form-grid">
            <IotField label="配置名称" required><IotInput value={base.name} onChange={(e) => setBase({ ...base, name: e.target.value })} placeholder="请输入配置名称" /></IotField>
            <IotField label="通知类型" required><IotSelect options={['邮件通知', '短信通知', '语音通知', '钉钉群通知', 'Webhook']} value={base.type} onChange={(e) => setBase({ ...base, type: e.target.value })} /></IotField>
            <IotField label="服务商"><IotSelect options={['默认', '阿里云', '腾讯云']} value={base.provider} onChange={(e) => setBase({ ...base, provider: e.target.value })} /></IotField>
            {base.type === '邮件通知' && (
              <>
                <IotField label="服务器地址" wide><IotInput placeholder="例如: pop3.qq.com" value={extra.host || ''} onChange={(e) => setExtra({ ...extra, host: e.target.value })} /></IotField>
                <IotField label="端口"><IotInput placeholder="465" value={extra.port || ''} onChange={(e) => setExtra({ ...extra, port: e.target.value })} /></IotField>
                <IotField label="发件人"><IotInput placeholder="默认和用户名相同" value={extra.from || ''} onChange={(e) => setExtra({ ...extra, from: e.target.value })} /></IotField>
                <IotField label="用户名"><IotInput value={extra.user || ''} onChange={(e) => setExtra({ ...extra, user: e.target.value })} /></IotField>
                <IotField label="授权码"><IotInput type="password" value={extra.pass || ''} onChange={(e) => setExtra({ ...extra, pass: e.target.value })} /></IotField>
              </>
            )}
            {(base.type === '短信通知' || base.type === '语音通知') && (
              <>
                <IotField label="RegionId"><IotInput value={extra.region || ''} onChange={(e) => setExtra({ ...extra, region: e.target.value })} /></IotField>
                <IotField label="AccessKeyId"><IotInput value={extra.ak || ''} onChange={(e) => setExtra({ ...extra, ak: e.target.value })} /></IotField>
                <IotField label="AccessKeySecret"><IotInput type="password" value={extra.sk || ''} onChange={(e) => setExtra({ ...extra, sk: e.target.value })} /></IotField>
                <IotField label="签名"><IotInput value={extra.sign || ''} onChange={(e) => setExtra({ ...extra, sign: e.target.value })} /></IotField>
                <IotField label="appKey"><IotInput value={extra.appKey || ''} onChange={(e) => setExtra({ ...extra, appKey: e.target.value })} /></IotField>
                <IotField label="appSecret"><IotInput value={extra.appSecret || ''} onChange={(e) => setExtra({ ...extra, appSecret: e.target.value })} /></IotField>
              </>
            )}
            {base.type === '钉钉群通知' && (
              <>
                <IotField label="webhook" wide required><IotInput value={extra.webhook || ''} onChange={(e) => setExtra({ ...extra, webhook: e.target.value })} /></IotField>
                <IotField label="签名" wide><IotInput value={extra.sign || ''} onChange={(e) => setExtra({ ...extra, sign: e.target.value })} /></IotField>
              </>
            )}
            {base.type === 'Webhook' && (
              <IotField label="webhook" wide required><IotInput value={extra.webhook || ''} onChange={(e) => setExtra({ ...extra, webhook: e.target.value })} /></IotField>
            )}
          </div>
        )}
        {modal?.kind === 'confirm' && <p className="iot-confirm-text">{modal.title}</p>}
        {modal?.kind === 'records' && (
          <>
            <IotTabs tabs={['通知记录', '通知时间', '错误信息']} active={recordTab} onChange={setRecordTab} />
            {recordTab === '错误信息' ? (
              <pre className="iot-code">暂无错误信息</pre>
            ) : (
              <table className="iot-table">
                <thead><tr><th>通知时间</th><th>状态</th><th>收信人</th><th>操作</th></tr></thead>
                <tbody>
                  <tr><td>2026-12-11 10:20:00</td><td><StatusTag value="成功" /></td><td>管理员</td><td className="iot-ops"><a onClick={() => show('查看通知数据')}>查看数据</a></td></tr>
                  <tr><td>2026-12-10 18:05:00</td><td><StatusTag value="失败" /></td><td>管理员</td><td className="iot-ops"><a onClick={() => show('查看失败原因')}>查看数据</a></td></tr>
                </tbody>
              </table>
            )}
          </>
        )}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 通知模板 */
function NoticeTemplatePage() {
  const spec = iotListSpecs.noticeTemplate
  const { toast, show } = useToast()
  const [rows, setRows] = useState<Row[]>(() => spec.rows.map((r) => Object.fromEntries(spec.columns.map((c, i) => [c, r[i] || '']))))
  const [typeTab, setTypeTab] = useState('全部')
  const [kw, setKw] = useState('')
  const [applied, setApplied] = useState({ type: '全部', kw: '' })
  const filtered = rows.filter((r) =>
    (applied.type === '全部' || r['通知类型'] === applied.type) &&
    (!applied.kw || r['模板名称'].toLowerCase().includes(applied.kw.toLowerCase()))
  )
  const [modal, setModal] = useState<null | { kind: 'form' | 'confirm' | 'debug'; title: string; idx?: number }>(null)
  const [form, setForm] = useState({ name: '', type: '邮件通知', provider: '默认', config: '', title: '', body: '' })
  const [debugTo, setDebugTo] = useState('')

  const save = () => {
    if (!form.name.trim()) { show('请输入模板名称'); return }
    const next = rows.slice()
    const row = { 模板名称: form.name, 通知类型: form.type, 服务商: form.provider }
    if (modal?.idx !== undefined) next[modal.idx] = row
    else next.unshift(row)
    setRows(next)
    setModal(null)
    show('保存成功')
  }

  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-typetabs iot-typetabs--plain">
          <span>组件类型：</span>
          {['全部', '邮件通知', '钉钉群通知', '短信通知', '语音通知'].map((t) => (
            <button key={t} className={typeTab === t ? 'is-active' : ''} onClick={() => { setTypeTab(t); setApplied({ ...applied, type: t }) }}>{t}</button>
          ))}
        </div>
        <div className="iot-ntfsearch">
          <span className="iot-filter-label">其它选项：</span>
          <span className="iot-filter-label" style={{ marginLeft: 26 }}>模板名称：</span>
          <span className="iot-inputicon">
            <IotInput className="iot-input iot-input--sm" placeholder="请输入模板名称" value={kw} onChange={(e) => setKw(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') setApplied({ type: typeTab, kw: kw.trim() }) }} />
            <a onClick={() => setApplied({ type: typeTab, kw: kw.trim() })}><Search size={13} /></a>
          </span>
        </div>
      </div>
      <div className="iot-card">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <button className="iot-btn iot-btn--primary" onClick={() => { setForm({ name: '', type: '邮件通知', provider: '默认', config: '', title: '', body: '' }); setModal({ kind: 'form', title: '新增通知模板' }) }}>+ 新增</button>
          </div>
        </div>
        <table className="iot-table">
          <thead><tr><th>模板名称</th><th>通知类型</th><th>服务商</th><th style={{ width: 130 }}>操作</th></tr></thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={4}><div className="iot-empty">暂无数据</div></td></tr>
            ) : filtered.map((r) => {
              const i = rows.indexOf(r)
              return (
                <tr key={r['模板名称'] + i}>
                  <td>{r['模板名称']}</td><td>{r['通知类型']}</td><td>{r['服务商']}</td>
                  <td className="iot-ops">
                    <a onClick={() => { setForm({ name: r['模板名称'], type: r['通知类型'], provider: r['服务商'], config: '', title: '', body: '' }); setModal({ kind: 'form', title: '编辑通知模板', idx: i }) }}>编辑</a>
                    <a onClick={() => setModal({ kind: 'confirm', title: '确认删除？', idx: i })}>删除</a>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <div className="iot-gwpager iot-netpager">
          <span>共 {filtered.length} 条记录</span><span>第 1/1页</span>
          <button disabled>‹</button><button className="is-active">1</button><button disabled>›</button>
          <select defaultValue="10"><option>10 条/页</option><option>20 条/页</option></select>
        </div>
      </div>

      <IotModal open={!!modal} title={modal?.title || ''} width={modal?.kind === 'debug' ? 560 : 640} onClose={() => setModal(null)}
        footer={
          modal?.kind === 'debug' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>关闭</button>
              <button className="iot-btn iot-btn--primary" onClick={() => { if (!debugTo.trim()) { show('请填写收信人'); return } show('发送成功'); setModal(null) }}>发送</button>
            </>
          ) : modal?.kind === 'confirm' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => { if (modal.idx !== undefined) setRows(rows.filter((_, i) => i !== modal.idx)); setModal(null); show('删除成功') }}>确定</button>
            </>
          ) : (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={save}>确定</button>
            </>
          )
        }
      >
        {modal?.kind === 'form' && (
          <div className="iot-form-grid">
            <IotField label="模板名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="请输入模板名称" /></IotField>
            <IotField label="通知类型" required><IotSelect options={['邮件通知', '短信通知', '语音通知', '钉钉群通知']} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} /></IotField>
            <IotField label="服务商"><IotSelect options={['默认', '阿里云']} value={form.provider} onChange={(e) => setForm({ ...form, provider: e.target.value })} /></IotField>
            <IotField label="绑定配置" wide><IotSelect options={['邮件通知', '阿里云短信对接配置', '阿里云语音配置', '钉钉测试通知告警']} placeholder="请选择通知配置" value={form.config} onChange={(e) => setForm({ ...form, config: e.target.value })} /></IotField>
            {form.type === '邮件通知' && (
              <>
                <IotField label="标题" wide><IotInput value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="请输入标题" /></IotField>
                <IotField label="正文" wide><IotTextarea rows={5} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} placeholder="请输入正文" /></IotField>
              </>
            )}
            {form.type === '短信通知' && (
              <>
                <IotField label="模版ID" required><IotInput placeholder="请输入模板ID" /></IotField>
                <IotField label="签名"><IotSelect options={['欣旺达', '智慧园区']} placeholder="请选择签名" /></IotField>
                <IotField label="模版内容" wide><IotTextarea rows={4} placeholder="请输入模版内容，变量使用 ${变量名}" /></IotField>
              </>
            )}
            {form.type === '语音通知' && (
              <>
                <IotField label="模版ID" required><IotInput placeholder="请输入模版ID" /></IotField>
                <IotField label="被叫显号"><IotInput placeholder="请输入被叫显号" /></IotField>
                <IotField label="播放次数"><IotInput type="number" defaultValue="3" /></IotField>
                <IotField label="播放音量"><IotInput type="number" defaultValue="100" /></IotField>
                <IotField label="播放速度"><IotInput type="number" defaultValue="5" /></IotField>
                <IotField label="说明" wide><IotTextarea rows={3} /></IotField>
              </>
            )}
            {form.type === '钉钉群通知' && (
              <>
                <IotField label="收件人" wide><IotInput placeholder="多个收件人以 , 分隔" /></IotField>
                <IotField label="内容" wide><IotTextarea rows={5} /></IotField>
              </>
            )}
            <IotField label="调试通知模版" wide>
              <div className="iot-inline">
                <IotInput placeholder="请输入收信人" value={debugTo} onChange={(e) => setDebugTo(e.target.value)} />
                <button className="iot-btn" onClick={() => { if (!debugTo.trim()) { show('请填写收信人'); return } show('发送成功') }}>发送</button>
              </div>
            </IotField>
          </div>
        )}
        {modal?.kind === 'confirm' && <p className="iot-confirm-text">{modal.title}</p>}
        {modal?.kind === 'debug' && (
          <div className="iot-form-grid">
            <IotField label="通知配置" wide><IotSelect options={['邮件通知', '阿里云短信对接配置', '阿里云语音配置']} placeholder="请选择通知配置" /></IotField>
            <IotField label="收信人" wide><IotInput value={debugTo} onChange={(e) => setDebugTo(e.target.value)} placeholder="请填写收信人" /></IotField>
          </div>
        )}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 角色管理 */
const permTree = [
  { label: '平台首页', children: ['平台首页'] },
  { label: '设备管理', children: ['分组', '产品分类', '产品管理', '设备清单', '网关', '地理位置', '空间信息'] },
  { label: '设备接入', children: ['运维大盘', '证书管理', '协议管理', '网络组件', '网关服务', '插件管理'] },
  { label: '事件中心', children: ['事件配置', '事件日志', '规则实例', '事件等级', '事件类型'] },
  { label: '系统管理', children: ['机构管理', '岗位管理', '系统字典', '业务字典', '菜单管理', '安全设置', '参数管理', '应用管理'] }
]

function RolePage() {
  const { toast, show } = useToast()
  const [rows, setRows] = useState<Row[]>([])
  const [modal, setModal] = useState<null | { kind: 'perm' | 'form' | 'confirm'; title: string; idx?: number }>(null)
  const [tab, setTab] = useState('菜单权限')
  const [checked, setChecked] = useState<string[]>(['平台首页', '设备管理'])
  const [form, setForm] = useState({ name: '', alias: '', sort: '1' })
  const [roleName, setRoleName] = useState('')
  const [tenant, setTenant] = useState('')
  const [roleAlias, setRoleAlias] = useState('')
  const [sel, setSel] = useState<string[]>([])
  const filteredRoles = rows.filter((r) =>
    (!roleName || r['角色名称'].includes(roleName)) &&
    (!roleAlias || r['角色别名'].includes(roleAlias)) &&
    (!tenant || r['租户ID'].includes(tenant))
  )

  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <span className="iot-filter-label">角色名称：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入角色名称" value={roleName} onChange={(e) => setRoleName(e.target.value)} />
            <span className="iot-filter-label" style={{ marginLeft: 20 }}>租户ID：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入角色名称" value={tenant} onChange={(e) => setTenant(e.target.value)} />
            <span className="iot-filter-label" style={{ marginLeft: 20 }}>角色别名：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入角色别名" value={roleAlias} onChange={(e) => setRoleAlias(e.target.value)} />
          </div>
          <div className="iot-toolbar__right">
            <button className="iot-btn iot-btn--primary" onClick={() => show(`查询完成，共 ${filteredRoles.length} 条`)}>查 询</button>
            <button className="iot-btn" onClick={() => { setRoleName(''); setTenant(''); setRoleAlias('') }}>重 置</button>
          </div>
        </div>
      </div>
      <div className="iot-card">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <button className="iot-btn iot-btn--primary" onClick={() => { setForm({ name: '', alias: '', sort: '1' }); setModal({ kind: 'form', title: '新增角色' }) }}><Plus size={13} /> 主管理</button>
            <button className="iot-btn iot-btn--danger" onClick={() => setModal({ kind: 'confirm', title: `确认删除选中的 ${sel.length} 个角色？` })}><Trash size={13} /> 删除</button>
            <button className="iot-btn" onClick={() => { setTab('菜单权限'); setModal({ kind: 'perm', title: '权限设置' }) }}><ShieldCheck size={13} /> 权限设置</button>
          </div>
        </div>
        <table className="iot-table">
          <thead><tr>
            <th style={{ width: 46 }}><input type="checkbox" checked={sel.length > 0 && sel.length === filteredRoles.length} onChange={() => setSel(sel.length === filteredRoles.length ? [] : filteredRoles.map((r) => r['角色名称']))} /></th>
            <th>租户ID</th><th>角色名称</th><th>角色别名</th><th style={{ width: 80 }}>排序</th><th style={{ width: 200 }}>操作</th>
          </tr></thead>
          <tbody>
            {filteredRoles.length === 0 ? (
              <tr><td colSpan={6}><div className="iot-empty">暂无数据</div></td></tr>
            ) : filteredRoles.map((r) => {
              const i = rows.indexOf(r)
              return (
                <tr key={r['角色名称'] + i}>
                  <td><input type="checkbox" checked={sel.includes(r['角色名称'])} onChange={() => setSel(sel.includes(r['角色名称']) ? sel.filter((k) => k !== r['角色名称']) : [...sel, r['角色名称']])} /></td>
                  <td>{r['租户ID']}</td><td>{r['角色名称']}</td><td>{r['角色别名']}</td><td>{r['排序']}</td>
                  <td className="iot-ops">
                    <a onClick={() => { setTab('菜单权限'); setModal({ kind: 'perm', title: '权限配置', idx: i }) }}>权限设置</a>
                    <a onClick={() => { setForm({ name: r['角色名称'], alias: r['角色别名'], sort: r['排序'] }); setModal({ kind: 'form', title: '修改角色', idx: i }) }}>修改</a>
                    <a onClick={() => setModal({ kind: 'confirm', title: '确认删除？', idx: i })}>删除</a>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <IotModal open={!!modal} title={modal?.title || ''} width={modal?.kind === 'perm' ? 640 : 480} onClose={() => setModal(null)}
        footer={
          modal?.kind === 'perm' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => { setModal(null); show('配置成功') }}>确认</button>
            </>
          ) : modal?.kind === 'confirm' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => { if (modal.idx !== undefined) setRows(rows.filter((_, i) => i !== modal.idx)); setModal(null); show('删除成功') }}>确定</button>
            </>
          ) : (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                if (!form.name.trim()) { show('请输入角色名称'); return }
                const next = rows.slice()
                const row = { 租户ID: '000000', 角色名称: form.name, 角色别名: form.alias, 排序: form.sort }
                if (modal?.idx !== undefined) next[modal.idx] = row
                else next.push(row)
                setRows(next)
                setModal(null)
                show('保存成功')
              }}>确定</button>
            </>
          )
        }
      >
        {modal?.kind === 'perm' && (
          <>
            <IotTabs tabs={['菜单权限', '数据权限', '接口权限']} active={tab} onChange={setTab} />
            {tab === '菜单权限' ? (
              <IotCheckTree items={permTree} checked={checked} onToggle={(v) => setChecked(checked.includes(v) ? checked.filter((k) => k !== v) : [...checked, v])} />
            ) : (
              <IotCheckTree items={[{ label: '数据范围', children: ['全部数据', '本部门数据', '本人数据'] }, { label: '接口范围', children: ['查询接口', '新增接口', '修改接口', '删除接口'] }]} checked={checked} onToggle={(v) => setChecked(checked.includes(v) ? checked.filter((k) => k !== v) : [...checked, v])} />
            )}
          </>
        )}
        {modal?.kind === 'confirm' && <p className="iot-confirm-text">{modal.title}</p>}
        {modal?.kind === 'form' && (
          <div className="iot-form-grid">
            <IotField label="角色名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></IotField>
            <IotField label="角色别名"><IotInput value={form.alias} onChange={(e) => setForm({ ...form, alias: e.target.value })} /></IotField>
            <IotField label="排序"><IotInput type="number" value={form.sort} onChange={(e) => setForm({ ...form, sort: e.target.value })} /></IotField>
          </div>
        )}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 安全设置 */
function SecurityForm() {
  const { toast, show } = useToast()
  const [modal, setModal] = useState(false)
  const [expireOn, setExpireOn] = useState(true)
  const [errorOn, setErrorOn] = useState(true)
  const [days, setDays] = useState('365')
  const [remind, setRemind] = useState('7')
  const [expireLogin, setExpireLogin] = useState('允许')
  const [maxErr, setMaxErr] = useState('6')
  const [rules, setRules] = useState<string[]>(['密码最小长度8位', '必须同时包含数字和字母'])
  return (
    <div className="iot-page">
      <div className="iot-card iot-securitycard">
        <div className="iot-security">
          <div className="iot-sechead">
            <span className="iot-secbar" />密码使用期限
            <button className={`iot-switch${expireOn ? ' is-on' : ''}`} onClick={() => setExpireOn(!expireOn)}><i /></button>
          </div>
          <div className="iot-secrow">
            <span>最长使用期限：</span>
            <IotInput className="iot-input iot-input--xs" value={days} onChange={(e) => setDays(e.target.value)} />
            <em>天</em>
            <span className="iot-sec-gap">密码到期修改提醒：</span>
            <IotInput className="iot-input iot-input--xs" value={remind} onChange={(e) => setRemind(e.target.value)} />
            <em>天</em>
          </div>
          <div className="iot-secrow">
            <span>到期登录：</span>
            {['允许', '不允许'].map((v) => (
              <label key={v} className="iot-radio-inline">
                <input type="radio" checked={expireLogin === v} onChange={() => setExpireLogin(v)} />{v}
              </label>
            ))}
          </div>

          <div className="iot-sechead">
            <span className="iot-secbar" />密码输入错误
            <button className={`iot-switch${errorOn ? ' is-on' : ''}`} onClick={() => setErrorOn(!errorOn)}><i /></button>
          </div>
          <div className="iot-secrow">
            <span>最大输入次数：</span>
            <IotInput className="iot-input iot-input--xs" value={maxErr} onChange={(e) => setMaxErr(e.target.value)} />
            <em>次 (30min内) 锁定</em>
            <button className="iot-linkbtn" style={{ marginLeft: 8 }} onClick={() => setModal(true)}>查看锁定名单</button>
          </div>

          <div className="iot-sechead"><span className="iot-secbar" />密码安全要求</div>
          <div className="iot-check-list iot-check-list--row">
            {['密码最小长度8位', '必须同时包含数字和字母', '字母必须大小混写', '必须含特殊符号'].map((r) => (
              <label key={r}>
                <input type="checkbox" checked={rules.includes(r)} onChange={() => setRules(rules.includes(r) ? rules.filter((k) => k !== r) : [...rules, r])} />
                {r}
              </label>
            ))}
          </div>

          <div className="iot-form__btns">
            <button className="iot-btn iot-btn--primary" onClick={() => show('保存成功')}>保 存</button>
          </div>
        </div>
      </div>

      <IotModal open={modal} title="锁定名单" width={560} onClose={() => setModal(false)}
        footer={<button className="iot-btn iot-btn--primary" onClick={() => setModal(false)}>关 闭</button>}
      >
        <table className="iot-table">
          <thead><tr><th>登录账号</th><th>锁定时间</th><th>操作</th></tr></thead>
          <tbody>
            <tr><td>test01</td><td>2026-12-11 09:20:00</td><td className="iot-ops"><a onClick={() => show('已移除锁定')}>移除</a></td></tr>
          </tbody>
        </table>
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 个人设置 */
function ProfileForm() {
  const { toast, show } = useToast()
  return (
    <div className="iot-page">
      <div className="iot-card">
        <div className="iot-card__head"><b>个人设置</b></div>
        <div className="iot-form-grid iot-form-grid--single">
          <IotField label="账号"><IotInput defaultValue="G250220202" disabled /></IotField>
          <IotField label="姓名"><IotInput defaultValue="蒙文宝" /></IotField>
          <IotField label="手机号"><IotInput defaultValue="158****0740" /></IotField>
          <IotField label="邮箱"><IotInput placeholder="请输入邮箱" /></IotField>
        </div>
        <div className="iot-form__btns">
          <button className="iot-btn iot-btn--primary" onClick={() => show('保存成功')}>保 存</button>
        </div>
      </div>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 通用列表 */
function DetailGrid({ row }: { row: Row }) {
  return (
    <div className="iot-detail-grid">
      {Object.entries(row).map(([k, v]) => (
        <div key={k}><span>{k}</span><b>{v || '-'}</b></div>
      ))}
    </div>
  )
}

function IotList({ page }: { page: string }) {
  const spec: ListSpec = iotListSpecs[page] || {
    title: pageLabel[page] || page,
    filters: [{ label: '关键字' }],
    columns: ['名称', '状态', '创建时间'],
    rows: [['测试数据1', '启用', '2026-12-11 09:30:00'], ['测试数据2', '启用', '2026-12-10 16:20:00']],
    ops: ['查看', '编辑', '删除']
  }
  const { toast, show } = useToast()
  const [rows, setRows] = useState<Row[]>(() => spec.rows.map((r) => Object.fromEntries(spec.columns.map((c, i) => [c, r[i] || '']))))
  const [filters, setFilters] = useState<string[]>(() => spec.filters.map(() => ''))
  const [applied, setApplied] = useState<string[]>(() => spec.filters.map(() => ''))
  const [pageNo, setPageNo] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [modal, setModal] = useState<null | { kind: 'form' | 'view' | 'confirm' | 'records' | 'bind' | 'variables' | 'process' | 'import' | 'perm' | 'scopeForm' | 'dict' | 'debug' | 'regionImport' | 'regionExport'; title: string; idx?: number; row?: Row; op?: string }>(null)
  const [form, setForm] = useState<Record<string, string>>({})
  const [detail, setDetail] = useState<Record<string, string>>({})
  const [permTab, setPermTab] = useState('菜单权限')
  const [permChecked, setPermChecked] = useState<string[]>(['平台首页'])
  const [processText, setProcessText] = useState('')
  const [selected, setSelected] = useState<Row[]>([])
  const [batchOpen, setBatchOpen] = useState(false)

  const list = rows.filter((r) =>
    applied.every((v, i) => {
      if (!v) return true
      if (spec.filters[i].type === 'select') return Object.values(r).some((c) => c === v)
      return Object.values(r).some((c) => c.toLowerCase().includes(v.toLowerCase()))
    })
  )
  const pages = Math.max(1, Math.ceil(list.length / pageSize))
  const view = list.slice((pageNo - 1) * pageSize, pageNo * pageSize)

  const openForm = (row?: Row, idx?: number, title?: string) => {
    const init: Record<string, string> = {}
    ;(spec.form || []).forEach((fd) => {
      init[fd.label] = row ? row[fd.col || fd.label] || '' : ''
    })
    setForm(init)
    setModal({ kind: 'form', title: title || (row ? `编辑${spec.title}` : `新增${spec.title}`), idx, row })
  }

  const save = () => {
    const missing = (spec.form || []).find((fd) => fd.required && !String(form[fd.label] || '').trim())
    if (missing) { show(`请填写${missing.label}`); return }
    const next = rows.slice()
    if (modal?.idx !== undefined) {
      const row = { ...next[modal.idx] }
      ;(spec.form || []).forEach((fd) => { row[fd.col || fd.label] = form[fd.label] || '' })
      next[modal.idx] = row
    } else {
      const row: Row = {}
      spec.columns.forEach((c) => {
        const fd = (spec.form || []).find((x) => (x.col || x.label) === c)
        row[c] = fd ? form[fd.label] || '' : c === '状态' ? '启用' : c === '创建时间' ? nowText() : c === '排序' ? String(rows.length + 1) : c === '标识' ? 'ID' + (rows.length + 1) : ''
      })
      ;(spec.form || []).forEach((fd) => {
        if (!spec.columns.includes(fd.col || fd.label)) return
      })
      next.unshift(row)
    }
    setRows(next)
    setModal(null)
    show('保存成功')
  }

  const remove = (idx: number) => {
    setRows(rows.filter((_, i) => i !== idx))
    setModal(null)
    show('删除成功')
  }

  const onOp = (op: string, row: Row) => {
    const realIdx = rows.indexOf(row)
    switch (op) {
      case '查看':
      case '详情':
        setDetail(row)
        setModal({ kind: 'view', title: `${spec.title}详情`, idx: realIdx, row })
        break
      case '编辑':
      case '修改':
        openForm(row, realIdx)
        break
      case '删除':
        setModal({ kind: 'confirm', title: '确认删除？', idx: realIdx, row, op: '删除' })
        break
      case '启用':
      case '停用':
      case '启动':
      case '停止':
        setModal({ kind: 'confirm', title: `确认${op}？`, idx: realIdx, row, op })
        break
      case '通知记录':
      case '流转记录':
      case '日志':
        setModal({ kind: 'records', title: op, idx: realIdx, row, op })
        break
      case '采集设备':
      case '绑定设备':
        setModal({ kind: 'bind', title: '采集设备', idx: realIdx, row })
        break
      case '变量管理':
        setModal({ kind: 'variables', title: '变量管理', idx: realIdx, row })
        break
      case '运行状态':
        setModal({ kind: 'records', title: '运行状态', idx: realIdx, row, op: '运行状态' })
        break
      case '配置':
        setModal({ kind: 'scopeForm', title: '权限配置', idx: realIdx, row })
        break
      case '权限设置':
        setModal({ kind: 'perm', title: '权限配置', idx: realIdx, row })
        break
      case '列表':
        setModal({ kind: 'dict', title: `${row['字典名称'] || ''} - 字典列表`, idx: realIdx, row })
        break
      case '处理':
        setProcessText('')
        setModal({ kind: 'process', title: '告警处理结果', idx: realIdx, row })
        break
      case '执行':
        show('执行成功! 正在执行下发到设备，可能存在时延...')
        break
      case '新增子':
      case '添加子类型':
        openForm(undefined, undefined, op === '新增子' ? '添加子分类' : '添加子类型')
        break
      case '新增下级':
        openForm(undefined, undefined, '新增下级机构')
        break
      case '导入':
      case '批量导入':
        setModal({ kind: 'regionImport', title: op === '导入' ? '行政区划数据导入' : '批量导入' })
        break
      case '导出':
        setModal({ kind: 'regionExport', title: '行政区划导出确认' })
        break
      case '调试':
        setModal({ kind: 'debug', title: '行政区划数据调试' })
        break
      default:
        show(`${op}成功`)
    }
  }

  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar iot-toolbar--wrap">
          <div className="iot-toolbar__left">
            {spec.filters.map((fd, i) => (
              fd.type === 'select' ? (
                <IotSelect
                  key={fd.label}
                  className="iot-input iot-input--sm"
                  options={fd.options || []}
                  placeholder={fd.label}
                  value={filters[i]}
                  onChange={(e) => { const n = filters.slice(); n[i] = e.target.value; setFilters(n) }}
                />
              ) : fd.type === 'date' ? (
                <IotInput key={fd.label} className="iot-input iot-input--sm" type="datetime-local" placeholder={fd.label} value={filters[i]} onChange={(e) => { const n = filters.slice(); n[i] = e.target.value; setFilters(n) }} />
              ) : (
                <IotInput key={fd.label} className="iot-input iot-input--sm" placeholder={fd.label} value={filters[i]} onChange={(e) => { const n = filters.slice(); n[i] = e.target.value; setFilters(n) }} />
              )
            ))}
            <button className="iot-btn iot-btn--primary" onClick={() => { setApplied(filters); setPageNo(1); show('查询完成') }}>查 询</button>
            <button className="iot-btn" onClick={() => { setFilters(spec.filters.map(() => '')); setApplied(spec.filters.map(() => '')); setPageNo(1) }}>重 置</button>
          </div>
        </div>
      </div>

      <div className="iot-card">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            {!spec.noAdd && <button className="iot-btn iot-btn--primary" onClick={() => openForm()}>+ {spec.addLabel || '新增'}</button>}
          </div>
          <div className="iot-toolbar__right">
            {spec.batch && (
              <button className="iot-btn" disabled={selected.length === 0} onClick={() => setBatchOpen(true)}>
                批量删除{selected.length > 0 ? `（${selected.length}）` : ''}
              </button>
            )}
            {(spec.toolbar || []).map((b) => (
              <button key={b} className="iot-btn" onClick={() => onOp(b, {})}>{b}</button>
            ))}
          </div>
        </div>
        <table className="iot-table">
          <thead>
            <tr>
              {spec.batch && (
                <th style={{ width: 42 }}>
                  <input type="checkbox" checked={view.length > 0 && view.every((r) => selected.includes(r))} onChange={() => setSelected(view.every((r) => selected.includes(r)) ? [] : view)} />
                </th>
              )}
              {spec.columns.map((c) => <th key={c}>{c}</th>)}
              {spec.ops.length > 0 && <th>操作</th>}
            </tr>
          </thead>
          <tbody>
            {view.length === 0 ? (
              <tr><td colSpan={spec.columns.length + (spec.ops.length ? 1 : 0) + (spec.batch ? 1 : 0)}><div className="iot-empty">{spec.empty || '暂无数据'}</div></td></tr>
            ) : view.map((r) => (
              <tr key={JSON.stringify(r)}>
                {spec.batch && (
                  <td><input type="checkbox" checked={selected.includes(r)} onChange={() => setSelected(selected.includes(r) ? selected.filter((x) => x !== r) : [...selected, r])} /></td>
                )}
                {spec.columns.map((c) => (
                  <td key={c}>{c === '状态' || c === '处理状态' || c === '事件状态' || c === '采集器状态' || c === '是否封存' || c === '设备状态' ? <StatusTag value={r[c] || ''} /> : r[c]}</td>
                ))}
                {spec.ops.length > 0 && (
                  <td className="iot-ops">
                    {spec.ops.map((o) => <a key={o} onClick={() => onOp(o, r)}>{o}</a>)}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="iot-pager">
          <span>{spec.total || `共 ${list.length} 条记录 第 ${pageNo}/${pages}页`}</span>
          <button disabled={pageNo <= 1} onClick={() => setPageNo(pageNo - 1)}>‹</button>
          {Array.from({ length: pages }, (_, i) => i + 1).slice(0, 7).map((p) => (
            <button key={p} className={p === pageNo ? 'is-active' : ''} onClick={() => setPageNo(p)}>{p}</button>
          ))}
          <button disabled={pageNo >= pages} onClick={() => setPageNo(pageNo + 1)}>›</button>
          <select value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPageNo(1) }}>
            {[10, 20, 50].map((n) => <option key={n} value={n}>{n} 条/页</option>)}
          </select>
        </div>
      </div>

      <IotModal open={batchOpen} title="确认删除？" width={420} onClose={() => setBatchOpen(false)}
        footer={
          <>
            <button className="iot-btn" onClick={() => setBatchOpen(false)}>取消</button>
            <button className="iot-btn iot-btn--primary" onClick={() => {
              setRows(rows.filter((r) => !selected.includes(r)))
              setSelected([])
              setBatchOpen(false)
              show('删除成功')
            }}>确定</button>
          </>
        }
      >
        <p className="iot-confirm-text">确定删除选中的 {selected.length} 条数据吗？</p>
      </IotModal>

      <IotModal
        open={!!modal}
        title={modal?.title || ''}
        width={modal?.kind === 'form' ? 640 : modal?.kind === 'bind' ? 680 : 520}
        onClose={() => setModal(null)}
        footer={
          modal?.kind === 'view' ? (
            <button className="iot-btn iot-btn--primary" onClick={() => setModal(null)}>关闭</button>
          ) : modal?.kind === 'form' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={save}>确定</button>
            </>
          ) : modal?.kind === 'confirm' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                if (modal.idx === undefined) { setModal(null); return }
                if (modal.op === '删除') remove(modal.idx)
                else {
                  const next = rows.slice()
                  const row = { ...next[modal.idx] }
                  const key = ['状态', '事件状态', '采集器状态', '设备状态'].find((k) => k in row) || '状态'
                  row[key] = modal.op === '启用' || modal.op === '启动' ? '启用' : '停用'
                  next[modal.idx] = row
                  setRows(next)
                  setModal(null)
                  show('操作成功')
                }
              }}>确定</button>
            </>
          ) : modal?.kind === 'process' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                if (!processText.trim()) { show('请输入处理结果'); return }
                if (modal.idx !== undefined) {
                  const next = rows.slice()
                  next[modal.idx] = { ...next[modal.idx], 处理状态: '已处理' }
                  setRows(next)
                }
                setModal(null)
                show('保存成功')
              }}>确定</button>
            </>
          ) : modal?.kind === 'regionExport' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => { setModal(null); show('行政区划数据导出中...') }}>确定</button>
            </>
          ) : modal?.kind === 'regionImport' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => { setModal(null); show('导入成功') }}>确定</button>
            </>
          ) : modal?.kind === 'debug' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>关闭</button>
              <button className="iot-btn iot-btn--primary" onClick={() => show('调试完成')}>开始调试</button>
            </>
          ) : modal?.kind === 'bind' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => { setModal(null); show('操作成功') }}>确定</button>
            </>
          ) : modal?.kind === 'scopeForm' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => { setModal(null); show('保存成功') }}>确定</button>
            </>
          ) : (
            <button className="iot-btn iot-btn--primary" onClick={() => setModal(null)}>确定</button>
          )
        }
      >
        {modal?.kind === 'form' && (
          <div className="iot-form-grid">
            {(spec.form || []).map((fd) => (
              <IotField key={fd.label} label={fd.label} required={fd.required} wide={fd.wide} hint={fd.type === 'upload' ? '支持 jpg、png、jpeg 格式' : undefined}>
                {fd.type === 'select' ? (
                  <IotSelect options={fd.options || []} placeholder="请选择" value={form[fd.label] || ''} onChange={(e) => setForm({ ...form, [fd.label]: e.target.value })} />
                ) : fd.type === 'textarea' ? (
                  <IotTextarea rows={3} placeholder={fd.placeholder} value={form[fd.label] || ''} onChange={(e) => setForm({ ...form, [fd.label]: e.target.value })} />
                ) : fd.type === 'upload' ? (
                  <div className="iot-uploadbox iot-uploadbox--sm" onClick={() => show('上传成功')}>
                    <p>点击上传</p>
                  </div>
                ) : (
                  <IotInput type={fd.type === 'number' ? 'number' : fd.type === 'date' ? 'date' : 'text'} placeholder={fd.placeholder} value={form[fd.label] || ''} onChange={(e) => setForm({ ...form, [fd.label]: e.target.value })} />
                )}
              </IotField>
            ))}
          </div>
        )}
        {modal?.kind === 'view' && <DetailGrid row={detail} />}
        {modal?.kind === 'confirm' && <p className="iot-confirm-text">{modal.title}</p>}
        {modal?.kind === 'records' && modal.row && (
          modal.op === '流转记录' ? (
            <table className="iot-table">
              <thead><tr><th>流转名称</th><th>执行时间</th><th>执行结果</th><th>操作</th></tr></thead>
              <tbody>
                <tr><td>日志推送-all</td><td>2026-12-11 10:30:00</td><td><StatusTag value="成功" /></td><td className="iot-ops"><a onClick={() => show('查看流转详情')}>详情</a></td></tr>
                <tr><td>日志推送-all</td><td>2026-12-11 09:30:00</td><td><StatusTag value="失败" /></td><td className="iot-ops"><a onClick={() => show('查看流转详情')}>详情</a></td></tr>
              </tbody>
            </table>
          ) : modal.op === '日志' ? (
            <table className="iot-table">
              <thead><tr><th>时间</th><th>节点</th><th>日志级别</th><th>内容</th></tr></thead>
              <tbody>
                <tr><td>2026-12-11 10:30:00</td><td>trigger</td><td>INFO</td><td>设备离线触发规则</td></tr>
                <tr><td>2026-12-11 10:30:01</td><td>action</td><td>INFO</td><td>执行消息通知成功</td></tr>
              </tbody>
            </table>
          ) : modal.op === '运行状态' ? (
            <>
              <div className="iot-detail-grid">
                <div><span>采集器名称</span><b>{modal.row['采集器名称']}</b></div>
                <div><span>运行状态</span><b>运行正常</b></div>
                <div><span>最后采集时间</span><b>2026-12-11 11:30:12</b></div>
                <div><span>今日采集次数</span><b>1,286</b></div>
              </div>
              <h4 className="iot-subtitle">采集信息</h4>
              <table className="iot-table">
                <thead><tr><th>时间</th><th>类型</th><th>状态</th><th>报文内容</th></tr></thead>
                <tbody><tr><td>11:30:12</td><td>心跳</td><td><StatusTag value="成功" /></td><td>0x01 0x03 0x00 0x00</td></tr></tbody>
              </table>
            </>
          ) : (
            <table className="iot-table">
              <thead><tr><th>通知时间</th><th>状态</th><th>收信人</th><th>操作</th></tr></thead>
              <tbody>
                <tr><td>2026-12-11 10:20:00</td><td><StatusTag value="成功" /></td><td>管理员</td><td className="iot-ops"><a onClick={() => show('查看通知数据')}>查看数据</a></td></tr>
              </tbody>
            </table>
          )
        )}
        {modal?.kind === 'bind' && (
          <table className="iot-table">
            <thead><tr><th style={{ width: 42 }} /><th>设备CODE</th><th>设备名称</th><th>产品名称</th><th>状态</th></tr></thead>
            <tbody>
              {groupDevices.map((d) => (
                <tr key={d['设备CODE']}>
                  <td><input type="checkbox" defaultChecked /></td>
                  <td>{d['设备CODE']}</td><td>{d['名称']}</td><td>{d['产品名称']}</td><td><StatusTag value={d['状态']} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {modal?.kind === 'variables' && (
          <table className="iot-table">
            <thead><tr><th>变量标识</th><th>变量名称</th><th>变量地址</th><th>操作</th></tr></thead>
            <tbody>
              <tr><td>voltage_a</td><td>A相电压</td><td>40001</td><td className="iot-ops"><a onClick={() => show('编辑变量')}>编辑</a><a onClick={() => show('删除成功')}>删除</a></td></tr>
            </tbody>
          </table>
        )}
        {modal?.kind === 'process' && (
          <IotField label="处理结果" required wide hint="处理结果不超过100个字符">
            <IotTextarea rows={4} maxLength={100} value={processText} onChange={(e) => setProcessText(e.target.value)} placeholder="请输入处理结果" />
          </IotField>
        )}
        {modal?.kind === 'dict' && (
          <>
            <div className="iot-inline">
              <IotInput placeholder="请输入字典标签" />
              <button className="iot-btn iot-btn--primary" onClick={() => show('新增成功')}>+ 新增</button>
            </div>
            <table className="iot-table">
              <thead><tr><th>字典标签</th><th>字典值</th><th>排序</th><th>操作</th></tr></thead>
              <tbody>
                <tr><td>男</td><td>1</td><td>1</td><td className="iot-ops"><a onClick={() => show('修改成功')}>修改</a><a onClick={() => show('删除成功')}>删除</a></td></tr>
                <tr><td>女</td><td>2</td><td>2</td><td className="iot-ops"><a onClick={() => show('修改成功')}>修改</a><a onClick={() => show('删除成功')}>删除</a></td></tr>
              </tbody>
            </table>
          </>
        )}
        {modal?.kind === 'perm' && (
          <>
            <IotTabs tabs={['菜单权限', '数据权限', '接口权限']} active={permTab} onChange={setPermTab} />
            <IotCheckTree items={permTree} checked={permChecked} onToggle={(v) => setPermChecked(permChecked.includes(v) ? permChecked.filter((k) => k !== v) : [...permChecked, v])} />
          </>
        )}
        {modal?.kind === 'scopeForm' && (
          <div className="iot-form-grid">
            {page === 'authorityDataScope' ? (
              <>
                <IotField label="权限名称" required><IotInput defaultValue={modal.row?.['菜单名称']} /></IotField>
                <IotField label="权限字段" required><IotInput placeholder="请输入权限字段" /></IotField>
                <IotField label="规则类型"><IotSelect options={['全部', '本人', '本部门', '自定义']} placeholder="请选择规则类型" /></IotField>
                <IotField label="权限类名"><IotInput placeholder="请输入权限类名" /></IotField>
                <IotField label="可见字段" wide><IotInput placeholder="请输入可见字段" /></IotField>
                <IotField label="规则值" wide><IotInput placeholder="请输入规则值" /></IotField>
                <IotField label="备注" wide><IotTextarea rows={3} placeholder="请输入备注" /></IotField>
              </>
            ) : (
              <>
                <IotField label="权限名称" required><IotInput defaultValue={modal.row?.['菜单名称']} /></IotField>
                <IotField label="权限路径" required wide><IotInput placeholder="请输入权限路径" /></IotField>
                <IotField label="规则类型"><IotSelect options={['全部', '指定接口']} placeholder="请选择规则类型" /></IotField>
                <IotField label="备注" wide><IotTextarea rows={3} placeholder="请输入备注" /></IotField>
              </>
            )}
          </div>
        )}
        {modal?.kind === 'regionImport' && (
          <div className="iot-form-grid">
            <div className="iot-uploadbox"><p>将文件拖到此处，或点击上传</p><span>请上传 .xls、.xlsx 格式的文件</span></div>
            <IotField label="数据覆盖" wide><label><input type="checkbox" /> 导入时覆盖同编码数据</label></IotField>
          </div>
        )}
        {modal?.kind === 'regionExport' && <p className="iot-confirm-text">是否导出行政区划数据？</p>}
        {modal?.kind === 'debug' && (
          <div className="iot-form-grid">
            <IotField label="调试内容" wide><IotTextarea rows={4} placeholder="请输入调试内容" /></IotField>
            <pre className="iot-code">等待调试...</pre>
          </div>
        )}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 规则实例 */
type RuleInst = { uid: string; name: string; code: string; type: string; status: '已启用' | '已停止'; desc: string }

const ruleInstSeed: RuleInst[] = [
  { uid: 'ri1', name: '自定义任务', code: '1833391681852936193', type: '规则编排', status: '已启用', desc: '' },
  { uid: 'ri2', name: '自定义定时任务', code: '1824286650097179358', type: '规则编排', status: '已停止', desc: '' },
  { uid: 'ri3', name: '森辉-计量设备注册', code: '1824277886362718210', type: '规则编排', status: '已停止', desc: '' }
]

function RuleInstancePage() {
  const { toast, show } = useToast()
  const [rows, setRows] = useState<RuleInst[]>(ruleInstSeed)
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')
  const [type, setType] = useState('')
  const [applied, setApplied] = useState({ name: '', status: '', type: '' })
  const [collapsed, setCollapsed] = useState(false)
  const [page, setPage] = useState(1)
  const [detail, setDetail] = useState<RuleInst | null>(null)
  const [confirm, setConfirm] = useState<null | { uid: string; action: '停止' | '启用' }>(null)
  const [addOpen, setAddOpen] = useState(false)
  const [form, setForm] = useState({ name: '', type: '规则编排', desc: '' })
  const size = 8

  if (detail) return <RuleDetail rule={detail} onBack={() => setDetail(null)} />

  const filtered = rows.filter((r) =>
    (!applied.name || r.name.includes(applied.name)) &&
    (!applied.status || r.status === applied.status) &&
    (!applied.type || r.type === applied.type)
  )
  const pages = Math.max(1, Math.ceil(filtered.length / size))
  const pageRows = filtered.slice((page - 1) * size, page * size)

  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        {!collapsed && (
          <div className="iot-toolbar">
            <div className="iot-toolbar__left">
              <span className="iot-filter-label">名称：</span>
              <IotInput className="iot-input iot-input--sm" placeholder="请输入名称" value={name} onChange={(e) => setName(e.target.value)} />
              <span className="iot-filter-label" style={{ marginLeft: 18 }}>状态：</span>
              <IotSelect className="iot-input iot-input--sm iot-sel--180" options={['已启用', '已停止']} placeholder="请选择状态" value={status} onChange={(e) => setStatus(e.target.value)} />
              <span className="iot-filter-label" style={{ marginLeft: 18 }}>规则类型：</span>
              <IotSelect className="iot-input iot-input--sm iot-sel--180" options={['规则编排', '设备告警', '场景联动']} placeholder="请选择规则类型" value={type} onChange={(e) => setType(e.target.value)} />
            </div>
            <div className="iot-toolbar__right">
              <button className="iot-btn iot-btn--primary" onClick={() => { setApplied({ name: name.trim(), status, type }); setPage(1) }}>查 询</button>
              <button className="iot-btn" onClick={() => { setName(''); setStatus(''); setType(''); setApplied({ name: '', status: '', type: '' }); setPage(1) }}>重 置</button>
              <button className="iot-btn" onClick={() => setCollapsed(true)}>收起⌃</button>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="iot-toolbar">
            <div className="iot-toolbar__left"><span className="iot-muted">筛选条件已收起</span></div>
            <div className="iot-toolbar__right"><button className="iot-btn" onClick={() => setCollapsed(false)}>展开⌄</button></div>
          </div>
        )}
      </div>

      <div className="iot-rulehead">
        <button className="iot-btn iot-btn--primary" onClick={() => { setForm({ name: '', type: '规则编排', desc: '' }); setAddOpen(true) }}><Plus size={13} /> 新增</button>
      </div>

      <div className="iot-rulegrid">
        {pageRows.map((r) => (
          <section className="iot-rulecard" key={r.uid}>
            <div className="iot-rulecard__head">
              <span className="iot-netcard__handle"><i /><i /><i /><i /><i /><i /></span>
              <span className={`iot-netcard__status ${r.status === '已启用' ? 'is-on' : 'is-off'}`}>{r.status}</span>
            </div>
            <div className="iot-rulecard__icon"><Sparkles size={22} /></div>
            <div className="iot-rulecard__name" title={r.name}>{r.name}</div>
            <div className="iot-rulecard__id">{r.code}</div>
            <span className="iot-rulecard__chip">规则类型:{r.type}</span>
            <div className="iot-netmenu">
              <button onClick={() => setDetail(r)}>查看</button>
              <button onClick={() => show('编辑规则实例')}>编辑</button>
              <button onClick={() => setConfirm({ uid: r.uid, action: r.status === '已启用' ? '停止' : '启用' })}>{r.status === '已启用' ? '停止' : '启用'}</button>
            </div>
            {confirm?.uid === r.uid && (
              <div className="iot-netpop">
                <p>确认{confirm.action}吗?</p>
                <div className="iot-netpop__btns">
                  <button onClick={() => setConfirm(null)}>取 消</button>
                  <button className="is-primary" onClick={() => {
                    setRows(rows.map((x) => (x.uid === r.uid ? { ...x, status: confirm.action === '停止' ? '已停止' : '已启用' } : x)))
                    setConfirm(null)
                    show('操作成功')
                  }}>确 定</button>
                </div>
              </div>
            )}
          </section>
        ))}
      </div>

      <div className="iot-gwpager iot-netpager">
        <span>共 {filtered.length} 条记录</span>
        <span>第 {page}/{pages}页</span>
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>‹</button>
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <button key={n} className={page === n ? 'is-active' : ''} onClick={() => setPage(n)}>{n}</button>
        ))}
        <button disabled={page >= pages} onClick={() => setPage(page + 1)}>›</button>
        <select defaultValue="8">{['8 条/页', '16 条/页', '24 条/页'].map((t) => <option key={t}>{t}</option>)}</select>
      </div>

      <IotModal open={addOpen} title="新增规则实例" width={560} onClose={() => setAddOpen(false)}
        footer={<>
          <button className="iot-btn" onClick={() => setAddOpen(false)}>取 消</button>
          <button className="iot-btn iot-btn--primary" onClick={() => {
            if (!form.name.trim()) { show('请输入名称'); return }
            setRows([{ uid: 'ri' + Date.now(), name: form.name, code: String(Date.now()) + '0000', type: form.type, status: '已停止', desc: form.desc }, ...rows])
            setAddOpen(false)
            show('保存成功')
          }}>保 存</button>
        </>}
      >
        <div className="iot-form-grid">
          <IotField label="名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="请输入名称" /></IotField>
          <IotField label="规则类型" required><IotSelect options={['规则编排', '设备告警', '场景联动']} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} /></IotField>
          <IotField label="描述" wide><IotTextarea rows={3} value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} /></IotField>
        </div>
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

function RuleDetail({ rule, onBack }: { rule: RuleInst; onBack: () => void }) {
  const { toast, show } = useToast()
  return (
    <div className="iot-page">
      <div className="iot-card">
        <div className="iot-pd__head">
          <button className="iot-iconbtn" onClick={onBack}><ArrowLeft size={16} /></button>
          <div className="iot-pd__title">
            <div>
              <b>{rule.name}</b>
              <span className={`iot-tag ${rule.status === '已启用' ? 'iot-tag--green' : 'iot-tag--red'}`}>{rule.status}</span>
            </div>
            <span className="iot-gd__meta">CODE: {rule.code}<i className="iot-gd__dot" />规则类型：{rule.type}</span>
          </div>
          <div className="iot-pd__actions">
            <button className="iot-btn" onClick={() => show('保存成功')}>保 存</button>
            <button className="iot-btn iot-btn--primary" onClick={() => show('发布成功')}>发 布</button>
          </div>
        </div>
      </div>
      <div className="iot-card">
        <div className="iot-ruleflow">
          <div className="iot-flowcol">
            <b>触发</b>
            <div className="iot-flownode is-trigger">设备事件<em>门禁设备离线</em></div>
            <div className="iot-flownode is-trigger">定时任务<em>每天 08:00</em></div>
          </div>
          <div className="iot-flowarrow">→</div>
          <div className="iot-flowcol">
            <b>条件</b>
            <div className="iot-flownode is-cond">全部满足<em>设备状态 = 离线</em><em>持续 5 分钟</em></div>
          </div>
          <div className="iot-flowarrow">→</div>
          <div className="iot-flowcol">
            <b>执行动作</b>
            <div className="iot-flownode is-action">发送通知<em>通知模板：设备离线告警</em></div>
            <div className="iot-flownode is-action">记录日志<em>写入事件日志</em></div>
          </div>
          <div className="iot-flowarrow">→</div>
          <div className="iot-flowcol">
            <b>结束</b>
            <div className="iot-flownode is-end">完成</div>
          </div>
        </div>
      </div>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 数据权限 / 接口权限 */
type ScopeRow = { uid: string; name: string; code: string; alias: string; route: string; sort: number; children?: ScopeRow[] }

const scopeMenus: ScopeRow[] = [
  { uid: 'sm1', name: '首页', code: 'dashboard-workplace', alias: 'dashboard-workplace', route: '/business/dashboard/workplace', sort: 1 },
  { uid: 'sm2', name: '设备管理', code: 'device', alias: 'menu', route: '/business/device', sort: 2, children: [
    { uid: 'sm2-1', name: '分组', code: 'device-group', alias: 'menu', route: '/business/device/group', sort: 1 },
    { uid: 'sm2-2', name: '产品分类', code: 'device-category', alias: 'menu', route: '/business/device/category', sort: 2 },
    { uid: 'sm2-3', name: '产品管理', code: 'device-product', alias: 'menu', route: '/business/device/product', sort: 3 },
    { uid: 'sm2-4', name: '设备清单', code: 'device-instance', alias: 'menu', route: '/business/device/instance', sort: 4 },
    { uid: 'sm2-5', name: '网关', code: 'device-gateway', alias: 'menu', route: '/business/device/gateway', sort: 5 }
  ] },
  { uid: 'sm3', name: '设备接入', code: 'network', alias: 'menu', route: '/business/network', sort: 3, children: [
    { uid: 'sm3-1', name: '运维大盘', code: 'network-dashboard', alias: 'menu', route: '/business/network/dashboard', sort: 1 },
    { uid: 'sm3-2', name: '证书管理', code: 'network-certificate', alias: 'menu', route: '/business/network/certificate', sort: 2 },
    { uid: 'sm3-3', name: '协议管理', code: 'network-protocol', alias: 'menu', route: '/business/network/protocol', sort: 3 },
    { uid: 'sm3-4', name: '网络组件', code: 'network-type', alias: 'menu', route: '/business/network/type', sort: 4 }
  ] },
  { uid: 'sm4', name: '事件中心', code: 'event-center', alias: 'menu', route: '/business/event-center', sort: 4 },
  { uid: 'sm5', name: '数据采集', code: 'data', alias: 'data', route: '/business/data', sort: 5 },
  { uid: 'sm6', name: '通知管理', code: 'notice', alias: 'notice', route: '/business/notice', sort: 6 },
  { uid: 'sm7', name: '视频网关', code: 'video-gateway', alias: 'menu', route: '/business/gateway', sort: 7 },
  { uid: 'sm8', name: '日志管理', code: 'log', alias: 'menu', route: '/business/log', sort: 8 },
  { uid: 'sm9', name: '数据流转', code: 'data-flow', alias: 'data-flow', route: '/business/data-flow', sort: 9 },
  { uid: 'sm10', name: '权限管理', code: 'authority', alias: 'menu', route: '/business/authority', sort: 98 },
  { uid: 'sm11', name: '系统管理', code: 'system', alias: 'menu', route: '/business/system', sort: 100 },
  { uid: 'sm12', name: '个人设置', code: 'account', alias: 'menu', route: '/business/account/settings/base', sort: 120 }
]

function ScopePage({ kind }: { kind: 'data' | 'api' }) {
  const { toast, show } = useToast()
  const [tree] = useState<ScopeRow[]>(() => (kind === 'api' ? scopeMenus.map((m) => ({ ...m, alias: '', children: m.children?.map((c) => ({ ...c, alias: '' })) })) : scopeMenus))
  const [expanded, setExpanded] = useState<string[]>([])
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [applied, setApplied] = useState({ code: '', name: '' })
  const [checked, setChecked] = useState<string[]>([])
  const [cfg, setCfg] = useState<ScopeRow | null>(null)
  const [cfgPerm, setCfgPerm] = useState<string[]>(['查看'])

  const matched = (r: ScopeRow) =>
    (!applied.code || r.code.includes(applied.code)) && (!applied.name || r.name.includes(applied.name))
  const hasMatch = (r: ScopeRow): boolean => matched(r) || (r.children || []).some(hasMatch)
  const flat: { row: ScopeRow; depth: number }[] = []
  const walk = (nodes: ScopeRow[], depth: number) => {
    nodes.forEach((n) => {
      if (!hasMatch(n)) return
      flat.push({ row: n, depth })
      if (n.children && expanded.includes(n.uid)) walk(n.children, depth + 1)
    })
  }
  walk(tree, 0)
  const allKeys = flat.flatMap(({ row }) => [row.uid, ...(row.children || []).map((c) => c.uid)])

  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <span className="iot-filter-label">菜单编号：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入菜单编号" value={code} onChange={(e) => setCode(e.target.value)} />
            <span className="iot-filter-label" style={{ marginLeft: 26 }}>菜单名称：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入菜单名称" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') setApplied({ code: code.trim(), name: name.trim() }) }} />
          </div>
          <div className="iot-toolbar__right">
            <button className="iot-btn iot-btn--primary" onClick={() => setApplied({ code: code.trim(), name: name.trim() })}>查 询</button>
            <button className="iot-btn" onClick={() => { setCode(''); setName(''); setApplied({ code: '', name: '' }) }}>重 置</button>
          </div>
        </div>
      </div>

      <div className="iot-card">
        <table className="iot-table iot-table--tree">
          <thead>
            <tr>
              <th style={{ width: 46 }}>
                <input type="checkbox" checked={checked.length > 0 && checked.length === allKeys.length} onChange={() => setChecked(checked.length === allKeys.length ? [] : allKeys)} />
              </th>
              <th>菜单名称</th><th>菜单编号</th><th>菜单别名</th><th>路由地址</th><th style={{ width: 70 }}>排序</th><th style={{ width: 80 }}>操作</th>
            </tr>
          </thead>
          <tbody>
            {flat.map(({ row, depth }) => (
              <tr key={row.uid}>
                <td><input type="checkbox" checked={checked.includes(row.uid)} onChange={() => setChecked(checked.includes(row.uid) ? checked.filter((k) => k !== row.uid) : [...checked, row.uid])} /></td>
                <td>
                  <span className="iot-treecell" style={{ paddingLeft: depth * 22 }}>
                    {row.children && row.children.length > 0 ? (
                      <button className="iot-expand" onClick={() => setExpanded(expanded.includes(row.uid) ? expanded.filter((k) => k !== row.uid) : [...expanded, row.uid])}>
                        {expanded.includes(row.uid) ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                      </button>
                    ) : (
                      <i className="iot-expand iot-expand--placeholder" />
                    )}
                    {row.name}
                  </span>
                </td>
                <td>{row.code}</td>
                <td>{row.alias}</td>
                <td>{row.route}</td>
                <td>{row.sort}</td>
                <td className="iot-ops"><a onClick={() => { setCfgPerm(['查看']); setCfg(row) }}>配置</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <IotModal open={!!cfg} title={`${cfg?.name || ''} - 权限配置`} width={520} onClose={() => setCfg(null)}
        footer={<>
          <button className="iot-btn" onClick={() => setCfg(null)}>取 消</button>
          <button className="iot-btn iot-btn--primary" onClick={() => { setCfg(null); show('配置成功') }}>确 定</button>
        </>}
      >
        <div className="iot-form-grid iot-form-grid--single">
          <IotField label="菜单名称"><IotInput disabled value={cfg?.name || ''} /></IotField>
          <IotField label="菜单编号"><IotInput disabled value={cfg?.code || ''} /></IotField>
          <IotField label={kind === 'data' ? '数据权限' : '接口权限'}>
            <div className="iot-check-list">
              {(kind === 'data' ? ['查看', '新增', '修改', '删除', '导出'] : ['查询接口', '新增接口', '修改接口', '删除接口']).map((p) => (
                <label key={p}>
                  <input type="checkbox" checked={cfgPerm.includes(p)} onChange={() => setCfgPerm(cfgPerm.includes(p) ? cfgPerm.filter((k) => k !== p) : [...cfgPerm, p])} />
                  {p}
                </label>
              ))}
            </div>
          </IotField>
        </div>
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 机构管理 */
type DeptRow = { uid: string; name: string; full: string; sort: number; depth: number }

const deptSeed: DeptRow[] = [
  { uid: 'd1', name: '测试小组', full: '测试小组', sort: 4, depth: 0 },
  { uid: 'd2', name: '安全部门', full: '安全部门', sort: 1, depth: 0 },
  { uid: 'd3', name: '行政部门', full: '行政部门', sort: 1, depth: 1 },
  { uid: 'd4', name: '信息中心', full: '信息中心', sort: 0, depth: 0 },
  { uid: 'd5', name: '0G24测试小组', full: '0G24测试小组', sort: 0, depth: 0 },
  { uid: 'd6', name: '测试数据小组', full: '测试数据小组', sort: 0, depth: 0 },
  { uid: 'd7', name: '测试大组', full: '测试大组', sort: 0, depth: 0 },
  { uid: 'd8', name: '人力资源中心', full: '人力资源中心', sort: 0, depth: 1 },
  { uid: 'd9', name: '食堂', full: '食堂', sort: 1, depth: 0 },
  { uid: 'd10', name: '测试顶层', full: '测试顶层', sort: 0, depth: 1 },
  { uid: 'd11', name: '内务组', full: '内务组', sort: 1, depth: 1 }
]

function DeptPage() {
  const { toast, show } = useToast()
  const [rows, setRows] = useState<DeptRow[]>(deptSeed)
  const [name, setName] = useState('')
  const [tenant, setTenant] = useState('')
  const [full, setFull] = useState('')
  const [applied, setApplied] = useState({ name: '', tenant: '', full: '' })
  const [checked, setChecked] = useState<string[]>([])
  const [modal, setModal] = useState<null | { kind: 'form' | 'view' | 'confirm'; title: string; uid?: string; parent?: string }>(null)
  const [form, setForm] = useState({ name: '', full: '', type: '部门', sort: '0' })
  const filtered = rows.filter((r) =>
    (!applied.name || r.name.includes(applied.name)) &&
    (!applied.full || r.full.includes(applied.full)) &&
    (!applied.tenant || '000000'.includes(applied.tenant))
  )
  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <span className="iot-filter-label">机构名称：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入机构名称" value={name} onChange={(e) => setName(e.target.value)} />
            <span className="iot-filter-label" style={{ marginLeft: 20 }}>租户ID：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入租户ID" value={tenant} onChange={(e) => setTenant(e.target.value)} />
            <span className="iot-filter-label" style={{ marginLeft: 20 }}>机构全称：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入机构全称" value={full} onChange={(e) => setFull(e.target.value)} />
          </div>
          <div className="iot-toolbar__right">
            <button className="iot-btn iot-btn--primary" onClick={() => setApplied({ name: name.trim(), tenant: tenant.trim(), full: full.trim() })}>查 询</button>
            <button className="iot-btn" onClick={() => { setName(''); setTenant(''); setFull(''); setApplied({ name: '', tenant: '', full: '' }) }}>重 置</button>
          </div>
        </div>
      </div>

      <div className="iot-card">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <button className="iot-btn iot-btn--primary" onClick={() => { setForm({ name: '', full: '', type: '部门', sort: '0' }); setModal({ kind: 'form', title: '新增机构' }) }}><Plus size={13} /> 新增</button>
            <button className="iot-btn iot-btn--danger" onClick={() => setModal({ kind: 'confirm', title: `确认删除选中的 ${checked.length} 个机构？` })}><Trash size={13} /> 删除</button>
          </div>
        </div>
        <table className="iot-table iot-table--tree">
          <thead><tr>
            <th style={{ width: 46 }}><input type="checkbox" checked={checked.length > 0 && checked.length === filtered.length} onChange={() => setChecked(checked.length === filtered.length ? [] : filtered.map((r) => r.uid))} /></th>
            <th>租户ID</th><th>机构名称</th><th>机构全称</th><th>机构类型</th><th style={{ width: 70 }}>排序</th><th style={{ width: 210 }}>操作</th>
          </tr></thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.uid}>
                <td><input type="checkbox" checked={checked.includes(r.uid)} onChange={() => setChecked(checked.includes(r.uid) ? checked.filter((k) => k !== r.uid) : [...checked, r.uid])} /></td>
                <td>000000</td>
                <td>
                  <span className="iot-treecell" style={{ paddingLeft: r.depth * 22 }}>
                    {r.depth === 0 ? <button className="iot-expand"><ChevronDown size={13} /></button> : <i className="iot-expand iot-expand--placeholder" />}
                    {r.name}
                  </span>
                </td>
                <td>{r.full}</td>
                <td>—</td>
                <td>{r.sort}</td>
                <td className="iot-ops">
                  <a onClick={() => { setForm({ name: r.name, full: r.full, type: '部门', sort: String(r.sort) }); setModal({ kind: 'form', title: '修改机构', uid: r.uid }) }}>修改</a>
                  <a onClick={() => setModal({ kind: 'confirm', title: '确认删除该机构？', uid: r.uid })}>删除</a>
                  <a onClick={() => setModal({ kind: 'view', title: '机构详情', uid: r.uid })}>查看</a>
                  <a onClick={() => { setForm({ name: '', full: '', type: '部门', sort: '0' }); setModal({ kind: 'form', title: '新增下级机构', parent: r.name }) }}>新增下级</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <IotModal open={!!modal} title={modal?.title || ''} width={520} onClose={() => setModal(null)}
        footer={
          modal?.kind === 'confirm' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取 消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                setRows(rows.filter((r) => (modal.uid ? r.uid !== modal.uid : !checked.includes(r.uid))))
                setChecked([])
                setModal(null)
                show('删除成功')
              }}>确 定</button>
            </>
          ) : modal?.kind === 'view' ? (
            <button className="iot-btn iot-btn--primary" onClick={() => setModal(null)}>关 闭</button>
          ) : (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取 消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                if (!form.name.trim() || !form.full.trim()) { show('请填写机构名称和全称'); return }
                if (modal?.uid) setRows(rows.map((r) => (r.uid === modal.uid ? { ...r, name: form.name, full: form.full, sort: Number(form.sort) } : r)))
                else setRows([...rows, { uid: 'd' + Date.now(), name: form.name, full: form.full, sort: Number(form.sort), depth: modal?.parent ? 1 : 0 }])
                setModal(null)
                show('保存成功')
              }}>保 存</button>
            </>
          )
        }
      >
        {modal?.kind === 'form' && (
          <div className="iot-form-grid iot-form-grid--single">
            {modal.parent && <IotField label="上级机构"><IotInput disabled value={modal.parent} /></IotField>}
            <IotField label="机构名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></IotField>
            <IotField label="机构全称" required><IotInput value={form.full} onChange={(e) => setForm({ ...form, full: e.target.value })} /></IotField>
            <IotField label="机构类型"><IotSelect options={['公司', '部门', '小组']} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} /></IotField>
            <IotField label="排序"><IotInput type="number" value={form.sort} onChange={(e) => setForm({ ...form, sort: e.target.value })} /></IotField>
          </div>
        )}
        {modal?.kind === 'view' && modal.uid && (() => {
          const r = rows.find((x) => x.uid === modal.uid)
          return r ? (
            <div className="iot-detail-grid">
              <div><span>租户ID</span><b>000000</b></div>
              <div><span>机构名称</span><b>{r.name}</b></div>
              <div><span>机构全称</span><b>{r.full}</b></div>
              <div><span>机构类型</span><b>—</b></div>
              <div><span>排序</span><b>{r.sort}</b></div>
            </div>
          ) : null
        })()}
        {modal?.kind === 'confirm' && <p className="iot-confirm-text">{modal.title}</p>}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 岗位管理 */
type PostRow = { uid: string; type: string; code: string; name: string; sort: number }

const postSeed: PostRow[] = [
  { uid: 'p1', type: '高层', code: 'ceo', name: 'test', sort: 1 },
  { uid: 'p2', type: '高层', code: 'coo', name: '首席运营官', sort: 2 },
  { uid: 'p3', type: '高层', code: 'cfo', name: '首席财务官', sort: 3 },
  { uid: 'p4', type: '高层', code: 'cto', name: '首席技术官', sort: 4 },
  { uid: 'p5', type: '高层', code: 'cio', name: '首席信息官', sort: 5 },
  { uid: 'p6', type: '中层', code: 'prn', name: '技术经理', sort: 6 },
  { uid: 'p7', type: '中层', code: 'hrm', name: '人力经理', sort: 7 },
  { uid: 'p8', type: '基层', code: 'staff', name: '普通员工', sort: 8 },
  { uid: 'p9', type: '高层', code: 'test', name: 'test', sort: 1 }
]

function PostPage() {
  const { toast, show } = useToast()
  const [rows, setRows] = useState<PostRow[]>(postSeed)
  const [kw, setKw] = useState('')
  const [applied, setApplied] = useState('')
  const [checked, setChecked] = useState<string[]>([])
  const [modal, setModal] = useState<null | { kind: 'form' | 'view' | 'confirm'; title: string; uid?: string }>(null)
  const [form, setForm] = useState({ type: '高层', code: '', name: '', sort: '1' })
  const filtered = rows.filter((r) => !applied || r.name.includes(applied) || r.code.includes(applied))
  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <span className="iot-filter-label">查询名称：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="查询名称" value={kw} onChange={(e) => setKw(e.target.value)} />
          </div>
          <div className="iot-toolbar__right">
            <button className="iot-btn iot-btn--primary" onClick={() => setApplied(kw.trim())}>查 询</button>
            <button className="iot-btn" onClick={() => { setKw(''); setApplied('') }}>重 置</button>
          </div>
        </div>
      </div>
      <div className="iot-card">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <button className="iot-btn iot-btn--primary" onClick={() => { setForm({ type: '高层', code: '', name: '', sort: '1' }); setModal({ kind: 'form', title: '新增岗位' }) }}><Plus size={13} /> 新增</button>
            <button className="iot-btn iot-btn--danger" onClick={() => setModal({ kind: 'confirm', title: `确认删除选中的 ${checked.length} 个岗位？` })}><Trash size={13} /> 删除</button>
          </div>
        </div>
        <table className="iot-table">
          <thead><tr>
            <th style={{ width: 46 }}><input type="checkbox" checked={checked.length > 0 && checked.length === filtered.length} onChange={() => setChecked(checked.length === filtered.length ? [] : filtered.map((r) => r.uid))} /></th>
            <th>租户ID</th><th>岗位类型</th><th>岗位编号</th><th>岗位名称</th><th>岗位排序</th><th style={{ width: 150 }}>操作</th>
          </tr></thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.uid}>
                <td><input type="checkbox" checked={checked.includes(r.uid)} onChange={() => setChecked(checked.includes(r.uid) ? checked.filter((k) => k !== r.uid) : [...checked, r.uid])} /></td>
                <td>000000</td>
                <td><span className="iot-chip">{r.type}</span></td>
                <td>{r.code}</td><td>{r.name}</td><td>{r.sort}</td>
                <td className="iot-ops">
                  <a onClick={() => { setForm({ type: r.type, code: r.code, name: r.name, sort: String(r.sort) }); setModal({ kind: 'form', title: '修改岗位', uid: r.uid }) }}>修改</a>
                  <a onClick={() => setModal({ kind: 'confirm', title: '确认删除该岗位？', uid: r.uid })}>删除</a>
                  <a onClick={() => setModal({ kind: 'view', title: '岗位详情', uid: r.uid })}>查看</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="iot-gwpager iot-netpager">
          <button disabled>‹</button><button className="is-active">1</button><button disabled>›</button>
          <select defaultValue="10"><option>10 条/页</option><option>20 条/页</option></select>
        </div>
      </div>

      <IotModal open={!!modal} title={modal?.title || ''} width={520} onClose={() => setModal(null)}
        footer={
          modal?.kind === 'confirm' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取 消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                setRows(rows.filter((r) => (modal.uid ? r.uid !== modal.uid : !checked.includes(r.uid))))
                setChecked([])
                setModal(null)
                show('删除成功')
              }}>确 定</button>
            </>
          ) : modal?.kind === 'view' ? (
            <button className="iot-btn iot-btn--primary" onClick={() => setModal(null)}>关 闭</button>
          ) : (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取 消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                if (!form.code.trim() || !form.name.trim()) { show('请填写岗位编号和名称'); return }
                if (modal?.uid) setRows(rows.map((r) => (r.uid === modal.uid ? { ...r, type: form.type, code: form.code, name: form.name, sort: Number(form.sort) } : r)))
                else setRows([...rows, { uid: 'p' + Date.now(), type: form.type, code: form.code, name: form.name, sort: Number(form.sort) }])
                setModal(null)
                show('保存成功')
              }}>保 存</button>
            </>
          )
        }
      >
        {modal?.kind === 'form' && (
          <div className="iot-form-grid">
            <IotField label="岗位类型"><IotSelect options={['高层', '中层', '基层']} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} /></IotField>
            <IotField label="岗位编号" required><IotInput value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} /></IotField>
            <IotField label="岗位名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></IotField>
            <IotField label="岗位排序"><IotInput type="number" value={form.sort} onChange={(e) => setForm({ ...form, sort: e.target.value })} /></IotField>
          </div>
        )}
        {modal?.kind === 'view' && modal.uid && (() => {
          const r = rows.find((x) => x.uid === modal.uid)
          return r ? (
            <div className="iot-detail-grid">
              <div><span>租户ID</span><b>000000</b></div>
              <div><span>岗位类型</span><b>{r.type}</b></div>
              <div><span>岗位编号</span><b>{r.code}</b></div>
              <div><span>岗位名称</span><b>{r.name}</b></div>
              <div><span>岗位排序</span><b>{r.sort}</b></div>
            </div>
          ) : null
        })()}
        {modal?.kind === 'confirm' && <p className="iot-confirm-text">{modal.title}</p>}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 系统字典 / 业务字典 */
type DictRow = { uid: string; name: string; code: string; sealed: '是' | '否'; sort: number }

const sysDictSeed: DictRow[] = [
  { uid: 'sd1', name: '性别', code: 'sex', sealed: '否', sort: 1 },
  { uid: 'sd2', name: '园区区域空间性质', code: 'park_area_property', sealed: '否', sort: 1 },
  { uid: 'sd3', name: '预案等级', code: 'sunwoda_planlevel', sealed: '否', sort: 1 },
  { uid: 'sd4', name: '供应商', code: 'gys', sealed: '是', sort: 1 },
  { uid: 'sd5', name: '告警类别宽度', code: 'alarm_value', sealed: '否', sort: 1 },
  { uid: 'sd6', name: '短信发送状态', code: 'sms_send_status', sealed: '否', sort: 1 },
  { uid: 'sd7', name: '应用所属分类', code: 'app_type', sealed: '否', sort: 1 },
  { uid: 'sd8', name: '应用载体', code: 'carrier_type', sealed: '否', sort: 1 },
  { uid: 'sd9', name: '人员code', code: 'code1', sealed: '否', sort: 1 },
  { uid: 'sd10', name: '应用部署类型', code: 'arrange_type', sealed: '否', sort: 1 }
]

const bizDictSeed: DictRow[] = [
  { uid: 'bd1', name: 'LoRa', code: 'dictOverall', sealed: '否', sort: -1 },
  { uid: 'bd2', name: '卫星', code: 'dictOverall', sealed: '否', sort: -1 },
  { uid: 'bd3', name: '以太网', code: 'dictOverall', sealed: '否', sort: -1 },
  { uid: 'bd4', name: '照明综合监管平台', code: 'dictProject', sealed: '否', sort: -1 },
  { uid: 'bd5', name: 'GSM/GPRS', code: 'dictOverall', sealed: '否', sort: -1 },
  { uid: 'bd6', name: 'WiFi', code: 'dictOverall', sealed: '否', sort: -1 },
  { uid: 'bd7', name: 'LPWAN', code: 'dictOverall', sealed: '否', sort: -1 },
  { uid: 'bd8', name: '其他', code: 'dictOverall', sealed: '否', sort: -1 },
  { uid: 'bd9', name: '车辆分类', code: 'sunwoda_vehicle_classify', sealed: '否', sort: -1 },
  { uid: 'bd10', name: '设备分类', code: 'deviceCategory', sealed: '否', sort: 0 }
]

function DictPage({ kind }: { kind: 'system' | 'biz' }) {
  const { toast, show } = useToast()
  const [rows, setRows] = useState<DictRow[]>(kind === 'system' ? sysDictSeed : bizDictSeed)
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [applied, setApplied] = useState({ code: '', name: '' })
  const [checked, setChecked] = useState<string[]>([])
  const [modal, setModal] = useState<null | { kind: 'form' | 'view' | 'list' | 'confirm'; title: string; uid?: string }>(null)
  const [form, setForm] = useState({ name: '', code: '', sealed: '否', sort: '1' })
  const [jump, setJump] = useState('')
  const total = kind === 'system' ? 96 : 205
  const pages = Math.ceil(total / 10)
  const filtered = rows.filter((r) => (!applied.code || r.code.includes(applied.code)) && (!applied.name || r.name.includes(applied.name)))
  const pageBtns = (() => {
    const arr: (number | '...')[] = []
    if (pages <= 7) { for (let i = 1; i <= pages; i++) arr.push(i) } else { arr.push(1, 2, 3, 4, 5, '...', pages) }
    return arr
  })()
  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <span className="iot-filter-label">字典编号：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入字典编号" value={code} onChange={(e) => setCode(e.target.value)} />
            <span className="iot-filter-label" style={{ marginLeft: 26 }}>字典名称：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入字典名称" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="iot-toolbar__right">
            <button className="iot-btn iot-btn--primary" onClick={() => setApplied({ code: code.trim(), name: name.trim() })}>查 询</button>
            <button className="iot-btn" onClick={() => { setCode(''); setName(''); setApplied({ code: '', name: '' }) }}>重 置</button>
          </div>
        </div>
      </div>
      <div className="iot-card">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <button className="iot-btn iot-btn--primary" onClick={() => { setForm({ name: '', code: '', sealed: '否', sort: '1' }); setModal({ kind: 'form', title: '新增字典' }) }}><Plus size={13} /> 新增</button>
          </div>
        </div>
        <table className="iot-table">
          <thead><tr>
            <th style={{ width: 46 }}><input type="checkbox" checked={checked.length > 0 && checked.length === filtered.length} onChange={() => setChecked(checked.length === filtered.length ? [] : filtered.map((r) => r.uid))} /></th>
            <th>字典名称</th><th>字典编号</th><th>是否封存</th><th style={{ width: 70 }}>排序</th><th style={{ width: 150 }}>操作</th>
          </tr></thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.uid}>
                <td><input type="checkbox" checked={checked.includes(r.uid)} onChange={() => setChecked(checked.includes(r.uid) ? checked.filter((k) => k !== r.uid) : [...checked, r.uid])} /></td>
                <td>{r.name}</td>
                <td><span className="iot-chip">{r.code}</span></td>
                <td><span className={`iot-chip${r.sealed === '是' ? ' is-blue' : ''}`}>{r.sealed}</span></td>
                <td>{r.sort}</td>
                <td className="iot-ops">
                  <a onClick={() => { setForm({ name: r.name, code: r.code, sealed: r.sealed, sort: String(r.sort) }); setModal({ kind: 'form', title: '修改字典', uid: r.uid }) }}>修改</a>
                  <a onClick={() => setModal({ kind: 'view', title: '字典详情', uid: r.uid })}>查看</a>
                  <a onClick={() => setModal({ kind: 'list', title: `${r.name} - 字典列表`, uid: r.uid })}>列表</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="iot-gwpager iot-netpager">
          <button disabled>‹</button>
          {pageBtns.map((n, i) => n === '...' ? <span key={'d' + i} className="iot-logpager__dots">...</span> : <button key={n} className={n === 1 ? 'is-active' : ''}>{n}</button>)}
          <button>›</button>
          <select defaultValue="10"><option>10 条/页</option><option>20 条/页</option></select>
          <span>跳至</span>
          <input className="iot-gwpager__jump" value={jump} onChange={(e) => setJump(e.target.value.replace(/\D/g, ''))} onKeyDown={(e) => { if (e.key === 'Enter') { setJump(''); show(`跳转至第 ${jump} 页`) } }} />
          <span>页</span>
        </div>
      </div>

      <IotModal open={!!modal} title={modal?.title || ''} width={modal?.kind === 'list' ? 640 : 520} onClose={() => setModal(null)}
        footer={
          modal?.kind === 'list' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>关 闭</button>
              <button className="iot-btn iot-btn--primary" onClick={() => show('保存成功')}>保 存</button>
            </>
          ) : modal?.kind === 'view' ? (
            <button className="iot-btn iot-btn--primary" onClick={() => setModal(null)}>关 闭</button>
          ) : modal?.kind === 'confirm' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取 消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                if (modal.uid) setRows(rows.filter((r) => r.uid !== modal.uid))
                setModal(null)
                show('删除成功')
              }}>确 定</button>
            </>
          ) : (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取 消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                if (!form.name.trim() || !form.code.trim()) { show('请填写字典名称和编号'); return }
                if (modal?.uid) setRows(rows.map((r) => (r.uid === modal.uid ? { ...r, name: form.name, code: form.code, sealed: form.sealed as '是' | '否', sort: Number(form.sort) } : r)))
                else setRows([...rows, { uid: 'sd' + Date.now(), name: form.name, code: form.code, sealed: form.sealed as '是' | '否', sort: Number(form.sort) }])
                setModal(null)
                show('保存成功')
              }}>保 存</button>
            </>
          )
        }
      >
        {modal?.kind === 'form' && (
          <div className="iot-form-grid iot-form-grid--single">
            <IotField label="字典名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></IotField>
            <IotField label="字典编号" required><IotInput value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} /></IotField>
            <IotField label="是否封存"><IotSelect options={['否', '是']} value={form.sealed} onChange={(e) => setForm({ ...form, sealed: e.target.value })} /></IotField>
            <IotField label="排序"><IotInput type="number" value={form.sort} onChange={(e) => setForm({ ...form, sort: e.target.value })} /></IotField>
          </div>
        )}
        {modal?.kind === 'view' && modal.uid && (() => {
          const r = rows.find((x) => x.uid === modal.uid)
          return r ? (
            <div className="iot-detail-grid">
              <div><span>字典名称</span><b>{r.name}</b></div>
              <div><span>字典编号</span><b>{r.code}</b></div>
              <div><span>是否封存</span><b>{r.sealed}</b></div>
              <div><span>排序</span><b>{r.sort}</b></div>
            </div>
          ) : null
        })()}
        {modal?.kind === 'list' && (
          <>
            <div className="iot-toolbar">
              <div className="iot-toolbar__left"><IotInput className="iot-input iot-input--sm" placeholder="请输入字典项名称" /></div>
              <div className="iot-toolbar__right"><button className="iot-btn iot-btn--primary" onClick={() => show('新增字典项')}><Plus size={13} /> 新增</button></div>
            </div>
            <table className="iot-table">
              <thead><tr><th>字典项名称</th><th>字典项值</th><th>排序</th><th>操作</th></tr></thead>
              <tbody>
                <tr><td>选项一</td><td>1</td><td>1</td><td className="iot-ops"><a onClick={() => show('编辑')}>编辑</a><a onClick={() => show('删除成功')}>删除</a></td></tr>
                <tr><td>选项二</td><td>2</td><td>2</td><td className="iot-ops"><a onClick={() => show('编辑')}>编辑</a><a onClick={() => show('删除成功')}>删除</a></td></tr>
              </tbody>
            </table>
          </>
        )}
        {modal?.kind === 'confirm' && <p className="iot-confirm-text">{modal.title}</p>}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 菜单管理 */
type MenuRow = { uid: string; name: string; icon: string; code: string; alias: string; route: string; sort: number; depth: number }

const menuSeed: MenuRow[] = [
  { uid: 'mn1', name: '新增', icon: '', code: 'user_add', alias: 'add', route: '/business/system/user/add', sort: 1, depth: 0 },
  { uid: 'mn2', name: '首页', icon: '', code: 'dashboard-workplace', alias: 'dashboard-workplace', route: '/business/dashboard/workplace', sort: 1, depth: 0 },
  { uid: 'mn3', name: '修改', icon: '', code: 'user_edit', alias: 'edit', route: '/business/system/user/edit', sort: 2, depth: 0 },
  { uid: 'mn4', name: '设备管理', icon: '', code: 'device', alias: 'menu', route: '/business/device', sort: 2, depth: 0 },
  { uid: 'mn5', name: '删除', icon: '', code: 'user_delete', alias: 'delete', route: '/business/api/keeper-user/remove', sort: 3, depth: 0 },
  { uid: 'mn6', name: '设备接入', icon: '', code: 'network', alias: 'menu', route: '/business/network', sort: 3, depth: 0 },
  { uid: 'mn7', name: '角色配置', icon: '', code: 'user_role', alias: 'role', route: '/business/system/user/role', sort: 4, depth: 0 },
  { uid: 'mn8', name: '事件中心', icon: '', code: 'event-center', alias: 'menu', route: '/business/event-center', sort: 4, depth: 0 },
  { uid: 'mn9', name: '密码重置', icon: '', code: 'user_reset', alias: 'reset-password', route: '/business/api/keeper-user/reset-password', sort: 5, depth: 0 },
  { uid: 'mn10', name: '数据采集', icon: '', code: 'data', alias: 'data', route: '/business/data', sort: 5, depth: 0 },
  { uid: 'mn11', name: '查看', icon: '', code: 'user_view', alias: 'view', route: '/business/system/user/view', sort: 6, depth: 0 }
]

function MenuPage() {
  const { toast, show } = useToast()
  const [rows, setRows] = useState<MenuRow[]>(menuSeed)
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [applied, setApplied] = useState({ code: '', name: '' })
  const [checked, setChecked] = useState<string[]>([])
  const [modal, setModal] = useState<null | { kind: 'form' | 'view' | 'confirm'; title: string; uid?: string }>(null)
  const [form, setForm] = useState({ name: '', code: '', alias: '', route: '', sort: '1', icon: '' })
  const filtered = rows.filter((r) => (!applied.code || r.code.includes(applied.code)) && (!applied.name || r.name.includes(applied.name)))
  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <span className="iot-filter-label">菜单编号：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入菜单编号" value={code} onChange={(e) => setCode(e.target.value)} />
            <span className="iot-filter-label" style={{ marginLeft: 26 }}>菜单名称：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入菜单名称" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="iot-toolbar__right">
            <button className="iot-btn iot-btn--primary" onClick={() => setApplied({ code: code.trim(), name: name.trim() })}>查 询</button>
            <button className="iot-btn" onClick={() => { setCode(''); setName(''); setApplied({ code: '', name: '' }) }}>重 置</button>
          </div>
        </div>
      </div>
      <div className="iot-card">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <button className="iot-btn iot-btn--primary" onClick={() => { setForm({ name: '', code: '', alias: '', route: '', sort: '1', icon: '' }); setModal({ kind: 'form', title: '新增菜单' }) }}><Plus size={13} /> 新增</button>
            <button className="iot-btn iot-btn--danger" onClick={() => setModal({ kind: 'confirm', title: `确认删除选中的 ${checked.length} 个菜单？` })}><Trash size={13} /> 删除</button>
          </div>
        </div>
        <table className="iot-table iot-table--tree">
          <thead><tr>
            <th style={{ width: 46 }}><input type="checkbox" checked={checked.length > 0 && checked.length === filtered.length} onChange={() => setChecked(checked.length === filtered.length ? [] : filtered.map((r) => r.uid))} /></th>
            <th>菜单名称</th><th>菜单图标</th><th>菜单编号</th><th>菜单别名</th><th>路由地址</th><th style={{ width: 70 }}>排序</th><th style={{ width: 150 }}>操作</th>
          </tr></thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.uid}>
                <td><input type="checkbox" checked={checked.includes(r.uid)} onChange={() => setChecked(checked.includes(r.uid) ? checked.filter((k) => k !== r.uid) : [...checked, r.uid])} /></td>
                <td>
                  <span className="iot-treecell">
                    {['设备管理', '设备接入', '事件中心', '数据采集'].includes(r.name) ? <button className="iot-expand"><ChevronDown size={13} /></button> : <i className="iot-expand iot-expand--placeholder" />}
                    {r.name}
                  </span>
                </td>
                <td>{r.icon || ''}</td>
                <td>{r.code}</td><td>{r.alias}</td><td>{r.route}</td><td>{r.sort}</td>
                <td className="iot-ops">
                  <a onClick={() => { setForm({ name: r.name, code: r.code, alias: r.alias, route: r.route, sort: String(r.sort), icon: r.icon }); setModal({ kind: 'form', title: '修改菜单', uid: r.uid }) }}>修改</a>
                  <a onClick={() => setModal({ kind: 'confirm', title: '确认删除该菜单？', uid: r.uid })}>删除</a>
                  <a onClick={() => setModal({ kind: 'view', title: '菜单详情', uid: r.uid })}>查看</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <IotModal open={!!modal} title={modal?.title || ''} width={560} onClose={() => setModal(null)}
        footer={
          modal?.kind === 'confirm' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取 消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                setRows(rows.filter((r) => (modal.uid ? r.uid !== modal.uid : !checked.includes(r.uid))))
                setChecked([])
                setModal(null)
                show('删除成功')
              }}>确 定</button>
            </>
          ) : modal?.kind === 'view' ? (
            <button className="iot-btn iot-btn--primary" onClick={() => setModal(null)}>关 闭</button>
          ) : (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取 消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                if (!form.name.trim() || !form.code.trim()) { show('请填写菜单名称和编号'); return }
                if (modal?.uid) setRows(rows.map((r) => (r.uid === modal.uid ? { ...r, name: form.name, code: form.code, alias: form.alias, route: form.route, sort: Number(form.sort), icon: form.icon } : r)))
                else setRows([...rows, { uid: 'mn' + Date.now(), name: form.name, icon: form.icon, code: form.code, alias: form.alias, route: form.route, sort: Number(form.sort), depth: 0 }])
                setModal(null)
                show('保存成功')
              }}>保 存</button>
            </>
          )
        }
      >
        {modal?.kind === 'form' && (
          <div className="iot-form-grid">
            <IotField label="菜单名称" required><IotInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></IotField>
            <IotField label="菜单编号" required><IotInput value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} /></IotField>
            <IotField label="菜单别名"><IotInput value={form.alias} onChange={(e) => setForm({ ...form, alias: e.target.value })} /></IotField>
            <IotField label="菜单图标"><IotInput value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} /></IotField>
            <IotField label="路由地址" wide><IotInput value={form.route} onChange={(e) => setForm({ ...form, route: e.target.value })} /></IotField>
            <IotField label="排序"><IotInput type="number" value={form.sort} onChange={(e) => setForm({ ...form, sort: e.target.value })} /></IotField>
          </div>
        )}
        {modal?.kind === 'view' && modal.uid && (() => {
          const r = rows.find((x) => x.uid === modal.uid)
          return r ? (
            <div className="iot-detail-grid">
              <div><span>菜单名称</span><b>{r.name}</b></div>
              <div><span>菜单编号</span><b>{r.code}</b></div>
              <div><span>菜单别名</span><b>{r.alias}</b></div>
              <div><span>路由地址</span><b>{r.route}</b></div>
              <div><span>排序</span><b>{r.sort}</b></div>
            </div>
          ) : null
        })()}
        {modal?.kind === 'confirm' && <p className="iot-confirm-text">{modal.title}</p>}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 应用管理 */
type ClientRow = { uid: string; id: string; secret: string; scope: string; grant: string; redirect: string; token: string }

const clientSeed: ClientRow[] = [
  { uid: 'c1', id: 'sword', secret: 'sword_secret', scope: 'all', grant: 'refresh_token,password,authorization_code,captcha,social,login,mini_program,wechat,login,oauth2,login_third_party,icc_party,simple_oauth_login', redirect: 'http://localhost:8888', token: '36000' },
  { uid: 'c2', id: 'saber', secret: 'saber_secret', scope: 'all', grant: 'refresh_token,password,authorization_code,captcha,social,login,mini_program,wechat,login,oauth2,login_third_party,icc_party,simple_oauth_login', redirect: 'http://localhost:8080', token: '36000' }
]

function ClientPage() {
  const { toast, show } = useToast()
  const [rows, setRows] = useState<ClientRow[]>(clientSeed)
  const [kw, setKw] = useState('')
  const [applied, setApplied] = useState('')
  const [checked, setChecked] = useState<string[]>([])
  const [modal, setModal] = useState<null | { kind: 'form' | 'view' | 'confirm'; title: string; uid?: string }>(null)
  const [form, setForm] = useState({ id: '', secret: '', scope: 'all', grant: '', redirect: '', token: '36000' })
  const filtered = rows.filter((r) => !applied || r.id.includes(applied))
  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <span className="iot-filter-label">客户端id：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入客户端id" value={kw} onChange={(e) => setKw(e.target.value)} />
          </div>
          <div className="iot-toolbar__right">
            <button className="iot-btn iot-btn--primary" onClick={() => setApplied(kw.trim())}>查 询</button>
            <button className="iot-btn" onClick={() => { setKw(''); setApplied('') }}>重 置</button>
          </div>
        </div>
      </div>
      <div className="iot-card">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <button className="iot-btn iot-btn--primary" onClick={() => { setForm({ id: '', secret: '', scope: 'all', grant: '', redirect: '', token: '36000' }); setModal({ kind: 'form', title: '新增应用' }) }}><Plus size={13} /> 新增</button>
            <button className="iot-btn iot-btn--danger" onClick={() => setModal({ kind: 'confirm', title: `确认删除选中的 ${checked.length} 个应用？` })}><Trash size={13} /> 删除</button>
          </div>
        </div>
        <table className="iot-table">
          <thead><tr>
            <th style={{ width: 46 }}><input type="checkbox" checked={checked.length > 0 && checked.length === filtered.length} onChange={() => setChecked(checked.length === filtered.length ? [] : filtered.map((r) => r.uid))} /></th>
            <th style={{ width: 140 }}>客户端id</th><th style={{ width: 150 }}>客户端密钥</th><th style={{ width: 90 }}>授权范围</th><th>授权类型</th><th style={{ width: 150 }}>回调地址</th><th style={{ width: 110 }}>令牌过期秒数</th><th style={{ width: 130 }}>操作</th>
          </tr></thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.uid}>
                <td><input type="checkbox" checked={checked.includes(r.uid)} onChange={() => setChecked(checked.includes(r.uid) ? checked.filter((k) => k !== r.uid) : [...checked, r.uid])} /></td>
                <td>{r.id}</td><td>{r.secret}</td><td>{r.scope}</td>
                <td className="iot-grantcell">{r.grant}</td>
                <td>{r.redirect}</td><td>{r.token}</td>
                <td className="iot-ops">
                  <a onClick={() => { setForm({ id: r.id, secret: r.secret, scope: r.scope, grant: r.grant, redirect: r.redirect, token: r.token }); setModal({ kind: 'form', title: '修改应用', uid: r.uid }) }}>修改</a>
                  <a onClick={() => setModal({ kind: 'confirm', title: '确认删除该应用？', uid: r.uid })}>删除</a>
                  <a onClick={() => setModal({ kind: 'view', title: '应用详情', uid: r.uid })}>查看</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="iot-gwpager iot-netpager">
          <button disabled>‹</button><button className="is-active">1</button><button>›</button>
          <select defaultValue="10"><option>10 条/页</option><option>20 条/页</option></select>
        </div>
      </div>

      <IotModal open={!!modal} title={modal?.title || ''} width={600} onClose={() => setModal(null)}
        footer={
          modal?.kind === 'confirm' ? (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取 消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                setRows(rows.filter((r) => (modal.uid ? r.uid !== modal.uid : !checked.includes(r.uid))))
                setChecked([])
                setModal(null)
                show('删除成功')
              }}>确 定</button>
            </>
          ) : modal?.kind === 'view' ? (
            <button className="iot-btn iot-btn--primary" onClick={() => setModal(null)}>关 闭</button>
          ) : (
            <>
              <button className="iot-btn" onClick={() => setModal(null)}>取 消</button>
              <button className="iot-btn iot-btn--primary" onClick={() => {
                if (!form.id.trim() || !form.secret.trim()) { show('请填写客户端id和密钥'); return }
                if (modal?.uid) setRows(rows.map((r) => (r.uid === modal.uid ? { ...r, ...form } : r)))
                else setRows([...rows, { uid: 'c' + Date.now(), ...form }])
                setModal(null)
                show('保存成功')
              }}>保 存</button>
            </>
          )
        }
      >
        {modal?.kind === 'form' && (
          <div className="iot-form-grid">
            <IotField label="客户端id" required><IotInput value={form.id} onChange={(e) => setForm({ ...form, id: e.target.value })} /></IotField>
            <IotField label="客户端密钥" required><IotInput value={form.secret} onChange={(e) => setForm({ ...form, secret: e.target.value })} /></IotField>
            <IotField label="授权范围"><IotInput value={form.scope} onChange={(e) => setForm({ ...form, scope: e.target.value })} placeholder="all" /></IotField>
            <IotField label="令牌过期秒数"><IotInput value={form.token} onChange={(e) => setForm({ ...form, token: e.target.value })} /></IotField>
            <IotField label="授权类型" wide><IotTextarea rows={3} value={form.grant} onChange={(e) => setForm({ ...form, grant: e.target.value })} /></IotField>
            <IotField label="回调地址" wide><IotInput value={form.redirect} onChange={(e) => setForm({ ...form, redirect: e.target.value })} /></IotField>
          </div>
        )}
        {modal?.kind === 'view' && modal.uid && (() => {
          const r = rows.find((x) => x.uid === modal.uid)
          return r ? (
            <div className="iot-detail-grid">
              <div><span>客户端id</span><b>{r.id}</b></div>
              <div><span>客户端密钥</span><b>{r.secret}</b></div>
              <div><span>授权范围</span><b>{r.scope}</b></div>
              <div><span>回调地址</span><b>{r.redirect}</b></div>
              <div><span>令牌过期秒数</span><b>{r.token}</b></div>
              <div className="iot-detail-grid__wide"><span>授权类型</span><b>{r.grant}</b></div>
            </div>
          ) : null
        })()}
        {modal?.kind === 'confirm' && <p className="iot-confirm-text">{modal.title}</p>}
      </IotModal>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 视频配置 */
type VideoRow = { uid: string; code: string; name: string; status: string; node: string; category: string; product: string }

const videoSeed: VideoRow[] = [
  { uid: 'v1', code: '1000027$1$0$164', name: '3#6F-X23', status: '在线', node: '6F', category: '大华视频监控', product: '大华视频监控' },
  { uid: 'v2', code: '1000027$1$0$136', name: '3#6F-X19', status: '在线', node: '6F', category: '大华视频监控', product: '大华视频监控' },
  { uid: 'v3', code: '1000038$1$0$120', name: 'AF1-2-OASP002', status: '在线', node: '', category: '大华视频监控', product: '大华视频监控' },
  { uid: 'v4', code: '1000027$1$0$133', name: '3#9F-楼梯JK02', status: '在线', node: '', category: '大华视频监控', product: '大华视频监控' }
]

function VideoConfigPage() {
  const { toast } = useToast()
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [applied, setApplied] = useState({ code: '', name: '' })
  const [detail, setDetail] = useState<VideoRow | null>(null)

  if (detail) return <VideoDetail row={detail} onBack={() => setDetail(null)} />

  const filtered = videoSeed.filter((r) => (!applied.code || r.code.includes(applied.code)) && (!applied.name || r.name.includes(applied.name)))
  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <span className="iot-filter-label">设备编码：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入设备编码" value={code} onChange={(e) => setCode(e.target.value)} />
            <span className="iot-filter-label" style={{ marginLeft: 26 }}>设备名称：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入设备名称" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="iot-toolbar__right">
            <button className="iot-btn iot-btn--primary" onClick={() => setApplied({ code: code.trim(), name: name.trim() })}>查 询</button>
            <button className="iot-btn" onClick={() => { setCode(''); setName(''); setApplied({ code: '', name: '' }) }}>重 置</button>
          </div>
        </div>
      </div>
      <div className="iot-card">
        <table className="iot-table">
          <thead><tr><th>设备编码</th><th>设备名称</th><th>设备状态</th><th>业务节点</th><th>产品分类</th><th>产品名称</th><th style={{ width: 80 }}>操作</th></tr></thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.uid}>
                <td>{r.code}</td><td>{r.name}</td>
                <td><StatusTag value={r.status} /></td>
                <td>{r.node || ''}</td><td>{r.category}</td><td>{r.product}</td>
                <td className="iot-ops"><a onClick={() => setDetail(r)}>查看</a></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="iot-gwpager iot-netpager">
          <span>共 {filtered.length} 条记录</span><span>第 1/1页</span>
          <button disabled>‹</button><button className="is-active">1</button><button disabled>›</button>
          <select defaultValue="10"><option>10 条/页</option><option>20 条/页</option></select>
        </div>
      </div>
      <ToastBox msg={toast} />
    </div>
  )
}

function VideoDetail({ row, onBack }: { row: VideoRow; onBack: () => void }) {
  const { toast, show } = useToast()
  const [tab, setTab] = useState('实时预览')
  return (
    <div className="iot-page">
      <div className="iot-card iot-pd">
        <div className="iot-pd__head">
          <button className="iot-iconbtn" onClick={onBack}><ArrowLeft size={16} /></button>
          <div className="iot-pd__icon"><Video size={20} /></div>
          <div className="iot-pd__title">
            <div>
              <b>{row.name}</b>
              <span className={`iot-tag ${row.status === '在线' ? 'iot-tag--green' : 'iot-tag--orange'}`}>{row.status}</span>
            </div>
            <span className="iot-gd__meta">CODE: {row.code}<i className="iot-gd__dot" />产品：{row.product}</span>
          </div>
        </div>
        <div className="iot-pd__tabs">
          {['实时预览', '设备信息'].map((t) => (
            <button key={t} className={tab === t ? 'is-active' : ''} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
        {tab === '实时预览' ? (
          <div className="iot-pd__panel">
            <div className="iot-player iot-player--video">
              <Video size={40} />
              <p>实时视频加载中...</p>
              <div className="iot-player__bar">
                <button onClick={() => show('播放')}><Play size={14} /></button>
                <button onClick={() => show('抓图成功')}><Camera size={14} /></button>
                <button onClick={() => show('声音已开启')}><Volume2 size={14} /></button>
                <button onClick={() => show('已全屏')}><Maximize size={14} /></button>
              </div>
            </div>
          </div>
        ) : (
          <div className="iot-pd__panel">
            <div className="iot-detail-grid">
              <div><span>设备编码</span><b>{row.code}</b></div>
              <div><span>设备名称</span><b>{row.name}</b></div>
              <div><span>设备状态</span><b>{row.status}</b></div>
              <div><span>业务节点</span><b>{row.node || '-'}</b></div>
              <div><span>产品分类</span><b>{row.category}</b></div>
              <div><span>产品名称</span><b>{row.product}</b></div>
            </div>
          </div>
        )}
      </div>
      <ToastBox msg={toast} />
    </div>
  )
}

/* ========================================================= 管理员接口日志 */
type ApiLogRow = { uid: string; service: string; host: string; ip: string; env: string; logName: string; method: string; api: string; time: string }

const apiLogSeed: ApiLogRow[] = [
  { uid: 'al1', service: 'iot-user', host: 'localhost.localdomain', ip: '172.20.0.1:8102', env: 'dev', logName: '用户修改', method: 'POST', api: '/update', time: '2025-08-18 15:10:36' },
  { uid: 'al2', service: 'iot-rule', host: 'localhost.localdomain', ip: '172.21.0.1:8117', env: 'dev', logName: '新增或修改流转规则', method: 'POST', api: '/data_flow_relation/submit', time: '2025-08-18 13:49:22' },
  { uid: 'al3', service: 'iot-network', host: 'localhost.localdomain', ip: '172.20.0.1:8122', env: 'dev', logName: '网络组件', method: 'POST', api: '/network/update', time: '2025-08-18 11:20:05' }
]

function AdminApiLogPage() {
  const { toast } = useToast()
  const [service, setService] = useState('')
  const [api, setApi] = useState('')
  const [applied, setApplied] = useState({ service: '', api: '' })
  const [detail, setDetail] = useState<ApiLogRow | null>(null)

  if (detail) return <AdminApiLogDetail row={detail} onBack={() => setDetail(null)} />

  const filtered = apiLogSeed.filter((r) => (!applied.service || r.service.includes(applied.service)) && (!applied.api || r.api.includes(applied.api)))
  return (
    <div className="iot-page">
      <div className="iot-card iot-filtercard">
        <div className="iot-toolbar">
          <div className="iot-toolbar__left">
            <span className="iot-filter-label">服务id：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入服务id" value={service} onChange={(e) => setService(e.target.value)} />
            <span className="iot-filter-label" style={{ marginLeft: 26 }}>请求接口：</span>
            <IotInput className="iot-input iot-input--sm" placeholder="请输入请求接口" value={api} onChange={(e) => setApi(e.target.value)} />
          </div>
          <div className="iot-toolbar__right">
            <button className="iot-btn iot-btn--primary" onClick={() => setApplied({ service: service.trim(), api: api.trim() })}>查 询</button>
            <button className="iot-btn" onClick={() => { setService(''); setApi(''); setApplied({ service: '', api: '' }) }}>重 置</button>
          </div>
        </div>
      </div>
      <div className="iot-card">
        <table className="iot-table">
          <thead><tr><th>服务id</th><th>服务host</th><th>服务ip</th><th>软件环境</th><th>日志名</th><th>请求方法</th><th>请求接口</th><th>日志时间</th><th style={{ width: 80 }}>操作</th></tr></thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.uid}>
                <td>{r.service}</td><td>{r.host}</td><td>{r.ip}</td><td>{r.env}</td><td>{r.logName}</td><td>{r.method}</td><td>{r.api}</td><td>{r.time}</td>
                <td className="iot-ops"><a onClick={() => setDetail(r)}>查看</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ToastBox msg={toast} />
    </div>
  )
}

function AdminApiLogDetail({ row, onBack }: { row: ApiLogRow; onBack: () => void }) {
  const { toast } = useToast()
  return (
    <div className="iot-page">
      <div className="iot-card">
        <div className="iot-pd__head">
          <button className="iot-iconbtn" onClick={onBack}><ArrowLeft size={16} /></button>
          <div className="iot-pd__title">
            <div><b>接口日志详情</b></div>
            <span className="iot-gd__meta">{row.method} {row.api}</span>
          </div>
        </div>
        <div className="iot-pd__panel">
          <div className="iot-detail-grid">
            <div><span>服务id</span><b>{row.service}</b></div>
            <div><span>服务host</span><b>{row.host}</b></div>
            <div><span>服务ip</span><b>{row.ip}</b></div>
            <div><span>软件环境</span><b>{row.env}</b></div>
            <div><span>日志名</span><b>{row.logName}</b></div>
            <div><span>请求方法</span><b>{row.method}</b></div>
            <div><span>请求接口</span><b>{row.api}</b></div>
            <div><span>日志时间</span><b>{row.time}</b></div>
          </div>
          <h4 className="iot-subtitle">请求参数</h4>
          <pre className="iot-code">{'{\n  "id": "1834078971017302022",\n  "name": "测试数据"\n}'}</pre>
          <h4 className="iot-subtitle">返回结果</h4>
          <pre className="iot-code">{'{\n  "code": 200,\n  "success": true,\n  "msg": "操作成功"\n}'}</pre>
          <div className="iot-form__btns">
            <button className="iot-btn" onClick={onBack}>返 回</button>
          </div>
        </div>
      </div>
      <ToastBox msg={toast} />
    </div>
  )
}
