import { useEffect, useState } from 'react'
import { Home, ChevronDown, ChevronRight, Plus, X, Download } from 'lucide-react'
import { useUi } from '../../ui/UiProvider'
import { MultiPersonPage, AreaPage, AppPage } from './CustomPages'
import { MsgTemplatePage, AlarmRulePage, AlarmInfoPage, AlarmAnalysisPage } from './AlarmPages'
import { PersonViewPage, StructurePage, AdminConfigPage, RolePage } from './AuthorityPages'
import './parkadmin.css'

type Col = { title: string; w?: number }
type Filter = { label: string; type?: 'text' | 'select' | 'date'; options?: string[]; placeholder?: string }
type FieldDef = { label: string; type?: 'text' | 'select' | 'textarea' | 'date' | 'upload' | 'radio'; options?: string[]; wide?: boolean }

type PageSpec = {
  key: string
  title: string
  tabs?: string[]
  filters: Filter[]
  buttons: string[]
  columns: Col[]
  rows: string[][]
  actions: string[]
  total?: number
  pageSize?: number
  addForm?: FieldDef[]
  editForm?: FieldDef[]
  addPage?: boolean
  sections?: { title: string; fields: FieldDef[] }[]
  note?: string
}

const GROUP_MENU: { title: string; children: { key: string; label: string }[] }[] = [
  { title: '集团管理(总部)', children: [{ key: 'multiPark', label: '多园区信息管理' }, { key: 'multiPerson', label: '多园区人员管理' }] },
  { title: '本园区管理', children: [{ key: 'parkInfo', label: '园区信息管理' }, { key: 'area', label: '园区空间区域管理' }] },
  { title: '应用管理', children: [{ key: 'app', label: '应用信息管理' }] },
  {
    title: '告警/信息消息管理',
    children: [
      { key: 'msgTemplate', label: '信息通知管理' },
      { key: 'msgPipe', label: '消息通道管理' },
      { key: 'alarmRule', label: '告警规则设置' },
      { key: 'alarmInfo', label: '告警信息查看' },
      { key: 'alarmAnalysis', label: '统一告警数据分析' }
    ]
  },
  { title: '工单流程配置', children: [{ key: 'process', label: '流程定义' }] },
  {
    title: '园区用户角色管理',
    children: [
      { key: 'parkPerson', label: '园区人员查看' },
      { key: 'structure', label: '园区管理结构配置' },
      { key: 'admin', label: '管理人员配置' },
      { key: 'role', label: '角色管理' }
    ]
  },
  {
    title: '日志管理',
    children: [
      { key: 'apiLog', label: '接口日志' },
      { key: 'errorLog', label: '错误日志' },
      { key: 'adminLog', label: '管理员日志' }
    ]
  },
  { title: '资讯动态管理', children: [] },
  { title: 'banner管理', children: [] },
  { title: '统计分析', children: [{ key: 'realtime', label: '实时统计' }] },
  {
    title: '系统管理',
    children: [
      { key: 'sysDict', label: '系统字典' },
      { key: 'bizDict', label: '业务字典' },
      { key: 'menu', label: '菜单管理' }
    ]
  },
  { title: '系统区域联接', children: [] }
]

const leafTitle: Record<string, string> = {}
GROUP_MENU.forEach((g) => g.children.forEach((c) => (leafTitle[c.key] = c.label)))
leafTitle.news = '资讯动态管理'
leafTitle.banner = 'banner管理'
leafTitle.relative = '系统区域联接'

