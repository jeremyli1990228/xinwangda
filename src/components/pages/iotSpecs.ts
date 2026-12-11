export type FieldSpec = {
  label: string
  type?: 'text' | 'select' | 'textarea' | 'number' | 'date' | 'upload'
  options?: string[]
  placeholder?: string
  required?: boolean
  wide?: boolean
  col?: string
}

export type FilterSpec = { label: string; type?: 'text' | 'select' | 'date'; options?: string[] }

export type ListSpec = {
  title: string
  filters: FilterSpec[]
  columns: string[]
  rows: string[][]
  ops: string[]
  addLabel?: string
  form?: FieldSpec[]
  noAdd?: boolean
  toolbar?: string[]
  batch?: boolean
  total?: string
  empty?: string
  statusCols?: string[]
}

const f = (label: string, opts: Partial<FieldSpec> = {}): FieldSpec => ({ label, ...opts })

const rowCfgs: Record<string, ListSpec> = {
  deviceCategory: {
    title: '产品分类',
    filters: [{ label: '分类名称' }],
    columns: ['标识', '名称', '产品数量', '说明'],
    rows: [
      ['hvac', '暖通设备', '12', '-'],
      ['security', '安防设备', '28', '-'],
      ['energy', '能耗设备', '16', '-'],
      ['video', '视频设备', '13343', '-']
    ],
    ops: ['编辑', '新增子', '删除'],
    form: [f('分类名称', { required: true, placeholder: '请输入分类名称', col: '名称' }), f('分类标识', { required: true, placeholder: '请输入分类标识', col: '标识' }), f('描述', { type: 'textarea', wide: true, placeholder: '请输入描述' })],
    total: '共 4 条记录 第 1/1页'
  },
  deviceProduct: {
    title: '产品管理',
    filters: [{ label: '产品名称' }, { label: '产品分类', type: 'select', options: ['暖通设备', '安防设备', '能耗设备', '视频设备'] }],
    columns: ['产品名称', '产品分类', '设备类型', '网关服务', '厂家', '所属机构', '状态'],
    rows: [
      ['大华视频监控', '视频设备', '直连设备', '大华视频网关', '大华', '欣旺达', '已启用'],
      ['大华消防火灾报警设备', '安防设备', '网关子设备', 'MQTT服务', '大华', '欣旺达', '已启用'],
      ['海威视-门禁产品', '安防设备', '直连设备', 'MQTT服务', '海威视', '欣旺达', '已启用'],
      ['森森水表', '能耗设备', '直连设备', 'MQTT服务', '森森', '欣旺达', '未启用']
    ],
    ops: ['查看', '编辑', '停用', '删除'],
    form: [
      f('产品名称', { required: true, placeholder: '请输入产品名称' }),
      f('所属机构', { type: 'select', options: ['欣旺达', '信息中心', '安全部门'], required: true }),
      f('产品分类', { type: 'select', options: ['暖通设备', '安防设备', '能耗设备', '视频设备'], required: true }),
      f('网关接入类型', { type: 'select', options: ['直连设备', '网关子设备', '网关设备', '级联设备'], required: true }),
      f('网关服务', { type: 'select', options: ['MQTT服务', 'TCP服务', 'HTTP服务'] }),
      f('下行网关服务', { type: 'select', options: ['MQTT服务', 'TCP服务', 'HTTP服务'] }),
      f('设备类型', { placeholder: '请选择设备类型' }),
      f('说明', { type: 'textarea', wide: true, placeholder: '请输入说明' }),
      f('图标', { type: 'upload', wide: true })
    ],
    toolbar: ['导出'],
    total: '共 4 条记录 第 1/1页'
  },
  deviceGateway: {
    title: '网关',
    filters: [{ label: '网关名称' }],
    columns: ['网关名称', '网关编号', '所属产品', '状态', '创建时间'],
    rows: [
      ['大华视频网关', 'GW-1001', '大华视频监控', '在线', '2025-11-20 09:12:00'],
      ['MQTT接入网关', 'GW-1002', '大华消防火灾报警设备', '在线', '2025-11-18 14:30:00'],
      ['边缘网关-食堂', 'GW-1003', '海威视-门禁产品', '离线', '2025-10-09 10:05:00']
    ],
    ops: ['编辑', '禁用', '删除'],
    form: [f('网关名称', { required: true }), f('网关编号', { required: true }), f('所属产品', { type: 'select', options: ['大华视频监控', '大华消防火灾报警设备', '海威视-门禁产品', '森森水表'] }), f('说明', { type: 'textarea', wide: true })]
  },
  networkCertificate: {
    title: '证书管理',
    filters: [{ label: '名称' }],
    columns: ['名称', '类型', '描述'],
    rows: [['Pentest', 'PEM', 'Pentest']],
    ops: ['编辑', '删除'],
    addLabel: '新增',
    form: [
      f('名称', { required: true, placeholder: '请输入' }),
      f('类型', { type: 'select', options: ['密钥库', '信任库'], required: true }),
      f('密钥库', { type: 'upload', wide: true }),
      f('密钥库密码'),
      f('信任库', { type: 'upload', wide: true }),
      f('信任库密码'),
      f('描述', { type: 'textarea', wide: true })
    ],
    total: '共 1 条记录 第 1/1页'
  },
  networkProtocol: {
    title: '协议管理',
    filters: [{ label: '名称' }],
    columns: ['名称', '类型', '描述'],
    rows: [['Pentest', 'PEM', 'Pentest']],
    ops: ['编辑', '删除'],
    form: [f('名称', { required: true }), f('类型', { type: 'select', options: ['PEM', 'JKS', 'PKCS12'] }), f('描述', { type: 'textarea', wide: true })],
    total: '共 1 条记录 第 1/1页'
  },
  networkType: {
    title: '组件管理',
    filters: [{ label: '配置名称' }, { label: '网关服务数量' }, { label: '状态', type: 'select', options: ['启用', '未启用'] }],
    columns: ['配置名称', '网关服务数量', '状态', '创建时间'],
    rows: [
      ['MQTT服务', '3', '未启用', '2025-08-08 10:20:00'],
      ['TCP服务', '1', '未启用', '2025-08-08 10:21:00'],
      ['HTTP服务', '1', '未启用', '2025-08-08 10:22:00'],
      ['CoAP服务', '0', '未启用', '2025-08-08 10:23:00'],
      ['WebSocket服务', '0', '未启用', '2025-08-08 10:24:00']
    ],
    ops: ['编辑', '调试', '启动', '删除'],
    form: [
      f('组件名称', { required: true, placeholder: '请输入组件名称', col: '配置名称' }),
      f('组件类型', { type: 'select', options: ['MQTT服务', 'TCP服务', 'HTTP服务', 'CoAP服务', 'WebSocket服务', 'UDP服务'], required: true }),
      f('集群', { type: 'select', options: ['共享配置', '独立配置'] }),
      f('描述', { type: 'textarea', wide: true })
    ]
  },
  networkGateway: {
    title: '网关服务',
    filters: [{ label: '网关服务' }, { label: '网关状态', type: 'select', options: ['未启动', '已启动'] }],
    columns: ['名称', '类型', '通道', '插件', '状态'],
    rows: [
      ['MQTT服务-1', 'MQTT服务', '通道1', '安科瑞mudbus-tcp插件', '已启动'],
      ['TCP服务-1', 'TCP服务', '通道2', '大华插件pullData修复版本', '未启动'],
      ['HTTP服务-1', 'HTTP服务', '通道3', '安科瑞mudbus-tcp插件', '未启动']
    ],
    ops: ['编辑', '启动', '停止', '删除'],
    form: [f('名称', { required: true }), f('类型', { type: 'select', options: ['MQTT服务', 'TCP服务', 'HTTP服务'] }), f('描述', { type: 'textarea', wide: true })],
    addLabel: '新增'
  },
  networkPlugin: {
    title: '插件管理',
    filters: [{ label: '插件名称' }],
    columns: ['插件名称', '版本', '插件类型', '文件路径', '创建时间'],
    rows: [
      ['Pentest', '-', '普通类', 'http://192.168.12.19:8258', '2025-08-08 10:37:51'],
      ['安科瑞mudbus-tcp插件', '-', '工业类', '', '2024-09-12 11:55:17'],
      ['大华插件pullData修复版本', '1.5.4', '普通类', '', '2024-08-26 16:48:30'],
      ['大华查看遗漏数量', '1.5.3', '普通类', '', '2024-08-26 16:16:54'],
      ['大华0814-bak', '1.4', '普通类', '', '2024-08-14 16:59:21'],
      ['中天-GPS系统-JT808-2013', '1.0.0', '普通类', '', '2024-07-15 10:15:43']
    ],
    ops: ['编辑', '删除'],
    form: [
      f('插件名称', { required: true, placeholder: '请输入插件名称' }),
      f('插件类型', { type: 'select', options: ['普通类', '工业类'], required: true }),
      f('插件类名', { required: true, placeholder: '请输入插件类名' }),
      f('插件版本', { placeholder: '请输入合法的版本号(例: 1.0.0)', col: '版本' }),
      f('上传插件', { type: 'upload', wide: true }),
      f('描述', { type: 'textarea', wide: true })
    ]
  },
  eventConfig: {
    title: '事件配置',
    filters: [{ label: '事件名称' }, { label: '事件等级', type: 'select', options: ['一般事件等级', 'test'] }, { label: '事件类型', type: 'select', options: ['一般事件类型', 'shijian_skg'] }],
    columns: ['事件名称', '事件等级', '事件类型', '触发类型', '事件状态', '创建时间'],
    rows: [
      ['陌生人告警', 'test', '一般事件类型', '设备触发', '已启动', '2026-06-15 13:56:02'],
      ['海威达门禁_设备离线', '一般事件等级', '一般事件类型', '设备触发', '已启动', '2025-06-18 17:50:41'],
      ['云天励飞', '一般事件等级', '一般事件类型', '设备触发', '已启动', '2025-02-08 11:30:41'],
      ['考勤机离线告警', '一般事件等级', '一般事件类型', '设备触发', '已启动', '2025-01-20 17:01:30']
    ],
    ops: ['查看', '编辑', '停用', '执行', '删除']
  },
  eventLog: {
    title: '事件日志',
    filters: [
      { label: '事件名称' },
      { label: '事件等级', type: 'select', options: ['一般事件等级', 'test'] },
      { label: '事件类型', type: 'select', options: ['一般事件类型', 'shijian_skg'] },
      { label: '时间段', type: 'date' },
      { label: '事件状态', type: 'select', options: ['未处理', '已处理', '系统自动处理'] }
    ],
    columns: ['事件名称', '事件类型', '事件等级', '触发方式', '告警时间', '处理状态'],
    rows: [
      ['考勤机离线告警', '一般事件类型', '一般事件等级', '设备触发', '2026-04-30 11:39:07', '未处理'],
      ['考勤机离线告警', '一般事件类型', '一般事件等级', '设备触发', '2026-04-30 11:39:07', '未处理'],
      ['考勤机离线告警', '一般事件类型', '一般事件等级', '设备触发', '2026-04-30 11:39:07', '未处理']
    ],
    ops: ['详情', '处理'],
    noAdd: true
  },
  ruleInstance: {
    title: '规则实例',
    filters: [{ label: '名称' }, { label: '规则类型', type: 'select', options: ['设备告警', '规则编排', '场景联动'] }],
    columns: ['名称', '规则类型', '状态', '创建时间'],
    rows: [
      ['陌生人告警规则', '设备告警', '运行中', '2026-06-15 13:56:02'],
      ['门禁离线规则', '设备告警', '运行中', '2025-06-18 17:50:41'],
      ['场景联动-下班模式', '场景联动', '已停止', '2025-02-08 11:30:41']
    ],
    ops: ['查看', '日志', '编辑', '删除'],
    form: [f('名称', { required: true, placeholder: '请输入实例名称' }), f('规则类型', { type: 'select', options: ['设备告警', '规则编排', '场景联动'] }), f('说明', { type: 'textarea', wide: true })]
  },
  eventLevel: {
    title: '事件等级配置',
    filters: [{ label: '等级名称' }],
    columns: ['等级名称', '来源', '事件数量', '说明'],
    rows: [
      ['一般事件等级', '-', '13', ''],
      ['test', '-', '1', '']
    ],
    ops: ['编辑', '删除'],
    form: [f('事件等级名称', { required: true, placeholder: '请输入事件等级名称', col: '等级名称' }), f('来源', { placeholder: '请输入来源' }), f('描述', { type: 'textarea', wide: true })]
  },
  eventType: {
    title: '事件类型配置',
    filters: [{ label: '类型名称' }],
    columns: ['类型', '来源', '事件数量', '说明'],
    rows: [
      ['shijian_skg', '', '1241', '0'],
      ['一般事件类型', '-', '14', '']
    ],
    ops: ['编辑', '添加子类型', '删除'],
    form: [f('类型名称', { required: true, placeholder: '请输入类型名称', col: '类型' }), f('来源', {}), f('说明', { type: 'textarea', wide: true })]
  },
  dataChannel: {
    title: '通道管理',
    filters: [{ label: '通道名称' }, { label: '插件' }],
    columns: ['通道名称', '插件', '说明'],
    rows: [
      ['test', '安科瑞mudbus-tcp插件', '-'],
      ['安科瑞电表', '安科瑞mudbus-tcp插件', '-']
    ],
    ops: ['查看', '编辑', '采集设备', '删除'],
    form: [f('通道名称', { required: true, placeholder: '请输入通道名称' }), f('插件', { type: 'select', options: ['安科瑞mudbus-tcp插件', '大华插件pullData修复版本', '中天-GPS系统-JT808-2013'], required: true }), f('说明', { type: 'textarea', wide: true })]
  },
  dataCollector: {
    title: '采集器',
    filters: [{ label: '采集器名称' }],
    columns: ['采集器名称', '采集器状态', '日志存储', '说明'],
    rows: [
      ['12P03-1', '未启用', '开启', '-'],
      ['12P02-1', '未启用', '开启', '-'],
      ['2G11', '未启用', '开启', '-']
    ],
    ops: ['启用', '编辑', '删除', '运行状态', '变量管理'],
    form: [f('所属通道', { type: 'select', options: ['test', '安科瑞电表'], required: true }), f('采集器名称', { required: true, placeholder: '请输入采集器名称' }), f('日志存储', { type: 'select', options: ['开启', '未开启'] }), f('说明', { type: 'textarea', wide: true })]
  },
  noticeConfig: {
    title: '通知配置',
    filters: [{ label: '配置名称' }, { label: '通知类型', type: 'select', options: ['邮件通知', '短信通知', '语音通知', '钉钉群通知'] }],
    columns: ['配置名称', '通知类型', '服务商'],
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
    title: '通知模版',
    filters: [{ label: '模版名称' }, { label: '通知类型', type: 'select', options: ['邮件通知', '短信通知', '语音通知', '钉钉群通知'] }],
    columns: ['模版名称', '通知类型', '服务商'],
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
    title: '视频配置',
    filters: [{ label: '设备编码' }, { label: '设备名称' }],
    columns: ['设备编码', '设备名称', '设备状态', '业务节点', '产品分类', '产品名称'],
    rows: [
      ['1000027$1$0$164', '3#6F-X23', '在线', '6F', '大华视频监控', '大华视频监控'],
      ['1000027$1$0$136', '3#6F-X19', '在线', '6F', '大华视频监控', '大华视频监控'],
      ['1000038$1$0$120', 'AF1-2-OASP002', '在线', '', '大华视频监控', '大华视频监控'],
      ['1000027$1$0$133', '3#9F-楼梯JK02', '在线', '', '大华视频监控', '大华视频监控']
    ],
    ops: ['查看'],
    noAdd: true,
    total: '共 4 条记录 第 1/1页'
  },
  logApi: {
    title: '接口日志',
    filters: [{ label: '服务id' }, { label: '请求接口' }],
    columns: ['服务id', '服务host', '服务ip', '软件环境', '日志名', '请求方法', '请求接口', '日志时间'],
    rows: [],
    ops: ['查看'],
    noAdd: true,
    empty: '暂无数据'
  },
  logError: {
    title: '错误日志',
    filters: [{ label: '服务ID' }, { label: '请求接口' }],
    columns: ['服务ID', '主机名', '服务器IP地址', '请求方法', '请求接口', '日志时间'],
    rows: [],
    ops: ['查看'],
    noAdd: true,
    empty: '暂无数据'
  },
  logAdminApi: {
    title: '管理员接口日志',
    filters: [{ label: '服务id' }, { label: '请求接口' }],
    columns: ['服务id', '服务host', '服务ip', '软件环境', '日志名', '请求方法', '请求接口', '日志时间'],
    rows: [
      ['iot-user', 'localhost.localdomain', '172.20.0.1:8102', 'dev', '用户修改', 'POST', '/update', '2025-08-18 15:10:36'],
      ['iot-rule', 'localhost.localdomain', '172.21.0.1:8117', 'dev', '新增或修改流转规则', 'POST', '/data_flow_relation/submit', '2025-08-18 13:49:22'],
      ['iot-network', 'localhost.localdomain', '172.20.0.1:8122', 'dev', '网络组件', 'POST', '/network/update', '2025-08-18 11:20:05']
    ],
    ops: ['查看'],
    noAdd: true
  },
  logAdminError: {
    title: '管理员错误日志',
    filters: [{ label: '服务ID' }, { label: '请求接口' }],
    columns: ['服务ID', '主机名', '服务器IP地址', '请求方法', '请求接口', '日志时间'],
    rows: [],
    ops: ['查看'],
    noAdd: true,
    empty: '暂无数据'
  },
  dataSource: {
    title: '数据源管理',
    filters: [{ label: '数据源名称' }, { label: '数据类型', type: 'select', options: ['产品', '组件', '设备', '事件配置', '区域', '机构'] }],
    columns: ['数据源ID', '数据源名称', '数据类型', '创建时间'],
    rows: [
      ['1855881101428396033', '门禁信息', '产品', '2024-11-11 15:51:50'],
      ['1838490626216169473', '日志推送-all', '产品', '2024-09-24 16:08:17'],
      ['1815317622770634753', '大华抓拍测试', '产品', '2024-07-22 17:27:03'],
      ['1812765220133670914', '能耗实时数据', '产品', '2024-07-15 16:24:43'],
      ['1805854753104596994', 'iot推送-刷卡机', '产品', '2024-06-26 14:44:59']
    ],
    ops: ['编辑', '删除'],
    toolbar: ['批量导入'],
    form: [f('数据源名称', { required: true }), f('数据类型', { type: 'select', options: ['产品', '组件', '设备', '事件配置', '区域', '机构'], required: true }), f('说明', { type: 'textarea', wide: true })]
  },
  dataDestination: {
    title: '数据目的地管理',
    filters: [{ label: '名称' }, { label: '流转方式', type: 'select', options: ['http', 'tcp', 'kafka', 'mqtt'] }],
    columns: ['目的地ID', '名称', '流转方式', '创建时间', '说明'],
    rows: [
      ['1953634548029853697', 'PentestHTTP', 'http', '2025-08-08 09:49:08', 'test'],
      ['1953373289132855298', 'PentestTCP', 'tcp', '2025-08-07 16:30:59', 'Pentest'],
      ['1838490830357139457', '日志推送-all', 'kafka', '2024-09-24 16:09:06', '业务平台日志推送'],
      ['1815318074937577473', '大华抓拍测试', 'kafka', '2024-07-22 17:28:51', '-']
    ],
    ops: ['编辑', '删除'],
    form: [
      f('名称', { required: true }),
      f('流转方式', { type: 'select', options: ['http', 'tcp', 'kafka', 'mqtt'], required: true }),
      f('地址', { wide: true, placeholder: '请输入带端口的地址(多个地址之间用,分隔)' }),
      f('Topic', { placeholder: '请输入Topic' }),
      f('说明', { type: 'textarea', wide: true })
    ]
  },
  dataRule: {
    title: '数据流转规则',
    filters: [{ label: '规则名称' }, { label: '状态', type: 'select', options: ['未启动', '已启动'] }],
    columns: ['规则ID', '规则名称', '数据源', '数据目的地', '状态', '创建时间', '说明'],
    rows: [
      ['1964945958919737345', 'test', '门禁信息', '日志推送-all', '未启动', '2025-09-08 14:56:38', 'test'],
      ['1953374355471732737', 'PTDataStream', '门禁信息', 'test11, PentestTCP', '未启动', '2025-08-07 16:35:13', '-'],
      ['1952663144153223170', '日志推送-all', '日志推送-all', '日志推送-all', '已启动', '2025-08-05 17:29:07', '']
    ],
    ops: ['启动', '查看', '编辑', '流转记录', '删除'],
    form: [
      f('规则名称', { required: true }),
      f('数据源类型', { type: 'select', options: ['产品', '组件', '区域', '机构', '设备', '事件配置'], required: true }),
      f('数据源名称', { type: 'select', options: ['门禁信息', '日志推送-all', '大华抓拍测试', '能耗实时数据'], required: true, col: '数据源' }),
      f('数据目的地', { type: 'select', options: ['PentestHTTP', 'PentestTCP', '日志推送-all', '大华抓拍测试'], wide: true, col: '数据目的地' }),
      f('流转方式', { type: 'select', options: ['http', 'tcp', 'kafka', 'mqtt'] }),
      f('规则脚本', { type: 'textarea', wide: true }),
      f('说明', { type: 'textarea', wide: true })
    ]
  },
  authorityRole: {
    title: '角色管理',
    filters: [{ label: '角色名称' }, { label: '角色别名' }],
    columns: ['租户ID', '角色名称', '角色别名', '排序'],
    rows: [
      ['000000', 'admin', '超级管理员', '1'],
      ['000000', 'operator', '运营人员', '2'],
      ['000000', 'viewer', '访客', '3']
    ],
    ops: ['权限设置', '修改', '删除'],
    form: [f('角色名称', { required: true }), f('角色别名', { required: true }), f('排序', { type: 'number' }), f('备注', { type: 'textarea', wide: true })]
  },
  authorityDataScope: {
    title: '数据权限',
    filters: [{ label: '权限名称' }, { label: '权限编号' }],
    columns: ['菜单名称', '菜单编号', '菜单别名', '路由地址', '排序'],
    rows: [
      ['首页', 'dashboard-workplace', 'dashboard-workplace', '/business/dashboard/workplace', '1'],
      ['设备管理', 'device', 'menu', '/business/device', '2'],
      ['设备接入', 'network', 'menu', '/business/network', '3'],
      ['事件中心', 'event-center', 'menu', '/business/event-center', '4']
    ],
    ops: ['配置', '修改', '删除'],
    form: [f('权限名称', { required: true }), f('权限字段', { required: true }), f('规则类型', { type: 'select', options: ['全部', '本人', '本部门', '自定义'] }), f('可见字段', { wide: true }), f('权限类名'), f('规则值'), f('备注', { type: 'textarea', wide: true })]
  },
  authorityApiScope: {
    title: '接口权限',
    filters: [{ label: '权限名称' }, { label: '权限编号' }],
    columns: ['菜单名称', '菜单编号', '路由地址', '排序'],
    rows: [
      ['首页', 'dashboard-workplace', '/business/dashboard/workplace', '1'],
      ['设备管理', 'menu', '/business/device', '2'],
      ['设备接入', 'menu', '/business/network', '3'],
      ['事件中心', 'menu', '/business/event-center', '4'],
      ['数据采集', 'data', '/business/data', '5']
    ],
    ops: ['配置', '修改', '删除'],
    form: [f('权限名称', { required: true }), f('权限路径', { required: true, placeholder: '请输入权限路径' }), f('规则类型', { type: 'select', options: ['全部', '指定接口'] }), f('备注', { type: 'textarea', wide: true })]
  },
  systemDept: {
    title: '机构管理',
    filters: [{ label: '机构名称' }, { label: '机构全称' }, { label: '租户ID' }],
    columns: ['租户ID', '机构名称', '机构全称', '机构类型', '排序'],
    rows: [
      ['000000', '测试小组', '测试小组', '', '4'],
      ['000000', '安全部门', '安全部门', '', '1'],
      ['000000', '行政部门', '行政部门', '', '1'],
      ['000000', '信息中心', '信息中心', '', '0']
    ],
    ops: ['修改', '删除', '查看', '新增下级'],
    form: [f('机构名称', { required: true }), f('机构全称', { required: true }), f('机构类型', { type: 'select', options: ['公司', '部门', '小组'] }), f('排序', { type: 'number' })]
  },
  systemPost: {
    title: '岗位管理',
    filters: [{ label: '查询名称' }],
    columns: ['租户ID', '岗位类型', '岗位编号', '岗位名称', '岗位排序'],
    rows: [
      ['000000', '高层', 'ceo', 'test', '1'],
      ['000000', '高层', 'coo', '首席运营官', '2'],
      ['000000', '高层', 'cfo', '首席财务官', '3'],
      ['000000', '高层', 'cto', '首席技术官', '4']
    ],
    ops: ['修改', '删除', '查看'],
    form: [f('岗位类型', { type: 'select', options: ['高层', '中层', '基层'] }), f('岗位编号', { required: true }), f('岗位名称', { required: true }), f('岗位排序', { type: 'number' })]
  },
  systemDict: {
    title: '系统字典',
    filters: [{ label: '字典编号' }, { label: '字典名称' }],
    columns: ['字典名称', '字典编号', '是否封存', '排序'],
    rows: [
      ['性别', 'sex', '否', '1'],
      ['园区区域空间性质', 'park_area_property', '否', '1'],
      ['预案等级', 'sunwoda.planLevel', '否', '1'],
      ['供应商', 'gys', '是', '1'],
      ['告警类别变量', 'alarm_value', '否', '1']
    ],
    ops: ['修改', '查看', '列表'],
    form: [f('字典名称', { required: true }), f('字典编号', { required: true }), f('是否封存', { type: 'select', options: ['否', '是'] }), f('排序', { type: 'number' })]
  },
  systemDictBiz: {
    title: '业务字典',
    filters: [{ label: '字典编号' }, { label: '字典名称' }],
    columns: ['字典名称', '字典编号', '是否封存', '排序'],
    rows: [
      ['LoRa', 'dictOverall', '否', '-1'],
      ['卫星', 'dictOverall', '否', '-1'],
      ['以太网', 'dictOverall', '否', '-1'],
      ['照明综合监管平台', 'dictProject', '否', '-1'],
      ['GSM/GPRS', 'dictOverall', '否', '-1']
    ],
    ops: ['修改', '查看', '列表'],
    form: [f('字典名称', { required: true }), f('字典编号', { required: true }), f('是否封存', { type: 'select', options: ['否', '是'] }), f('排序', { type: 'number' })]
  },
  systemMenu: {
    title: '菜单管理',
    filters: [{ label: '菜单编号' }, { label: '菜单名称' }],
    columns: ['菜单名称', '菜单图标', '菜单编号', '菜单别名', '路由地址', '排序'],
    rows: [
      ['新增', '', 'user_add', 'add', '/business/system/user/add', '1'],
      ['首页', 'dashboard-workplace', 'dashboard-workplace', 'menu', '/business/dashboard/workplace', '1'],
      ['修改', 'user_edit', 'edit', 'edit', '/business/system/user/edit', '2'],
      ['设备管理', 'device', 'menu', 'menu', '/business/device', '2']
    ],
    ops: ['修改', '删除', '查看'],
    form: [f('菜单名称', { required: true }), f('菜单编号', { required: true }), f('菜单别名'), f('路由地址', { wide: true }), f('排序', { type: 'number' }), f('菜单图标')]
  },
  systemParam: {
    title: '参数管理',
    filters: [{ label: '参数名称' }, { label: '参数键名' }],
    columns: ['参数名称', '参数键名', '参数键值'],
    rows: [
      ['是否开启注册功能', 'account.registerUser', 'true'],
      ['租户默认账号额度', 'tenant.default.accountNumber', '100'],
      ['租户默认菜单集合', 'tenant.default.menuCode', ''],
      ['主系统显示名称', 'layout.title', 'Iot物联平台'],
      ['主系统Logo图片', 'layout.logo', ''],
      ['密码最大错误次数', 'passwordErrorsRestrictions', '5']
    ],
    ops: ['修改', '查看', '删除'],
    form: [f('参数名称', { required: true }), f('参数键名', { required: true }), f('参数类型', { type: 'select', options: ['字符串', '图片'] }), f('参数键值', { wide: true }), f('参数描述', { type: 'textarea', wide: true })]
  },
  systemClient: {
    title: '应用管理',
    filters: [{ label: '客户端id' }],
    columns: ['客户端id', '客户端密钥', '授权范围', '授权类型', '回调地址', '令牌过期秒数'],
    rows: [
      ['sword', 'sword_secret', 'all', '', 'http://localhost:8888', '36000'],
      ['saber', 'saber_secret', 'all', '', 'http://localhost:8080', '36000']
    ],
    ops: ['修改', '删除', '查看'],
    form: [f('客户端id', { required: true }), f('客户端密钥', { required: true }), f('授权范围', { placeholder: 'all' }), f('授权类型'), f('回调地址', { wide: true }), f('令牌过期秒数', { type: 'number' })]
  },
  systemRegion: {
    title: '行政区划',
    filters: [{ label: '区域空间编码' }, { label: '区域空间名称' }, { label: '上级空间编码' }, { label: '上级空间名称' }],
    columns: ['区域空间编码', '区域空间名称', '上级空间编码', '上级空间名称', '空间用途描述'],
    rows: [
      ['440300', '深圳市', '440000', '广东省', '行政区划'],
      ['440305', '南山区', '440300', '深圳市', '行政区划'],
      ['440306', '宝安区', '440300', '深圳市', '行政区划']
    ],
    ops: ['修改', '删除', '查看'],
    toolbar: ['导入', '导出', '调试'],
    form: [f('上级空间编码'), f('上级空间名称'), f('区域空间编码', { required: true }), f('区域空间名称', { required: true }), f('空间用途描述', { wide: true }), f('空间平面图', { type: 'upload', wide: true })]
  }
}

export const iotListSpecs: Record<string, ListSpec> = {
  ...rowCfgs,
  deviceCategory: rowCfgs.deviceCategory,
  systemDictBiz: rowCfgs.systemDictBiz
}
