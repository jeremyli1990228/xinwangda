import { useState, type ReactNode } from 'react'
import { useUi } from '../../ui/UiProvider'
import { Btn, Card, DataTable, Field, Input, Pills, Select, link, regions } from './EntranceGuardSubPages'
import './smartPassLists.css'

function FilterBar({ children, onQuery }: { children: ReactNode; onQuery: () => void }) {
  const { notify } = useUi()
  return (
    <div className="eg2-filters">
      {children}
      <div className="eg2-filters__btns">
        <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
        <Btn kind="primary" onClick={onQuery}>
          查 询
        </Btn>
        <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>
          展开 ∨
        </Btn>
      </div>
    </div>
  )
}

const stateOn = (
  <span className="eg2-state">
    <i className="eg2-dot eg2-dot--on" />
    上线
  </span>
)

/* ================= 智慧访客 ================= */
export function VisitorDevicePage() {
  const { notify } = useUi()
  const [tab, setTab] = useState(0)
  const rows: ReactNode[][] = [
    ['1', '68-ED-A4-43-4A-09#7', '石龙仔前门访客2', '访客机', '1F', '石龙仔前门访客2', '', <div className="eg2-ops">{link('查看监控', () => notify('正在打开监控画面…'))}{link('关联摄像头', () => notify('打开关联摄像头窗口'))}</div>],
    ['2', '68-ED-A4-43-4A-0F#14', '石龙仔后门访客', '访客机', '1F', '石龙仔后门访客', '', <div className="eg2-ops">{link('查看监控', () => notify('正在打开监控画面…'))}{link('关联摄像头', () => notify('打开关联摄像头窗口'))}</div>],
    ['3', '68-ED-A4-43-49-F5#24', '石龙仔前门访客1', '访客机', '1F', '石龙仔前门访客1', '', <div className="eg2-ops">{link('查看监控', () => notify('正在打开监控画面…'))}{link('关联摄像头', () => notify('打开关联摄像头窗口'))}</div>]
  ]
  return (
    <>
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
          <Pills list={['全部']} />
        </div>
      </Card>
      <Card>
        <div className="eg2-info">
          <i />
          设备数量 <b>3</b> 个 <em>|</em> 在线<b>0</b>个 离线<b>3</b>个
        </div>
        {tab === 0 ? (
          <DataTable
            cols={[
              { label: '序号', width: '56px' },
              { label: '设备编号', width: '1.3fr' },
              { label: '设备名称', width: '1.2fr' },
              { label: '设备类型', width: '0.8fr' },
              { label: '设备位置', width: '0.8fr' },
              { label: '详细位置', width: '1.3fr' },
              { label: '设备变更状态', width: '1fr' },
              { label: '操作', width: '1.2fr' }
            ]}
            rows={rows}
          />
        ) : (
          <DataTable cols={[{ label: '序号', width: '60px' }, { label: '设备编号' }, { label: '设备名称' }, { label: '操作内容' }, { label: '操作时间' }, { label: '操作人' }]} rows={[]} empty="暂无设备运行日志" />
        )}
        <div className="eg2-pager">第 1-3 条/总共 3 条</div>
      </Card>
    </>
  )
}