const PAGES: Record<string, PageSpec> = {
  multiPark: {
    key: 'multiPark',
    title: '多园区信息管理',
    filters: [
      { label: '统一园区编码', placeholder: '请输入' },
      { label: '园区名称', placeholder: '请输入' },
      { label: '智慧应用部署类型', type: 'select', options: ['独立部署', 'SAAS部署'] }
    ],
    buttons: ['新 增'],
    columns: [
      { title: '序号', w: 64 }, { title: '园区编码' }, { title: '统一园区编码' }, { title: '园区名称' },
      { title: '智慧应用部署类型' }, { title: '园区地址' }, { title: '园区管理员' }, { title: '管理员联系电话' }, { title: '添加时间' }, { title: '操作', w: 160 }
    ],
    rows: [
      ['1', 'ZGGDSZ001', 'SZ01(石龙仔园区)', '总部智慧园区', '独立部署', '中国-广东省-深圳市-安区石岩街道石龙社区颐和路33', '蒙文宝', '18682257639', '2023-08-12 15:51:43'],
      ['2', 'ZGSCCD001', 'SZ02(光明园区)', '光明园区', '独立部署', '中国-四川省-成都市-郫都区高新大道2号', '黎志', '18571680867', '2023-08-22 15:51:43'],
      ['3', 'ZGGDSZ002', 'ZZ01(枣庄园区)', '枣庄园区', '独立部署', '中国-广东省-深圳市-丰南区黑沿子镇', '李成维', '13425147883', '2023-09-20 16:36:12']
    ],
    actions: ['编辑', '删除', '查看'],
    total: 33,
    pageSize: 20,
    addForm: [
      { label: '园区编号', type: 'text' }, { label: '园区名称', type: 'text' }, { label: '统一园区编码', type: 'text' },
      { label: '园区所在省市', type: 'select', options: ['中国 / 广东省 / 深圳市'] }, { label: '园区详细地址', type: 'text' },
      { label: '园区面积', type: 'text' }, { label: '园区管理员', type: 'text' }, { label: '管理员联系电话', type: 'text' },
      { label: '业务平台入口地址', type: 'text', wide: true }, { label: '园区描述', type: 'textarea', wide: true }
    ]
  },
  multiPerson: {
    key: 'multiPerson',
    title: '多园区人员管理',
    filters: [
      { label: '姓名', placeholder: '请输入' },
      { label: '员工工号', placeholder: '请输入' },
      { label: '所属园区', type: 'select', options: ['总部智慧园区', '光明园区', '枣庄园区'] },
      { label: '状态', type: 'select', options: ['启用', '停用'] }
    ],
    buttons: ['导 出'],
    columns: [
      { title: '序号', w: 64 }, { title: '姓名' }, { title: '性别' }, { title: '邮箱' }, { title: '电话' },
      { title: '所属园区' }, { title: '公司名称' }, { title: '所属组织' }, { title: '数据同步时间' }, { title: '操作', w: 90 }
    ],
    rows: [],
    actions: ['查看'],
    note: '暂无数据',
    total: 0,
    addForm: []
  },
  area: {
    key: 'area',
    title: '园区空间区域管理',
    filters: [{ label: '空间区域名称', placeholder: '请输入' }],
    buttons: ['新 增', '导 出'],
    columns: [
      { title: '序号', w: 64 }, { title: '所属园区' }, { title: '空间区域名称' }, { title: '空间区域编码' },
      { title: '空间用途描述' }, { title: '添加时间' }, { title: '操作', w: 230 }
    ],
    rows: [
      ['1', '总部智慧园区', '1#', 'ZGGDSZ00113', '1#', '2024-06-05 17:00:18'],
      ['2', '总部智慧园区', '3#', 'ZGGDSZ00115', '3#', '2024-06-05 17:05:46'],
      ['3', '总部智慧园区', '2#', 'ZGGDSZ00116', '2#', '2024-06-05 17:08:08']
    ],
    actions: ['增加下级', '编辑', '删除', '查看'],
    addForm: [
      { label: '上级空间名称', type: 'text' }, { label: '上级空间编码', type: 'text' }, { label: '区域空间名称', type: 'text' },
      { label: '区域空间编码', type: 'text' }, { label: '空间性质', type: 'select', options: ['园区', '楼栋', '楼层', '房间'] },
      { label: '空间用途描述', type: 'textarea', wide: true }
    ]
  },
  app: {
    key: 'app',
    title: '应用信息管理',
    tabs: ['业务平台', 'IOC平台', 'IOT平台', '数据资产中心'],
    filters: [{ label: '功能菜单名称', placeholder: '请输入' }],
    buttons: ['新增一级菜单', '导 出'],
    columns: [
      { title: '序号', w: 64 }, { title: '功能菜单名称' }, { title: '应用图标' }, { title: '菜单图标' }, { title: '状态' },
      { title: '排序' }, { title: '功能描述' }, { title: '地址' }, { title: '最后修改时间' }, { title: '是否页面菜单' }, { title: '操作', w: 250 }
    ],
    rows: [
      ['1', '智能监管', '预览', '预览', '上架', '1', '111', '/business/test1', '2024-07-26 14:22:00', '是'],
      ['2', '智慧运营', '预览', '预览', '上架', '1', '-', '/business/smartOperations', '2024-07-26 14:22:00', '是'],
      ['3', '智慧办公', '预览', '预览', '上架', '2', '-', '/business/spaceManage', '2024-07-26 14:22:00', '是']
    ],
    actions: ['增加下级', '查看', '下架', '权限配置', '编辑', '删除'],
    addForm: [
      { label: '菜单名称', type: 'text' }, { label: '路由地址', type: 'text' }, { label: '菜单类型', type: 'select', options: ['菜单', '按钮'] },
      { label: '菜单编号', type: 'text' }, { label: '菜单排序', type: 'text' }, { label: '按钮功能', type: 'text' },
      { label: '新窗口打开', type: 'radio', options: ['是', '否'] }, { label: '是否页面菜单', type: 'radio', options: ['是', '否'] },
      { label: '是否外链', type: 'radio', options: ['是', '否'] }, { label: '外链地址', type: 'text', wide: true },
      { label: '菜单备注', type: 'textarea', wide: true }
    ]
  },
  msgTemplate: {
    key: 'msgTemplate',
    title: '信息通知管理',
    tabs: ['短信模板', 'Ipaas模板', '邮件模版'],
    filters: [{ label: '短信模版名称', placeholder: '请输入' }],
    buttons: ['新增模板', '短信网关设置', '历史推送'],
    columns: [
      { title: '序号', w: 64 }, { title: '短信模版名称' }, { title: '短信模版描述' },
      { title: '关联运营商的短信模板ID' }, { title: '创建人' }, { title: '创建时间' }, { title: '操作', w: 150 }
    ],
    rows: [
      ['1', '长期停留车辆告警（短信）', '长期停留车辆告警规则', 'SMS_493360397', '管理员', '2025-08-26 13:52:05'],
      ['2', '能耗用电超标告警', '能耗用电超标告警短信模版', 'SMS_478535018', '管理员', '2025-01-16 14:26:26'],
      ['3', '能耗电压告警', '能耗电压告警短信模版', 'SMS_478480021', '管理员', '2025-01-16 14:23:10']
    ],
    actions: ['编辑', '删除', '查看'],
    total: 29,
    pageSize: 10,
    addForm: [
      { label: '短信模版名称', type: 'text' }, { label: '关联运营商的短信模板ID', type: 'text' }, { label: '所属菜单', type: 'select', options: ['业务平台', 'IOC平台', 'IOT平台'] },
      { label: '短信模版描述', type: 'text' }, { label: '短信内容配置', type: 'textarea', wide: true }, { label: '消息示例', type: 'textarea', wide: true }
    ]
  },
  msgPipe: {
    key: 'msgPipe',
    title: '消息通道管理',
    filters: [{ label: '消息通道名称', placeholder: '请输入' }],
    buttons: ['新 增'],
    columns: [
      { title: '序号', w: 64 }, { title: '消息通道类型' }, { title: '消息通道名称' }, { title: '消息通道描述' },
      { title: '创建人' }, { title: '创建时间' }, { title: '操作', w: 150 }
    ],
    rows: [
      ['1', '消息推送通道', '企微推送-测试数据', '假数据', '管理员', '2024-08-02 14:39:28'],
      ['2', '消息接收通道', 'iot告警消息', '接收iot告警消息，KafkaReceiveChan', '管理员', '2024-07-10 17:14:27']
    ],
    actions: ['编辑', '删除', '查看'],
    total: 2,
    addForm: [
      { label: '消息通道类型', type: 'select', options: ['消息推送通道', '消息接收通道'] }, { label: '消息通道名称', type: 'text' },
      { label: '消息中间件地址', type: 'text' }, { label: '消息获取协议', type: 'text' }, { label: 'APPKEY', type: 'text' },
      { label: 'APPSECRET', type: 'text' }, { label: '消息中间件类型', type: 'select', options: ['Kafka', 'RabbitMQ', 'RocketMQ'] },
      { label: '消息通道描述', type: 'textarea', wide: true }
    ]
  },
  alarmRule: {
    key: 'alarmRule',
    title: '告警规则设置',
    filters: [
      { label: '告警分类名称', placeholder: '请输入' },
      { label: '部门选择', type: 'select', options: ['信息中心', '安全部门', '人力资源中心'] }
    ],
    buttons: ['新 增', '删 除'],
    columns: [
      { title: '序号', w: 64 }, { title: '告警事件名称' }, { title: '所属业务类别' }, { title: '所属部门' },
      { title: '责任人' }, { title: '所属硬件子系统' }, { title: '设置时间' }, { title: '设置人' }, { title: '操作', w: 150 }
    ],
    rows: [
      ['1', '测试事件-食堂', '设备离线/运行故障告警', '动环监测', '信息中心', '蒙文宝', '-', '2026-10-14 14:10:24', '管理员'],
      ['2', '大华告警抓拍', '业务告警（漏检）', '智慧巡更', '安全部门', '蒙文宝', '-', '2026-10-10 10:52:48', '管理员'],
      ['3', '陌生人告警', '三无人员告警', '智慧安防', '安全部门', '耿华', '-', '2026-06-16 14:44:13', '管理员']
    ],
    actions: ['编辑', '删除', '查看'],
    total: 21,
    pageSize: 10,
    addForm: [
      { label: '告警来源', type: 'select', options: ['智慧安防', '智慧消防', '动环监测', '智慧巡更'] }, { label: '告警等级', type: 'select', options: ['一般', '重要', '紧急'] },
      { label: '告警类别名称', type: 'text' }, { label: '所属业务分类', type: 'text' }, { label: '责任人', type: 'text' },
      { label: '所属部门', type: 'select', options: ['信息中心', '安全部门'] }, { label: '是否要求处置回执', type: 'radio', options: ['是', '否'] },
      { label: '处置时限', type: 'text' }, { label: '提醒回执推送频次（h）', type: 'text' }, { label: '信息推送方式', type: 'select', options: ['短信', '邮件', '企微'] },
      { label: '告警信息配置', type: 'textarea', wide: true }
    ]
  },
  alarmInfo: {
    key: 'alarmInfo',
    title: '告警信息查看',
    filters: [
      { label: '告警编号', placeholder: '请输入关键字进行搜索' }, { label: '设备编码', placeholder: '请输入' },
      { label: '告警设备名称', placeholder: '请输入' }, { label: '所在区域', placeholder: '请输入' },
      { label: '告警类型', type: 'select', options: ['设备离线', '运行故障', '业务告警'] },
      { label: '告警级别', type: 'select', options: ['一般', '重要', '紧急'] },
      { label: '告警时间', type: 'date' }
    ],
    buttons: ['导 出', '告警数据分析'],
    columns: [
      { title: '序号', w: 64 }, { title: '告警编号' }, { title: '告警设备编号' }, { title: '告警消息' }, { title: '责任人' },
      { title: '管理部门' }, { title: '回执内容' }, { title: '回执时间' }, { title: '操作', w: 110 }
    ],
    rows: [],
    actions: ['查看'],
    note: '暂无数据',
    total: 0,
    addForm: []
  },
  process: {
    key: 'process',
    title: '流程定义',
    filters: [{ label: '模板名称', placeholder: '请输入' }, { label: '模板编码', placeholder: '请输入' }],
    buttons: [],
    columns: [{ title: '模板ID' }, { title: '模板名称' }, { title: '模板编码' }, { title: '创建人名称' }, { title: '创建时间' }],
    rows: [['1hqtr0de4w31wcs7kw2n0pcg71', '业务系统工单流程', 'template_q5OGsc', '刘海圣', '2024-04-08 11:11:11']],
    actions: [],
    total: 1,
    pageSize: 10,
    addForm: []
  },
  parkPerson: {
    key: 'parkPerson',
    title: '园区人员查看',
    filters: [
      { label: '姓名', placeholder: '请输入' }, { label: '员工工号', placeholder: '请输入' },
      { label: '状态', type: 'select', options: ['在职', '离职'] }
    ],
    buttons: ['导 出'],
    columns: [
      { title: '序号', w: 64 }, { title: '姓名' }, { title: '性别' }, { title: '邮箱' }, { title: '电话' },
      { title: '所属园区' }, { title: '企业名称' }, { title: '所属部门' }, { title: '数据同步时间' }
    ],
    rows: [
      ['1', '赖显鑫', '男', 'L*********@SUNWODA.COM', '130****0242', '总部智慧园区', '-', '后端开发组', '2026-12-13 00:05:38'],
      ['2', '赖皓群', '男', '2*********@saptemp.com', '156****7021', '总部智慧园区', '欣旺达电子股份有限公司', '数字化仿真组', '2026-12-13 00:05:38'],
      ['3', '喻薏洛', '女', 'Y******@SUNWODA.COM', '188****2061', '总部智慧园区', '-', '法务BP部', '2026-12-13 00:05:38']
    ],
    actions: [],
    total: 8990,
    pageSize: 10,
    addForm: []
  },
  structure: {
    key: 'structure',
    title: '园区管理结构配置',
    filters: [{ label: '管理小组名称', placeholder: '请输入' }, { label: '状态', type: 'select', options: ['启用', '停用'] }],
    buttons: ['新 增', '导 出'],
    columns: [
      { title: '序号', w: 64 }, { title: '管理小组名称' }, { title: '责任人' }, { title: '管理组职责' }, { title: '排序号' }, { title: '操作', w: 250 }
    ],
    rows: [
      ['1', '信息中心', '-', '-', '0'],
      ['2', '人力资源中心', '-', '-', '0'],
      ['3', '测试大组', '-', '-', '0']
    ],
    actions: ['启用停用', '编辑', '删除', '查看', '新增下级'],
    addForm: [
      { label: '管理组名称', type: 'text' }, { label: '上级管理组', type: 'select', options: ['无', '信息中心', '人力资源中心'] },
      { label: '排序号', type: 'text' }, { label: '责任人', type: 'text' }, { label: '办公电话', type: 'text' },
      { label: '状态', type: 'radio', options: ['启用', '停用'] }, { label: '职责', type: 'text', wide: true }, { label: '描述', type: 'textarea', wide: true }
    ]
  },
  admin: {
    key: 'admin',
    title: '管理人员配置',
    filters: [
      { label: '登录账号', placeholder: '请输入' }, { label: '用户名称', placeholder: '请输入' }, { label: '所属角色', placeholder: '请输入' },
      { label: '角色所属应用端', placeholder: '请输入' }, { label: '所属管理组', placeholder: '请输入' },
      { label: '状态', type: 'select', options: ['启用', '停用'] }, { label: '添加时间', type: 'date' }
    ],
    buttons: ['新 增', '导 出'],
    columns: [
      { title: '序号', w: 64 }, { title: '登录账号' }, { title: '用户名称' }, { title: '所属角色' }, { title: '角色所属应用端' },
      { title: '所属管理组' }, { title: '状态' }, { title: '添加时间' }, { title: '操作时间' }, { title: '操作', w: 200 }
    ],
    rows: [
      ['1', 'G261126206', '吴鑫键', '超级管理员,iot-超级管理员,默认角色,移动端默认', 'IOTweb端,业务平台web端,业务平台移动端', '信息中心', '启用', '2026-11-27 11:01:19', '2026-11-27 11:01:21'],
      ['2', 'G261126210', '郑国彬', '超级管理员,iot-超级管理员,默认角色,移动端默认', 'IOTweb端,业务平台web端,业务平台移动端', '信息中心', '启用', '2026-11-27 11:00:08', '2026-11-27 11:01:21'],
      ['3', 'G261126209', '赵磊城', '超级管理员,iot-超级管理员,b端admin,默认', 'IOTweb端,IOCweb端,业务平台web端', '信息中心', '启用', '2026-11-27 10:59:08', '2026-12-07 15:14:49']
    ],
    actions: ['启用停用', '编辑', '删除', '查看'],
    total: 110,
    pageSize: 10,
    addForm: [
      { label: '人员姓名', type: 'text' }, { label: '员工编号', type: 'text' }, { label: '企业名称', type: 'text' },
      { label: '部门名称', type: 'text' }, { label: '职务', type: 'text' }, { label: '电话号码', type: 'text' },
      { label: '所属管理分组', type: 'select', options: ['信息中心', '人力资源中心'] }, { label: '管理组内职务', type: 'text' },
      { label: '所属角色', type: 'select', options: ['超级管理员', '默认角色', '用户'] }, { label: '状态', type: 'radio', options: ['启用', '停用'] },
      { label: '描述', type: 'textarea', wide: true }
    ]
  },
  role: {
    key: 'role',
    title: '角色管理',
    tabs: ['业务平台', 'IOC', 'IOT', '数据资产中心'],
    filters: [
      { label: '角色编号', placeholder: '请输入' }, { label: '角色名称', placeholder: '请输入' },
      { label: '状态', type: 'select', options: ['启用', '停用'] }
    ],
    buttons: ['新 增', '删 除', '权限设置', '数据授权'],
    columns: [
      { title: '序号', w: 64 }, { title: '角色编号' }, { title: '角色名称' }, { title: '所属园区' }, { title: '描述' }, { title: '状态' }, { title: '操作', w: 160 }
    ],
    rows: [
      ['1', '999', '超级管理员', '石龙仔园区', 'administrator', '启用'],
      ['2', '1002', '用户', '石龙仔园区', '-', '启用']
    ],
    actions: ['修改', '删除', '查看'],
    addPage: true,
    addForm: [],
    sections: [
      { title: '基本信息', fields: [{ label: '角色名称', type: 'text' }, { label: '所属园区', type: 'select', options: ['石龙仔园区', '光明园区'] }, { label: '状态', type: 'radio', options: ['启用', '停用'] }] },
      { title: '其他信息', fields: [{ label: '角色备注', type: 'textarea', wide: true }] }
    ]
  },
  apiLog: {
    key: 'apiLog',
    title: '接口日志',
    filters: [
      { label: '服务ID', placeholder: '请输入服务ID' }, { label: '请求人', placeholder: '请输入' },
      { label: '日志名', placeholder: '请输入服务日志名称' }, { label: '日志时间', type: 'date' }
    ],
    buttons: [],
    columns: [
      { title: '服务ID' }, { title: '服务Host' }, { title: '服务IP' }, { title: '请求人' }, { title: '客户ip' },
      { title: '日志名' }, { title: '日志时间' }, { title: 'mac地址' }, { title: '计算机名称' }, { title: '操作', w: 90 }
    ],
    rows: [
      ['sunwoda-park', 'localhost.localdomain', '172.26.200.152:8107', 'G250220202', '172.26.200.152', '通知告警提醒未读数量按类别统计', '2026-12-13 17:25:19', '00:50:56:A6:E9:70', 'localhost.localdomain'],
      ['sunwoda-park', 'localhost.localdomain', '172.26.200.152:8107', 'G250220202', '172.26.200.152', '通知告警提醒分页查询', '2026-12-13 17:25:19', '00:50:56:A6:E9:70', 'localhost.localdomain']
    ],
    actions: ['查看'],
    total: 252122,
    pageSize: 20,
    addForm: []
  },
  errorLog: {
    key: 'errorLog',
    title: '错误日志',
    filters: [
      { label: '服务ID', placeholder: '请输入服务ID' }, { label: '请求人', placeholder: '请输入' }, { label: '日志时间', type: 'date' }
    ],
    buttons: [],
    columns: [
      { title: '服务ID' }, { title: '服务Host' }, { title: '服务IP' }, { title: '请求人' }, { title: '客户ip' },
      { title: '日志时间' }, { title: 'mac地址' }, { title: '计算机名称' }, { title: '操作', w: 90 }
    ],
    rows: [
      ['sunwoda-park', 'localhost.localdomain', '172.26.200.152:8107', 'G250220202', '172.26.200.152', '2026-12-11 19:56:28', '00:50:56:A6:E9:70', 'localhost.localdomain'],
      ['sunwoda-auth', 'localhost.localdomain', '172.26.200.152:8100', '-', '172.26.200.192', '2026-12-11 15:06:49', '00:50:56:A6:E9:70', 'localhost.localdomain']
    ],
    actions: ['查看'],
    total: 28478,
    pageSize: 20,
    addForm: []
  },
  adminLog: {
    key: 'adminLog',
    title: '管理员日志',
    filters: [
      { label: '服务ID', placeholder: '请输入服务ID' }, { label: '请求人', placeholder: '请输入' },
      { label: '日志名', placeholder: '请输入服务日志名称' }, { label: '日志时间', type: 'date' }
    ],
    buttons: [],
    columns: [
      { title: '服务ID' }, { title: '服务Host' }, { title: '服务IP' }, { title: '请求人' }, { title: '操作人' }, { title: '客户ip' },
      { title: '日志名' }, { title: '日志时间' }, { title: 'mac地址' }, { title: '计算机名称' }, { title: '操作', w: 90 }
    ],
    rows: [
      ['sunwoda-park', 'localhost.localdomain', '172.26.200.152:8107', 'G250220202', '蒙文宝', '172.26.200.152', '通知告警提醒未读数量按类别统计', '2026-12-13 17:25:19', '00:50:56:A6:E9:70', 'localhost.localdomain'],
      ['sunwoda-park', 'localhost.localdomain', '172.26.200.152:8107', 'G250220202', '蒙文宝', '172.26.200.152', '通知告警提醒分页查询', '2026-12-13 17:25:19', '00:50:56:A6:E9:70', 'localhost.localdomain']
    ],
    actions: ['查看'],
    total: 252122,
    pageSize: 20,
    addForm: []
  },
  news: {
    key: 'news',
    title: '资讯动态管理',
    filters: [
      { label: '标题', placeholder: '请输入' }, { label: '发布时间', type: 'date' },
      { label: '发布状态', type: 'select', options: ['已发布', '待发布'] }
    ],
    buttons: ['新 增'],
    columns: [
      { title: '序号', w: 64 }, { title: '标题' }, { title: '作者' }, { title: '点击量' }, { title: '发布时间' }, { title: '更新时间' }, { title: '操作', w: 200 }
    ],
    rows: [
      ['1', '欣旺达首次荣登中国企业500强！', '梁程翔', '23', '2026-12-01 11:20:02', '2025-12-02 09:44:42'],
      ['2', '0318园区新闻测试i', '测试', '47', '2026-12-07 17:35:07', '2026-11-25 10:06:19'],
      ['3', '0704测试咨询1', '测试', '0', '2024-07-04 15:39:41', '2024-08-16 09:35:13']
    ],
    actions: ['取消发布', '编辑', '删除', '发布'],
    total: 18,
    pageSize: 10,
    addForm: [
      { label: '资讯标题', type: 'text' }, { label: '作者', type: 'text' }, { label: '内容概要', type: 'text' },
      { label: '编辑方式', type: 'select', options: ['富文本', 'Markdown'] }, { label: '封面', type: 'upload', wide: true },
      { label: '内容', type: 'textarea', wide: true }
    ]
  },
  banner: {
    key: 'banner',
    title: 'banner管理',
    filters: [
      { label: '说明', placeholder: '请输入' }, { label: '发布端', type: 'select', options: ['web端', '移动端'] },
      { label: '发布时间', type: 'date' }
    ],
    buttons: ['新 增'],
    columns: [
      { title: '序号', w: 64 }, { title: '图片' }, { title: '链接' }, { title: '说明' }, { title: '发布端' }, { title: '点击量' },
      { title: '发布时间' }, { title: '更新时间' }, { title: '发布状态' }, { title: '排序' }, { title: '操作', w: 200 }
    ],
    rows: [
      ['1', '预览', 'http://zhyq-uat.sunwoda.com:8080', '护肤品哦女的看来是积分那是地方大使馆', '移动端', '0', '2025-06-19 10:48:49', '2025-08-21 11:19:54', '已发布', '4'],
      ['2', '预览', 'http://172.26.200.152:8080/p', '0704测试', 'web端', '0', '2024-08-15 18:37:34', '2024-08-16 09:35:37', '待发布', '3']
    ],
    actions: ['取消发布', '编辑', '删除', '发布'],
    total: 7,
    pageSize: 10,
    addForm: [
      { label: '发布端', type: 'select', options: ['web端', '移动端'] }, { label: '图像', type: 'upload', wide: true },
      { label: '说明', type: 'text' }, { label: '链接', type: 'text' }
    ]
  },
  sysDict: {
    key: 'sysDict',
    title: '系统字典',
    filters: [{ label: '字典编号', placeholder: '请输入字典编号' }, { label: '字典名称', placeholder: '请输入字典名称' }],
    buttons: ['新 增', '删 除'],
    columns: [{ title: '序号', w: 64 }, { title: '字典编号' }, { title: '字典名称' }, { title: '是否封存' }, { title: '排序' }, { title: '操作', w: 200 }],
    rows: [
      ['1', 'sex', '性别', '0', '1'],
      ['2', 'park_area_property', '园区区域空间性质', '0', '1'],
      ['3', 'sunwoda_planlevel', '预案等级', '0', '1'],
      ['4', 'gys', '供应商', '1', '1'],
      ['5', 'alarm_value', '告警类别宽度', '0', '1']
    ],
    actions: ['修改', '删除', '查看', '列表'],
    total: 47,
    pageSize: 10,
    addPage: true,
    addForm: [],
    sections: [
      { title: '基本信息', fields: [{ label: '字典编号', type: 'text' }, { label: '字典名称', type: 'text' }, { label: '是否封存', type: 'select', options: ['否', '是'] }, { label: '字典排序', type: 'text' }] },
      { title: '其他信息', fields: [{ label: '字典备注', type: 'textarea', wide: true }] }
    ]
  },
  bizDict: {
    key: 'bizDict',
    title: '业务字典',
    filters: [{ label: '字典编号', placeholder: '请输入' }, { label: '字典名称', placeholder: '请输入' }],
    buttons: ['新 增', '删 除'],
    columns: [{ title: '序号', w: 64 }, { title: '字典编号' }, { title: '字典名称' }, { title: '是否封存' }, { title: '排序' }, { title: '操作', w: 200 }],
    rows: [
      ['1', 'dictOverall', 'LoRa', '0', '-1'],
      ['2', 'dictOverall', '卫星', '0', '-1'],
      ['3', 'dictOverall', '以太网', '0', '-1'],
      ['4', 'dictProject', '照明综合监管平台', '0', '-1'],
      ['5', 'sunwoda_vehicle_classify', '车辆分类', '0', '-1']
    ],
    actions: ['修改', '删除', '查看', '列表'],
    total: 204,
    pageSize: 10,
    addPage: true,
    addForm: [],
    sections: [
      { title: '基本信息', fields: [{ label: '字典编号', type: 'text' }, { label: '字典名称', type: 'text' }, { label: '是否封存', type: 'select', options: ['否', '是'] }, { label: '字典排序', type: 'text' }] },
      { title: '其他信息', fields: [{ label: '字典备注', type: 'textarea', wide: true }] }
    ]
  },
  menu: {
    key: 'menu',
    title: '菜单管理',
    filters: [{ label: '菜单名称', placeholder: '请输入菜单名称' }, { label: '菜单编号', placeholder: '请输入菜单编号' }],
    buttons: ['新 增', '删 除'],
    columns: [
      { title: '序号', w: 64 }, { title: '菜单名称' }, { title: '菜单图标' }, { title: '菜单编号' }, { title: '菜单别名' },
      { title: '路由地址' }, { title: '排序' }, { title: '操作', w: 160 }
    ],
    rows: [
      ['1', '集团管理(总部)', '-', 'multiParkManage', 'menu', '/', '1'],
      ['2', '本园区管理', '-', 'parkManage', 'menu', '/pkManagement/parkManage', '2'],
      ['3', '园区信息管理', '-', 'parkInfo', 'menu', '/pkManagement/parkManagement/infoManagement', '3']
    ],
    actions: ['修改', '删除', '查看'],
    addPage: true,
    addForm: [],
    sections: [
      { title: '基本信息', fields: [{ label: '菜单名称', type: 'text' }, { label: '菜单编号', type: 'text' }, { label: '菜单别名', type: 'text' }, { label: '路由地址', type: 'text' }, { label: '菜单排序', type: 'text' }] },
      { title: '其他信息', fields: [{ label: '菜单图标', type: 'text' }, { label: '菜单备注', type: 'textarea', wide: true }] }
    ]
  },
  relative: {
    key: 'relative',
    title: '系统区域联接',
    filters: [],
    buttons: [],
    columns: [{ title: '序号', w: 90 }, { title: '系统名称' }],
    rows: [],
    actions: [],
    note: '暂无数据',
    total: 0,
    addForm: []
  }
}


