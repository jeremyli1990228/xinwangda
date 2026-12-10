import { useState, type ReactNode } from 'react'
import { useUi } from '../../ui/UiProvider'
import './entranceGuardSub.css'

export type EgView =
  | 'dashboard'
  | 'deviceManage'
  | 'blacklist'
  | 'devicePass'
  | 'personPass'
  | 'blackAlarm'
  | 'statistics'

export const regions = [
  '全部',
  '1#',
  '3#',
  '2#',
  '4#',
  '地下楼层',
  '地下停车场',
  '主干道路',
  '楼栋外墙',
  '电子围栏',
  '园区中庭',
  '出入通道',
  '区域测试空间',
  '石龙仔综合楼',
  '0604测试楼',
  '测试'
]

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={`eg2-card${className ? ' ' + className : ''}`}>{children}</section>
}

export function Btn({
  children,
  kind = 'ghost',
  onClick
}: {
  children: ReactNode
  kind?: 'ghost' | 'primary' | 'link' | 'soft'
  onClick?: () => void
}) {
  return (
    <button className={`eg2-btn eg2-btn--${kind}`} onClick={onClick}>
      {children}
    </button>
  )
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="eg2-field">
      <span>{label}</span>
      {children}
    </label>
  )
}

export function Select({ value = '请选择' }: { value?: string }) {
  return (
    <span className="eg2-select">
      {value}
      <i />
    </span>
  )
}

export function Input({ placeholder }: { placeholder: string }) {
  return <input className="eg2-input" placeholder={placeholder} />
}

export function Pills({ list, active = 0 }: { list: string[]; active?: number }) {
  return (
    <div className="eg2-pills">
      {list.map((r, i) => (
        <button key={r} className={`eg2-pill${i === active ? ' is-active' : ''}`}>
          {r}
        </button>
      ))}
    </div>
  )
}

type Col = { label: string; width?: string }

