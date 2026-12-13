import { useState } from 'react'
import {
  ChevronDown,
  ChevronRight,
  Download,
  Plus,
  Search,
  ShieldCheck,
  Users
} from 'lucide-react'
import { useUi } from '../../ui/UiProvider'
import { PkModal } from './CustomPages'

/* ========================================================= 公共：左侧组织树 */
const ORG_TREE: { name: string; children?: { name: string; children?: string[] }[] }[] = [
  { name: '龙吴集装箱组' },
  { name: '龙吴pack组' },
  { name: '研发一组' },
  { name: '研发二组' },
  { name: '研发三组' },
  { name: '研发四组' },
  { name: '欣旺达电子股份有限公司' },
  { name: '欣旺达动力科技股份有限公司' },
  { name: '惠州市盈旺精密技术股份有限公司' },
  {
    name: '普瑞赛思检测',
    children: [{ name: '产品部' }, { name: '市场部' }, { name: '测试组织chp' }, { name: '安保组' }, { name: '测试综合室' }]
  }
]

const ADMIN_TREE: { name: string; children?: { name: string; children?: string[] }[] }[] = [
  {
    name: '人力资源中心',
    children: [{ name: '测试下级' }, { name: '测试数据小组' }]
  },
  { name: '信息中心' },
  {
    name: '行政部门',
    children: [
      { name: '行政-宿舍' },
      { name: '行政-工务' },
      { name: '行政-车队', children: ['测试B队', '测试A队', 'A园区车队', 'B园区车队'] },
      { name: '行政-环境' },
      { name: '行政-食堂' },
      { name: '行政-综合' }
    ]
  },
  { name: '安全部门' },
  { name: '质量部门' },
  { name: '财务部门' }
]