export default function ParkAdminApp() {
  const { closeView } = useUi()
  const [active, setActive] = useState<string>(() => {
    const h = window.location.hash
    const m = h.match(/^#\/parkadmin\/?([\w-]+)?/)
    return (m && m[1]) || 'multiPark'
  })
  const [openGroups, setOpenGroups] = useState<string[]>(['集团管理(总部)'])
  useEffect(() => {
    const g = GROUP_MENU.find((x) => x.children.some((c) => c.key === active))
    if (g && !openGroups.includes(g.title)) setOpenGroups((prev) => [...prev, g.title])
  }, [active])
  useEffect(() => {
    const onHash = () => {
      const m = window.location.hash.match(/^#\/parkadmin\/?([\w-]+)?/)
      if (m && m[1] && m[1] !== active) setActive(m[1])
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [active])
  const go = (key: string) => {
    setActive(key)
    window.location.hash = '#/parkadmin/' + key
  }
  const spec = PAGES[active]
  return (
    <div className="pk">
      <header className="pk-head">
        <img className="pk-head__logo" src="logo-home17.png" alt="SUNWODA" />
        <b className="pk-head__title">智慧园区综合管理平台</b>
        <span className="pk-head__sep" />
        <button className="pk-head__home" onClick={closeView} title="首页"><Home size={18} /></button>
        <span className="pk-head__date">2026年12月13日　星期日　农历初五　蒙文宝</span>
      </header>
      <div className="pk-body">
        <aside className="pk-side">
          {GROUP_MENU.map((g) => {
            const isLeaf = g.children.length === 0
            const key = isLeaf ? (g.title === '资讯动态管理' ? 'news' : g.title === 'banner管理' ? 'banner' : 'relative') : ''
            const opened = openGroups.includes(g.title)
            const activeInGroup = g.children.some((c) => c.key === active) || (isLeaf && active === key)
            return (
              <div className="pk-group" key={g.title}>
                <button
                  className={`pk-group__head${activeInGroup ? ' is-active' : ''}`}
                  onClick={() => {
                    if (isLeaf) { go(key); return }
                    setOpenGroups(opened ? openGroups.filter((t) => t !== g.title) : [...openGroups, g.title])
                  }}
                >
                  <span>{g.title}</span>
                  {!isLeaf && (opened ? <ChevronDown size={13} /> : <ChevronRight size={13} />)}
                </button>
                {!isLeaf && opened && (
                  <div className="pk-group__children">
                    {g.children.map((c) => (
                      <button key={c.key} className={`pk-leaf${active === c.key ? ' is-active' : ''}`} onClick={() => go(c.key)}>
                        {c.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </aside>
        <main className="pk-main">
          <nav className="pk-crumb">
            <a onClick={closeView}>首页</a>
            <span>/</span>
            <em>{spec ? spec.title : leafTitle[active]}</em>
          </nav>
          {active === 'parkInfo' ? (
            <ParkInfoForm />
          ) : active === 'multiPerson' ? (
            <MultiPersonPage key="multiPerson" />
          ) : active === 'area' ? (
            <AreaPage key="area" />
          ) : active === 'app' ? (
            <AppPage key="app" />
          ) : active === 'msgTemplate' ? (
            <MsgTemplatePage key="msgTemplate" />
          ) : active === 'alarmRule' ? (
            <AlarmRulePage key="alarmRule" />
          ) : active === 'alarmInfo' ? (
            <AlarmInfoPage key="alarmInfo" />
          ) : active === 'alarmAnalysis' ? (
            <AlarmAnalysisPage key="alarmAnalysis" />
          ) : active === 'parkPerson' ? (
            <PersonViewPage key="parkPerson" />
          ) : active === 'structure' ? (
            <StructurePage key="structure" />
          ) : active === 'admin' ? (
            <AdminConfigPage key="admin" />
          ) : active === 'role' ? (
            <RolePage key="role" />
          ) : active === 'realtime' ? (
            <Dashboard key="realtime" kind="realtime" />
          ) : spec ? (
            <SpecPage key={spec.key} spec={spec} onGo={go} />
          ) : (
            <div className="pk-card"><div className="pk-empty">暂无数据</div></div>
          )}
        </main>
      </div>
    </div>
  )
}

/* ========================================================= 通用列表页 */
function SpecPage({ spec, onGo }: { spec: PageSpec; onGo: (k: string) => void }) {
  const { notify } = useUi()
  const [rows, setRows] = useState<string[][]>(spec.rows.map((r) => r.slice()))
  const [tab, setTab] = useState(spec.tabs ? spec.tabs[0] : '')
  const [kw, setKw] = useState<Record<string, string>>({})
  const [modal, setModal] = useState<null | { kind: 'add' | 'edit' | 'view' | 'confirm' | 'perm' | 'data' | 'list' | 'page'; idx?: number; title: string }>(null)
  const [form, setForm] = useState<Record<string, string>>({})
  const [page, setPage] = useState(1)
  const pageSize = spec.pageSize || 10
  const total = spec.total == null ? rows.length : spec.total
  const pages = Math.max(1, Math.ceil(total / pageSize))

  const openForm = (kind: 'add' | 'edit', idx?: number) => {
    if (spec.addPage) {
      setModal({ kind: 'page', idx, title: kind === 'add' ? '新增' : '修改' })
      setForm({})
      return
    }
    const f: Record<string, string> = {}
    ;(spec.addForm || []).forEach((x) => (f[x.label] = ''))
    if (kind === 'edit' && idx != null) {
      const r = rows[idx]
      ;(spec.addForm || []).forEach((x, i) => (f[x.label] = r[i + 1] || ''))
    }
    setForm(f)
    setModal({ kind, idx, title: kind === 'add' ? '新增' : '编辑' })
  }

  const save = () => {
    const values = (spec.addForm || []).map((f) => form[f.label] || '')
    if (values.every((v) => !v)) { notify('请填写内容'); return }
    if (modal?.kind === 'edit' && modal.idx != null) {
      const next = rows.slice()
      next[modal.idx] = [String(modal.idx + 1), ...values, next[modal.idx][next[modal.idx].length - 1]]
      setRows(next)
    } else {
      setRows([...rows, [String(rows.length + 1), ...values]])
    }
    setModal(null)
    notify('保存成功')
  }

  const act = (a: string, idx: number) => {
    const r = rows[idx]
    if (a === '删除') { setModal({ kind: 'confirm', idx, title: '确认删除？' }); return }
    if (a === '查看') { setModal({ kind: 'view', idx, title: '查看' }); return }
    if (a === '权限配置') { setModal({ kind: 'perm', idx, title: '权限配置' }); return }
    if (a === '数据授权') { setModal({ kind: 'data', idx, title: '数据授权' }); return }
    if (a === '列表') { setModal({ kind: 'list', idx, title: `${r[2] || ''} - 字典列表` }); return }
    if (a === '增加下级' || a === '新增下级') { openForm('add'); return }
    if (a === '编辑' || a === '修改') { openForm('edit', idx); return }
    if (a === '启用停用') {
      const next = rows.slice()
      const col = spec.key === 'admin' ? 6 : 5
      next[idx] = [...r]
      next[idx][col] = r[col] === '启用' ? '停用' : '启用'
      setRows(next)
      notify('操作成功')
      return
    }
    if (a === '上架' || a === '下架') {
      const next = rows.slice()
      next[idx] = [...r]
      next[idx][4] = a === '上架' ? '上架' : '下架'
      setRows(next)
      notify('操作成功')
      return
    }
    if (a === '发布' || a === '取消发布') {
      const next = rows.slice()
      next[idx] = [...r]
      if (spec.key === 'banner') next[idx][8] = a === '发布' ? '已发布' : '待发布'
      setRows(next)
      notify(a === '发布' ? '发布成功' : '已取消发布')
    }
  }

  return (
    <>
      {modal?.kind === 'page' ? (
        <FullFormPage
          title={spec.title}
          sections={spec.sections || []}
          onBack={() => setModal(null)}
          onSubmit={() => { setModal(null); notify('提交成功') }}
        />
      ) : (
      <div className="pk-card">
        {spec.tabs && (
          <div className="pk-tabs">
            {spec.tabs.map((t) => (
              <button key={t} className={tab === t ? 'is-active' : ''} onClick={() => { setTab(t); notify(`已切换：${t}`) }}>{t}</button>
            ))}
          </div>
        )}
        {spec.filters.length > 0 && (
          <div className="pk-filters">
            {spec.filters.map((f) => (
              <label className="pk-filter" key={f.label}>
                <span>{f.label}：</span>
                {f.type === 'select' ? (
                  <select value={kw[f.label] || ''} onChange={(e) => setKw({ ...kw, [f.label]: e.target.value })}>
                    <option value="">请选择</option>
                    {(f.options || []).map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : (
                  <input
                    type={f.type === 'date' ? 'date' : 'text'}
                    placeholder={f.placeholder || '请输入'}
                    value={kw[f.label] || ''}
                    onChange={(e) => setKw({ ...kw, [f.label]: e.target.value })}
                  />
                )}
              </label>
            ))}
            <div className="pk-filters__btns">
              <button className="pk-btn" onClick={() => { setKw({}); notify('已重置') }}>重 置</button>
              <button className="pk-btn pk-btn--primary" onClick={() => notify('查询完成')}>查 询</button>
            </div>
          </div>
        )}
        <div className="pk-toolbar">
          <div className="pk-toolbar__left">
            {spec.buttons.map((b) => (
              <button
                key={b}
                className={'pk-btn' + (b === '新 增' || b === '新增模板' || b === '新增一级菜单' ? ' pk-btn--primary' : b === '删 除' ? ' pk-btn--danger' : '')}
                onClick={() => {
                  if (b === '新 增' || b === '新增模板' || b === '新增一级菜单') { openForm('add'); return }
                  if (b === '删 除') { notify('请选择要删除的数据'); return }
                  if (b === '告警数据分析') { onGo('alarmAnalysis'); return }
                  if (b === '导 出') { notify('导出中...'); return }
                  notify(`${b}功能已打开`)
                }}
              >
                {b === '新 增' ? <><Plus size={13} /> 新增</> : b === '删 除' ? <><X size={13} /> 删除</> : b === '导 出' ? <><Download size={13} /> 导出</> : b}
              </button>
            ))}
          </div>
        </div>
        <div className="pk-tablewrap">
          <table className="pk-table">
            <thead>
              <tr>
                {spec.columns.map((c) => <th key={c.title} style={c.w ? { width: c.w } : undefined}>{c.title}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr><td colSpan={spec.columns.length}><div className="pk-empty">{spec.note || '暂无数据'}</div></td></tr>
              ) : rows.map((r, i) => (
                <tr key={i}>
                  {spec.columns.map((c, ci) => {
                    if (c.title === '序号') return <td key={ci}>{r[0]}</td>
                    if (c.title === '操作') return (
                      <td key={ci} className="pk-ops">
                        {spec.actions.map((a) => <a key={a} onClick={() => act(a, i)}>{a}</a>)}
                      </td>
                    )
                    const v = r[ci]
                    if (c.title === '状态' || c.title === '发布状态') {
                      const on = ['启用', '上架', '已发布', '是'].includes(v)
                      return <td key={ci}><span className={`pk-tag ${on ? 'is-on' : v === '停用' || v === '下架' ? 'is-off' : ''}`}>{v}</span></td>
                    }
                    if (c.title === '图片' || c.title === '应用图标' || c.title === '菜单图标') {
                      return <td key={ci}>{v === '预览' ? <span className="pk-thumb">{v}</span> : v}</td>
                    }
                    return <td key={ci} title={v}>{v}</td>
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length > 0 && (
          <div className="pk-pager">
            <span>共 {total} 条记录</span>
            <span>第 {page}/{pages} 页</span>
            <button disabled={page <= 1} onClick={() => setPage(page - 1)}>‹</button>
            <button className="is-active">{page}</button>
            <button disabled={page >= pages} onClick={() => setPage(page + 1)}>›</button>
            <select defaultValue={String(pageSize)}><option>{pageSize} 条/页</option><option>20 条/页</option></select>
          </div>
        )}
      </div>
      )}

      {modal && modal.kind !== 'page' && (
        <div className="pk-mask" onClick={() => setModal(null)}>
          <div className="pk-modal" onClick={(e) => e.stopPropagation()}>
            <header className="pk-modal__head">
              <h3>{modal.kind === 'view' ? '查看' : modal.kind === 'perm' ? '权限配置' : modal.kind === 'data' ? '数据授权' : modal.kind === 'list' ? modal.title : modal.title}</h3>
              <button onClick={() => setModal(null)}><X size={17} /></button>
            </header>
            <div className="pk-modal__body">
              {modal.kind === 'add' || modal.kind === 'edit' ? (
                <div className="pk-form">
                  {(spec.addForm || []).map((f) => (
                    <label key={f.label} className={'pk-field' + (f.wide ? ' pk-field--wide' : '')}>
                      <span>{f.label}</span>
                      {f.type === 'select' ? (
                        <select value={form[f.label] || ''} onChange={(e) => setForm({ ...form, [f.label]: e.target.value })}>
                          <option value="">请选择</option>
                          {(f.options || []).map((o) => <option key={o}>{o}</option>)}
                        </select>
                      ) : f.type === 'textarea' ? (
                        <textarea rows={3} value={form[f.label] || ''} onChange={(e) => setForm({ ...form, [f.label]: e.target.value })} placeholder="请输入" />
                      ) : f.type === 'radio' ? (
                        <div className="pk-radio">
                          {(f.options || []).map((o) => (
                            <label key={o}><input type="radio" name={f.label} checked={(form[f.label] || (f.options || [])[0]) === o} onChange={() => setForm({ ...form, [f.label]: o })} />{o}</label>
                          ))}
                        </div>
                      ) : f.type === 'upload' ? (
                        <div className="pk-upload" onClick={() => notify('上传成功')}><Plus size={18} /><em>点击上传</em></div>
                      ) : (
                        <input value={form[f.label] || ''} onChange={(e) => setForm({ ...form, [f.label]: e.target.value })} placeholder="请输入" />
                      )}
                    </label>
                  ))}
                </div>
              ) : modal.kind === 'confirm' ? (
                <p className="pk-confirm">确认删除？</p>
              ) : modal.kind === 'view' && modal.idx != null ? (
                <div className="pk-detail">
                  {spec.columns.filter((c) => c.title !== '操作' && c.title !== '序号').map((c, i) => (
                    <div key={c.title}><span>{c.title}</span><b>{rows[modal.idx!][i + 1] || '-'}</b></div>
                  ))}
                </div>
              ) : modal.kind === 'perm' ? (
                <div className="pk-perm">
                  {['首页', '智慧运营', '智慧办公', '智慧服务', '数智安全', '绿色低碳', '智慧通行', '人脸识别'].map((p) => (
                    <label key={p}><input type="checkbox" defaultChecked={p === '首页'} />{p}</label>
                  ))}
                </div>
              ) : modal.kind === 'data' ? (
                <div className="pk-perm">
                  {['全部数据', '本部门及下级', '本部门', '仅本人'].map((p, i) => (
                    <label key={p}><input type="radio" name="ds" defaultChecked={i === 0} />{p}</label>
                  ))}
                </div>
              ) : (
                <>
                  <div className="pk-toolbar"><button className="pk-btn pk-btn--primary" onClick={() => notify('新增字典项')}><Plus size={13} /> 新增</button></div>
                  <table className="pk-table">
                    <thead><tr><th>字典项名称</th><th>字典项值</th><th>排序</th><th>操作</th></tr></thead>
                    <tbody>
                      <tr><td>选项一</td><td>1</td><td>1</td><td className="pk-ops"><a onClick={() => notify('编辑')}>编辑</a><a onClick={() => notify('删除成功')}>删除</a></td></tr>
                      <tr><td>选项二</td><td>2</td><td>2</td><td className="pk-ops"><a onClick={() => notify('编辑')}>编辑</a><a onClick={() => notify('删除成功')}>删除</a></td></tr>
                    </tbody>
                  </table>
                </>
              )}
            </div>
            <footer className="pk-modal__foot">
              {modal.kind === 'add' || modal.kind === 'edit' ? (
                <>
                  <button className="pk-btn" onClick={() => setModal(null)}>取 消</button>
                  <button className="pk-btn pk-btn--primary" onClick={save}>保 存</button>
                </>
              ) : modal.kind === 'confirm' ? (
                <>
                  <button className="pk-btn" onClick={() => setModal(null)}>取 消</button>
                  <button className="pk-btn pk-btn--primary" onClick={() => {
                    if (modal.idx != null) setRows(rows.filter((_, i) => i !== modal.idx))
                    setModal(null)
                    notify('删除成功')
                  }}>确 定</button>
                </>
              ) : modal.kind === 'perm' || modal.kind === 'data' || modal.kind === 'list' ? (
                <>
                  <button className="pk-btn" onClick={() => setModal(null)}>关 闭</button>
                  <button className="pk-btn pk-btn--primary" onClick={() => { setModal(null); notify('保存成功') }}>保 存</button>
                </>
              ) : (
                <button className="pk-btn pk-btn--primary" onClick={() => setModal(null)}>关 闭</button>
              )}
            </footer>
          </div>
        </div>
      )}
    </>
  )
}

/* ========================================================= 新增/修改整页表单 */
function FullFormPage({ title, sections, onBack, onSubmit }: { title: string; sections: { title: string; fields: FieldDef[] }[]; onBack: () => void; onSubmit: () => void }) {
  const [form, setForm] = useState<Record<string, string>>({})
  return (
    <div className="pk-subpage">
      <div className="pk-subpage__head">
        <nav className="pk-crumb pk-crumb--inline"><em>{title}</em><span>/</span><em>新增</em></nav>
        <div>
          <button className="pk-btn pk-btn--primary" onClick={onSubmit}>提 交</button>
          <button className="pk-btn" onClick={onBack}>返 回</button>
        </div>
      </div>
      {sections.map((s) => (
        <section className="pk-card pk-section" key={s.title}>
          <h4><i />{s.title}</h4>
          <div className="pk-form pk-form--grid">
            {s.fields.map((f) => (
              <label key={f.label} className={'pk-field' + (f.wide ? ' pk-field--wide' : '')}>
                <span>{f.label}</span>
                {f.type === 'select' ? (
                  <select value={form[f.label] || ''} onChange={(e) => setForm({ ...form, [f.label]: e.target.value })}>
                    <option value="">请选择</option>
                    {(f.options || []).map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : f.type === 'textarea' ? (
                  <textarea rows={3} value={form[f.label] || ''} onChange={(e) => setForm({ ...form, [f.label]: e.target.value })} />
                ) : f.type === 'radio' ? (
                  <div className="pk-radio">
                    {(f.options || []).map((o) => (
                      <label key={o}><input type="radio" name={f.label} checked={(form[f.label] || (f.options || [])[0]) === o} onChange={() => setForm({ ...form, [f.label]: o })} />{o}</label>
                    ))}
                  </div>
                ) : (
                  <input value={form[f.label] || ''} onChange={(e) => setForm({ ...form, [f.label]: e.target.value })} placeholder="请输入" />
                )}
              </label>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

/* ========================================================= 园区信息管理（只读） */
function ParkInfoForm() {
  const { notify } = useUi()
  return (
    <section className="pk-card">
      <div className="pk-form pk-form--grid">
        <label className="pk-field"><span>园区编号</span><input disabled value="ZGGDSZ001" /></label>
        <label className="pk-field"><span>园区名称</span><input disabled value="总部智慧园区" /></label>
        <div className="pk-field"><span>园区Logo</span><div className="pk-logo" /></div>
        <label className="pk-field"><span>园区所在国家和省市</span><input disabled value="中国 / 广东省 / 深圳市" /></label>
        <label className="pk-field"><span>园区详细地址</span><input disabled value="安区石岩街道石龙社区颐和路33" /></label>
        <label className="pk-field"><span>园区面积</span><input disabled value="34234.00" /></label>
        <div className="pk-field">
          <span>统一园区编码</span>
          <div className="pk-radio"><label><input type="radio" defaultChecked name="code" />选择编码</label><label><input type="radio" name="code" />输入编码</label></div>
          <div className="pk-select">SZ01(石龙仔园区)<i /></div>
        </div>
        <div className="pk-field pk-field--map">
          <span>园区坐标</span>
          <div className="pk-map">
            <img src={new URL('../../assets/map-campus.jpg', import.meta.url).href} alt="园区坐标" />
            <em>© 2026 AutoNavi - GS(2025)5996号</em>
          </div>
        </div>
        <label className="pk-field"><span>经度</span><input disabled value="113.967564" /></label>
        <label className="pk-field"><span>纬度</span><input disabled value="22.700558" /></label>
        <label className="pk-field"><span>园区管理员</span><input disabled value="蒙文宝" /></label>
        <label className="pk-field"><span>管理员联系电话</span><input disabled value="18682257639" /></label>
        <label className="pk-field"><span>业务平台入口访问地址</span><input disabled value="http://10.0.202.126:8188/gateway" /></label>
        <label className="pk-field"><span>IOC平台入口访问地址</span><input disabled value="http://mxpni.do/dbtstykx" /></label>
        <label className="pk-field"><span>移动端应用入口访问地址</span><input disabled value="http://ovsckdv.gov/gicufwdv" /></label>
        <label className="pk-field"><span>IOT平台入口访问地址</span><input disabled value="http://popxzjewh.no/lajxthfx" /></label>
        <label className="pk-field pk-field--wide"><span>园区描述</span><textarea rows={4} disabled value="南员更多例小可得难严各广百科风素。又则三广多指识问完处思然大。因月部走系期厂无下始知在被车亲极。" /></label>
      </div>
      <div className="pk-formbtns"><button className="pk-btn" onClick={() => notify('暂无编辑权限')}>编 辑</button></div>
    </section>
  )
}

/* ========================================================= 数据分析 / 实时统计 */
function Dashboard({ kind }: { kind: 'alarm' | 'realtime' }) {
  const { notify } = useUi()
  const [range, setRange] = useState(kind === 'alarm' ? '最近7天' : '今日')
  const ranges = kind === 'alarm' ? ['今日', '最近7天', '最近30天'] : ['今日', '本周', '本月', '本年']
  const bars = kind === 'alarm' ? [42, 30, 18, 26, 12, 20, 8] : [18, 26, 22, 34, 28, 16, 24]
  const cats = kind === 'alarm' ? ['设备离线', '运行故障', '业务告警', '消防告警', '环境告警', '其他'] : ['智慧安防', '智慧办公', '智慧服务', '数智安全', '绿色低碳', '智慧通行']
  return (
    <>
      <div className="pk-card pk-dashhead">
        <div className="pk-dashhead__tabs">
          {ranges.map((r) => <button key={r} className={range === r ? 'is-active' : ''} onClick={() => setRange(r)}>{r}</button>)}
        </div>
        <div className="pk-dashhead__range">
          <input type="date" placeholder="开始日期" /><span>~</span><input type="date" placeholder="结束日期" />
          <button className="pk-btn pk-btn--primary" onClick={() => notify('查询完成')}>查 询</button>
        </div>
      </div>
      <div className="pk-kpis">
        {[
          ['告警总数', kind === 'alarm' ? '156' : '1,286', '次'],
          ['待处理', kind === 'alarm' ? '12' : '36', '条'],
          ['已处理', kind === 'alarm' ? '138' : '1,196', '条'],
          ['处理率', kind === 'alarm' ? '88.5' : '93.0', '%']
        ].map(([k, v, u]) => (
          <div className="pk-kpi" key={k}><span>{k}</span><b>{v}<i>{u}</i></b></div>
        ))}
      </div>
      <div className="pk-dashgrid">
        <section className="pk-card">
          <h4 className="pk-charttitle">趋势分析（{range}）</h4>
          <div className="pk-bars">
            {bars.map((h, i) => <div className="pk-bars__col" key={i}><i style={{ height: h + 18 }} /><span>{['一', '二', '三', '四', '五', '六', '日'][i]}</span></div>)}
          </div>
        </section>
        <section className="pk-card">
          <h4 className="pk-charttitle">分类分布</h4>
          <div className="pk-legend">
            {cats.map((c, i) => (
              <div key={c}><i style={{ background: ['#1a6efb', '#22b573', '#f5a623', '#7c5cff', '#12b8c8', '#f05b5b'][i % 6] }} /><span>{c}</span><b>{[36, 28, 22, 18, 12, 8][i]}%</b></div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