export function VisitorReservationPage() {
  const { notify } = useUi()
  const rows: ReactNode[][] = [
    ['1', 'FK-20261025-00585', '普通', '吴一凡', '135****1404', '-', '北京灵生科技有限公司', '吴青瑶', '电池事业二部-品质部-质量控制部-SQE组-电芯组', '2026-10-25 00:00:00', '2026-10-25 23:59:00', '2026-10-25 00:00:00', '是', <div className="eg2-ops">{link('详情', () => notify('打开预约详情'))}{link('到访记录', () => notify('打开到访记录'))}</div>],
    ['2', 'FK-20261025-00585', '普通', '李振鑫', '156****7169', '-', '北京灵生科技有限公司', '吴青瑶', '电池事业二部-品质部-质量控制部-SQE组-电芯组', '2026-10-25 00:00:00', '2026-10-25 23:59:00', '2026-10-25 00:00:00', '是', <div className="eg2-ops">{link('详情', () => notify('打开预约详情'))}{link('到访记录', () => notify('打开到访记录'))}</div>]
  ]
  return (
    <>
      <Card>
        <FilterBar onQuery={() => notify('查询完成，共 2 条预约记录')}>
          <Field label="OA预约单号"><Input placeholder="请输入" /></Field>
          <Field label="访客类型"><Select /></Field>
          <Field label="预约人姓名"><Input placeholder="请输入" /></Field>
        </FilterBar>
      </Card>
      <Card>
        <DataTable
          cols={[
            { label: '序号', width: '50px' },
            { label: 'OA预约单号', width: '1.1fr' },
            { label: '访客类型', width: '0.7fr' },
            { label: '预约人姓名', width: '0.8fr' },
            { label: '联系方式', width: '0.9fr' },
            { label: '车辆', width: '0.6fr' },
            { label: '访问公司名称', width: '1.2fr' },
            { label: '接待人', width: '0.7fr' },
            { label: '接待部门', width: '1.6fr' },
            { label: '预约有效期（开始）', width: '1.1fr' },
            { label: '预约有效期（截止）', width: '1.1fr' },
            { label: '预约时间', width: '1.1fr' },
            { label: '是否到访', width: '0.7fr' },
            { label: '操作', width: '0.9fr' }
          ]}
          rows={rows}
        />
      </Card>
    </>
  )
}

export function VisitorRecordsPage() {
  const { notify } = useUi()
  const dept = '电池事业二部-品质部-质量控制部-SQE组-电芯组'
  const rows: ReactNode[][] = [
    ['1', 'FK-20261025-00585', '吴一凡', '135****1404', '-', '北京灵生科技有限公司', '吴青瑶', dept, '石龙仔园区', '2026-10-25 23:59:00', '2026-10-25 21:25:54', '普通', '-', link('详情', () => notify('打开访客详情'))],
    ['2', 'FK-20261025-00585', '李振鑫', '156****7169', '-', '北京灵生科技有限公司', '吴青瑶', dept, '石龙仔园区', '2026-10-25 23:59:00', '2026-10-25 21:10:56', '普通', '-', link('详情', () => notify('打开访客详情'))],
    ['3', 'FK-20261025-00585', '张奥涵', '192****6793', '-', '北京灵生科技有限公司', '吴青瑶', dept, '石龙仔园区', '2026-10-25 23:59:00', '2026-10-25 20:58:12', '普通', '-', link('详情', () => notify('打开访客详情'))]
  ]
  return (
    <>
      <Card>
        <FilterBar onQuery={() => notify('查询完成，共 3 条访客记录')}>
          <Field label="OA预约单号"><Input placeholder="请输入" /></Field>
          <Field label="访客人姓名"><Input placeholder="请输入" /></Field>
          <Field label="联系方式"><Input placeholder="请输入" /></Field>
        </FilterBar>
      </Card>
      <Card>
        <DataTable
          cols={[
            { label: '序号', width: '50px' },
            { label: 'OA预约单号', width: '1.1fr' },
            { label: '访客人姓名', width: '0.8fr' },
            { label: '联系方式', width: '0.9fr' },
            { label: '车辆类型', width: '0.7fr' },
            { label: '访问公司名称', width: '1.2fr' },
            { label: '接待人', width: '0.7fr' },
            { label: '接待部门', width: '1.6fr' },
            { label: '预约园区', width: '0.8fr' },
            { label: '预约有效期（截止）', width: '1.1fr' },
            { label: '到访时间', width: '1.1fr' },
            { label: '访客类型', width: '0.7fr' },
            { label: '身份证号', width: '0.7fr' },
            { label: '操作', width: '0.6fr' }
          ]}
          rows={rows}
        />
      </Card>
    </>
  )
}

