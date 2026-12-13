import { useState } from 'react'
import {
  ChevronDown,
  ChevronRight,
  Search,
  Download,
  AlarmClock,
  Info
} from 'lucide-react'
import { useUi } from '../../ui/UiProvider'
import { PkModal } from './CustomPages'

const now = () => {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

/* ========================================================= 1. 信息通知管理 */
type MsgRow = string[]

const SMS_ROWS: MsgRow[] = [
  ['1', '长期停留车辆告警（短信）', '长期停留车辆告警规则', 'SMS_493360397', '管理员', '2025-08-26 13:52:05'],
  ['2', '能耗用电超标告警', '能耗用电超标告警短信模板', 'SMS_478535018', '管理员', '2025-01-16 14:26:26'],
  ['3', '能耗电压告警', '能耗电压告警短信模板', 'SMS_478480021', '管理员', '2025-01-16 14:23:10'],
  ['4', '能耗电流告警', '能耗电流告警短信模板', 'SMS_478450023', '管理员', '2025-01-16 14:22:23'],
  ['5', '能耗负荷告警', '能耗负荷告警短信模板', 'SMS_478530032', '管理员', '2025-01-16 14:20:42'],
  ['6', '漏检告警', '漏检告警短信模板', 'SMS_478500027', '管理员', '2025-01-16 14:19:23'],
  ['7', '告警超时未回执', '告警超时未回执', 'SMS_478580019', '管理员', '2025-01-16 14:08:45'],
  ['8', 'VIP访客到达提醒', 'VIP访客到达提醒', 'SMS_478410020', '管理员', '2025-01-16 14:05:15'],
  ['9', '宿舍整改审核', '宿舍整改审核', 'SMS_478425023', '管理员', '2025-01-16 14:02:02'],
  ['10', '工单完结提醒', '工单完结提醒', 'SMS_478385031', '管理员', '2025-01-16 13:40:09']
]

const IPAAS_ROWS: MsgRow[] = [
  ['1', '告警超时未回执-企业微信', '告警超时未回执', '管理员', '2026-11-27 15:04:02'],
  ['2', '长期停留车辆告警（企业微信）', '长期停留车辆告警规则', '管理员', '2025-08-25 16:51:46'],
  ['3', '宿舍巡检违规通知', '宿舍巡检违规通知', '管理员', '2025-08-25 16:43:32'],
  ['4', '硬件子系统模板', '硬件子系统模板', '管理员', '2025-01-03 16:41:08'],
  ['5', '设备离线通知模板', '设备离线通知模板', '管理员', '2024-12-20 14:37:25'],
  ['6', '过期巡检发送模板(企微)', '巡检过期发送提醒', '管理员', '2024-11-29 10:02:17'],
  ['7', '智能工单发送模板', '智能工单发送模板', '管理员', '2024-11-29 09:57:52'],
  ['8', '巡检定时发送模板(企微)', '每日9点推送一次信息', '管理员', '2024-11-29 09:57:52'],
  ['9', '智能工单发送模板2', '智能工单发送模板2', '管理员', '2024-11-29 09:57:52'],
  ['10', '测试2', '测试数据', '管理员', '2024-07-18 11:09:21']
]

const MAIL_ROWS: MsgRow[] = [
  ['1', '告警超时未回执-邮件', '告警超时未回执', '管理员', '2026-11-30 14:30:30'],
  ['2', '测试1128', '测试1128', '管理员', '2024-11-28 11:02:53']
]

const MSG_TABS = ['短信模板', 'Ipaas模板', '邮件模版']
const MSG_META: Record<string, { filter: string; cols: string[] }> = {
  短信模板: { filter: '短信模板名称', cols: ['短信模板名称', '短信模板描述', '关联运营商的短信模板ID', '创建人', '创建时间'] },
  Ipaas模板: { filter: 'Ipaas模板名称', cols: ['Ipaas模板名称', '企业模版描述', '创建人', '创建时间'] },
  邮件模版: { filter: '邮件模板名称', cols: ['邮件模板名称', '邮件模板描述', '创建人', '创建时间'] }
}

const GATEWAY_ROWS = [
  ['1', '阿里云短信网关', '阿里云', 'https://dysmsapi.aliyuncs.com', 'HTTP', 'LTAI5t******'],
  ['2', '腾讯云短信网关', '腾讯云', 'https://sms.tencentcloudapi.com', 'HTTP', 'AKID******']
]

const PUSH_ROWS = [
  ['1', '管理员', '您有一条告警超时未回执，请及时处理', '短信', '蒙文宝', '2026-11-27 15:04:12', '2026-11-27 15:04:15', '成功', '告警规则设置'],
  ['2', '管理员', '【欣旺达】设备离线通知：4栋7层南边消防告警', '企业微信', '耿华', '2026-11-30 14:30:30', '2026-11-30 14:30:33', '成功', '告警信息查看'],
  ['3', '管理员', '宿舍巡检违规通知', '邮件', '黄雪梅', '2025-08-25 16:43:32', '2025-08-25 16:43:40', '失败', '告警规则设置']
]

export function MsgTemplatePage() {
  const { notify } = useUi()
  const [tab, setTab] = useState(MSG_TABS[0])
  const [kw, setKw] = useState('')
  const [sms, setSms] = useState<MsgRow[]>(SMS_ROWS)
  const [ipaas, setIpaas] = useState<MsgRow[]>(IPAAS_ROWS)
  const [mail, setMail] = useState<MsgRow[]>(MAIL_ROWS)
  const [modal, setModal] = useState<null | { kind: 'add' | 'view' | 'del' | 'gateway'; row?: MsgRow }>(null)
  const [screen, setScreen] = useState<null | 'network' | 'history'>(null)
  const [form, setForm] = useState<Record<string, string>>({})
  const [page, setPage] = useState(1)
  const pageSize = 10

  const rowsOf = tab === '短信模板' ? sms : tab === 'Ipaas模板' ? ipaas : mail
  const setRowsOf = tab === '短信模板' ? setSms : tab === 'Ipaas模板' ? setIpaas : setMail
  const cols = MSG_META[tab].cols
  const filtered = rowsOf.filter((r) => !kw || r[1].includes(kw))
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const shown = filtered.slice((page - 1) * pageSize, page * pageSize)

  const openAdd = () => {
    setForm({})
    setModal({ kind: 'add' })
  }

  const save = () => {
    const base = [String(rowsOf.length + 1), form['名称'] || '', form['描述'] || '']
    const row: MsgRow =
      tab === '短信模板'
        ? [base[0], base[1], base[2], form['模板ID'] || '', '管理员', now()]
        : [base[0], base[1], base[2], '管理员', now()]
    setRowsOf([...rowsOf, row])
    setModal(null)
    notify('提交成功')
  }

  const input = (label: string, placeholder = '请输入') => (
    <label className="pk-field"><span>{label}</span>
      <input value={form[label] || ''} placeholder={placeholder} onChange={(e) => setForm({ ...form, [label]: e.target.value })} />
    </label>
  )

  if (screen === 'network') {
    return (
      <div className="pk-subpage">
        <div className="pk-subpage__head">
          <nav className="pk-crumb pk-crumb--inline"><em>信息通知管理</em><span>/</span><em>短信网关设置</em></nav>
          <button className="pk-btn" onClick={() => setScreen(null)}>返回列表</button>
        </div>
        <section className="pk-card">
          <div className="pk-sechead">
            <h4><i />网关列表</h4>
            <button className="pk-btn pk-btn--primary" onClick={() => setModal({ kind: 'gateway' })}>新 增</button>
          </div>
          <table className="pk-table">
            <thead>
              <tr>
                <th style={{ width: 64 }}>序号</th>
                <th>网关名称</th>
                <th>短信服务商</th>
                <th>服务商请求url</th>
                <th>短信协议</th>
                <th>请求账号</th>
                <th style={{ width: 150 }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {GATEWAY_ROWS.map((r, i) => (
                <tr key={i}>
                  {r.map((v, ci) => <td key={ci}>{v}</td>)}
                  <td className="pk-ops">
                    <a onClick={() => notify('编辑')}>编辑</a>
                    <a onClick={() => notify('删除成功')}>删除</a>
                    <a onClick={() => notify('查看')}>查看</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        {modal?.kind === 'gateway' && (
          <PkModal
            title="新增网关"
            width={720}
            onClose={() => setModal(null)}
            footer={
              <>
                <button className="pk-btn" onClick={() => setModal(null)}>取 消</button>
                <button className="pk-btn pk-btn--primary" onClick={() => { setModal(null); notify('提交成功') }}>保 存</button>
              </>
            }
          >
            <div className="pk-form pk-form--grid">
              <label className="pk-field"><span>短信服务商</span>
                <select value={form['服务商'] || ''} onChange={(e) => setForm({ ...form, 服务商: e.target.value })}>
                  <option value="">请选择</option>
                  <option>阿里云</option>
                  <option>腾讯云</option>
                  <option>华为云</option>
                </select>
              </label>
              {input('网关名称')}
              {input('服务商请求url')}
              <label className="pk-field"><span>短信协议</span>
                <select value={form['协议'] || ''} onChange={(e) => setForm({ ...form, 协议: e.target.value })}>
                  <option value="">请选择</option>
                  <option>HTTP</option>
                  <option>HTTPS</option>
                  <option>SDK</option>
                </select>
              </label>
              {input('请求账号')}
              {input('请求密码')}
              <label className="pk-field pk-field--wide"><span>网关描述</span>
                <textarea rows={3} value={form['网关描述'] || ''} placeholder="请输入" onChange={(e) => setForm({ ...form, 网关描述: e.target.value })} />
              </label>
            </div>
          </PkModal>
        )}
      </div>
    )
  }

  if (screen === 'history') {
    return (
      <div className="pk-subpage">
        <div className="pk-subpage__head">
          <nav className="pk-crumb pk-crumb--inline"><em>信息通知管理</em><span>/</span><em>历史推送</em></nav>
          <div>
            <button className="pk-btn" onClick={() => notify('导出中...')}><Download size={13} /> 导出</button>
            <button className="pk-btn" onClick={() => setScreen(null)}>返回列表</button>
          </div>
        </div>
        <section className="pk-card">
          <div className="pk-sechead"><h4><i />通知列表</h4></div>
          <div className="pk-tablewrap">
            <table className="pk-table">
              <thead>
                <tr>
                  <th style={{ width: 64 }}>序号</th>
                  <th style={{ width: 90 }}>发送人</th>
                  <th>发送内容</th>
                  <th style={{ width: 100 }}>发送方式</th>
                  <th style={{ width: 100 }}>接收人</th>
                  <th style={{ width: 160 }}>创建时间</th>
                  <th style={{ width: 160 }}>发送时间</th>
                  <th style={{ width: 90 }}>执行状态</th>
                  <th style={{ width: 130 }}>所属菜单</th>
                  <th style={{ width: 120 }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {PUSH_ROWS.map((r, i) => (
                  <tr key={i}>
                    {r.map((v, ci) => (
                      ci === 7
                        ? <td key={ci}><span className={`pk-tag ${v === '成功' ? 'is-on' : 'is-off'}`}>{v}</span></td>
                        : <td key={ci} title={v}>{v}</td>
                    ))}
                    <td className="pk-ops"><a onClick={() => notify('查看')}>查看</a><a onClick={() => notify('详情')}>详情</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    )
  }

  return (
    <>
      <div className="pk-card pk-card--tabs">
        <div className="pk-tabs">
          {MSG_TABS.map((t) => (
            <button key={t} className={tab === t ? 'is-active' : ''} onClick={() => { setTab(t); setKw(''); setPage(1) }}>{t}</button>
          ))}
        </div>
      </div>

      <div className="pk-card pk-card--filter">
        <div className="pk-filters">
          <label className="pk-filter">
            <span>{MSG_META[tab].filter}：</span>
            <input placeholder="请输入" value={kw} onChange={(e) => setKw(e.target.value)} />
          </label>
          <div className="pk-filters__btns">
            <button className="pk-btn" onClick={() => { setKw(''); notify('已重置') }}>重 置</button>
            <button className="pk-btn pk-btn--primary" onClick={() => notify('查询完成')}>查 询</button>
          </div>
        </div>
      </div>

      <div className="pk-card">
        <div className="pk-sechead">
          <h4><i />模版列表</h4>
          <div className="pk-sechead__btns">
            <button className="pk-btn pk-btn--primary" onClick={openAdd}>新增模板</button>
            {tab === '短信模板' && (
              <button className="pk-btn" onClick={() => setScreen('network')}>短信网关设置</button>
            )}
            <button className="pk-btn" onClick={() => setScreen('history')}>历史推送</button>
          </div>
        </div>
        <div className="pk-tablewrap">
          <table className="pk-table">
            <thead>
              <tr>
                <th style={{ width: 64 }}>序号</th>
                {cols.map((c) => <th key={c}>{c}</th>)}
                <th style={{ width: 150 }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {shown.length === 0 ? (
                <tr><td colSpan={cols.length + 2}><div className="pk-empty">暂无数据</div></td></tr>
              ) : shown.map((r, i) => (
                <tr key={i}>
                  {r.map((v, ci) => <td key={ci} title={v}>{v}</td>)}
                  <td className="pk-ops">
                    <a onClick={() => { setForm({ 名称: r[1], 描述: r[2] }); setModal({ kind: 'add', row: r }) }}>编辑</a>
                    <a onClick={() => setModal({ kind: 'del', row: r })}>删除</a>
                    <a onClick={() => setModal({ kind: 'view', row: r })}>查看</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="pk-pager">
          <span>第 {filtered.length === 0 ? 0 : (page - 1) * pageSize + 1}-{Math.min(page * pageSize, filtered.length)} 条/总共 {filtered.length} 条</span>
          <button disabled={page <= 1} onClick={() => setPage(page - 1)}>‹</button>
          <button className="is-active">{page}</button>
          <button disabled={page >= pages} onClick={() => setPage(page + 1)}>›</button>
        </div>
      </div>

      {modal?.kind === 'add' && (
        <PkModal
          title={modal.row ? '编辑模板' : '新增模板'}
          width={720}
          onClose={() => setModal(null)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setModal(null)}>取 消</button>
              <button className="pk-btn pk-btn--primary" onClick={save}>保 存</button>
            </>
          }
        >
          <div className="pk-form pk-form--grid">
            {tab === '短信模板' ? (
              <>
                {input('名称', '请输入短信模版名称')}
                {input('模板ID', '请输入长度不超过50的合法的短信模版id')}
                <label className="pk-field"><span>所属菜单</span>
                  <select value={form['菜单'] || ''} onChange={(e) => setForm({ ...form, 菜单: e.target.value })}>
                    <option value="">请选择</option>
                    <option>基础平台</option>
                    <option>智慧运营</option>
                    <option>智慧安防</option>
                  </select>
                </label>
                {input('描述', '请输入短信模版描述')}
                <label className="pk-field pk-field--wide"><span>短信内容配置</span>
                  <textarea rows={4} value={form['内容'] || ''} placeholder="请输入" onChange={(e) => setForm({ ...form, 内容: e.target.value })} />
                </label>
                <div className="pk-field pk-field--wide">
                  <span>消息示例</span>
                  <div className="pk-msg-example">
                    <button className="pk-btn" onClick={() => notify('已生成示例')}>生成示例</button>
                    <textarea rows={3} placeholder="请点击生成示例" readOnly value={form['示例'] || ''} />
                  </div>
                </div>
              </>
            ) : tab === 'Ipaas模板' ? (
              <>
                {input('名称', '请输入模板名称')}
                {input('描述', '请输入企业模板描述')}
                <label className="pk-field"><span>消息类型</span>
                  <select value={form['消息类型'] || ''} onChange={(e) => setForm({ ...form, 消息类型: e.target.value })}>
                    <option value="">请选择</option>
                    <option>推送图文消息</option>
                    <option>推送文字消息</option>
                  </select>
                </label>
                <label className="pk-field"><span>消息来源</span>
                  <select value={form['消息来源'] || ''} onChange={(e) => setForm({ ...form, 消息来源: e.target.value })}>
                    <option value="">请选择</option>
                    {['硬件监管子系统模块', '智慧巡更模块', '能耗管理模块', '工单消息', '智慧巡检提醒消息', '智慧会议提醒', '智慧宿舍提醒', '智慧访客提醒'].map((o) => <option key={o}>{o}</option>)}
                  </select>
                </label>
                {input('消息标题')}
                <label className="pk-field pk-field--wide"><span>模版内容配置</span>
                  <textarea rows={4} value={form['内容'] || ''} placeholder="请输入" onChange={(e) => setForm({ ...form, 内容: e.target.value })} />
                </label>
                <div className="pk-field pk-field--wide"><span>是否跳转链接</span>
                  <div className="pk-radio">
                    {['是', '否'].map((o) => (
                      <label key={o}><input type="radio" name="iplink" checked={(form['跳转'] || '否') === o} onChange={() => setForm({ ...form, 跳转: o })} />{o}</label>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                {input('名称', '请输入邮件模板名称')}
                {input('描述', '请输入邮件模版描述')}
                <label className="pk-field"><span>消息类型</span>
                  <select value={form['消息类型'] || ''} onChange={(e) => setForm({ ...form, 消息类型: e.target.value })}>
                    <option value="">请选择</option>
                    <option>推送图文消息</option>
                    <option>推送文字消息</option>
                  </select>
                </label>
                <label className="pk-field"><span>消息来源</span>
                  <select value={form['消息来源'] || ''} onChange={(e) => setForm({ ...form, 消息来源: e.target.value })}>
                    <option value="">请选择</option>
                    {['硬件监管子系统模块', '智慧巡更模块', '能耗管理模块', '工单消息', '智慧巡检提醒消息', '智慧会议提醒', '智慧宿舍提醒', '智慧访客提醒'].map((o) => <option key={o}>{o}</option>)}
                  </select>
                </label>
                {input('消息标题')}
                <label className="pk-field pk-field--wide"><span>模版内容配置</span>
                  <textarea rows={4} value={form['内容'] || ''} placeholder="请输入" onChange={(e) => setForm({ ...form, 内容: e.target.value })} />
                </label>
                <div className="pk-field pk-field--wide"><span>是否跳转链接</span>
                  <div className="pk-radio">
                    {['是', '否'].map((o) => (
                      <label key={o}><input type="radio" name="maillink" checked={(form['跳转'] || '否') === o} onChange={() => setForm({ ...form, 跳转: o })} />{o}</label>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </PkModal>
      )}

      {modal?.kind === 'view' && modal.row && (
        <PkModal title="查看" onClose={() => setModal(null)}>
          <div className="pk-detail">
            {cols.map((c, i) => (
              <div key={c}><span>{c}</span><b>{modal.row![i + 1]}</b></div>
            ))}
          </div>
        </PkModal>
      )}

      {modal?.kind === 'del' && (
        <PkModal
          title="删除确认"
          width={420}
          onClose={() => setModal(null)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setModal(null)}>取 消</button>
              <button className="pk-btn pk-btn--primary" onClick={() => {
                if (modal.row) setRowsOf(rowsOf.filter((x) => x !== modal.row))
                setModal(null)
                notify('操作成功')
              }}>确 定</button>
            </>
          }
        >
          <p className="pk-confirm">确定删除选中记录</p>
        </PkModal>
      )}
    </>
  )
}

/* ========================================================= 公共：左侧业务树 */
const BIZ_TREE: { name: string; children?: string[] }[] = [
  { name: '智慧运营', children: ['硬件管理', '领导驾驶舱', '智能工单', '测试英文', '智能巡检'] },
  { name: '智慧办公' },
  { name: '智慧服务' },
  { name: '数智安全' },
  { name: '绿色低碳' },
  { name: '智慧通行' },
  { name: '人脸识别' }
]

function BizTree({ selected, onSelect, search }: { selected: string; onSelect: (v: string) => void; search?: boolean }) {
  const [open, setOpen] = useState<string[]>(['智慧运营'])
  const [kw, setKw] = useState('')
  return (
    <aside className="pk-orgtree">
      {search && (
        <div className="pk-treesearch">
          <input placeholder="请输入关键字" value={kw} onChange={(e) => setKw(e.target.value)} />
          <Search size={14} />
        </div>
      )}
      <div className="pk-orgtree__scroll">
        {BIZ_TREE.filter((n) => !kw || n.name.includes(kw) || (n.children || []).some((c) => c.includes(kw))).map((n) => (
          <div key={n.name}>
            <div
              className={`pk-orgnode${selected === n.name ? ' is-active' : ''}`}
              onClick={() => {
                onSelect(n.name)
                if (n.children) setOpen((prev) => prev.includes(n.name) ? prev.filter((x) => x !== n.name) : [...prev, n.name])
              }}
            >
              {n.children ? (open.includes(n.name) ? <ChevronDown size={13} /> : <ChevronRight size={13} />) : <span className="pk-orgnode__gap" />}
              <span>{n.name}</span>
            </div>
            {n.children && open.includes(n.name) && (
              <div className="pk-orgtree__children">
                {n.children.filter((c) => !kw || c.includes(kw)).map((c) => (
                  <div key={c} className={`pk-orgnode${selected === c ? ' is-active' : ''}`} onClick={() => onSelect(c)}>
                    <span className="pk-orgnode__gap" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  )
}

/* ========================================================= 2. 告警规则设置 */
const RULE_ROWS = [
  ['1', '测试事件-食堂', '设备离线/运行故障告警', '动环监测', '信息中心', '蒙文宝', '-', '2026-10-14 14:10:24', '管理员'],
  ['2', '大华告警抓拍', '业务告警（漏检）', '智慧巡更', '安全部门', '蒙文宝', '-', '2026-10-10 10:52:48', '管理员'],
  ['3', '陌生人告警', '三无人员告警', '智慧安防', '安全部门', '耿华', '-', '2026-06-16 14:44:13', '管理员'],
  ['4', '-', '电流告警', '能耗管理', '信息中心', '管理员', '-', '2025-07-08 14:26:34', '管理员'],
  ['5', '-', '负荷告警', '能耗管理', '信息中心', '管理员', '-', '2025-07-01 11:39:06', '管理员'],
  ['6', '大华告警抓拍', '高空抛物告警', '智慧安防', '行政部门', '李卓凡', '-', '2025-06-19 17:08:41', '管理员'],
  ['7', '海威达门禁,设备离线', '设备离线/运行故障告警', '智慧门禁', '行政部门', '耿华', '-', '2025-06-18 17:53:57', '管理员']
]

export function AlarmRulePage() {
  const { notify } = useUi()
  const [selected, setSelected] = useState('智慧运营')
  const [kw, setKw] = useState<Record<string, string>>({})
  const [rows, setRows] = useState<string[][]>(() => RULE_ROWS.map((r) => r.slice()))
  const [checked, setChecked] = useState<number[]>([])
  const [form, setForm] = useState<Record<string, string> | null>(null)
  const [picker, setPicker] = useState<'责任人' | '其他通知人员' | '超时限推送通知人' | null>(null)
  const [del, setDel] = useState(false)
  const [detail, setDetail] = useState<string[] | null>(null)

  const filtered = rows.filter((r) => {
    if (kw['告警分类名称'] && !r[2].includes(kw['告警分类名称'])) return false
    if (kw['部门选择'] && r[4] !== kw['部门选择']) return false
    return true
  })

  if (form) {
    const set = (k: string, v: string) => setForm({ ...form, [k]: v })
    const field = (label: string, placeholder = '请输入') => (
      <label className="pk-field"><span>{label}</span>
        <input value={form[label] || ''} placeholder={placeholder} onChange={(e) => set(label, e.target.value)} />
      </label>
    )
    return (
      <div className="pk-subpage">
        <div className="pk-subpage__head">
          <nav className="pk-crumb pk-crumb--inline"><em>告警规则设置</em><span>/</span><em>新增</em></nav>
          <div>
            <button className="pk-btn pk-btn--primary" onClick={() => { setForm(null); notify('提交成功') }}>提 交</button>
            <button className="pk-btn" onClick={() => setForm(null)}>取 消</button>
          </div>
        </div>
        <section className="pk-card pk-section">
          <h4><i />基础信息</h4>
          <div className="pk-form pk-form--grid">
            <label className="pk-field"><span>告警来源</span>
              <select value={form['告警来源'] || ''} onChange={(e) => set('告警来源', e.target.value)}>
                <option value="">请选择</option>
                <option>硬件告警</option>
                <option>业务告警</option>
                <option>推送告警</option>
              </select>
            </label>
            {field('告警事件名称')}
            {field('事件类别')}
            {field('关联硬件系统')}
            <label className="pk-field"><span>告警等级</span>
              <select value={form['告警等级'] || ''} onChange={(e) => set('告警等级', e.target.value)}>
                <option value="">请选择</option>
                <option>一般</option>
                <option>重要</option>
                <option>紧急</option>
              </select>
            </label>
            {field('告警类别名称')}
            {field('所属业务分类')}
            {field('所属移动端分类')}
            {field('所属ioc分类')}
            <label className="pk-field"><span>责任人</span>
              <div className="pk-pickinput" onClick={() => setPicker('责任人')}>
                <input readOnly value={form['责任人'] || ''} placeholder="请选择责任人" />
                <em>选择人员</em>
              </div>
            </label>
            {field('所属部门')}
            <label className="pk-field"><span>其他通知人员</span>
              <div className="pk-pickinput" onClick={() => setPicker('其他通知人员')}>
                <input readOnly value={form['其他通知人员'] || ''} placeholder="请选择其他通知人员" />
                <em>请选择</em>
              </div>
            </label>
            <div className="pk-field"><span>是否要求处置回执</span>
              <div className="pk-radio">
                {['是', '否'].map((o) => (
                  <label key={o}><input type="radio" name="receipt" checked={(form['回执'] || '否') === o} onChange={() => set('回执', o)} />{o}</label>
                ))}
              </div>
            </div>
            {field('处置时限', '请输入正确的数值')}
            <label className="pk-field"><span>超时限推送通知人</span>
              <div className="pk-pickinput" onClick={() => setPicker('超时限推送通知人')}>
                <input readOnly value={form['超时限推送通知人'] || ''} placeholder="请选择超时限推送通知人" />
                <em>请选择人员</em>
              </div>
            </label>
            {field('提醒回执推送频次（单位h）', '输入整数或1位数小数')}
          </div>
        </section>
        <section className="pk-card pk-section">
          <h4><i />告警信息接收设置</h4>
          <div className="pk-form">
            <label className="pk-field"><span>消息接收通道选择</span>
              <select value={form['通道'] || ''} onChange={(e) => set('通道', e.target.value)}>
                <option value="">请选择</option>
                <option>企微推送-测试数据</option>
                <option>iot告警消息</option>
              </select>
            </label>
          </div>
        </section>
        <section className="pk-card pk-section">
          <h4><i />告警信息内容设置</h4>
          <div className="pk-form">
            <div className="pk-field">
              <span>动态变量</span>
              <div className="pk-chips">
                {['告警编号', '告警设备名称', '告警时间', '所属区域', '告警等级', '责任人'].map((c) => (
                  <button key={c} className="pk-chip" onClick={() => set('告警信息配置', (form['告警信息配置'] || '') + c)}>{c}</button>
                ))}
              </div>
            </div>
            <label className="pk-field"><span>告警信息配置</span>
              <textarea rows={4} value={form['告警信息配置'] || ''} placeholder="请输入" onChange={(e) => set('告警信息配置', e.target.value)} />
            </label>
            <div>
              <button className="pk-btn" onClick={() => notify('已生成示例')}>生成示例</button>
            </div>
            <label className="pk-field"><span>告警消息提示示例</span>
              <textarea rows={3} value={form['示例'] || ''} readOnly placeholder="请点击生成示例" />
            </label>
          </div>
        </section>
        <section className="pk-card pk-section">
          <h4><i />告警等级及信息推送设置</h4>
          <div className="pk-form pk-form--grid">
            <div className="pk-field pk-field--wide"><span>信息推送方式</span>
              <div className="pk-radio">
                {['短信推送', '企业推送', '邮件推送'].map((o) => (
                  <label key={o}>
                    <input
                      type="checkbox"
                      checked={(form['推送'] || '').includes(o)}
                      onChange={(e) => {
                        const cur = (form['推送'] || '').split(',').filter(Boolean)
                        set('推送', e.target.checked ? [...cur, o].join(',') : cur.filter((x) => x !== o).join(','))
                      }}
                    />
                    {o}
                  </label>
                ))}
              </div>
            </div>
            <label className="pk-field"><span>短信模板选择</span>
              <select value={form['短信模板'] || ''} onChange={(e) => set('短信模板', e.target.value)}>
                <option value="">请选择</option>
                {SMS_ROWS.map((r) => <option key={r[1]}>{r[1]}</option>)}
              </select>
            </label>
            <label className="pk-field"><span>消息模板选择</span>
              <select value={form['消息模板'] || ''} onChange={(e) => set('消息模板', e.target.value)}>
                <option value="">请选择</option>
                {IPAAS_ROWS.map((r) => <option key={r[1]}>{r[1]}</option>)}
              </select>
            </label>
            <label className="pk-field"><span>邮件信息模板选择</span>
              <select value={form['邮件模板'] || ''} onChange={(e) => set('邮件模板', e.target.value)}>
                <option value="">请选择</option>
                {MAIL_ROWS.map((r) => <option key={r[1]}>{r[1]}</option>)}
              </select>
            </label>
          </div>
        </section>

        {picker && (
          <PkModal
            title={`选择人员`}
            width={680}
            onClose={() => setPicker(null)}
            footer={
              <>
                <button className="pk-btn" onClick={() => setPicker(null)}>取 消</button>
                <button className="pk-btn pk-btn--primary" onClick={() => setPicker(null)}>确 认</button>
              </>
            }
          >
            <table className="pk-table">
              <thead><tr><th style={{ width: 60 }}>选择</th><th>工号</th><th>姓名</th><th>部门</th></tr></thead>
              <tbody>
                {[['G250220202', '蒙文宝', '信息中心'], ['G261126206', '吴鑫键', '信息中心'], ['G250306118', '耿华', '安全部门'], ['G251105203', '李卓凡', '行政部门']].map((p) => (
                  <tr key={p[1]}>
                    <td><input type="radio" name="person" onChange={() => set(picker, p[1])} /></td>
                    <td>{p[0]}</td><td>{p[1]}</td><td>{p[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </PkModal>
        )}
      </div>
    )
  }

  return (
    <>
      <div className="pk-card pk-card--filter">
        <div className="pk-filters">
          <label className="pk-filter">
            <span>告警分类名称：</span>
            <input placeholder="请输入" value={kw['告警分类名称'] || ''} onChange={(e) => setKw({ ...kw, 告警分类名称: e.target.value })} />
          </label>
          <label className="pk-filter">
            <span>部门选择：</span>
            <select value={kw['部门选择'] || ''} onChange={(e) => setKw({ ...kw, 部门选择: e.target.value })}>
              <option value="">请选择</option>
              {['信息中心', '安全部门', '行政部门', '人力资源中心'].map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <div className="pk-filters__btns">
            <button className="pk-btn" onClick={() => { setKw({}); notify('已重置') }}>重 置</button>
            <button className="pk-btn pk-btn--primary" onClick={() => notify('查询完成')}>查 询</button>
          </div>
        </div>
      </div>

      <div className="pk-card pk-split">
        <BizTree selected={selected} onSelect={setSelected} />
        <section className="pk-split__main">
          <div className="pk-sechead">
            <h4><i />规则列表</h4>
            <div className="pk-sechead__btns">
              <button className="pk-btn pk-btn--primary" onClick={() => setForm({})}>新 增</button>
              <button className="pk-btn" onClick={() => {
                if (checked.length === 0) { notify('请选择您要删除的项'); return }
                setDel(true)
              }}>删 除</button>
            </div>
          </div>
          <div className="pk-tablewrap">
            <table className="pk-table">
              <thead>
                <tr>
                  <th style={{ width: 40 }}><input type="checkbox" checked={checked.length === filtered.length && filtered.length > 0} onChange={(e) => setChecked(e.target.checked ? filtered.map((_, i) => i) : [])} /></th>
                  <th style={{ width: 56 }}>序号</th>
                  <th>告警事件名称</th>
                  <th>告警分类名称</th>
                  <th>所属业务类别</th>
                  <th>所属部门</th>
                  <th style={{ width: 90 }}>责任人</th>
                  <th style={{ width: 110 }}>所属硬件子系统</th>
                  <th>设置时间</th>
                  <th style={{ width: 80 }}>设置人</th>
                  <th style={{ width: 130 }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r, i) => (
                  <tr key={i}>
                    <td><input type="checkbox" checked={checked.includes(i)} onChange={(e) => setChecked(e.target.checked ? [...checked, i] : checked.filter((x) => x !== i))} /></td>
                    {r.map((v, ci) => <td key={ci} title={v}>{v}</td>)}
                    <td className="pk-ops">
                      <a onClick={() => notify('编辑')}>编辑</a>
                      <a onClick={() => {
                        setRows(rows.filter((x) => x !== r))
                        notify('操作成功')
                      }}>删除</a>
                      <a onClick={() => setDetail(r)}>查看</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {detail && (
        <PkModal title="查看" onClose={() => setDetail(null)}>
          <div className="pk-detail">
            {['告警事件名称', '告警分类名称', '所属业务类别', '所属部门', '责任人', '所属硬件子系统', '设置时间', '设置人'].map((k, i) => (
              <div key={k}><span>{k}</span><b>{detail[i]}</b></div>
            ))}
          </div>
        </PkModal>
      )}

      {del && (
        <PkModal
          title="删除确认"
          width={420}
          onClose={() => setDel(false)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setDel(false)}>取 消</button>
              <button className="pk-btn">
                <span onClick={() => setChecked(filtered.map((_, i) => i).filter((i) => !checked.includes(i)))}>反向选择</span>
              </button>
              <button className="pk-btn" onClick={() => setChecked([])}>清除选择</button>
              <button className="pk-btn pk-btn--primary" onClick={() => {
                setRows(rows.filter((_, i) => !checked.includes(i)))
                setChecked([])
                setDel(false)
                notify('操作成功')
              }}>确 定</button>
            </>
          }
        >
          <p className="pk-confirm">确定删除选中记录</p>
        </PkModal>
      )}
    </>
  )
}

/* ========================================================= 3. 告警信息查看 */
const INFO_ROWS = [
  ['1', 'xfgj1000054s23', '1000054S2301', '4栋7层南边消防', '消防告警', '一般事件等级', '1000054S23设备名称【4栋7层南边消防告警】', '黄雪梅,管理员', '耿华', '2026-12-13 17:25:19', '未查阅', '待回执'],
  ['2', 'swrygj1000047s', '1000047S1501', '1#9F-SP42-01', '三无人员告警', 'test', '设备名称【1#9F-SP42-01】发生三无人员告警', '黄雪梅', '耿华', '2026-12-13 16:48:02', '已查阅', '待回执'],
  ['3', 'swrygj1000047s', '1000047S1501', '1#9F-SP42-01', '三无人员告警', 'test', '设备名称【1#9F-SP42-01】发生三无人员告警', '黄雪梅', '耿华', '2026-12-13 16:47:36', '已查阅', '已回执'],
  ['4', 'swrygj1000047s', '1000047S1501', '1#9F-SP30-02', '三无人员告警', 'test', '设备名称【1#9F-SP30-02】发生三无人员告警', '黄雪梅', '耿华', '2026-12-13 16:45:11', '已查阅', '待回执'],
  ['5', 'swrygj1000047s', '1000047S1501', '1#9F-SP30-02', '三无人员告警', 'test', '设备名称【1#9F-SP30-02】发生三无人员告警', '黄雪梅', '耿华', '2026-12-13 16:44:58', '未查阅', '超时未回执']
]

export function AlarmInfoPage() {
  const { notify } = useUi()
  const [selected, setSelected] = useState('智慧运营')
  const [kw, setKw] = useState<Record<string, string>>({})
  const [collapsed, setCollapsed] = useState(false)
  const [detail, setDetail] = useState<string[] | null>(null)

  const rows = INFO_ROWS.filter((r) => {
    if (kw['告警编号'] && !r[1].includes(kw['告警编号'])) return false
    if (kw['设备编码'] && !r[2].includes(kw['设备编码'])) return false
    if (kw['告警类型'] && r[4] !== kw['告警类型']) return false
    if (kw['告警级别'] && r[5] !== kw['告警级别']) return false
    return true
  })

  const sel = (label: string, options: string[]) => (
    <label className="pk-filter pk-filter--fill">
      <span>{label}：</span>
      <select value={kw[label] || ''} onChange={(e) => setKw({ ...kw, [label]: e.target.value })}>
        <option value="">请选择</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  )

  const txt = (label: string) => (
    <label className="pk-filter pk-filter--fill">
      <span>{label}：</span>
      <input placeholder="请输入" value={kw[label] || ''} onChange={(e) => setKw({ ...kw, [label]: e.target.value })} />
    </label>
  )

  return (
    <>
      <div className="pk-card pk-split">
        <BizTree selected={selected} onSelect={setSelected} search />
        <section className="pk-split__main">
          <div className="pk-infofilters">
            {txt('告警编号')}
            {txt('设备编码')}
            {txt('告警信息')}
            {txt('告警设备名称')}
            {txt('所在区域')}
            {sel('告警类型', ['消防告警', '三无人员告警', '设备离线', '运行故障'])}
            {sel('告警级别', ['一般事件等级', '重要事件等级', '紧急事件等级'])}
            {sel('推送人员', ['黄雪梅', '蒙文宝', '耿华'])}
            {sel('推送方式', ['短信', '企业微信', '邮件'])}
            {!collapsed && sel('告警消息查阅状态', ['未查阅', '已查阅'])}
            {!collapsed && sel('是否回执', ['是', '否'])}
            {!collapsed && sel('是否回执超时', ['是', '否'])}
            <label className="pk-filter pk-filter--fill pk-filter--range">
              <span>告警时间：</span>
              <input type="date" value={kw['开始'] || ''} onChange={(e) => setKw({ ...kw, 开始: e.target.value })} />
              <em>→</em>
              <input type="date" value={kw['结束'] || ''} onChange={(e) => setKw({ ...kw, 结束: e.target.value })} />
            </label>
            <div className="pk-filters__btns">
              <button className="pk-btn" onClick={() => { setKw({}); notify('已重置') }}>重 置</button>
              <button className="pk-btn pk-btn--primary" onClick={() => notify('查询完成')}>查 询</button>
              <button className="pk-btn pk-btn--text" onClick={() => setCollapsed(!collapsed)}>
                {collapsed ? '展开' : '收起'} <ChevronDown size={13} className={collapsed ? '' : 'is-up'} />
              </button>
            </div>
          </div>

          <div className="pk-infobar">
            <Info size={15} />
            <span>告警消息：待回执<b>212721</b>个 | 未查阅<b>239593</b>个</span>
            <div className="pk-infobar__btns">
              <button className="pk-btn" onClick={() => notify('导出中...')}><Download size={13} /> 导出</button>
              <button className="pk-btn pk-btn--success" onClick={() => notify('已打开告警数据分析')}>告警数据分析</button>
            </div>
          </div>

          <div className="pk-tablewrap">
            <table className="pk-table pk-table--fit">
              <thead>
                <tr>
                  <th style={{ width: 42 }}>序号</th>
                  <th style={{ width: 100 }}>告警编号</th>
                  <th style={{ width: 96 }}>告警设备编号</th>
                  <th style={{ width: 96 }}>告警设备名称</th>
                  <th style={{ width: 76 }}>告警类型</th>
                  <th style={{ width: 84 }}>告警级别</th>
                  <th style={{ width: 106 }}>告警消息</th>
                  <th style={{ width: 78 }}>推送人员</th>
                  <th style={{ width: 52 }}>责任人</th>
                  <th style={{ width: 98 }}>推送时间</th>
                  <th style={{ width: 62 }}>查阅状态</th>
                  <th style={{ width: 72 }}>回执状态</th>
                  <th style={{ width: 50 }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((v, ci) => {
                      if (ci === 10) return <td key={ci}><span className={`pk-tag ${v === '已查阅' ? 'is-on' : ''}`}>{v}</span></td>
                      if (ci === 11) return <td key={ci}><span className={`pk-tag ${v === '已回执' ? 'is-on' : v === '超时未回执' ? 'is-off' : ''}`}>{v}</span></td>
                      return <td key={ci} title={v}>{v}</td>
                    })}
                    <td className="pk-ops"><a onClick={() => setDetail(r)}>查看</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pk-pager">
            <span>共 452314 条记录</span>
            <span>第 1/22616 页</span>
            <button disabled>‹</button>
            <button className="is-active">1</button>
            <button>›</button>
            <select defaultValue="20 条/页"><option>20 条/页</option><option>50 条/页</option></select>
          </div>
        </section>
      </div>

      {detail && (
        <PkModal title="查看" onClose={() => setDetail(null)}>
          <div className="pk-detail">
            {['告警编号', '告警设备编号', '告警设备名称', '告警类型', '告警级别', '告警消息', '推送人员', '责任人', '推送时间', '查阅状态', '回执状态'].map((k, i) => (
              <div key={k}><span>{k}</span><b>{detail[i + 1]}</b></div>
            ))}
          </div>
        </PkModal>
      )}
    </>
  )
}

/* ========================================================= 4. 统一告警数据分析 */
const CHART_LABELS = ['动环监测', '智慧消防', '智慧安防', '硬件管理', '智慧巡更']
const WARN_DATA = [1200, 860, 232000, 640, 980]
const TREND_DATA = [980, 640, 210000, 520, 860]

function BarChart({ data, color }: { data: number[]; color: string }) {
  const max = 250000
  return (
    <div className="pk-chart">
      <div className="pk-chart__axis">
        {[250000, 200000, 150000, 100000, 50000, 0].map((v) => (
          <span key={v}>{v.toLocaleString()}</span>
        ))}
      </div>
      <div className="pk-chart__main">
        <div className="pk-chart__grid">
          {[0, 1, 2, 3, 4, 5].map((i) => <i key={i} />)}
        </div>
        <div className="pk-chart__cols">
          {data.map((v, i) => (
            <div className="pk-chart__col" key={CHART_LABELS[i]}>
              <b style={{ height: `${Math.max(2, (v / max) * 100)}%`, background: color }} title={String(v)} />
              <span>{CHART_LABELS[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function AlarmAnalysisPage() {
  const { notify } = useUi()
  const [range, setRange] = useState('最近30天')
  const [start, setStart] = useState('2025-10-01')
  const [end, setEnd] = useState('2026-11-01')

  return (
    <>
      <div className="pk-card pk-analysis__head">
        <div className="pk-dashhead__tabs">
          {['今日', '最近7天', '最近30天'].map((r) => (
            <button key={r} className={range === r ? 'is-active' : ''} onClick={() => { setRange(r); notify(`已切换：${r}`) }}>{r}</button>
          ))}
        </div>
        <div className="pk-dashhead__range">
          <input type="date" value={start} onChange={(e) => setStart(e.target.value)} />
          <em>→</em>
          <input type="date" value={end} onChange={(e) => setEnd(e.target.value)} />
        </div>
      </div>

      <div className="pk-analysis">
        <section className="pk-card pk-analysis__left">
          <div className="pk-alarmkpi">
            <span className="pk-alarmkpi__icon"><AlarmClock size={26} /></span>
            <div>
              <span className="pk-alarmkpi__label">告警数量</span>
              <b>236790</b>
              <em>件</em>
            </div>
          </div>
          <h4 className="pk-charttitle"><i />今日告警类型排行榜</h4>
          <div className="pk-rank">
            {CHART_LABELS.map((l, i) => (
              <div key={l} className="pk-rank__row">
                <span className={`pk-rank__idx${i < 3 ? ' is-top' : ''}`}>{i + 1}</span>
                <span className="pk-rank__name">{l}</span>
                <span className="pk-rank__bar"><i style={{ width: `${(WARN_DATA[i] / 250000) * 100}%` }} /></span>
                <b>{(WARN_DATA[i] / 1000).toFixed(1)}k</b>
              </div>
            ))}
          </div>
        </section>

        <section className="pk-card pk-analysis__right">
          <h4 className="pk-charttitle"><i />平台预警情况</h4>
          <div className="pk-charts2">
            <BarChart data={WARN_DATA} color="#4a8fe7" />
            <BarChart data={TREND_DATA} color="#4ec9a5" />
          </div>
        </section>
      </div>

      <section className="pk-card pk-analysis__trend">
        <h4 className="pk-charttitle"><i />告警次数走势</h4>
        <TrendChart />
      </section>
    </>
  )
}

/* ---------- 告警次数走势（折线图） ---------- */
const TREND_TICKS = [
  '20260122', '20260208', '20260216', '20260503', '20260524', '20260613', '20260630',
  '20260716', '20260801', '20260820', '20260905', '20260921', '20261008', '20261024'
]

const fmtDay = (d: Date) => {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`
}

const TREND_SERIES: { d: string; v: number }[] = (() => {
  const start = new Date(2026, 0, 1)
  const out: { d: string; v: number }[] = []
  for (let i = 0; i < 304; i++) {
    const day = new Date(start.getTime() + i * 86400000)
    let v = 0
    if (i < 172) {
      v = i % 11 === 0 ? 90 : i % 5 === 0 ? 30 : 0
    } else {
      const raw = 1900 + 1500 * Math.sin(i * 1.07) + 800 * Math.sin(i * 0.37) + 400 * Math.sin(i * 2.1)
      v = Math.max(0, Math.min(4700, raw))
      if (i === 190 || i === 231 || i === 263 || i === 281) v = 0
      if (i === 300 || i === 301) v = 500 + (i - 300) * 900
    }
    out.push({ d: fmtDay(day), v: Math.round(v) })
  }
  return out
})()

function TrendChart() {
  const W = 1200
  const H = 300
  const padL = 58
  const padR = 12
  const padT = 10
  const padB = 28
  const max = 5000
  const n = TREND_SERIES.length
  const x = (i: number) => padL + (i / (n - 1)) * (W - padL - padR)
  const y = (v: number) => padT + (1 - v / max) * (H - padT - padB)
  const points = TREND_SERIES.map((p, i) => `${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ')
  const tickX = (k: number) => padL + (k / (TREND_TICKS.length - 1)) * (W - padL - padR)

  return (
    <div className="pk-trend">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        {[0, 1, 2, 3, 4, 5].map((k) => {
          const v = k * 1000
          return (
            <g key={k}>
              <line x1={padL} x2={W - padR} y1={y(v)} y2={y(v)} stroke="#eef2f8" strokeWidth="1" />
              <text x={padL - 8} y={y(v) + 4} textAnchor="end" className="pk-trend__ylab">
                {v.toLocaleString()}
              </text>
            </g>
          )
        })}
        <polyline points={points} fill="none" stroke="#5b8def" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        {TREND_SERIES.map((p, i) => (
          <circle key={i} cx={x(i)} cy={y(p.v)} r="1.7" fill="#5b8def" />
        ))}
        {TREND_TICKS.map((t, k) => (
          <text
            key={t}
            x={tickX(k)}
            y={H - 8}
            textAnchor={k === 0 ? 'start' : k === TREND_TICKS.length - 1 ? 'end' : 'middle'}
            className="pk-trend__xlab"
          >
            {t}
          </text>
        ))}
      </svg>
    </div>
  )
}