function OrgTree({
  tree,
  selected,
  onSelect,
  search,
  root
}: {
  tree: { name: string; children?: { name: string; children?: string[] }[] }[]
  selected: string
  onSelect: (v: string) => void
  search?: boolean
  root?: string
}) {
  const [open, setOpen] = useState<string[]>(root ? [root] : ['人力资源中心', '行政部门', '行政-车队'])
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
        {root && (
          <div className={`pk-orgnode${selected === root ? ' is-active' : ''}`} onClick={() => onSelect(root)}>
            {open.includes(root) ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
            <span>{root}</span>
          </div>
        )}
        {(!root || open.includes(root)) && (
          <div className={root ? 'pk-orgtree__children' : undefined}>
            {tree
              .filter((n) => !kw || n.name.includes(kw) || (n.children || []).some((c) => c.name.includes(kw)))
              .map((n) => (
                <div key={n.name}>
                  <div
                    className={`pk-orgnode${selected === n.name ? ' is-active' : ''}`}
                    onClick={() => {
                      onSelect(n.name)
                      if (n.children) {
                        setOpen((prev) => (prev.includes(n.name) ? prev.filter((x) => x !== n.name) : [...prev, n.name]))
                      }
                    }}
                  >
                    {n.children ? (
                      open.includes(n.name) ? <ChevronDown size={13} /> : <ChevronRight size={13} />
                    ) : (
                      <span className="pk-orgnode__gap" />
                    )}
                    <span>{n.name}</span>
                  </div>
                  {n.children && open.includes(n.name) && (
                    <div className="pk-orgtree__children pk-orgtree__children--deep">
                      {n.children.map((c) => (
                        <div key={c.name}>
                          <div
                            className={`pk-orgnode${selected === c.name ? ' is-active' : ''}`}
                            onClick={() => {
                              onSelect(c.name)
                              if (c.children) {
                                setOpen((prev) =>
                                  prev.includes(c.name) ? prev.filter((x) => x !== c.name) : [...prev, c.name]
                                )
                              }
                            }}
                          >
                            {c.children ? (
                              open.includes(c.name) ? <ChevronDown size={13} /> : <ChevronRight size={13} />
                            ) : (
                              <span className="pk-orgnode__gap" />
                            )}
                            <span>{c.name}</span>
                          </div>
                          {c.children && open.includes(c.name) && (
                            <div className="pk-orgtree__children pk-orgtree__children--deeper">
                              {c.children.map((g) => (
                                <div
                                  key={g}
                                  className={`pk-orgnode${selected === g ? ' is-active' : ''}`}
                                  onClick={() => onSelect(g)}
                                >
                                  <span className="pk-orgnode__gap" />
                                  <span>{g}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
          </div>
        )}
      </div>
    </aside>
  )
}

function StatusSwitch({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <button className={`pk-switch${on ? ' is-on' : ''}`} onClick={onChange}>
      <span>{on ? '启用' : '停用'}</span>
      <i />
    </button>
  )
}

/* ========================================================= 1. 园区人员查看 */
const PERSON_ROWS = [
  ['1', '赖显鑫', '2211230011', '男', 'L********', '130****0242', '总部智慧园区', '-', '后端开发组', '2026-12-13 08:12:31'],
  ['2', '赖晗群', '2211220001', '男', 'Z*******', '156****7021', '总部智慧园区', '欣旺达电子股份有限公司', '数字化仿真组', '2026-12-13 08:12:31'],
  ['3', '喻意洛', '2211210029', '女', 'Y******@SUNWODA.COM', '188****2061', '总部智慧园区', '-', '法务BP部', '2026-12-13 08:12:31'],
  ['4', '鲁梦圆', '2211040036', '女', 'Z********', '159****3004', '总部智慧园区', '-', '电池护照项目组', '2026-12-13 08:12:31'],
  ['5', '方展辉', '2211010052', '男', 'F********', '156****4389', '总部智慧园区', '-', '后端开发组', '2026-12-13 08:12:31'],
  ['6', '纪永鹏', '2210310055', '男', 'J********', '181****2551', '总部智慧园区', '-', '品牌公关组', '2026-12-13 08:12:31'],
  ['7', '杨悦', '2210280047', '男', 'Y******@SUNWODA.COM', '159****2432', '总部智慧园区', '-', '三组', '2026-12-13 08:12:31'],
  ['8', '刘望军', '2210240106', '男', 'L********', '186****3541', '总部智慧园区', '-', 'IT系统研发部', '2026-12-13 08:12:31'],
  ['9', '宫心蕾', '2210130023', '女', 'G********', '187****8903', '总部智慧园区', '-', '职能平台部', '2026-12-13 08:12:31'],
  ['10', '谢敏敏', '2209290026', '女', 'X********', '135****3090', '总部智慧园区', '-', '仓储组', '2026-12-13 08:12:31']
]

export function PersonViewPage() {
  const { notify } = useUi()
  const [selected, setSelected] = useState('欣旺达')
  const [kw, setKw] = useState<Record<string, string>>({})
  const [collapsed, setCollapsed] = useState(false)
  const [detail, setDetail] = useState<string[] | null>(null)

  const rows = PERSON_ROWS.filter((r) => {
    if (kw['姓名'] && !r[1].includes(kw['姓名'])) return false
    if (kw['员工工号'] && !r[2].includes(kw['员工工号'])) return false
    if (kw['状态'] && kw['状态'] === '停用') return false
    return true
  })

  return (
    <>
      <div className="pk-card pk-card--filter">
        <div className="pk-filters">
          <label className="pk-filter">
            <span>姓名：</span>
            <input placeholder="请输入" value={kw['姓名'] || ''} onChange={(e) => setKw({ ...kw, 姓名: e.target.value })} />
          </label>
          <label className="pk-filter">
            <span>员工工号：</span>
            <input placeholder="请输入" value={kw['员工工号'] || ''} onChange={(e) => setKw({ ...kw, 员工工号: e.target.value })} />
          </label>
          {!collapsed && (
            <label className="pk-filter">
              <span>状态：</span>
              <select value={kw['状态'] || ''} onChange={(e) => setKw({ ...kw, 状态: e.target.value })}>
                <option value="">请选择</option>
                <option>启用</option>
                <option>停用</option>
              </select>
            </label>
          )}
          <div className="pk-filters__btns">
            <button className="pk-btn" onClick={() => { setKw({}); notify('已重置') }}>重 置</button>
            <button className="pk-btn pk-btn--primary" onClick={() => notify('查询完成')}>查 询</button>
            <button className="pk-btn pk-btn--text" onClick={() => setCollapsed(!collapsed)}>
              {collapsed ? '展开' : '收起'} <ChevronDown size={13} className={collapsed ? '' : 'is-up'} />
            </button>
          </div>
        </div>
      </div>

      <div className="pk-card pk-split">
        <OrgTree tree={ORG_TREE} selected={selected} onSelect={setSelected} root="欣旺达" />
        <section className="pk-split__main">
          <div className="pk-sechead">
            <h4><i />人员列表</h4>
            <button className="pk-btn pk-btn--primary" onClick={() => notify('导出中...')}><Download size={13} /> 导出</button>
          </div>
          <div className="pk-tablewrap">
            <table className="pk-table pk-table--fit">
              <thead>
                <tr>
                  <th style={{ width: 40 }}>序号</th>
                  <th style={{ width: 62 }}>姓名</th>
                  <th style={{ width: 86 }}>员工工号</th>
                  <th style={{ width: 40 }}>性别</th>
                  <th style={{ width: 112 }}>邮箱</th>
                  <th style={{ width: 92 }}>电话</th>
                  <th style={{ width: 90 }}>所属园区</th>
                  <th style={{ width: 112 }}>企业名称</th>
                  <th style={{ width: 96 }}>所属部门</th>
                  <th style={{ width: 118 }}>数据同步时间</th>
                  <th style={{ width: 68 }}>状态</th>
                  <th style={{ width: 60 }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((v, ci) => ci === 9 ? <td key={ci}>{v}</td> : <td key={ci} title={v}>{v}</td>)}
                    <td><span className="pk-tag is-on">启用</span></td>
                    <td className="pk-ops"><a onClick={() => setDetail(r)}>查看</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pk-pager">
            <span>第 1-{rows.length} 条/总共 8990 条</span>
            <button disabled>‹</button>
            {[1, 2, 3, 4, 5].map((p) => <button key={p} className={p === 1 ? 'is-active' : ''}>{p}</button>)}
            <em>...</em>
            <button>899</button>
            <button>›</button>
            <select defaultValue="10 条/页"><option>10 条/页</option><option>20 条/页</option><option>50 条/页</option></select>
          </div>
        </section>
      </div>

      {detail && (
        <PkModal title="查看" onClose={() => setDetail(null)}>
          <div className="pk-detail">
            {['姓名', '员工工号', '性别', '邮箱', '电话', '所属园区', '企业名称', '所属部门', '数据同步时间'].map((k, i) => (
              <div key={k}><span>{k}</span><b>{detail[i + 1]}</b></div>
            ))}
          </div>
        </PkModal>
      )}
    </>
  )
}

/* ========================================================= 2. 园区管理结构配置 */
type GroupNode = { name: string; owner: string; duty: string; sort: string; on: boolean; children?: GroupNode[] }

const GROUP_TREE: GroupNode[] = [
  { name: '信息中心', owner: '-', duty: '-', sort: '0', on: true },
  {
    name: '人力资源中心', owner: '-', duty: '-', sort: '0', on: true,
    children: [{ name: '测试下级', owner: '李卓凡', duty: '-', sort: '0', on: true }]
  },
  { name: '测试大组', owner: '-', duty: '-', sort: '0', on: false },
  { name: '测试数据小组', owner: '-', duty: '-', sort: '0', on: true },
  {
    name: '行政部门', owner: '-', duty: '-', sort: '1', on: true,
    children: [
      { name: '行政-宿舍', owner: '-', duty: '-', sort: '0', on: true },
      { name: '行政-工务', owner: '-', duty: '-', sort: '0', on: true },
      { name: '行政-车队', owner: '-', duty: '-', sort: '0', on: true },
      { name: '行政-环境', owner: '-', duty: '-', sort: '0', on: true },
      { name: '行政-食堂', owner: '-', duty: '-', sort: '0', on: true },
      { name: '行政-综合', owner: '-', duty: '-', sort: '0', on: true }
    ]
  },
  { name: '安全部门', owner: '-', duty: '-', sort: '1', on: true },
  { name: '测试小组', owner: '-', duty: '组长', sort: '4', on: true }
]

type GroupForm = {
  mode: 'add' | 'child' | 'edit'
  parent: string
  name: string
  sort: string
  owner: string
  phone: string
  status: string
  duty: string
  desc: string
  path: string[]
}

const emptyGroup = (mode: GroupForm['mode'], parent: string, path: string[], n?: GroupNode): GroupForm => ({
  mode,
  parent,
  name: n ? n.name : '',
  sort: n ? n.sort : '0',
  owner: n && n.owner !== '-' ? n.owner : '',
  phone: '',
  status: n && !n.on ? '停用' : '启用',
  duty: n && n.duty !== '-' ? n.duty : '',
  desc: '',
  path
})

export function StructurePage() {
  const { notify } = useUi()
  const [tree, setTree] = useState<GroupNode[]>(() => JSON.parse(JSON.stringify(GROUP_TREE)))
  const [expanded, setExpanded] = useState<string[]>(['人力资源中心'])
  const [kw, setKw] = useState<Record<string, string>>({})
  const [form, setForm] = useState<GroupForm | null>(null)
  const [del, setDel] = useState<GroupNode | null>(null)
  const [exporting, setExporting] = useState(false)
  const [picker, setPicker] = useState(false)

  const modify = (list: GroupNode[], name: string, fn: (n: GroupNode) => GroupNode): GroupNode[] =>
    list.map((n) => (n.name === name ? fn(n) : { ...n, children: n.children ? modify(n.children, name, fn) : undefined }))

  const drop = (list: GroupNode[], name: string): GroupNode[] =>
    list.filter((n) => n.name !== name).map((n) => ({ ...n, children: n.children ? drop(n.children, name) : undefined }))

  const append = (list: GroupNode[], parent: string, node: GroupNode): GroupNode[] =>
    list.map((n) =>
      n.name === parent
        ? { ...n, children: [...(n.children || []), node] }
        : { ...n, children: n.children ? append(n.children, parent, node) : undefined }
    )

  const flat: { node: GroupNode; depth: number; index: number }[] = []
  const walk = (list: GroupNode[], depth: number) => {
    list.forEach((n, i) => {
      if (kw['管理小组名称'] && !n.name.includes(kw['管理小组名称']) && !(n.children || []).some((c) => c.name.includes(kw['管理小组名称']))) return
      if (kw['状态'] && (kw['状态'] === '启用') !== n.on) return
      flat.push({ node: n, depth, index: i + 1 })
      if (n.children && expanded.includes(n.name)) walk(n.children, depth + 1)
    })
  }
  walk(tree, 0)

  const submit = () => {
    if (!form) return
    if (!form.name.trim()) { notify('该项不能为空'); return }
    if (form.mode === 'edit') {
      setTree((prev) =>
        modify(prev, form.path[0], () => ({
          name: form.name,
          owner: form.owner || '-',
          duty: form.duty || '-',
          sort: form.sort || '0',
          on: form.status === '启用'
        }))
      )
    } else {
      const node: GroupNode = {
        name: form.name,
        owner: form.owner || '-',
        duty: form.duty || '-',
        sort: form.sort || '0',
        on: form.status === '启用'
      }
      setTree((prev) => (form.mode === 'child' ? append(prev, form.parent, node) : [...prev, node]))
    }
    setForm(null)
    notify('提交成功')
  }

  return (
    <>
      <div className="pk-card pk-card--filter">
        <div className="pk-filters">
          <label className="pk-filter">
            <span>管理小组名称：</span>
            <input placeholder="请输入" value={kw['管理小组名称'] || ''} onChange={(e) => setKw({ ...kw, 管理小组名称: e.target.value })} />
          </label>
          <label className="pk-filter">
            <span>状态：</span>
            <select value={kw['状态'] || ''} onChange={(e) => setKw({ ...kw, 状态: e.target.value })}>
              <option value="">请选择</option>
              <option>启用</option>
              <option>停用</option>
            </select>
          </label>
          <div className="pk-filters__btns">
            <button className="pk-btn" onClick={() => { setKw({}); notify('已重置') }}>重 置</button>
            <button className="pk-btn pk-btn--primary" onClick={() => notify('查询完成')}>查 询</button>
          </div>
        </div>
      </div>

      <div className="pk-card">
        <div className="pk-sechead">
          <h4><i />配置列表</h4>
          <div className="pk-sechead__btns">
            <button className="pk-btn pk-btn--primary" onClick={() => setForm(emptyGroup('add', '-', []))}>新 增</button>
            <button className="pk-btn" onClick={() => setExporting(true)}>导 出</button>
          </div>
        </div>
        <div className="pk-tablewrap">
          <table className="pk-table">
            <thead>
              <tr>
                <th style={{ width: 90 }}>序号</th>
                <th>管理小组名称</th>
                <th style={{ width: 110 }}>责任人</th>
                <th>管理组职责</th>
                <th style={{ width: 90 }}>排序号</th>
                <th style={{ width: 100 }}>状态</th>
                <th style={{ width: 260 }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {flat.map(({ node, depth, index }) => (
                <tr key={node.name + depth}>
                  <td>
                    <span className="pk-treecell" style={{ paddingLeft: depth * 18 }}>
                      {depth === 0 ? (
                        <>
                          <button
                            className="pk-treecell__btn"
                            onClick={() =>
                              setExpanded((prev) =>
                                prev.includes(node.name) ? prev.filter((x) => x !== node.name) : [...prev, node.name]
                              )
                            }
                          >
                            {(node.children || []).length > 0 ? (expanded.includes(node.name) ? '−' : '+') : ''}
                          </button>
                          {index}
                        </>
                      ) : '-'}
                    </span>
                  </td>
                  <td>{node.name}</td>
                  <td>{node.owner}</td>
                  <td>{node.duty}</td>
                  <td>{node.sort}</td>
                  <td>
                    <StatusSwitch
                      on={node.on}
                      onChange={() => {
                        setTree((prev) => modify(prev, node.name, (n) => ({ ...n, on: !n.on })))
                        notify('操作成功')
                      }}
                    />
                  </td>
                  <td className="pk-ops">
                    <a onClick={() => setForm(emptyGroup('edit', '-', [node.name], node))}>编辑</a>
                    <a onClick={() => setDel(node)}>删除</a>
                    <a onClick={() => notify('查看')}>查看</a>
                    <a onClick={() => setForm(emptyGroup('child', node.name, [node.name]))}>新增下级</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {form && (
        <PkModal
          title={`${form.mode === 'edit' ? '编辑' : '新增'}管理组`}
          width={720}
          onClose={() => setForm(null)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setForm(null)}>取 消</button>
              <button className="pk-btn pk-btn--primary" onClick={submit}>保 存</button>
            </>
          }
        >
          <div className="pk-form pk-form--grid">
            <label className="pk-field"><span>管理组名称</span>
              <input value={form.name} placeholder="请输入" onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label className="pk-field"><span>上级管理组</span>
              <select value={form.parent === '-' ? '' : form.parent} onChange={(e) => setForm({ ...form, parent: e.target.value })}>
                <option value="">请选择</option>
                {tree.map((n) => <option key={n.name}>{n.name}</option>)}
              </select>
            </label>
            <label className="pk-field"><span>排序号</span>
              <input value={form.sort} placeholder="请输入" onChange={(e) => setForm({ ...form, sort: e.target.value })} />
            </label>
            <label className="pk-field"><span>责任人</span>
              <div className="pk-pickinput" onClick={() => setPicker(true)}>
                <input readOnly value={form.owner} placeholder="请选择责任人" />
                <em>选择责任人</em>
              </div>
            </label>
            <label className="pk-field"><span>办公电话</span>
              <input value={form.phone} placeholder="请输入" onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </label>
            <div className="pk-field"><span>状态</span>
              <div className="pk-radio">
                {['启用', '停用'].map((o) => (
                  <label key={o}>
                    <input type="radio" name="grpstatus" checked={form.status === o} onChange={() => setForm({ ...form, status: o })} />{o}
                  </label>
                ))}
              </div>
            </div>
            <label className="pk-field pk-field--wide"><span>职责</span>
              <textarea rows={3} value={form.duty} placeholder="请输入" onChange={(e) => setForm({ ...form, duty: e.target.value })} />
            </label>
            <label className="pk-field pk-field--wide"><span>描述</span>
              <textarea rows={3} value={form.desc} placeholder="请输入" onChange={(e) => setForm({ ...form, desc: e.target.value })} />
            </label>
          </div>
        </PkModal>
      )}

      {picker && (
        <PkModal
          title="选择责任人"
          width={640}
          onClose={() => setPicker(false)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setPicker(false)}>取 消</button>
              <button className="pk-btn pk-btn--primary" onClick={() => setPicker(false)}>确 认</button>
            </>
          }
        >
          <table className="pk-table">
            <thead><tr><th style={{ width: 60 }}>选择</th><th>工号</th><th>姓名</th><th>部门</th></tr></thead>
            <tbody>
              {[['G250220202', '蒙文宝', '信息中心'], ['G261126206', '吴鑫键', '信息中心'], ['G250306118', '耿华', '安全部门'], ['G261126210', '李卓凡', '人力资源中心']].map((p) => (
                <tr key={p[1]}>
                  <td><input type="radio" name="owner" onChange={() => setForm((f) => (f ? { ...f, owner: p[1] } : f))} /></td>
                  <td>{p[0]}</td><td>{p[1]}</td><td>{p[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </PkModal>
      )}

      {del && (
        <PkModal
          title="删除确认"
          width={420}
          onClose={() => setDel(null)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setDel(null)}>取 消</button>
              <button className="pk-btn pk-btn--primary" onClick={() => {
                setTree((prev) => drop(prev, del.name))
                setDel(null)
                notify('操作成功')
              }}>确 定</button>
            </>
          }
        >
          <p className="pk-confirm">确定删除选中记录</p>
        </PkModal>
      )}

      {exporting && (
        <PkModal
          title="用户导出确认"
          width={420}
          onClose={() => setExporting(false)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setExporting(false)}>取 消</button>
              <button className="pk-btn pk-btn--primary" onClick={() => { setExporting(false); notify('导出中...') }}>确 定</button>
            </>
          }
        >
          <p className="pk-confirm">是否导出用户数据</p>
        </PkModal>
      )}
    </>
  )
}

/* ========================================================= 3. 管理人员配置 */
const ADMIN_ROWS = [
  ['1', 'G2611262', '吴鑫键', '超级管理员', 'IOTweb端', '信息中心', '2026-11-27 15:04:02', '2026-11-27 15:04:02'],
  ['2', 'G2611262', '郑国彬', '超级管理员', 'IOTweb端', '信息中心', '2026-11-27 15:02:11', '2026-11-27 15:02:11'],
  ['3', 'G2611262', '赵磊城', '超级管理员', 'IOTweb端', '信息中心', '2026-11-26 18:11:22', '2026-11-26 18:11:22'],
  ['4', 'G2611262', '杨林川', '超级管理员', 'IOTweb端', '信息中心', '2026-11-26 17:48:05', '2026-11-26 17:48:05'],
  ['5', 'G2611262', '杨丽娟', '超级管理员', 'IOTweb端', '信息中心', '2026-11-26 16:31:44', '2026-11-26 16:31:44'],
  ['6', 'G2611262', '魏杰', '超级管理员', 'IOTweb端', '信息中心', '2026-11-26 15:22:19', '2026-11-26 15:22:19'],
  ['7', 'G2611262', '罗洪文', '超级管理员', 'IOTweb端', '信息中心', '2026-11-26 14:05:38', '2026-11-26 14:05:38'],
  ['8', 'G2611262', '何青青', '超级管理员', 'IOTweb端', '信息中心', '2026-11-26 11:33:52', '2026-11-26 11:33:52'],
  ['9', 'G2611262', '陈泓桥', '超级管理员', 'IOTweb端', '信息中心', '2026-11-26 10:12:07', '2026-11-26 10:12:07']
]

export function AdminConfigPage() {
  const { notify } = useUi()
  const [selected, setSelected] = useState('信息中心')
  const [kw, setKw] = useState<Record<string, string>>({})
  const [collapsed, setCollapsed] = useState(false)
  const [rows, setRows] = useState(() => ADMIN_ROWS.map((r) => r.slice()))
  const [form, setForm] = useState<Record<string, string> | null>(null)
  const [picker, setPicker] = useState(false)
  const [rolePicker, setRolePicker] = useState(false)
  const [del, setDel] = useState<string[] | null>(null)
  const [off, setOff] = useState<string[]>([])
  const [exporting, setExporting] = useState(false)
  const [detail, setDetail] = useState<string[] | null>(null)

  const filtered = rows.filter((r) => {
    if (kw['登录账号'] && !r[1].includes(kw['登录账号'])) return false
    if (kw['用户名称'] && !r[2].includes(kw['用户名称'])) return false
    if (kw['所属角色'] && !r[3].includes(kw['所属角色'])) return false
    return true
  })

  const txt = (label: string) => (
    <label className="pk-filter pk-filter--fill">
      <span>{label}：</span>
      <input placeholder="请输入" value={kw[label] || ''} onChange={(e) => setKw({ ...kw, [label]: e.target.value })} />
    </label>
  )
  const sel = (label: string, options: string[]) => (
    <label className="pk-filter pk-filter--fill">
      <span>{label}：</span>
      <select value={kw[label] || ''} onChange={(e) => setKw({ ...kw, [label]: e.target.value })}>
        <option value="">{label === '状态' ? '请选择' : '请选择'}</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  )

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
          <nav className="pk-crumb pk-crumb--inline"><em>管理人员配置</em><span>/</span><em>新增</em></nav>
          <div>
            <button className="pk-btn pk-btn--primary" onClick={() => { setForm(null); notify('提交成功') }}>保 存</button>
            <button className="pk-btn" onClick={() => setForm(null)}>取 消</button>
          </div>
        </div>
        <section className="pk-card pk-section">
          <h4><i />基础信息</h4>
          <div className="pk-form pk-form--grid">
            <label className="pk-field"><span>人员姓名</span>
              <div className="pk-pickinput" onClick={() => setPicker(true)}>
                <input readOnly value={form['人员姓名'] || ''} placeholder="请检索人员" />
                <em>人员检索</em>
              </div>
            </label>
            {field('员工编号')}
            {field('企业名称')}
            {field('部门名称')}
            {field('职务')}
            {field('电话号码')}
            <div className="pk-field"><span>头像</span>
              <div className="pk-upload pk-upload--sm" onClick={() => notify('上传成功')}><Plus size={16} /><em>点击上传</em></div>
            </div>
          </div>
        </section>
        <section className="pk-card pk-section">
          <h4><i />管理组信息</h4>
          <div className="pk-form pk-form--grid">
            <label className="pk-field"><span>所属管理分组</span>
              <select value={form['所属管理分组'] || ''} onChange={(e) => set('所属管理分组', e.target.value)}>
                <option value="">请选择</option>
                {['信息中心', '人力资源中心', '行政部门', '安全部门', '质量部门'].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            {field('管理组内职务')}
          </div>
        </section>
        <section className="pk-card pk-section">
          <h4><i />系统角色和信息</h4>
          <div className="pk-form pk-form--grid">
            <label className="pk-field"><span>所属角色</span>
              <div className="pk-pickinput" onClick={() => setRolePicker(true)}>
                <input readOnly value={form['所属角色'] || ''} placeholder="请选择" />
                <em>选择</em>
              </div>
            </label>
            <div className="pk-field"><span>状态</span>
              <div className="pk-radio">
                {['启用', '停用'].map((o) => (
                  <label key={o}><input type="radio" name="adminstatus" checked={(form['状态'] || '启用') === o} onChange={() => set('状态', o)} />{o}</label>
                ))}
              </div>
            </div>
            <label className="pk-field pk-field--wide"><span>描述</span>
              <textarea rows={3} value={form['描述'] || ''} onChange={(e) => set('描述', e.target.value)} />
            </label>
          </div>
        </section>

        {picker && (
          <PkModal
            title="选择人员"
            width={820}
            onClose={() => setPicker(false)}
            footer={
              <>
                <button className="pk-btn" onClick={() => setPicker(false)}>取 消</button>
                <button className="pk-btn pk-btn--primary" onClick={() => setPicker(false)}>确 定</button>
              </>
            }
          >
            <div className="pk-filters" style={{ marginBottom: 12 }}>
              <label className="pk-filter"><span>姓名：</span><input placeholder="请输入" /></label>
              <label className="pk-filter"><span>员工工号：</span><input placeholder="请输入" /></label>
              <div className="pk-filters__btns">
                <button className="pk-btn" onClick={() => notify('已重置')}>重 置</button>
                <button className="pk-btn pk-btn--primary" onClick={() => notify('查询完成')}>查 询</button>
              </div>
            </div>
            <table className="pk-table">
              <thead><tr><th style={{ width: 60 }}>选择</th><th>姓名</th><th>员工工号</th><th>性别</th><th>电话</th><th>所属园区</th><th>公司名称</th><th>所属组织</th></tr></thead>
              <tbody>
                {PERSON_ROWS.slice(0, 6).map((p) => (
                  <tr key={p[2]}>
                    <td><input type="radio" name="person" onChange={() => setForm((f) => (f ? { ...f, 人员姓名: p[1], 员工编号: p[2], 部门名称: p[8] } : f))} /></td>
                    <td>{p[1]}</td><td>{p[2]}</td><td>{p[3]}</td><td>{p[5]}</td><td>{p[6]}</td><td>{p[7]}</td><td>{p[8]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </PkModal>
        )}

        {rolePicker && (
          <PkModal
            title="选择角色"
            width={720}
            onClose={() => setRolePicker(false)}
            footer={
              <>
                <button className="pk-btn" onClick={() => setRolePicker(false)}>取 消</button>
                <button className="pk-btn pk-btn--primary" onClick={() => setRolePicker(false)}>确 认</button>
              </>
            }
          >
            <table className="pk-table">
              <thead><tr><th style={{ width: 60 }}>选择</th><th>角色编号</th><th>角色名称</th><th>所属园区</th></tr></thead>
              <tbody>
                {[['999', '超级管理员'], ['1002', '用户'], ['1004', '工人'], ['1008', '测试角色shu']].map((r) => (
                  <tr key={r[0]}>
                    <td><input type="radio" name="role" onChange={() => setForm((f) => (f ? { ...f, 所属角色: r[1] } : f))} /></td>
                    <td>{r[0]}</td><td>{r[1]}</td><td>石龙仔园区</td>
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
        <div className="pk-infofilters pk-infofilters--admin">
          {txt('登录账号')}
          {txt('用户名称')}
          {txt('所属角色')}
          {!collapsed && txt('角色所属应用端')}
          {!collapsed && txt('所属管理组')}
          {!collapsed && sel('状态', ['启用', '停用'])}
          {!collapsed && txt('添加时间')}
          {!collapsed && txt('操作时间')}
          <div className="pk-filters__btns">
            <button className="pk-btn" onClick={() => { setKw({}); notify('已重置') }}>重 置</button>
            <button className="pk-btn pk-btn--primary" onClick={() => notify('查询完成')}>查 询</button>
            <button className="pk-btn pk-btn--text" onClick={() => setCollapsed(!collapsed)}>
              {collapsed ? '展开' : '收起'} <ChevronDown size={13} className={collapsed ? '' : 'is-up'} />
            </button>
          </div>
        </div>
      </div>

      <div className="pk-card pk-split">
        <OrgTree tree={ADMIN_TREE} selected={selected} onSelect={setSelected} />
        <section className="pk-split__main">
          <div className="pk-sechead">
            <h4><i />人员列表</h4>
            <div className="pk-sechead__btns">
              <button className="pk-btn pk-btn--primary" onClick={() => setForm({})}>新 增</button>
              <button className="pk-btn" onClick={() => setExporting(true)}>导 出</button>
            </div>
          </div>
          <div className="pk-tablewrap">
            <table className="pk-table pk-table--fit">
              <thead>
                <tr>
                  <th style={{ width: 42 }} />
                  <th style={{ width: 44 }}>序号</th>
                  <th style={{ width: 100 }}>登录账号</th>
                  <th style={{ width: 76 }}>用户名称</th>
                  <th style={{ width: 100 }}>所属角色</th>
                  <th style={{ width: 104 }}>角色所属应用端</th>
                  <th style={{ width: 90 }}>所属管理组</th>
                  <th style={{ width: 64 }}>状态</th>
                  <th style={{ width: 118 }}>添加时间</th>
                  <th style={{ width: 118 }}>操作时间</th>
                  <th style={{ width: 110 }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r, i) => (
                  <tr key={i}>
                    <td><input type="radio" name="adminrow" /></td>
                    <td>{r[0]}</td>
                    <td>{r[1]}</td>
                    <td>{r[2]}</td>
                    <td>{r[3]}</td>
                    <td>{r[4]}</td>
                    <td>{r[5]}</td>
                    <td>
                      <StatusSwitch
                        on={!off.includes(r[2])}
                        onChange={() => {
                          setOff((prev) => (prev.includes(r[2]) ? prev.filter((x) => x !== r[2]) : [...prev, r[2]]))
                          notify('操作成功')
                        }}
                      />
                    </td>
                    <td>{r[6]}</td>
                    <td>{r[7]}</td>
                    <td className="pk-ops">
                      <a onClick={() => setForm({ 人员姓名: r[2], 员工编号: r[1], 所属管理组: r[5] })}>编辑</a>
                      <a onClick={() => setDel(r)}>删除</a>
                      <a onClick={() => setDetail(r)}>查看</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {del && (
        <PkModal
          title="删除确认"
          width={420}
          onClose={() => setDel(null)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setDel(null)}>取 消</button>
              <button className="pk-btn pk-btn--primary" onClick={() => {
                setRows(rows.filter((x) => x !== del))
                setDel(null)
                notify('操作成功')
              }}>确 定</button>
            </>
          }
        >
          <p className="pk-confirm">确定删除选中记录</p>
        </PkModal>
      )}

      {exporting && (
        <PkModal
          title="用户导出确认"
          width={420}
          onClose={() => setExporting(false)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setExporting(false)}>取 消</button>
              <button className="pk-btn pk-btn--primary" onClick={() => { setExporting(false); notify('导出中...') }}>确 定</button>
            </>
          }
        >
          <p className="pk-confirm">是否导出用户数据</p>
        </PkModal>
      )}

      {detail && (
        <PkModal title="查看" onClose={() => setDetail(null)}>
          <div className="pk-detail">
            {['登录账号', '用户名称', '所属角色', '角色所属应用端', '所属管理组', '添加时间', '操作时间'].map((k, i) => (
              <div key={k}><span>{k}</span><b>{detail[i + 1]}</b></div>
            ))}
          </div>
        </PkModal>
      )}
    </>
  )
}

/* ========================================================= 4. 角色管理 */
type RoleRow = { code: string; name: string; park: string; desc: string; on: boolean }

const ROLE_DATA: Record<string, RoleRow[]> = {
  '业务平台|web端': [
    { code: '999', name: '超级管理员', park: '石龙仔园区', desc: 'administrator', on: true },
    { code: '1002', name: '用户', park: '石龙仔园区', desc: '-', on: true },
    { code: '1004', name: '工人', park: '石龙仔园区', desc: '-', on: true },
    { code: '1008', name: '测试角色shu', park: '石龙仔园区', desc: '测试角色shu', on: true }
  ],
  '业务平台|移动端': [
    { code: '1002', name: '移动端admin', park: '石龙仔园区', desc: '-', on: true },
    { code: '1761', name: '宿舍巡检员', park: '石龙仔园区', desc: '-', on: true },
    { code: '4366', name: '安全部门工单处理人', park: '石龙仔园区', desc: '-', on: true },
    { code: '6857', name: '环境工单处理人', park: '石龙仔园区', desc: '-', on: true }
  ],
  'IOC平台|b端管理模式': [
    { code: '1005', name: 'b端admin', park: '石龙仔园区', desc: '-', on: true },
    { code: '1014', name: 'IOC能耗角色', park: '石龙仔园区', desc: '-', on: true },
    { code: '8356', name: '安全部门角色', park: '石龙仔园区', desc: '-', on: true },
    { code: '6228', name: '信息中心角色', park: '石龙仔园区', desc: '-', on: true }
  ],
  'IOC平台|c端参观模式': [
    { code: '1006', name: 'c端admin', park: '石龙仔园区', desc: '-', on: true },
    { code: '9418', name: '安全部门角色B', park: '石龙仔园区', desc: '-', on: true },
    { code: '5616', name: '信息中心角色C', park: '石龙仔园区', desc: '-', on: true },
    { code: '4417', name: 'IOC能耗角色C', park: '石龙仔园区', desc: '-', on: true }
  ],
  'IOT平台|': [
    { code: '1000', name: '用户', park: '石龙仔园区', desc: '-', on: true },
    { code: '1001', name: '经理', park: '石龙仔园区', desc: '-', on: false },
    { code: '9999', name: 'iot-超级管理员', park: '石龙仔园区', desc: 'administrator', on: true },
    { code: '1003', name: '访客角色', park: '石龙仔园区', desc: 'vbymu', on: false }
  ],
  '数据资产中心|': [
    { code: '4379', name: '11111', park: '石龙仔园区', desc: '-', on: true }
  ]
}

const ROLE_TABS = ['业务平台', 'IOC平台', 'IOT平台', '数据资产中心']
const ROLE_SIDES: Record<string, string[]> = {
  业务平台: ['web端', '移动端'],
  IOC平台: ['b端管理模式', 'c端参观模式'],
  IOT平台: [],
  数据资产中心: []
}

const MENU_TREE = [
  { name: '智慧运营', children: ['硬件管理', '领导驾驶舱', '智能工单', '智能巡检'] },
  { name: '智慧办公' },
  { name: '智慧服务' },
  { name: '数智安全' },
  { name: '绿色低碳' },
  { name: '智慧通行' },
  { name: '人脸识别' }
]

const API_ROWS = [
  ['查看权限', 'auth:view', '/role/view', '接口权限'],
  ['新增权限', 'auth:add', '/role/add', '接口权限'],
  ['编辑权限', 'auth:edit', '/role/edit', '接口权限'],
  ['删除权限', 'auth:delete', '/role/delete', '接口权限']
]

export function RolePage() {
  const { notify } = useUi()
  const [tab, setTab] = useState(ROLE_TABS[0])
  const [side, setSide] = useState(ROLE_SIDES[ROLE_TABS[0]][0])
  const [kw, setKw] = useState<Record<string, string>>({})
  const [collapsed, setCollapsed] = useState(false)
  const [data, setData] = useState<Record<string, RoleRow[]>>(() => JSON.parse(JSON.stringify(ROLE_DATA)))
  const [checked, setChecked] = useState<string[]>([])
  const [screen, setScreen] = useState<null | { mode: 'add' | 'edit' | 'view'; row?: RoleRow }>(null)
  const [permOpen, setPermOpen] = useState(false)
  const [permTab, setPermTab] = useState('菜单权限')
  const [permChecked, setPermChecked] = useState<string[]>(['智慧运营', '硬件管理'])
  const [authOpen, setAuthOpen] = useState(false)
  const [authDepts, setAuthDepts] = useState<string[]>(['信息中心'])
  const [authScope, setAuthScope] = useState('本部门')
  const [del, setDel] = useState<RoleRow[] | null>(null)
  const [form, setForm] = useState<Record<string, string>>({})

  const key = `${tab}|${side}`
  const list = data[key] || []
  const rows = list.filter((r) => {
    if (kw['角色编号'] && !r.code.includes(kw['角色编号'])) return false
    if (kw['角色名称'] && !r.name.includes(kw['角色名称'])) return false
    if (kw['状态'] && (kw['状态'] === '启用') !== r.on) return false
    return true
  })

  const selectedRow = () => {
    if (checked.length === 0) { notify('请先选择一条数据'); return null }
    if (checked.length > 1) { notify('只能选择一条数据'); return null }
    return rows.find((r) => r.code === checked[0]) || null
  }

  if (screen) {
    const set = (k: string, v: string) => setForm({ ...form, [k]: v })
    const view = screen.mode === 'view'
    return (
      <div className="pk-subpage">
        <div className="pk-subpage__head">
          <nav className="pk-crumb pk-crumb--inline">
            <em>角色管理</em><span>/</span><em>{screen.mode === 'add' ? '新增' : screen.mode === 'edit' ? '修改' : '查看'}</em>
          </nav>
          <div>
            {!view && <button className="pk-btn pk-btn--primary" onClick={() => {
              if (!form['角色名称']) { notify('该项不能为空'); return }
              const row = screen.row
              setData((prev) => {
                const cur = prev[key] || []
                return {
                  ...prev,
                  [key]: row
                    ? cur.map((r) => r.code === row.code ? { ...r, name: form['角色名称'], desc: form['角色备注'] || '-' } : r)
                    : [...cur, { code: String(Date.now()).slice(-4), name: form['角色名称'], park: '石龙仔园区', desc: form['角色备注'] || '-', on: form['状态'] !== '停用' }]
                }
              })
              setScreen(null)
              notify(screen.mode === 'edit' ? '修改成功' : '提交成功')
            }}>提 交</button>}
            <button className="pk-btn" onClick={() => setScreen(null)}>返 回</button>
          </div>
        </div>
        <section className="pk-card pk-section">
          <h4><i />基本信息</h4>
          <div className="pk-form pk-form--grid">
            <label className="pk-field"><span>角色名称</span>
              {view ? <input readOnly value={screen.row?.name || ''} /> : (
                <input value={form['角色名称'] || ''} placeholder="请输入角色名称" onChange={(e) => set('角色名称', e.target.value)} />
              )}
            </label>
            {view && <label className="pk-field"><span>角色别名</span><input readOnly value={screen.row?.name || ''} /></label>}
            {view && <label className="pk-field"><span>上级角色</span><input readOnly value="-" /></label>}
            {view && <label className="pk-field"><span>角色排序</span><input readOnly value="0" /></label>}
            <div className="pk-field"><span>状态</span>
              <div className="pk-radio">
                {['启用', '停用'].map((o) => (
                  <label key={o}>
                    <input
                      type="radio"
                      name="rolestatus"
                      checked={view ? screen.row?.on : (form['状态'] || '启用') === o}
                      disabled={view}
                      onChange={() => set('状态', o)}
                    />
                    {o}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="pk-card pk-section">
          <h4><i />{view ? '其他信息' : '其他信息'}</h4>
          <div className="pk-form">
            <label className="pk-field"><span>角色备注</span>
              <textarea
                rows={3}
                readOnly={view}
                value={view ? (screen.row?.desc === '-' ? '' : screen.row?.desc || '') : form['角色备注'] || ''}
                placeholder="请输入角色备注"
                onChange={(e) => set('角色备注', e.target.value)}
              />
            </label>
          </div>
        </section>
      </div>
    )
  }

  return (
    <>
      <div className="pk-card pk-card--tabs">
        <div className="pk-tabs">
          {ROLE_TABS.map((t) => (
            <button key={t} className={tab === t ? 'is-active' : ''} onClick={() => { setTab(t); setSide(ROLE_SIDES[t][0] || ''); setChecked([]); setKw({}) }}>{t}</button>
          ))}
        </div>
        {ROLE_SIDES[tab].length > 0 && (
          <div className="pk-subtabs">
            <span>应用端：</span>
            {ROLE_SIDES[tab].map((s) => (
              <button key={s} className={side === s ? 'is-active' : ''} onClick={() => { setSide(s); setChecked([]) }}>{s}</button>
            ))}
          </div>
        )}
      </div>

      <div className="pk-card pk-card--filter">
        <div className="pk-filters">
          <label className="pk-filter">
            <span>角色编号：</span>
            <input placeholder="请输入" value={kw['角色编号'] || ''} onChange={(e) => setKw({ ...kw, 角色编号: e.target.value })} />
          </label>
          <label className="pk-filter">
            <span>角色名称：</span>
            <input placeholder="请输入" value={kw['角色名称'] || ''} onChange={(e) => setKw({ ...kw, 角色名称: e.target.value })} />
          </label>
          {!collapsed && (
            <label className="pk-filter">
              <span>状态：</span>
              <select value={kw['状态'] || ''} onChange={(e) => setKw({ ...kw, 状态: e.target.value })}>
                <option value="">请选择</option>
                <option>启用</option>
                <option>禁用</option>
              </select>
            </label>
          )}
          <div className="pk-filters__btns">
            <button className="pk-btn" onClick={() => { setKw({}); notify('已重置') }}>重 置</button>
            <button className="pk-btn pk-btn--primary" onClick={() => notify('查询完成')}>查 询</button>
            <button className="pk-btn pk-btn--text" onClick={() => setCollapsed(!collapsed)}>
              {collapsed ? '展开' : '收起'} <ChevronDown size={13} className={collapsed ? '' : 'is-up'} />
            </button>
          </div>
        </div>
      </div>

      <div className="pk-card">
        <div className="pk-rolebar">
          <button className="pk-btn pk-btn--primary" onClick={() => { setForm({}); setScreen({ mode: 'add' }) }}>新 增</button>
          <button className="pk-btn pk-btn--dangerline" onClick={() => {
            if (checked.length === 0) { notify('请先选择要删除的记录'); return }
            setDel(rows.filter((r) => checked.includes(r.code)))
          }}>删 除</button>
          <button className="pk-btn" onClick={() => { const r = selectedRow(); if (r) setPermOpen(true) }}><ShieldCheck size={13} /> 权限设置</button>
          <button className="pk-btn" onClick={() => { const r = selectedRow(); if (r) setAuthOpen(true) }}><Users size={13} /> 数据授权</button>
        </div>
        <div className="pk-tablewrap">
          <table className="pk-table">
            <thead>
              <tr>
                <th style={{ width: 44 }}>
                  <input
                    type="checkbox"
                    checked={checked.length === rows.length && rows.length > 0}
                    onChange={(e) => setChecked(e.target.checked ? rows.map((r) => r.code) : [])}
                  />
                </th>
                <th style={{ width: 120 }}>角色编号</th>
                <th>角色名称</th>
                <th>所属园区</th>
                <th>描述</th>
                <th style={{ width: 100 }}>状态</th>
                <th style={{ width: 140 }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr><td colSpan={7}><div className="pk-empty">暂无数据</div></td></tr>
              ) : rows.map((r) => (
                <tr key={r.code}>
                  <td>
                    <input
                      type="checkbox"
                      checked={checked.includes(r.code)}
                      onChange={(e) => setChecked(e.target.checked ? [...checked, r.code] : checked.filter((x) => x !== r.code))}
                    />
                  </td>
                  <td>{r.code}</td>
                  <td>{r.name}</td>
                  <td>{r.park}</td>
                  <td>{r.desc}</td>
                  <td>
                    <StatusSwitch
                      on={r.on}
                      onChange={() => {
                        setData((prev) => ({ ...prev, [key]: (prev[key] || []).map((x) => x.code === r.code ? { ...x, on: !x.on } : x) }))
                        notify('操作成功')
                      }}
                    />
                  </td>
                  <td className="pk-ops pk-ops--stack">
                    <span>
                      <a onClick={() => { setForm({ 角色名称: r.name, 角色备注: r.desc === '-' ? '' : r.desc, 状态: r.on ? '启用' : '停用' }); setScreen({ mode: 'edit', row: r }) }}>修改</a>
                      <a onClick={() => setDel([r])}>删除</a>
                    </span>
                    <span><a onClick={() => setScreen({ mode: 'view', row: r })}>查看</a></span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {del && (
        <PkModal
          title="删除确认"
          width={420}
          onClose={() => setDel(null)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setDel(null)}>取 消</button>
              <button className="pk-btn pk-btn--primary" onClick={() => {
                const codes = del.map((d) => d.code)
                setData((prev) => ({ ...prev, [key]: (prev[key] || []).filter((r) => !codes.includes(r.code)) }))
                setChecked([])
                setDel(null)
                notify('操作成功')
              }}>确 定</button>
            </>
          }
        >
          <p className="pk-confirm">确定删除选中记录</p>
        </PkModal>
      )}

      {permOpen && (
        <PkModal
          title="权限配置"
          width={820}
          onClose={() => setPermOpen(false)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setPermOpen(false)}>取 消</button>
              <button className="pk-btn pk-btn--primary" onClick={() => { setPermOpen(false); notify('操作成功') }}>确 认</button>
            </>
          }
        >
          <div className="pk-tabs pk-tabs--inner">
            {['菜单权限', '接口权限'].map((t) => (
              <button key={t} className={permTab === t ? 'is-active' : ''} onClick={() => setPermTab(t)}>{t}</button>
            ))}
          </div>
          {permTab === '菜单权限' ? (
            <div className="pk-permtree">
              {MENU_TREE.map((m) => (
                <div key={m.name} className="pk-permtree__group">
                  <label className="pk-permtree__row">
                    <input
                      type="checkbox"
                      checked={permChecked.includes(m.name)}
                      onChange={(e) => setPermChecked(e.target.checked ? [...permChecked, m.name] : permChecked.filter((x) => x !== m.name))}
                    />
                    {m.name}
                  </label>
                  {m.children && (
                    <div className="pk-permtree__children">
                      {m.children.map((c) => (
                        <label key={c} className="pk-permtree__row">
                          <input
                            type="checkbox"
                            checked={permChecked.includes(c)}
                            onChange={(e) => setPermChecked(e.target.checked ? [...permChecked, c] : permChecked.filter((x) => x !== c))}
                          />
                          {c}
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <table className="pk-table">
              <thead><tr><th style={{ width: 60 }}>选择</th><th>权限名称</th><th>权限编号</th><th>权限路径</th><th>规则类型</th></tr></thead>
              <tbody>
                {API_ROWS.map((r) => (
                  <tr key={r[1]}>
                    <td><input type="checkbox" checked={permChecked.includes(r[1])} onChange={(e) => setPermChecked(e.target.checked ? [...permChecked, r[1]] : permChecked.filter((x) => x !== r[1]))} /></td>
                    {r.map((v, ci) => <td key={ci}>{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </PkModal>
      )}

      {authOpen && (
        <PkModal
          title="数据授权"
          width={820}
          onClose={() => setAuthOpen(false)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setAuthOpen(false)}>取 消</button>
              <button className="pk-btn pk-btn--primary" onClick={() => {
                if (authDepts.length === 0) { notify('最少选择一个部门'); return }
                setAuthOpen(false)
                notify('操作成功')
              }}>确 认</button>
            </>
          }
        >
          <div className="pk-authscope">
            <div className="pk-authscope__tree">
              <div className="pk-authscope__title">组织架构</div>
              {['信息中心', '人力资源中心', '行政部门', '安全部门', '质量部门', '财务部门'].map((d) => (
                <label key={d} className="pk-permtree__row">
                  <input
                    type="checkbox"
                    checked={authDepts.includes(d)}
                    onChange={(e) => setAuthDepts(e.target.checked ? [...authDepts, d] : authDepts.filter((x) => x !== d))}
                  />
                  {d}
                </label>
              ))}
            </div>
            <div className="pk-authscope__main">
              <div className="pk-radio pk-radio--block">
                {['本部门', '本部门及以下', '多部门'].map((o) => (
                  <label key={o}>
                    <input type="radio" name="scope" checked={authScope === o} onChange={() => setAuthScope(o)} />{o}
                  </label>
                ))}
              </div>
              <div className="pk-selectedbox">
                <span>已选择的组织：</span>
                <div>{authDepts.map((d) => <em key={d}>{d}</em>)}</div>
              </div>
            </div>
          </div>
        </PkModal>
      )}
    </>
  )
}
