import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  ChevronDown,
  ChevronRight,
  Plus,
  Download,
  X,
  Wifi,
  Home,
  User,
  LayoutGrid,
  Calendar,
  ShieldCheck,
  Image as ImageIcon
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useUi } from '../../ui/UiProvider'

/* ========================================================= 通用弹窗 */
export function PkModal({
  title,
  width,
  onClose,
  children,
  footer
}: {
  title: string
  width?: number
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <div className="pk-mask" onClick={onClose}>
      <div className="pk-modal" style={width ? { width } : undefined} onClick={(e) => e.stopPropagation()}>
        <header className="pk-modal__head">
          <h3>{title}</h3>
          <button onClick={onClose}><X size={17} /></button>
        </header>
        <div className="pk-modal__body">{children}</div>
        <footer className="pk-modal__foot">
          {footer || <button className="pk-btn pk-btn--primary" onClick={onClose}>关 闭</button>}
        </footer>
      </div>
    </div>
  )
}

const now = () => {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

/* ========================================================= 1. 多园区人员管理 */
const ORG_TREE: { name: string; children?: string[] }[] = [
  { name: '龙吴集装箱组' },
  { name: '龙吴pack组' },
  { name: '研发一组' },
  { name: '研发二组' },
  { name: '研发三组' },
  { name: '研发四组' },
  { name: '欣旺达电子股份有限公司' },
  { name: '欣旺达动力科技股份有限公司' },
  { name: '惠州市盈旺精密技术股份有限公司' },
  { name: '普瑞赛思检测', children: ['产品部', '市场部', '测试组织chp', '安保组', '测试综合室'] }
]

const PERSON_ROWS = [
  ['1', '王兴军', '22090506', '男', 'W*******@SUNWODA.COM', '186****7639', '正豪园区', '-', '龙吴集装箱组', '2026-12-13 00:05:38', '启用'],
  ['2', '张云珍', '23080702', '女', 'Z*******@SUNWODA.COM', '138****0138', '龙吴园区', '-', '龙吴集装箱组', '2026-12-13 00:05:38', '启用']
]

const PARKS = [
  '石龙仔园区', '光明园区', '枣庄园区', '正豪园区', '龙吴园区', '惠州园区', '南京园区', '南昌园区',
  '成都园区', '杭州园区', '上海园区', '武汉园区', '印度园区', '匈牙利园区', '越南园区'
]

export function MultiPersonPage() {
  const { notify } = useUi()
  const [kw, setKw] = useState<Record<string, string>>({})
  const [collapsed, setCollapsed] = useState(false)
  const [selected, setSelected] = useState('欣旺达')
  const [open, setOpen] = useState<string[]>(['欣旺达'])
  const [perm, setPerm] = useState<{ row: string[]; parks: string[] } | null>(null)

  const rows = PERSON_ROWS.filter((r) => {
    if (kw['姓名'] && !r[1].includes(kw['姓名'])) return false
    if (kw['员工工号'] && !r[2].includes(kw['员工工号'])) return false
    if (kw['所属园区'] && r[6] !== kw['所属园区']) return false
    if (kw['状态'] && r[10] !== kw['状态']) return false
    return true
  })

  const toggle = (name: string) =>
    setOpen((prev) => (prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]))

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
          <label className="pk-filter">
            <span>所属园区：</span>
            <select value={kw['所属园区'] || ''} onChange={(e) => setKw({ ...kw, 所属园区: e.target.value })}>
              <option value="">请选择</option>
              {PARKS.map((p) => <option key={p}>{p}</option>)}
            </select>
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
              {collapsed ? '展开' : '收起'} {collapsed ? <ChevronDown size={13} /> : <ChevronDown size={13} className="is-up" />}
            </button>
          </div>
        </div>
      </div>

      <div className="pk-card pk-split">
        <aside className="pk-orgtree">
          <div className="pk-orgtree__scroll">
            <div className={`pk-orgnode${selected === '欣旺达' ? ' is-active' : ''}`} onClick={() => setSelected('欣旺达')}>
              {open.includes('欣旺达') ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
              <span>欣旺达</span>
            </div>
            {open.includes('欣旺达') && (
              <div className="pk-orgtree__children">
                {ORG_TREE.map((n) => (
                  <div key={n.name}>
                    <div
                      className={`pk-orgnode pk-orgnode--leaf${selected === n.name ? ' is-active' : ''}`}
                      onClick={() => { setSelected(n.name); if (n.children) toggle(n.name) }}
                    >
                      {n.children ? (open.includes(n.name) ? <ChevronDown size={13} /> : <ChevronRight size={13} />) : <span className="pk-orgnode__gap" />}
                      <span>{n.name}</span>
                    </div>
                    {n.children && open.includes(n.name) && (
                      <div className="pk-orgtree__children pk-orgtree__children--deep">
                        {n.children.map((c) => (
                          <div key={c} className={`pk-orgnode pk-orgnode--leaf${selected === c ? ' is-active' : ''}`} onClick={() => setSelected(c)}>
                            <span className="pk-orgnode__gap" />
                            <span>{c}</span>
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

        <section className="pk-split__main">
          <div className="pk-sechead">
            <h4><i />所属多园区人数<b>{rows.length}</b>人</h4>
            <button className="pk-btn pk-btn--primary" onClick={() => notify('导出中...')}><Download size={13} /> 导出</button>
          </div>
          <div className="pk-tablewrap">
            <table className="pk-table pk-table--fit">
              <thead>
                <tr>
                  <th style={{ width: 46 }}>序号</th>
                  <th style={{ width: 66 }}>姓名</th>
                  <th style={{ width: 82 }}>员工工号</th>
                  <th style={{ width: 44 }}>性别</th>
                  <th style={{ width: 112 }}>邮箱</th>
                  <th style={{ width: 98 }}>电话</th>
                  <th style={{ width: 80 }}>所属园区</th>
                  <th style={{ width: 76 }}>公司名称</th>
                  <th style={{ width: 90 }}>所属组织</th>
                  <th style={{ width: 120 }}>数据同步时间</th>
                  <th style={{ width: 54 }}>状态</th>
                  <th style={{ width: 122 }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr><td colSpan={12}><div className="pk-empty">暂无数据</div></td></tr>
                ) : rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((v, ci) => {
                      if (ci === 10) return <td key={ci}><span className="pk-tag is-on">{v}</span></td>
                      return <td key={ci} title={v}>{v}</td>
                    })}
                    <td className="pk-ops"><a onClick={() => setPerm({ row: r, parks: [r[6]] })}>多园区权限设置</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pk-pager">
            <span>第 1-{rows.length} 条/总共 {rows.length} 条</span>
            <button disabled>‹</button>
            <button className="is-active">1</button>
            <button disabled>›</button>
          </div>
        </section>
      </div>

      {perm && (
        <PkModal
          title="人员多园区属性配置"
          width={620}
          onClose={() => setPerm(null)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setPerm(null)}>取 消</button>
              <button className="pk-btn pk-btn--primary" onClick={() => { setPerm(null); notify('保存成功') }}>保 存</button>
            </>
          }
        >
          <div className="pk-form pk-form--grid">
            <label className="pk-field"><span>人员姓名</span><input disabled value={perm.row[1]} /></label>
            <label className="pk-field"><span>员工编号</span><input disabled value={perm.row[2]} /></label>
            <label className="pk-field"><span>部门名称</span><input disabled value={perm.row[8]} /></label>
            <label className="pk-field"><span>部门编号</span><input disabled value="ORG-0231" /></label>
            <div className="pk-field pk-field--wide">
              <span>所属园区</span>
              <div className="pk-checkgrid">
                {PARKS.map((p) => (
                  <label key={p}>
                    <input
                      type="checkbox"
                      checked={perm.parks.includes(p)}
                      onChange={(e) =>
                        setPerm({
                          ...perm,
                          parks: e.target.checked ? [...perm.parks, p] : perm.parks.filter((x) => x !== p)
                        })
                      }
                    />
                    {p}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </PkModal>
      )}
    </>
  )
}

/* ========================================================= 2. 园区空间区域管理 */
type AreaNode = { id: string; name: string; code: string; desc: string; time: string; children?: AreaNode[] }

const AREA_TREE: AreaNode[] = [
  {
    id: '1', name: '1#', code: 'ZGGDSZ00113', desc: '1#', time: '2024-06-05 17:00:18',
    children: [
      {
        id: '1-1', name: '1F', code: 'ZGGDSZ001301', desc: '1F', time: '2024-06-05 17:04:55',
        children: [
          { id: '1-1-1', name: 'Test_work', code: 'ZGGDSZ00130101', desc: 'test', time: '-' },
          { id: '1-1-2', name: 'Test_work2', code: 'ZGGDSZ00130102', desc: 'test', time: '-' },
          { id: '1-1-3', name: '105', code: 'ZGGDSZ00130103', desc: '105fangjian', time: '-' },
          { id: '1-1-4', name: '105', code: 'ZGGDSZ00130104', desc: '105fangjian', time: '-' },
          { id: '1-1-5', name: '测试点位', code: 'ZGGDSZ00130105', desc: '测试', time: '-' }
        ]
      }
    ]
  },
  {
    id: '2', name: '2F', code: 'ZGGDSZ001302', desc: '2F', time: '2024-06-05 17:05:42',
    children: [
      { id: '2-1', name: '201', code: 'ZGGDSZ00130201', desc: '201', time: '2024-06-05 17:05:51' },
      { id: '2-2', name: '202', code: 'ZGGDSZ00130202', desc: '202', time: '2024-06-05 17:05:58' },
      { id: '2-3', name: '203', code: 'ZGGDSZ00130203', desc: '203', time: '2024-06-05 17:06:02' },
      { id: '2-4', name: '204', code: 'ZGGDSZ00130204', desc: '204', time: '2024-06-05 17:06:08' }
    ]
  },
  {
    id: '3', name: '3F', code: 'ZGGDSZ001303', desc: '3F', time: '2024-06-05 17:06:04',
    children: [
      { id: '3-1', name: '301', code: 'ZGGDSZ00130301', desc: '301', time: '2024-06-05 17:06:10' },
      { id: '3-2', name: '302', code: 'ZGGDSZ00130302', desc: '302', time: '2024-06-05 17:06:14' }
    ]
  },
  {
    id: '4', name: '4F', code: 'ZGGDSZ001304', desc: '4F', time: '2024-06-05 17:06:28',
    children: [
      { id: '4-1', name: '401', code: 'ZGGDSZ00130401', desc: '401', time: '2024-06-05 17:06:33' },
      { id: '4-2', name: '402', code: 'ZGGDSZ00130402', desc: '402', time: '2024-06-05 17:06:36' }
    ]
  },
  {
    id: '5', name: '5F', code: 'ZGGDSZ001305', desc: '5F', time: '2024-06-05 17:06:40',
    children: [
      { id: '5-1', name: '501', code: 'ZGGDSZ00130501', desc: '501', time: '2024-06-05 17:06:44' }
    ]
  },
  {
    id: '6', name: '6F', code: 'ZGGDSZ001306', desc: '6F', time: '2024-06-05 17:07:00',
    children: [
      { id: '6-1', name: '601', code: 'ZGGDSZ00130601', desc: '601', time: '2024-06-05 17:07:05' }
    ]
  }
]

type AreaForm = {
  mode: 'add' | 'child' | 'edit'
  parentName: string
  parentCode: string
  parentId?: string
  name: string
  code: string
  nature: string
  dorm: string
  desc: string
  id?: string
}

const areaFormOf = (n?: AreaNode, parent?: AreaNode, mode: AreaForm['mode'] = 'add'): AreaForm => ({
  mode,
  parentName: parent ? parent.name : '',
  parentCode: parent ? parent.code : '',
  parentId: parent ? parent.id : undefined,
  name: n ? n.name : '',
  code: n ? n.code : '',
  nature: n ? '楼层' : '房间',
  dorm: '',
  desc: n ? n.desc : '',
  id: n?.id
})

export function AreaPage() {
  const { notify } = useUi()
  const [tree, setTree] = useState<AreaNode[]>(() => JSON.parse(JSON.stringify(AREA_TREE)))
  const [expanded, setExpanded] = useState<string[]>(['1', '1-1'])
  const [kw, setKw] = useState('')
  const [form, setForm] = useState<AreaForm | null>(null)
  const [detail, setDetail] = useState<AreaNode | null>(null)
  const [del, setDel] = useState<AreaNode | null>(null)
  const [exporting, setExporting] = useState(false)

  const modify = (list: AreaNode[], id: string, fn: (n: AreaNode) => AreaNode): AreaNode[] =>
    list.map((n) => (n.id === id ? fn(n) : { ...n, children: n.children ? modify(n.children, id, fn) : undefined }))

  const remove = (list: AreaNode[], id: string): AreaNode[] =>
    list.filter((n) => n.id !== id).map((n) => ({ ...n, children: n.children ? remove(n.children, id) : undefined }))

  const append = (list: AreaNode[], parentId: string | null, node: AreaNode): AreaNode[] =>
    parentId == null
      ? [...list, node]
      : list.map((n) =>
          n.id === parentId
            ? { ...n, children: [...(n.children || []), node] }
            : { ...n, children: n.children ? append(n.children, parentId, node) : undefined }
        )

  const flat: { node: AreaNode; depth: number; index: number }[] = []
  const walk = (list: AreaNode[], depth: number) => {
    list.forEach((n, i) => {
      if (kw && !n.name.includes(kw) && !n.code.includes(kw) && !(n.children || []).some((c) => c.name.includes(kw) || c.code.includes(kw))) return
      flat.push({ node: n, depth, index: i + 1 })
      if (n.children && expanded.includes(n.id)) walk(n.children, depth + 1)
    })
  }
  walk(tree, 0)

  const submit = () => {
    if (!form) return
    if (!form.name.trim() || !form.code.trim()) { notify('该项不能为空'); return }
    if (form.mode === 'edit' && form.id) {
      setTree((prev) =>
        modify(prev, form.id!, (n) => ({ ...n, name: form.name, code: form.code, desc: form.desc }))
      )
    } else {
      const node: AreaNode = {
        id: `${Date.now()}`,
        name: form.name,
        code: form.code,
        desc: form.desc || '-',
        time: now()
      }
      setTree((prev) => append(prev, form.parentId || null, node))
      if (form.parentId) {
        setExpanded((prev) => (prev.includes(form.parentId!) ? prev : [...prev, form.parentId!]))
      }
    }
    setForm(null)
    notify('提交成功')
  }

  return (
    <>
      <div className="pk-card pk-card--filter">
        <div className="pk-filters">
          <label className="pk-filter">
            <span>空间区域名称：</span>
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
          <h4><i />区域列表</h4>
          <div className="pk-sechead__btns">
            <button className="pk-btn pk-btn--primary" onClick={() => setForm(areaFormOf())}>新 增</button>
            <button className="pk-btn" onClick={() => setExporting(true)}>导 出</button>
          </div>
        </div>
        <div className="pk-tablewrap">
          <table className="pk-table">
            <thead>
              <tr>
                <th style={{ width: 96 }}>序号</th>
                <th>所属园区</th>
                <th>空间区域名称</th>
                <th>空间区域编码</th>
                <th>空间用途描述</th>
                <th>添加时间</th>
                <th style={{ width: 230 }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {flat.length === 0 ? (
                <tr><td colSpan={7}><div className="pk-empty">暂无数据</div></td></tr>
              ) : flat.map(({ node, depth, index }) => {
                const hasChild = !!node.children && node.children.length > 0
                return (
                  <tr key={node.id}>
                    <td>
                      <span className="pk-treecell" style={{ paddingLeft: depth * 18 }}>
                        {depth === 0 ? (
                          <>
                            <button
                              className="pk-treecell__btn"
                              onClick={() =>
                                setExpanded((prev) => prev.includes(node.id) ? prev.filter((x) => x !== node.id) : [...prev, node.id])
                              }
                            >
                              {hasChild ? (expanded.includes(node.id) ? '−' : '+') : ''}
                            </button>
                            {index}
                          </>
                        ) : '-'}
                      </span>
                    </td>
                    <td>总部智慧园区</td>
                    <td>{node.name}</td>
                    <td>{node.code}</td>
                    <td>{node.desc}</td>
                    <td>{node.time}</td>
                    <td className="pk-ops">
                      <a onClick={() => setForm(areaFormOf(undefined, node, 'child'))}>增加下级</a>
                      <a onClick={() => setForm(areaFormOf(node, undefined, 'edit'))}>编辑</a>
                      <a onClick={() => setDel(node)}>删除</a>
                      <a onClick={() => setDetail(node)}>查看</a>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {form && (
        <PkModal
          title={form.mode === 'edit' ? '编辑区域' : '新增区域'}
          width={760}
          onClose={() => setForm(null)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setForm(null)}>取 消</button>
              <button className="pk-btn pk-btn--primary" onClick={submit}>提 交</button>
            </>
          }
        >
          <div className="pk-form pk-form--grid">
            <label className="pk-field"><span>上级空间名称</span><input disabled value={form.parentName} placeholder="-" /></label>
            <label className="pk-field"><span>上级空间编码</span><input disabled value={form.parentCode} placeholder="-" /></label>
            <label className="pk-field"><span>区域空间名称</span>
              <input value={form.name} placeholder="请输入" onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label className="pk-field"><span>区域空间编码</span>
              <input value={form.code} placeholder="请输入" onChange={(e) => setForm({ ...form, code: e.target.value })} />
            </label>
            <label className="pk-field"><span>空间性质</span>
              <select value={form.nature} onChange={(e) => setForm({ ...form, nature: e.target.value })}>
                {['园区', '楼栋', '楼层', '房间'].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label className="pk-field"><span>对应宿舍管理系统的楼栋/楼层/房间</span>
              <input value={form.dorm} placeholder="请输入" onChange={(e) => setForm({ ...form, dorm: e.target.value })} />
            </label>
            <label className="pk-field pk-field--wide"><span>空间用途描述</span>
              <textarea rows={3} value={form.desc} placeholder="请输入" onChange={(e) => setForm({ ...form, desc: e.target.value })} />
            </label>
            <div className="pk-field"><span>空间平面图</span>
              <div className="pk-upload" onClick={() => notify('上传成功')}><Plus size={18} /><em>请上传空间平面图</em></div>
            </div>
            <div className="pk-field">
              <span>区域定位</span>
              <div className="pk-mapbox">
                <img src={new URL('../../assets/map-campus.jpg', import.meta.url).href} alt="区域定位" />
                <button className="pk-btn pk-btn--primary pk-mapbox__btn" onClick={() => notify('已进入区域打点')}>区域打点</button>
              </div>
            </div>
          </div>
        </PkModal>
      )}

      {detail && (
        <PkModal title="查看" onClose={() => setDetail(null)}>
          <div className="pk-detail">
            <div><span>所属园区</span><b>总部智慧园区</b></div>
            <div><span>空间区域名称</span><b>{detail.name}</b></div>
            <div><span>空间区域编码</span><b>{detail.code}</b></div>
            <div><span>空间用途描述</span><b>{detail.desc}</b></div>
            <div><span>添加时间</span><b>{detail.time}</b></div>
            <div><span>空间性质</span><b>楼层</b></div>
          </div>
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
                setTree((prev) => remove(prev, del.id))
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

/* ========================================================= 3. 应用信息管理 */
type AppNode = {
  name: string
  icon?: string
  status: '上架' | '下架'
  sort: string
  desc: string
  path: string
  time: string
  pageMenu: '是' | '否'
  button?: boolean
  children?: AppNode[]
}

const APP_TABS = ['业务平台', 'IOC平台', 'IOT平台', '数据资产中心']
const APP_SIDES: Record<string, string[]> = {
  业务平台: ['web端', '移动端'],
  IOC平台: ['b端管理模式', 'c端参观模式'],
  IOT平台: [],
  数据资产中心: []
}

const mk = (
  name: string,
  sort: string,
  path: string,
  time: string,
  extra: Partial<AppNode> = {}
): AppNode => ({
  name, sort, path, time, status: '上架', desc: '-', pageMenu: '是', ...extra
})

const APP_DATA: Record<string, AppNode[]> = {
  '业务平台|web端': [
    mk('智慧运营', '1', '/business/smartOperations', '2024-07-26 14:22:00', {
      children: [
        mk('硬件管理', '1', '/business/hardware', '2025-04-24 17:01:08', { icon: 'router' }),
        mk('江苏赛蓝logo', '1', '/health/logo', '2024-09-20 16:31:46', { desc: '测试', status: '下架', icon: 'logo' }),
        mk('领导驾驶舱', '2', '/business/leadershipCockpit', '2024-07-26 14:22:00', { icon: 'home' })
      ]
    })
  ],
  '业务平台|移动端': [
    mk('智慧监管', '1', '/business/test1', '2024-07-26 14:22:00', {
      desc: '111', icon: 'grid',
      children: [
        mk('领导驾驶舱', '1', '/pages/leadershipCockpit', '2024-07-26 14:22:00', { desc: '123', icon: 'user' }),
        mk('智慧巡检', '2', '/pages/inspection', '2024-07-26 14:22:00', { icon: 'user' }),
        mk('智慧工单', '3', '/pages/workOrder', '2024-07-26 14:22:00', { icon: 'calendar' })
      ]
    })
  ],
  'IOC平台|b端管理模式': [
    mk('安全', '2', '/business/safety', '2026-08-13 18:10:51', {
      icon: 'shield',
      children: [
        mk('安防', '2', '/safe', '2026-12-03 15:09:50'),
        mk('消防', '14', '/fire', '2026-08-13 18:10:54'),
        mk('巡更', '15', '/look', '2026-08-13 18:10:56'),
        mk('应急', '16', '/merge', '2026-08-13 18:10:57')
      ]
    }),
    mk('通行', '3', '/business/pass', '2026-08-11 17:37:10', { children: [] }),
    mk('能碳', '4', '/business/carbon', '2026-08-11 17:37:17', { children: [] })
  ],
  'IOC平台|c端参观模式': [
    mk('参观大屏', '101', '/screen/1', '2026-07-24 16:07:58', {
      children: [
        mk('安全', '101', '/screen/safe', '2026-07-24 16:08:02'),
        mk('安防', '101', '/screen/security', '2026-07-24 16:08:04'),
        mk('消防', '102', '/screen/fire', '2026-07-24 16:08:05'),
        mk('巡更', '103', '/screen/look', '2026-07-24 16:08:06'),
        mk('应急', '104', '/screen/merge', '2026-07-24 16:08:07')
      ]
    }),
    mk('通行', '102', '/screen/pass', '2026-07-24 16:08:08', { children: [] }),
    mk('能碳', '103', '/screen/carbon', '2026-07-24 16:08:11', { children: [] })
  ],
  'IOT平台|': [
    mk('新增', '1', '/business/system/user/add', '2026-07-24 16:15:20'),
    mk('首页', '1', '/business/dashboard/index', '2026-07-24 16:15:20'),
    mk('修改', '2', '/business/system/user/edit', '2026-07-24 16:15:20'),
    mk('设备管理', '2', '/business/device', '2026-07-24 16:15:20', {
      children: [
        mk('设备分组', '1', '/business/device/tree', '2026-07-24 16:15:20'),
        mk('新增', '1', '/business/device/tree/add', '2026-07-24 16:15:20'),
        mk('解绑全部', '2', '/business/device/tree/unbindAll', '2026-07-24 16:15:20'),
        mk('绑定设备', '3', '/business/device/tree/bind', '2026-07-24 16:15:20'),
        mk('绑定设备告警', '4', '/business/device/tree/alarm', '2026-07-24 16:15:20')
      ]
    })
  ],
  '数据资产中心|': [
    mk('12112', '12', '/xxx', '2026-10-22 15:21:36')
  ]
}

const ICONS: Record<string, { C: LucideIcon; bg: string }> = {
  router: { C: Wifi, bg: 'linear-gradient(135deg,#8db8ff,#2f6bff)' },
  home: { C: Home, bg: 'linear-gradient(135deg,#8fc0ff,#2b74f0)' },
  user: { C: User, bg: 'linear-gradient(135deg,#ffb489,#f8622c)' },
  grid: { C: LayoutGrid, bg: 'linear-gradient(135deg,#5c6b85,#1f2b3d)' },
  calendar: { C: Calendar, bg: 'linear-gradient(135deg,#ffd976,#f4ad26)' },
  shield: { C: ShieldCheck, bg: 'linear-gradient(135deg,#ffe08a,#f3b31c)' },
  logo: { C: ImageIcon, bg: '#1f2b3d' }
}

function AppIcon({ name }: { name?: string }) {
  if (!name) return null
  const it = ICONS[name]
  if (!it) return null
  const C = it.C
  return <span className="pk-appicon" style={{ background: it.bg }}><C size={15} /></span>
}

type AppFormState = {
  mode: 'add' | 'child' | 'edit'
  parent: string
  name: string
  path: string
  type: string
  code: string
  button: string
  sort: string
  newWindow: string
  icon: string
  menuIcon: string
  pageMenu: string
  outLink: string
  outUrl: string
  remark: string
  pathList: number[]
}

const emptyAppForm = (mode: AppFormState['mode'], parent: string, pathList: number[], node?: AppNode): AppFormState => ({
  mode,
  parent,
  name: node ? node.name : '',
  path: node ? node.path : '',
  type: '菜单',
  code: '',
  button: '',
  sort: node ? node.sort : '1',
  newWindow: '否',
  icon: '',
  menuIcon: '',
  pageMenu: node ? node.pageMenu : '是',
  outLink: '否',
  outUrl: '',
  remark: node ? node.desc : '',
  pathList
})

export function AppPage() {
  const { notify } = useUi()
  const [tab, setTab] = useState(APP_TABS[0])
  const [side, setSide] = useState(APP_SIDES[APP_TABS[0]][0] || '')
  const [data, setData] = useState<Record<string, AppNode[]>>(() => JSON.parse(JSON.stringify(APP_DATA)))
  const [expanded, setExpanded] = useState<string[]>([
    '业务平台|web端|0',
    '业务平台|移动端|0',
    'IOC平台|b端管理模式|0',
    'IOC平台|c端参观模式|0',
    'IOT平台||3'
  ])
  const [kw, setKw] = useState('')
  const [form, setForm] = useState<AppFormState | null>(null)
  const [detail, setDetail] = useState<AppNode | null>(null)
  const [perm, setPerm] = useState<AppNode | null>(null)
  const [del, setDel] = useState<{ node: AppNode; path: number[] } | null>(null)
  const [exporting, setExporting] = useState(false)
  const [permRows, setPermRows] = useState([
    ['查看权限', 'auth:view', '/application/view', '接口权限'],
    ['编辑权限', 'auth:edit', '/application/edit', '接口权限']
  ])
  const [dataScope, setDataScope] = useState('全部数据')
  const [permRemark, setPermRemark] = useState('')

  const key = `${tab}|${side}`
  const list = data[key] || []
  const isIot = tab === 'IOT平台'

  const changeTab = (t: string) => {
    setTab(t)
    setSide(APP_SIDES[t][0] || '')
    setKw('')
  }

  const modify = (nodes: AppNode[], path: number[], fn: (n: AppNode) => AppNode): AppNode[] => {
    const [i, ...rest] = path
    const copy = nodes.map((n) => ({ ...n }))
    if (rest.length === 0) copy[i] = fn({ ...copy[i] })
    else copy[i] = { ...copy[i], children: modify(copy[i].children || [], rest, fn) }
    return copy
  }

  const drop = (nodes: AppNode[], path: number[]): AppNode[] => {
    const [i, ...rest] = path
    if (rest.length === 0) return nodes.filter((_, k) => k !== i)
    const copy = nodes.map((n) => ({ ...n }))
    copy[i] = { ...copy[i], children: drop(copy[i].children || [], rest) }
    return copy
  }

  const append = (nodes: AppNode[], path: number[], node: AppNode): AppNode[] => {
    if (path.length === 0) return [...nodes, node]
    return modify(nodes, path, (n) => ({ ...n, children: [...(n.children || []), node] }))
  }

  const rows: { node: AppNode; depth: number; index: number; path: number[] }[] = []
  const walk = (nodes: AppNode[], depth: number, base: number[]) => {
    nodes.forEach((n, i) => {
      if (kw && !n.name.includes(kw) && !(n.children || []).some((c) => c.name.includes(kw))) return
      const path = [...base, i]
      rows.push({ node: n, depth, index: i + 1, path })
      const k = `${key}|${path.join('-')}`
      if (n.children && n.children.length > 0 && expanded.includes(k)) walk(n.children, depth + 1, path)
    })
  }
  walk(list, 0, [])

  const toggle = (path: number[]) => {
    const k = `${key}|${path.join('-')}`
    setExpanded((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]))
  }

  const submitForm = () => {
    if (!form) return
    if (!form.name.trim()) { notify('该项不能为空'); return }
    const patch: AppNode = {
      name: form.name,
      path: form.path || '-',
      sort: form.sort || '1',
      desc: form.remark || '-',
      pageMenu: form.pageMenu === '是' ? '是' : '否',
      status: '上架',
      time: now(),
      icon: form.icon || undefined
    }
    setData((prev) => {
      const current = prev[key] || []
      if (form.mode === 'edit') {
        return { ...prev, [key]: modify(current, form.pathList, (n) => ({ ...n, ...patch, status: n.status })) }
      }
      const node: AppNode = { ...patch, children: [] }
      if (form.mode === 'child') {
        return { ...prev, [key]: append(current, form.pathList, node) }
      }
      return { ...prev, [key]: append(current, [], node) }
    })
    if (form.mode === 'child') setExpanded((prev) => [...prev, `${key}|${form.pathList.join('-')}`])
    setForm(null)
    notify('提交成功')
  }

  const stdCols = (
    <tr>
      <th style={{ width: 64 }}>序号</th>
      <th>功能菜单名称</th>
      <th style={{ width: 92 }}>应用图标</th>
      <th style={{ width: 92 }}>菜单图标</th>
      <th style={{ width: 80 }}>状态</th>
      <th style={{ width: 70 }}>排序</th>
      <th>功能描述</th>
      <th>地址</th>
      <th>最后修改时间</th>
      <th style={{ width: 100 }}>是否页面菜单</th>
      <th style={{ width: 300 }}>操作</th>
    </tr>
  )

  return (
    <>
      {!form && (
      <>
      <div className="pk-card pk-card--tabs">
        <div className="pk-tabs">
          {APP_TABS.map((t) => (
            <button key={t} className={tab === t ? 'is-active' : ''} onClick={() => changeTab(t)}>{t}</button>
          ))}
        </div>
        {APP_SIDES[tab].length > 0 && (
          <div className="pk-subtabs">
            <span>应用端：</span>
            {APP_SIDES[tab].map((s) => (
              <button key={s} className={side === s ? 'is-active' : ''} onClick={() => setSide(s)}>{s}</button>
            ))}
          </div>
        )}
      </div>

      <div className="pk-card pk-card--filter">
        <div className="pk-filters">
          <label className="pk-filter">
            <span>功能菜单名称：</span>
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
          <h4><i />功能模块列表</h4>
          <div className="pk-sechead__btns">
            <button className="pk-btn pk-btn--primary" onClick={() => setForm(emptyAppForm('add', '-', []))}>新增一级菜单</button>
            <button className="pk-btn" onClick={() => setExporting(true)}>导 出</button>
          </div>
        </div>
        <div className="pk-tablewrap">
          <table className="pk-table">
            <thead>
              {isIot ? (
                <tr>
                  <th style={{ width: 64 }}>序号</th>
                  <th>功能菜单名称</th>
                  <th style={{ width: 100 }}>菜单图标</th>
                  <th>地址</th>
                  <th style={{ width: 80 }}>排序</th>
                  <th>功能描述</th>
                  <th style={{ width: 240 }}>操作</th>
                </tr>
              ) : stdCols}
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr><td colSpan={isIot ? 7 : 11}><div className="pk-empty">暂无数据</div></td></tr>
              ) : rows.map(({ node, depth, index, path }) => {
                return (
                  <tr key={path.join('-')}>
                    <td>
                      <span className="pk-treecell" style={{ paddingLeft: depth * 18 }}>
                        {depth === 0 ? (
                          <>
                            <button className="pk-treecell__btn" onClick={() => toggle(path)}>
                              {(node.children || []).length > 0 ? (expanded.includes(`${key}|${path.join('-')}`) ? '−' : '+') : ''}
                            </button>
                            {index}
                          </>
                        ) : '-'}
                      </span>
                    </td>
                    <td title={node.name}>{node.name}</td>
                    {isIot ? (
                      <>
                        <td>-</td>
                        <td title={node.path}>{node.path}</td>
                        <td>{node.sort}</td>
                        <td>{node.desc}</td>
                      </>
                    ) : (
                      <>
                        <td>{node.icon ? <AppIcon name={node.icon} /> : '-'}</td>
                        <td>-</td>
                        <td><span className={`pk-tag ${node.status === '上架' ? 'is-on' : 'is-off'}`}>{node.status}</span></td>
                        <td>{node.sort}</td>
                        <td>{node.desc}</td>
                        <td title={node.path}>{node.path}</td>
                        <td>{node.time}</td>
                        <td>{node.pageMenu}</td>
                      </>
                    )}
                    <td className="pk-ops">
                      <a onClick={() => setForm(emptyAppForm('child', node.name, path))}>增加下级</a>
                      {node.status === '下架' && (
                        <>
                          <a onClick={() => setForm(emptyAppForm('edit', node.name, path, node))}>编辑</a>
                          <a onClick={() => setDel({ node, path })}>删除</a>
                        </>
                      )}
                      <a onClick={() => setDetail(node)}>查看</a>
                      <a onClick={() => {
                        setData((prev) => ({
                          ...prev,
                          [key]: modify(prev[key] || [], path, (n) => ({ ...n, status: n.status === '上架' ? '下架' : '上架' }))
                        }))
                        notify('操作成功')
                      }}>{node.status === '上架' ? '下架' : '上架'}</a>
                      <a onClick={() => setPerm(node)}>权限配置</a>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
      </>
      )}

      {form && (
        <div className="pk-subpage">
          <div className="pk-subpage__head">
            <nav className="pk-crumb pk-crumb--inline"><em>{tab}</em><span>/</span><em>{form.mode === 'edit' ? '编辑' : '新增'}</em></nav>
            <div>
              <button className="pk-btn pk-btn--primary" onClick={submitForm}>提 交</button>
              <button className="pk-btn" onClick={() => setForm(null)}>返 回</button>
            </div>
          </div>
          <section className="pk-card pk-section">
            <h4><i />基础信息</h4>
            <div className="pk-form pk-form--grid">
              <label className="pk-field"><span>菜单名称</span>
                <input value={form.name} placeholder="请输入" onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label className="pk-field"><span>上级菜单</span><input disabled value={form.parent} /></label>
              <label className="pk-field"><span>路由地址</span>
                <input value={form.path} placeholder="请输入正确的路由地址" onChange={(e) => setForm({ ...form, path: e.target.value })} />
              </label>
              <label className="pk-field"><span>菜单类型</span>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                  <option>菜单</option>
                  <option>按钮</option>
                </select>
              </label>
              <label className="pk-field"><span>菜单编号</span>
                <input value={form.code} placeholder="请输入" onChange={(e) => setForm({ ...form, code: e.target.value })} />
              </label>
              <label className="pk-field"><span>按钮功能</span>
                <input value={form.button} placeholder="请输入" onChange={(e) => setForm({ ...form, button: e.target.value })} />
              </label>
              <label className="pk-field"><span>菜单排序</span>
                <input value={form.sort} placeholder="请输入" onChange={(e) => setForm({ ...form, sort: e.target.value })} />
              </label>
              <div className="pk-field"><span>新窗口打开</span>
                <div className="pk-radio">
                  {['是', '否'].map((o) => (
                    <label key={o}><input type="radio" name="newWindow" checked={form.newWindow === o} onChange={() => setForm({ ...form, newWindow: o })} />{o}</label>
                  ))}
                </div>
              </div>
              <div className="pk-field"><span>应用图标</span>
                <div className="pk-upload pk-upload--sm" onClick={() => { setForm({ ...form, icon: 'grid' }); notify('上传成功') }}>
                  {form.icon ? <AppIcon name={form.icon} /> : <><Plus size={16} /><em>点击上传</em></>}
                </div>
              </div>
              <div className="pk-field"><span>菜单图标</span>
                <div className="pk-upload pk-upload--sm" onClick={() => notify('请选择菜单图标')}><Plus size={16} /><em>请选择菜单图标</em></div>
              </div>
              <div className="pk-field"><span>是否页面菜单</span>
                <div className="pk-radio">
                  {['是', '否'].map((o) => (
                    <label key={o}><input type="radio" name="pageMenu" checked={form.pageMenu === o} onChange={() => setForm({ ...form, pageMenu: o })} />{o}</label>
                  ))}
                </div>
              </div>
              <div className="pk-field"><span>是否外链</span>
                <div className="pk-radio">
                  {['是', '否'].map((o) => (
                    <label key={o}><input type="radio" name="outLink" checked={form.outLink === o} onChange={() => setForm({ ...form, outLink: o })} />{o}</label>
                  ))}
                </div>
              </div>
              <label className="pk-field pk-field--wide"><span>外链地址</span>
                <input value={form.outUrl} placeholder="请输入" onChange={(e) => setForm({ ...form, outUrl: e.target.value })} />
              </label>
            </div>
          </section>
          <section className="pk-card pk-section">
            <h4><i />其他信息</h4>
            <div className="pk-form">
              <label className="pk-field"><span>菜单备注</span>
                <textarea rows={3} value={form.remark} onChange={(e) => setForm({ ...form, remark: e.target.value })} />
              </label>
            </div>
          </section>
          {form.mode === 'edit' && (
            <section className="pk-card pk-section">
              <h4><i />关联设备</h4>
              <div className="pk-hint">该模块是否有关联设备，若有请设置</div>
              <button className="pk-btn" onClick={() => notify('请选择设备类别')}><Plus size={13} /> 添加设备类别</button>
              <table className="pk-table" style={{ marginTop: 12 }}>
                <thead><tr><th style={{ width: 64 }}>序号</th><th>设备编码</th><th>安装位置</th><th>是否绑定</th><th style={{ width: 90 }}>操作</th></tr></thead>
                <tbody><tr><td colSpan={5}><div className="pk-empty">暂无数据</div></td></tr></tbody>
              </table>
            </section>
          )}
        </div>
      )}

      {detail && (
        <PkModal title="查看" width={760} onClose={() => setDetail(null)}>
          <div className="pk-detail">
            <div><span>功能菜单名称</span><b>{detail.name}</b></div>
            <div><span>状态</span><b>{detail.status}</b></div>
            <div><span>排序</span><b>{detail.sort}</b></div>
            <div><span>地址</span><b>{detail.path}</b></div>
            <div><span>功能描述</span><b>{detail.desc}</b></div>
            <div><span>最后修改时间</span><b>{detail.time}</b></div>
            <div><span>是否页面菜单</span><b>{detail.pageMenu}</b></div>
            <div><span>菜单类型</span><b>{detail.button ? '按钮' : '菜单'}</b></div>
          </div>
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
                setData((prev) => ({ ...prev, [key]: drop(prev[key] || [], del.path) }))
                setDel(null)
                notify('操作成功')
              }}>确 定</button>
            </>
          }
        >
          <p className="pk-confirm">确定删除该条记录</p>
        </PkModal>
      )}

      {perm && (
        <PkModal
          title="权限配置"
          width={860}
          onClose={() => setPerm(null)}
          footer={
            <>
              <button className="pk-btn" onClick={() => setPerm(null)}>取 消</button>
              <button className="pk-btn pk-btn--primary" onClick={() => { setPerm(null); notify('提交成功') }}>提 交</button>
            </>
          }
        >
          <div className="pk-permform">
            <div className="pk-permform__row">
              <label className="pk-field"><span>权限名称</span><input placeholder="请输入权限名称" /></label>
              <label className="pk-field"><span>权限编号</span><input placeholder="请输入权限编号" /></label>
              <label className="pk-field"><span>权限路径</span><input placeholder="请输入权限路径" /></label>
              <label className="pk-field"><span>规则类型</span>
                <select defaultValue=""><option value="">请选择规则类型</option><option>接口权限</option><option>菜单权限</option><option>按钮权限</option></select>
              </label>
              <button className="pk-btn pk-btn--primary" onClick={() => notify('已新增一行')}>新 建</button>
            </div>
            <table className="pk-table" style={{ marginTop: 14 }}>
              <thead>
                <tr><th>权限名称</th><th>权限编号</th><th>权限路径</th><th>规则类型</th><th style={{ width: 150 }}>操作</th></tr>
              </thead>
              <tbody>
                {permRows.map((r, i) => (
                  <tr key={i}>
                    {r.map((v, ci) => <td key={ci}>{v}</td>)}
                    <td className="pk-ops">
                      <a onClick={() => notify('修改')}>修改</a>
                      <a onClick={() => { setPermRows(permRows.filter((_, k) => k !== i)); notify('删除成功') }}>删除</a>
                      <a onClick={() => notify('查看')}>查看</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="pk-permform__block">
              <span className="pk-permform__label">数据权限配置</span>
              <div className="pk-radio">
                {['全部数据', '本部门及下级', '本部门', '仅本人'].map((o) => (
                  <label key={o}><input type="radio" name="scope" checked={dataScope === o} onChange={() => setDataScope(o)} />{o}</label>
                ))}
              </div>
            </div>
            <label className="pk-field"><span>备注</span>
              <textarea rows={3} value={permRemark} placeholder="请输入备注" onChange={(e) => setPermRemark(e.target.value)} />
            </label>
          </div>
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