export function DataTable({ cols, rows, empty = '暂无数据' }: { cols: Col[]; rows: ReactNode[][]; empty?: string }) {
  const tpl = cols.map((c) => c.width || '1fr').join(' ')
  return (
    <div className="eg2-table">
      <div className="eg2-thead" style={{ gridTemplateColumns: tpl }}>
        {cols.map((c, i) => (
          <span key={i}>{c.label}</span>
        ))}
      </div>
      {rows.length === 0 ? (
        <div className="eg2-empty">{empty}</div>
      ) : (
        rows.map((r, i) => (
          <div className="eg2-tr" style={{ gridTemplateColumns: tpl }} key={i}>
            {r.map((cell, j) => (
              <div className="eg2-cell" key={j}>
                {cell}
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  )
}

export const link = (text: string, onClick?: () => void) => (
  <button className="eg2-link" onClick={onClick}>
    {text}
  </button>
)

/* ---------------- 设备管理 ---------------- */
export function DeviceManagePage() {
  const { notify } = useUi()
  const [tab, setTab] = useState(0)
  const state = (
    <span className="eg2-state">
      <i className="eg2-dot eg2-dot--off" />
      离线
    </span>
  )
  const ops = (code: string) => (
    <div className="eg2-ops">
      {link('开门', () => notify('已发送开门指令：' + code))}
      {link('查看监控', () => notify('正在打开监控画面…'))}
      {link('绑定摄像头', () => notify('打开摄像头绑定窗口'))}
    </div>
  )
  const rows: ReactNode[][] = [
    ['1', '1E306C0609FF', '石龙仔E栋5楼考勤机05#（暂停使用）', '海威达刷卡机', '—', '石龙仔E栋5楼考勤机05#（暂停使用）', state, '园区入口', ops('1E306C0609FF')],
    ['2', '000AAB000188', '石龙仔大门口考勤机（保安专用）', '海威达刷卡机', '—', '石龙仔大门口考勤机（保安专用）（暂停使用）', state, '园区入口', ops('000AAB000188')],
    ['3', 'HTBCS1C000120', 'SLZ宿舍岗出5-通', '云天际飞人脸门禁', '—', 'SLZ宿舍岗出5-通', state, '园区入口', ops('HTBCS1C000120')],
    ['4', 'HTBCS1C000118', 'SLZ宿舍岗出4通', '云天际飞人脸门禁', '—', 'SLZ宿舍岗出4通', state, '园区入口', ops('HTBCS1C000118')],
    ['5', 'HTBCS1C000092', 'SLZ宿舍岗进4通', '云天际飞人脸门禁', '—', 'SLZ宿舍岗进4通', state, '园区出口', ops('HTBCS1C000092')]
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
        {tab === 0 ? (
          <>
            <div className="eg2-region">
              <span className="eg2-region__label">一级区域：</span>
              <Pills list={regions} />
            </div>
            <div className="eg2-region">
              <span className="eg2-region__label">二级区域：</span>
              <Pills list={['全部', '楼栋']} />
            </div>
          </>
        ) : (
          <div className="eg2-region">
            <span className="eg2-region__label">日志类型：</span>
            <Pills list={['全部', '开门记录', '告警记录']} />
          </div>
        )}
      </Card>

      <Card>
        <div className="eg2-filters">
          <Field label="楼栋：">
            <Select />
          </Field>
          <Field label="设备编号：">
            <Input placeholder="请输入" />
          </Field>
          <Field label="设备名称：">
            <Input placeholder="请输入" />
          </Field>
          <div className="eg2-filters__btns">
            <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
            <Btn kind="primary" onClick={() => notify('查询完成：设备数量 124 个，在线 0 个，离线 124 个')}>
              查 询
            </Btn>
            <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>
              展开 ∨
            </Btn>
          </div>
        </div>

        <div className="eg2-info">
          <i />
          设备数量 <b>124</b> 个 <em>|</em> 在线<b>0</b>个 离线<b>124</b>个
          <Btn kind="primary" onClick={() => notify('打开「设置门禁类型」窗口')}>
            设置门禁类型
          </Btn>
        </div>

        {tab === 0 ? (
          <DataTable
            cols={[
              { label: '序号', width: '52px' },
              { label: '设备编号', width: '1.2fr' },
              { label: '设备名称', width: '1.8fr' },
              { label: '设备类型', width: '1.1fr' },
              { label: '区域位置', width: '0.9fr' },
              { label: '详细位置', width: '1.8fr' },
              { label: '设备状态', width: '0.8fr' },
              { label: '门禁类型', width: '0.9fr' },
              { label: '操作', width: '1.5fr' }
            ]}
            rows={rows}
          />
        ) : (
          <DataTable
            cols={[
              { label: '序号', width: '60px' },
              { label: '设备编号', width: '1.2fr' },
              { label: '设备名称', width: '1.6fr' },
              { label: '操作内容', width: '1.6fr' },
              { label: '操作时间', width: '1.2fr' },
              { label: '操作人', width: '0.9fr' }
            ]}
            rows={[]}
            empty="暂无设备运行日志"
          />
        )}
      </Card>
    </>
  )
}

/* ---------------- 黑名单 ---------------- */
export function BlacklistPage() {
  const { notify } = useUi()
  return (
    <>
      <Card>
        <div className="eg2-filters">
          <Field label="人员类型">
            <Select />
          </Field>
          <Field label="工号">
            <Input placeholder="请输入" />
          </Field>
          <Field label="姓名">
            <Input placeholder="请输入" />
          </Field>
          <div className="eg2-filters__btns">
            <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
            <Btn kind="primary" onClick={() => notify('查询完成，共 1 条记录')}>查 询</Btn>
            <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
          </div>
        </div>
      </Card>
      <Card>
        <DataTable
          cols={[
            { label: '序号', width: '60px' },
            { label: '人员类型', width: '0.9fr' },
            { label: '工号', width: '1fr' },
            { label: '姓名', width: '0.8fr' },
            { label: '联系方式', width: '1.1fr' },
            { label: '部门', width: '1.3fr' },
            { label: '离职时间', width: '1.1fr' },
            { label: '记录时间', width: '1.4fr' },
            { label: '操作', width: '0.7fr' }
          ]}
          rows={[
            ['1', '员工', '1804250052', '刘海圣', '1804250052', '财经与管控组', '-', '2024-05-16 16:30:41', link('详情', () => notify('打开黑名单人员详情：刘海圣'))]
          ]}
        />
        <div className="eg2-pager">第 1-1 条/总共 1 条</div>
      </Card>
    </>
  )
}

/* ---------------- 设备通行记录 ---------------- */
export function DevicePassPage() {
  const { notify } = useUi()
  return (
    <>
      <Card>
        <div className="eg2-region">
          <span className="eg2-region__label">区域：</span>
          <Pills list={regions} />
        </div>
        <div className="eg2-filters">
          <Field label="门禁类型">
            <Select />
          </Field>
          <Field label="人员类型">
            <Select />
          </Field>
          <Field label="姓名">
            <Input placeholder="请输入" />
          </Field>
          <div className="eg2-filters__btns">
            <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
            <Btn kind="primary" onClick={() => notify('查询完成，暂无通行记录')}>查 询</Btn>
            <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
          </div>
        </div>
      </Card>
      <Card>
        <DataTable
          cols={[
            { label: '序号', width: '54px' },
            { label: '设备编号', width: '1fr' },
            { label: '设备名称', width: '1.3fr' },
            { label: '位置', width: '1.2fr' },
            { label: '门禁类型', width: '0.9fr' },
            { label: '人员类型', width: '0.8fr' },
            { label: '工号', width: '0.9fr' },
            { label: '姓名', width: '0.7fr' },
            { label: '部门', width: '1.1fr' },
            { label: '所属公司', width: '1.1fr' },
            { label: '门禁通行时间', width: '1.3fr' },
            { label: '操作', width: '0.6fr' }
          ]}
          rows={[]}
          empty="暂无设备通行记录"
        />
      </Card>
    </>
  )
}

/* ---------------- 人员通行记录 ---------------- */
export function PersonPassPage() {
  const { notify } = useUi()
  return (
    <>
      <Card>
        <div className="eg2-filters">
          <Field label="工号">
            <Input placeholder="请输入" />
          </Field>
          <Field label="姓名">
            <Input placeholder="请输入" />
          </Field>
          <Field label="人员类型">
            <Select />
          </Field>
          <div className="eg2-filters__btns">
            <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
            <Btn kind="primary" onClick={() => notify('查询完成，暂无通行记录')}>查 询</Btn>
            <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
          </div>
        </div>
      </Card>
      <Card>
        <DataTable
          cols={[
            { label: '序号', width: '54px' },
            { label: '工号', width: '0.9fr' },
            { label: '姓名', width: '0.7fr' },
            { label: '人员类型', width: '0.8fr' },
            { label: '部门', width: '1.1fr' },
            { label: '所属公司', width: '1.1fr' },
            { label: '接待人', width: '0.8fr' },
            { label: '接待人部门', width: '1.1fr' },
            { label: '门禁通行时间', width: '1.3fr' },
            { label: '操作', width: '0.6fr' }
          ]}
          rows={[]}
          empty="暂无人员通行记录"
        />
      </Card>
    </>
  )
}

/* ---------------- 黑名单告警 ---------------- */
export function BlackAlarmPage() {
  const { notify } = useUi()
  return (
    <>
      <Card>
        <div className="eg2-filters eg2-filters--wrap">
          <Field label="告警编号">
            <Input placeholder="请输入" />
          </Field>
          <Field label="设备编码">
            <Input placeholder="请输入" />
          </Field>
          <Field label="告警信息">
            <Input placeholder="请输入" />
          </Field>
          <Field label="告警设备名称">
            <Input placeholder="请输入" />
          </Field>
          <Field label="所在区域">
            <Select />
          </Field>
          <Field label="告警类型">
            <Select />
          </Field>
          <Field label="告警级别">
            <Select />
          </Field>
          <Field label="推送人员">
            <Select />
          </Field>
          <Field label="推送方式">
            <Select />
          </Field>
          <Field label="告警消息查阅状态">
            <Select />
          </Field>
          <Field label="是否回执">
            <Select />
          </Field>
          <Field label="是否回执超时">
            <Select />
          </Field>
          <Field label="告警时间">
            <Input placeholder="请选择时间范围" />
          </Field>
          <div className="eg2-filters__btns">
            <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
            <Btn kind="primary" onClick={() => notify('查询完成，暂无告警')}>查 询</Btn>
            <Btn kind="link" onClick={() => notify('收起筛选条件')}>收起 ∧</Btn>
          </div>
        </div>
      </Card>
      <Card>
        <div className="eg2-toolbar">
          <span>
            告警消息: 待回执<b>0</b>个 <em>|</em> 未查阅<b>0</b>个
          </span>
          <Btn kind="primary" onClick={() => notify('正在导出告警数据…')}>
            导 出
          </Btn>
        </div>
        <DataTable
          cols={[
            { label: '序号', width: '50px' },
            { label: '告警编号', width: '1fr' },
            { label: '告警设备编号', width: '1.1fr' },
            { label: '告警设备名称', width: '1.2fr' },
            { label: '告警类型', width: '0.8fr' },
            { label: '告警级别', width: '0.8fr' },
            { label: '告警消息', width: '1.1fr' },
            { label: '推送人员', width: '0.9fr' },
            { label: '责任人', width: '0.8fr' },
            { label: '管理部门', width: '1fr' },
            { label: '推送方式', width: '0.8fr' },
            { label: '查阅状态', width: '0.9fr' },
            { label: '是否回执', width: '0.8fr' },
            { label: '回执内容', width: '1fr' },
            { label: '是否超时', width: '0.8fr' },
            { label: '告警时间', width: '1.2fr' },
            { label: '回执时间', width: '1.2fr' },
            { label: '操作', width: '0.6fr' }
          ]}
          rows={[]}
          empty="暂无黑名单告警"
        />
      </Card>
    </>
  )
}

/* ---------------- 通行趋势分析 ---------------- */
export function StatisticsPage() {
  const { notify } = useUi()
  const kpis = [
    { t: '今日入园人总数', v: '0', u: '(人)' },
    { t: '昨日入园人总数', v: '0', u: '(人)' },
    { t: '今日出园人总数', v: '0', u: '(人)' },
    { t: '昨日出园人总数', v: '0', u: '(人)' }
  ]
  return (
    <>
      <Card>
        <div className="eg2-kpi-title">园区通行分析</div>
        <div className="eg2-kpis4">
          {kpis.map((k) => (
            <div className="eg2-kpi4" key={k.t}>
              <span>{k.t}</span>
              <b>{k.v}</b>
              <i>{k.u}</i>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <div className="eg2-card-head">
          <span>通行趋势分析</span>
          <div className="eg2-seg">
            <button className="is-active">按人数</button>
            <button>按人次</button>
          </div>
          <div className="eg2-seg">
            <button className="is-active">今日</button>
            <button>本月</button>
          </div>
        </div>
        <div className="eg2-chart">
          <div className="eg2-chart__empty">暂无数据</div>
        </div>
      </Card>
      <div className="eg2-grid2">
        <Card>
          <div className="eg2-card-head">
            <span>设备通行排名</span>
            <div className="eg2-seg">
              <button className="is-active">全部</button>
              <button>刷卡设备</button>
              <button>人脸设备</button>
            </div>
          </div>
          <div className="eg2-chart eg2-chart--sm">
            <div className="eg2-chart__empty">暂无数据</div>
          </div>
        </Card>
        <Card>
          <div className="eg2-card-head">
            <span>通行时段排名</span>
          </div>
          <div className="eg2-chart eg2-chart--sm">
            <div className="eg2-chart__empty">暂无数据</div>
          </div>
        </Card>
      </div>
      <Card>
        <div className="eg2-card-head">
          <span>刷卡刷脸占比</span>
          <Btn kind="link" onClick={() => notify('查看统计口径说明')}>
            统计口径
          </Btn>
        </div>
        <div className="eg2-chart eg2-chart--sm">
          <div className="eg2-chart__empty">暂无数据</div>
        </div>
      </Card>
    </>
  )
}