export function VisitorAnalysisPage() {
  const { notify } = useUi()
  return (
    <>
      <Card>
        <div className="eg2-kpi-title">访客人员分析</div>
        <div className="egp-kpis3">
          {[
            ['今日入园情况', '今日入园人总数', '0', '昨日入园总人数', '0'],
            ['今日出园情况', '今日出园总人数', '0', '昨日出园总人数', '0'],
            ['今日在园情况', '今日在园总人数', '0', '昨日在园总人数', '0']
          ].map((g) => (
            <div className="egp-kpi3" key={g[0]}>
              <span>{g[0]}</span>
              <div>
                <em>{g[1]}</em>
                <b>{g[2]}</b>
                <i>（人）</i>
              </div>
              <div>
                <em>{g[3]}</em>
                <b>{g[4]}</b>
                <i>（人）</i>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <div className="eg2-grid2">
        <Card>
          <div className="eg2-card-head"><span>今日预约到访情况</span></div>
          <div className="eg2-chart"><div className="eg2-chart__empty">暂无数据</div></div>
        </Card>
        <Card>
          <div className="eg2-card-head">
            <span>被访部门统计分析（TOP10）</span>
            <div className="eg2-seg"><button className="is-active">今日</button><button>本周</button><button>本月</button><button>全年</button></div>
          </div>
          <div className="eg2-chart"><div className="eg2-chart__empty">今日被访问部门排名(top10) · 暂无数据</div></div>
        </Card>
      </div>
      <Card>
        <div className="eg2-card-head"><span>今日到访接待记录</span></div>
        <DataTable cols={[{ label: '序号', width: '60px' }, { label: '姓名' }, { label: '接待人' }, { label: '接待部门' }]} rows={[]} empty="暂无数据" />
      </Card>
      <Card>
        <div className="eg2-card-head">
          <span>访客人数趋势分析</span>
          <div className="eg2-seg"><button className="is-active">今日</button><button>本周</button><button>本月</button><button>全年</button></div>
          <Btn kind="link" onClick={() => notify('查看统计口径说明')}>统计口径</Btn>
        </div>
        <div className="eg2-chart"><div className="eg2-chart__empty">暂无数据</div></div>
      </Card>
    </>
  )
}

/* ================= 智慧停车 ================= */
export function ParkingDevicePage() {
  const { notify } = useUi()
  const [tab, setTab] = useState(0)
  const rows: ReactNode[][] = [
    ['1', '1000027$1$0$99', '3#-7F-SP32货梯3通道', '大华视频监控', '', '3#-7F-SP32货梯3通道', stateOn, <div className="eg2-ops">{link('开闸', () => notify('已发送开闸指令'))}{link('查看监控', () => notify('正在打开监控画面…'))}{link('绑定摄像头', () => notify('打开摄像头绑定窗口'))}</div>],
    ['2', '1000027$1$0$114', '3#9F-SP-9', '大华视频监控', '', '3#9F-SP-9', stateOn, <div className="eg2-ops">{link('开闸', () => notify('已发送开闸指令'))}{link('查看监控', () => notify('正在打开监控画面…'))}{link('绑定摄像头', () => notify('打开摄像头绑定窗口'))}</div>],
    ['3', '1000027$1$0$118', '3#9F-SP-10', '大华视频监控', '', '3#9F-SP-10', stateOn, <div className="eg2-ops">{link('开闸', () => notify('已发送开闸指令'))}{link('查看监控', () => notify('正在打开监控画面…'))}{link('绑定摄像头', () => notify('打开摄像头绑定窗口'))}</div>]
  ]
  return (
    <>
      <Card>
        <div className="eg2-tabs">
          {['设备管理', '设备运行日志'].map((t, i) => (
            <button key={t} className={`eg2-tab${i === tab ? ' is-active' : ''}`} onClick={() => setTab(i)}>{t}</button>
          ))}
        </div>
        <div className="eg2-region"><span className="eg2-region__label">一级区域：</span><Pills list={regions} /></div>
        <div className="eg2-region"><span className="eg2-region__label">二级区域：</span><Pills list={['全部']} /></div>
        <div className="eg2-filters">
          <Field label="设备编号"><Input placeholder="请输入" /></Field>
          <Field label="设备名称"><Input placeholder="请输入" /></Field>
          <Field label="设备类型"><Select /></Field>
          <div className="eg2-filters__btns">
            <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
            <Btn kind="primary" onClick={() => notify('查询完成：设备数量 13344 个，在线 840 个，离线 12504 个')}>查 询</Btn>
            <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
          </div>
        </div>
      </Card>
      <Card>
        <div className="eg2-info"><i />设备数量 <b>13344</b> 个 <em>|</em> 在线<b>840</b>个 离线<b>12504</b>个</div>
        {tab === 0 ? (
          <DataTable
            cols={[
              { label: '序号', width: '56px' },
              { label: '设备编号', width: '1.3fr' },
              { label: '设备名称', width: '1.6fr' },
              { label: '设备类型', width: '1fr' },
              { label: '区域位置', width: '0.9fr' },
              { label: '详细位置', width: '1.6fr' },
              { label: '设备状态', width: '0.8fr' },
              { label: '操作', width: '1.6fr' }
            ]}
            rows={rows}
          />
        ) : (
          <DataTable cols={[{ label: '序号', width: '60px' }, { label: '设备编号' }, { label: '设备名称' }, { label: '操作内容' }, { label: '操作时间' }, { label: '操作人' }]} rows={[]} empty="暂无设备运行日志" />
        )}
      </Card>
    </>
  )
}

const cameras = [
  '3#B2F-步梯02-监控2-3',
  '3#B2F-步梯02-监控1-2',
  '3#B2F-步梯08-监控1-1',
  '2#B2F-步梯09-监控1-15',
  '2#B2F-大堂-监控1-13',
  '2#B2F-大堂-监控1-13',
  '2#B2F-人脸识别监控2-12',
  '2#B2F-人脸识别监控1-11',
  '2#B2F-发电机房-监控3-10',
  '2#B2F-发电机房-监控2-9'
]

export function ParkingVideoPage() {
  const { notify } = useUi()
  return (
    <div className="egv">
      <div className="egv-head">
        <b>停车场视频监控</b>
        <span>2026-12-10 星期四 13:06:29</span>
        <i className="egv-search">搜索</i>
      </div>
      <div className="egv-tabs">
        {['地下停车场', 'B2', 'B3'].map((t, i) => (
          <button key={t} className={i === 0 ? 'is-active' : ''}>{t}</button>
        ))}
        <span className="egv-tabs__right">摄像头 <em>返回</em></span>
      </div>
      <div className="egv-grid">
        {cameras.map((c, i) => (
          <button className="egv-tile" key={i} onClick={() => notify('正在打开摄像头：' + c)}>
            <span className="egv-tile__pic" />
            <em>{c}</em>
          </button>
        ))}
      </div>
      <div className="egv-pager">1 2 3 4 5 ••• 12</div>
      <div className="egv-hint">~请选择具体的摄像头~</div>
    </div>
  )
}

export function ParkingAccessPage() {
  const { notify } = useUi()
  const rows = [
    ['1', '智慧园区', '智慧园区车库岗入口1', '出园', '粤BDT6970', 'C类车', '2403180002', '邱宇', '-', '总裁办-公共事务发展部-业务拓展部', '2026-10-29 10:55:25'],
    ['2', '智慧园区', '智慧园区北门入口', '入园', '粤B8YJ39', '免检车', '920801002', '王威', '-', '总裁办-总裁办-总裁办-总裁办-总裁办', '2026-10-29 10:47:38'],
    ['3', '智慧园区', '智慧园区车库岗入口2', '入园', '粤BC40507', '临时车', 'HZSWD001', '惠州安全中心车辆', '-', '-', '2026-10-29 10:47:15'],
    ['4', '智慧园区', '智慧园区北门入口', '出园', '粤B12345', 'B类车', '100409001', '张文钟', '-', '法务部', '2026-10-29 10:46:02']
  ]
  return (
    <>
      <Card>
        <FilterBar onQuery={() => notify('查询完成，共 4 条车辆通行记录')}>
          <Field label="工号/姓名"><Input placeholder="请输入" /></Field>
          <Field label="停车场"><Select /></Field>
          <Field label="通道名称"><Select /></Field>
        </FilterBar>
      </Card>
      <Card>
        <DataTable
          cols={[
            { label: '序号', width: '50px' },
            { label: '停车场', width: '0.8fr' },
            { label: '通道名称', width: '1.3fr' },
            { label: '方向', width: '0.6fr' },
            { label: '车牌号', width: '0.9fr' },
            { label: '车辆类型', width: '0.8fr' },
            { label: '工号', width: '0.9fr' },
            { label: '姓名', width: '0.9fr' },
            { label: '联系方式', width: '0.8fr' },
            { label: '部门', width: '1.6fr' },
            { label: '通行时间', width: '1.1fr' }
          ]}
          rows={rows}
        />
      </Card>
    </>
  )
}

export function ParkingCarPage() {
  const { notify } = useUi()
  return (
    <>
      <Card>
        <FilterBar onQuery={() => notify('查询完成，当前在园车辆 499 辆')}>
          <Field label="车牌号码"><Input placeholder="请输入" /></Field>
          <Field label="姓名/工号/联系方式"><Input placeholder="请输入" /></Field>
          <Field label="车辆类型"><Select /></Field>
          <Field label="停留时长超过"><Select /></Field>
          <Field label="楼层"><Select /></Field>
          <Field label="通行时间"><Input placeholder="请选择时间范围" /></Field>
          <Field label="是否长期停留"><Select /></Field>
        </FilterBar>
      </Card>
      <Card>
        <div className="egp-carkpis">
          {[
            ['车位数量', '788', '辆'],
            ['在用车位数量', '499', '辆'],
            ['空闲车位数量', '289', '辆'],
            ['长期停留车辆', '490', '辆'],
            ['车位使用率', '63.32', '%']
          ].map((k) => (
            <div key={k[0]}><span>{k[0]}</span><b>{k[1]}</b><i>{k[2]}</i></div>
          ))}
          <Btn kind="primary" onClick={() => notify('打开设置告警规则窗口')}>设置告警规则</Btn>
        </div>
        <DataTable
          cols={[
            { label: '序号', width: '50px' },
            { label: '停车场名称', width: '1fr' },
            { label: '位置', width: '0.9fr' },
            { label: '车牌号码', width: '0.9fr' },
            { label: '车辆类型', width: '0.8fr' },
            { label: '姓名', width: '0.7fr' },
            { label: '工号', width: '0.9fr' },
            { label: '联系方式', width: '1fr' },
            { label: '部门', width: '1.2fr' },
            { label: '是否长期停车', width: '0.9fr' },
            { label: '停留时长', width: '0.9fr' },
            { label: '楼层', width: '0.6fr' },
            { label: '通行时间', width: '1.1fr' },
            { label: '操作', width: '0.6fr' }
          ]}
          rows={[]}
          empty="暂无在园车辆"
        />
      </Card>
    </>
  )
}

export function ParkingStatisticsPage() {
  const { notify } = useUi()
  const groups = [
    ['今日入园车辆情况', '今日入园车辆总数量', '0', '昨日入园车辆总数量', '0'],
    ['今日出园车辆情况', '今日出园车辆总数量', '0', '昨日出园车辆总数量', '0'],
    ['今日在园车辆情况', '今日在园车辆总数量', '530', '昨日在园车辆总数量', '0']
  ]
  return (
    <>
      <Card>
        <div className="eg2-kpi-title">车辆统计分析</div>
        <div className="egp-kpis3">
          {groups.map((g) => (
            <div className="egp-kpi3" key={g[0]}>
              <span>{g[0]}</span>
              <div><em>{g[1]}</em><b>{g[2]}</b><i>（辆）</i></div>
              <div><em>{g[3]}</em><b>{g[4]}</b><i>（辆）</i></div>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <div className="eg2-card-head"><span>车位情况</span></div>
        <div className="egp-carkpis">
          {[['总车位', '788'], ['占用车位', '499'], ['空闲车位', '289'], ['充电桩总车位', '-'], ['充电桩车位占用', '-'], ['充电桩车位空闲', '-']].map((k) => (
            <div key={k[0]}><span>{k[0]}</span><b>{k[1]}</b></div>
          ))}
        </div>
      </Card>
      <Card>
        <div className="eg2-card-head">
          <span>出入车库车辆趋势分析</span>
          <div className="eg2-seg"><button className="is-active">今日</button><button>本周</button><button>本月</button><button>全年</button></div>
          <Btn kind="link" onClick={() => notify('查看统计口径说明')}>统计口径</Btn>
        </div>
        <div className="eg2-chart"><div className="eg2-chart__empty">暂无数据</div></div>
      </Card>
    </>
  )
}

export function ParkingWhitePage() {
  const { notify } = useUi()
  const rows: ReactNode[][] = [
    ['1', '鲁DTY067', '访客车', '侯贺鑫', '690', '15063222633', '-', '管理员', '2026-04-09 20:40:20', link('删除', () => notify('已删除白名单：鲁DTY067'))],
    ['2', '鲁DQG876', '访客车', '单策', '842', '15263292339', '-', '管理员', '2026-04-09 20:40:05', link('删除', () => notify('已删除白名单：鲁DQG876'))],
    ['3', '粤N59165', 'B类车', '张文钟', '100409001', '-', '法务部', '李成维', '2026-04-09 19:42:42', link('删除', () => notify('已删除白名单：粤N59165'))],
    ['4', '鲁HQ466L', 'J类车', '王铭泽', '2507125020', '-', '前正极C03线电芯A组', '李成维', '2026-04-09 19:36:28', link('删除', () => notify('已删除白名单：鲁HQ466L'))]
  ]
  return (
    <>
      <Card>
        <div className="eg2-toolbar">
          <span />
          <Btn kind="primary" onClick={() => notify('打开新增白名单窗口')}>新增白名单</Btn>
        </div>
        <FilterBar onQuery={() => notify('查询完成，共 4 条白名单')}>
          <Field label="车牌号码"><Input placeholder="请输入" /></Field>
          <Field label="车辆类型"><Select /></Field>
          <Field label="姓名"><Input placeholder="请输入" /></Field>
        </FilterBar>
      </Card>
      <Card>
        <DataTable
          cols={[
            { label: '序号', width: '50px' },
            { label: '车牌号码', width: '0.9fr' },
            { label: '车辆类型', width: '0.8fr' },
            { label: '姓名', width: '0.8fr' },
            { label: '工号', width: '1fr' },
            { label: '联系方式', width: '1fr' },
            { label: '部门', width: '1.4fr' },
            { label: '添加人', width: '0.7fr' },
            { label: '添加时间', width: '1.2fr' },
            { label: '操作', width: '0.6fr' }
          ]}
          rows={rows}
        />
      </Card>
    </>
  )
}

/* ================= 智慧梯控 ================= */
export function ElevatorDevicePage() {
  const { notify } = useUi()
  const [tab, setTab] = useState(0)
  const rows = [
    ['1', '0000001', '1号电梯', '电梯', '1#1#1F', '1F', '在线', '上运行', 'S7923423034213', <div className="eg2-ops">{link('查看摄像头', () => notify('正在打开摄像头…'))}{link('重绑摄像头', () => notify('打开重绑窗口'))}{link('关联刷卡机', () => notify('打开关联刷卡机窗口'))}</div>],
    ['2', '0000002', '2号电梯', '电梯', '1#1#2F', '2F', '在线', '下运行', 'S7923423034205,S7923423034206', <div className="eg2-ops">{link('查看摄像头', () => notify('正在打开摄像头…'))}{link('重绑摄像头', () => notify('打开重绑窗口'))}{link('关联刷卡机', () => notify('打开关联刷卡机窗口'))}</div>]
  ]
  return (
    <>
      <Card>
        <div className="eg2-tabs">
          {['设备管理', '设备运行日志'].map((t, i) => (
            <button key={t} className={`eg2-tab${i === tab ? ' is-active' : ''}`} onClick={() => setTab(i)}>{t}</button>
          ))}
        </div>
        <div className="eg2-region"><span className="eg2-region__label">楼栋：</span><Pills list={['全部', '1#', '2#', '3#', '4#', '其他']} /></div>
        <div className="eg2-region"><span className="eg2-region__label eg2-region__label--wide">是否刷卡机：</span><Pills list={['全部', '已关联', '未关联']} /></div>
        <div className="eg2-filters">
          <Field label="设备编号"><Input placeholder="请输入" /></Field>
          <Field label="设备名称"><Input placeholder="请输入" /></Field>
          <Field label="设备类型"><Select /></Field>
          <div className="eg2-filters__btns">
            <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
            <Btn kind="primary" onClick={() => notify('查询完成：设备数量 50 个，在线 32 个，离线 10 个，故障 8 个')}>查 询</Btn>
            <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
          </div>
        </div>
      </Card>
      <Card>
        <div className="eg2-info"><i />设备数量 <b>50</b> 个 <em>|</em> 在线<b>32</b>个 离线<b>10</b>个 故障<b>8</b>个</div>
        <DataTable
          cols={[
            { label: '序号', width: '50px' },
            { label: '设备编号', width: '0.9fr' },
            { label: '设备名称', width: '0.9fr' },
            { label: '设备类型', width: '0.7fr' },
            { label: '区域位置', width: '0.9fr' },
            { label: '当前楼层', width: '0.7fr' },
            { label: '设备状态', width: '0.7fr' },
            { label: '运行状态', width: '0.7fr' },
            { label: '是否关联刷卡机', width: '1.3fr' },
            { label: '操作', width: '1.5fr' }
          ]}
          rows={rows}
        />
      </Card>
    </>
  )
}

export function ElevatorMonitorPage() {
  const { notify } = useUi()
  return (
    <div className="egv">
      <div className="egv-head">
        <b>电梯视频监控</b>
        <span>2026-12-10 星期四 13:06:56</span>
        <i className="egv-search">搜索</i>
      </div>
      <div className="egv-tabs">
        {['1#', '3#', '2#', '4#', '地下楼层', '地下停车场', '主干道路', '楼栋外墙', '电子围栏', '园区中庭', '出入通道'].map((t, i) => (
          <button key={t} className={i === 0 ? 'is-active' : ''}>{t}</button>
        ))}
        <span className="egv-tabs__right">摄像头搜索：<em>返回</em></span>
      </div>
      <div className="egv-grid">
        {['1$11$8074', '1$11$2213', '1$10$7167', '测试车载主机1', '1栋4F电表4KTAP3', '1栋4F电表4KTAP3', '1栋2F电表12ZAP1', '1栋2F电表12ZAP1', '3栋3F电表33AP1', '3栋3F电表33AP1'].map((c, i) => (
          <button className="egv-tile" key={i} onClick={() => notify('正在打开摄像头：' + c)}>
            <span className="egv-tile__pic" />
            <em>{c}</em>
          </button>
        ))}
      </div>
      <div className="egv-pager">1 2 3 4 5 ••• 2536</div>
      <div className="egv-hint">~请选择具体的摄像头~</div>
    </div>
  )
}

export function ElevatorRunLogPage() {
  const { notify } = useUi()
  const rows = [
    ['1', '0000028', '5号电梯', '电梯', '在线', '4#', '2026-08-27 19:15:00', '是', '1.75', '800.00'],
    ['2', '0000013', '5号电梯', '电梯', '在线', '2#', '2026-08-27 18:00:00', '是', '1.75', '800.00'],
    ['3', 'S7923423034210', '负一层通道刷卡机', '刷卡机', '在线', '其他', '2026-08-27 17:15:00', '否', '-1', '-1'],
    ['4', '0000025', '2号电梯', '电梯', '在线', '2#', '2026-08-27 16:45:00', '是', '1.75', '800.00']
  ]
  return (
    <>
      <Card>
        <div className="eg2-region"><span className="eg2-region__label">楼栋：</span><Pills list={['全部', '1#', '2#', '3#', '4#', '其他']} /></div>
        <div className="eg2-filters">
          <Field label="设备编号"><Input placeholder="请输入" /></Field>
          <Field label="设备名称"><Input placeholder="请输入" /></Field>
          <Field label="设备类型"><Select /></Field>
          <div className="eg2-filters__btns">
            <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
            <Btn kind="primary" onClick={() => notify('查询完成，共 4 条记录')}>查 询</Btn>
            <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
          </div>
        </div>
      </Card>
      <Card>
        <DataTable
          cols={[
            { label: '序号', width: '50px' },
            { label: '设备编号', width: '1.1fr' },
            { label: '设备名称', width: '1.1fr' },
            { label: '设备类型', width: '0.7fr' },
            { label: '变更状态', width: '0.7fr' },
            { label: '区域位置', width: '0.7fr' },
            { label: '上报时间', width: '1.2fr' },
            { label: '是否梯控', width: '0.7fr' },
            { label: '运行速度(m/s)', width: '0.9fr' },
            { label: '载重(kg)', width: '0.8fr' }
          ]}
          rows={rows}
        />
      </Card>
    </>
  )
}

const elevators = ['全部', '1号电梯', '2号电梯', '3号电梯', '4号电梯', '5号电梯', '6号电梯', '7号电梯', '8号电梯']

export function ElevatorDispatchPage() {
  const { notify } = useUi()
  const rows = [
    ['1', '3#', '4号电梯', 'RF', '1F', '下降', '2026-08-27 19:20:00', '2026-08-27 19:23:00'],
    ['2', '3#', '3号电梯', '9F', '7F', '下降', '2026-08-27 19:18:00', '2026-08-27 19:21:00'],
    ['3', '2#', '2号电梯', '1F', '8F', '上升', '2026-08-27 19:15:00', '2026-08-27 19:18:00']
  ]
  return (
    <>
      <Card>
        <div className="eg2-region"><span className="eg2-region__label">选择电梯：</span><Pills list={elevators} /></div>
        <div className="eg2-filters">
          <Field label="启动时间"><Input placeholder="请选择时间范围" /></Field>
          <Field label="停靠时间"><Input placeholder="请选择时间范围" /></Field>
          <div className="eg2-filters__btns">
            <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
            <Btn kind="primary" onClick={() => notify('查询完成，共 3 条派梯记录')}>查 询</Btn>
          </div>
        </div>
      </Card>
      <Card>
        <DataTable
          cols={[
            { label: '序号', width: '56px' },
            { label: '位置', width: '0.8fr' },
            { label: '设备名称', width: '1fr' },
            { label: '当前楼层', width: '0.8fr' },
            { label: '目标楼层', width: '0.8fr' },
            { label: '方向', width: '0.7fr' },
            { label: '启动时间', width: '1.2fr' },
            { label: '停靠时间', width: '1.2fr' }
          ]}
          rows={rows}
        />
      </Card>
    </>
  )
}

export function ElevatorSwipePage() {
  const { notify } = useUi()
  const rows = [
    ['1', '1#', '4号电梯', '黄磊', 'TS10033', '13810000033', '物流部', '2026-08-27 16:51:03'],
    ['2', '3#', '6号电梯', '梁欣', 'TS10021', '13810000021', '品质部', '2026-08-27 16:48:22'],
    ['3', '2#', '1号电梯', '张晓', 'TS10045', '13810000045', '制造部', '2026-08-27 16:40:10']
  ]
  return (
    <>
      <Card>
        <div className="eg2-region"><span className="eg2-region__label">选择电梯：</span><Pills list={elevators} /></div>
        <div className="eg2-filters">
          <Field label="刷卡人"><Input placeholder="请输入" /></Field>
          <Field label="联系方式"><Input placeholder="请输入" /></Field>
          <Field label="刷卡时间"><Input placeholder="请选择时间范围" /></Field>
          <div className="eg2-filters__btns">
            <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
            <Btn kind="primary" onClick={() => notify('查询完成，共 3 条刷卡记录')}>查 询</Btn>
          </div>
        </div>
      </Card>
      <Card>
        <DataTable
          cols={[
            { label: '序号', width: '56px' },
            { label: '位置', width: '0.8fr' },
            { label: '设备名称', width: '1fr' },
            { label: '刷卡人', width: '0.9fr' },
            { label: '工号', width: '0.9fr' },
            { label: '联系方式', width: '1.1fr' },
            { label: '部门', width: '1.2fr' },
            { label: '刷卡时间', width: '1.2fr' }
          ]}
          rows={rows}
        />
      </Card>
    </>
  )
}

export function ElevatorAnalysisPage() {
  const { notify } = useUi()
  const rows = ['0000001', '0000002', '0000003', '0000004', '0000005'].map((c, i) => [
    String(i + 1), c, `${i + 1}号电梯`, '2026-12-10', '0次', '0次', '0%', '0次', '0min0s'
  ])
  return (
    <>
      <Card>
        <div className="eg2-toolbar">
          <div className="eg2-seg"><button className="is-active">今日</button><button>本周</button><button>本月</button></div>
          <div className="eg2-filters__btns">
            <Btn onClick={() => notify('打开设置平峰时段窗口')}>设置平峰时段</Btn>
            <Btn kind="primary" onClick={() => notify('已切换日期')}>选择日期</Btn>
          </div>
        </div>
        <div className="egp-peaks">
          {['早高峰时段', '午高峰时段', '晚高峰时段', '平时时段'].map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
      </Card>
      <Card>
        <DataTable
          cols={[
            { label: '序号', width: '56px' },
            { label: '电梯编码', width: '1fr' },
            { label: '电梯名称', width: '1fr' },
            { label: '日期', width: '1fr' },
            { label: '运行总次数', width: '0.9fr' },
            { label: '满载次数', width: '0.8fr' },
            { label: '满载率', width: '0.7fr' },
            { label: '停靠次数', width: '0.8fr' },
            { label: '满载总运行时长', width: '1fr' }
          ]}
          rows={rows}
        />
      </Card>
    </>
  )
}
