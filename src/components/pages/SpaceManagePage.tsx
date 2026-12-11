import { useEffect, useState, type CSSProperties } from 'react'
import { Ruler, Users } from 'lucide-react'
import { useUi } from '../../ui/UiProvider'
import { AdminShell, Crumb, Pager, Table, link, useClock, type SideItem } from './AdminShell'
import { Btn, Card, Field, Input, Select } from './EntranceGuardSubPages'
import './adminModules.css'

const menu: SideItem[] = [
  { key: 'space', label: '空间管理' },
  { key: 'attendance', label: '考勤机管理' },
  { key: 'env', label: '环境管理' },
  { key: 'vehicle', label: '车辆全生命周期管理' },
  { key: 'cnTest', label: '测试中文' }
]

const treeItems = [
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

const deptBars = [
  ['1', '520'],
  ['2', '477'],
  ['3', '188'],
  ['4', '150'],
  ['5', '123']
]

const idleRooms = [
  ['1', '302', '18'],
  ['2', '测试', '10'],
  ['3', '打石头间', '8'],
  ['4', '测试302', '5'],
  ['5', '701', '5'],
  ['6', '202号房间', '5'],
  ['7', '101号房间', '5'],
  ['8', '18栋0704', '4'],
  ['9', '701', '2'],
  ['10', '测试301', '2']
]

const roomRows = [
  ['1', '701', '3#7F', '100m²', '5/10（个）', '50%', '在用', '欣旺达电子股份有限公司', '办公室', '2025-07-22 11:43:51'],
  ['2', '302', '4#3F', '250m²', '18/36（个）', '50%', '在用', 'null,null', '办公室', '2025-07-17 11:28:57'],
  ['3', '301', '4#3F', '100m²', '20/20（个）', '100%', '在用', 'null,null', '办公室', '2025-06-19 16:13:15'],
  ['4', '打石头间', '区域测试空间测试名称', '200m²', '2/10（个）', '20%', '在用', 'null', '办公室', '2025-06-16 09:55:57'],
  ['5', '18栋0704', '区域测试空间测试宿舍', '100m²', '6/10（个）', '60%', '在用', 'null', '办公室', '2025-06-16 09:50:20'],
  ['6', '测试', '0604测试楼测试', '300m²', '20/30（个）', '67%', '在用', 'null', '高管宿舍', '2025-06-04 15:21:18'],
  ['7', '402', '1#4F', '200m²', '1/2（个）', '50%', '闲置', 'null', '办公室', '2025-03-11 14:44:12'],
  ['8', '701', '1#7F', '100m²', '8/10（个）', '80%', '在用', 'null', '办公室', '2025-02-24 14:20:47'],
  ['9', '601', '1#6F', '200m²', '1/1（个）', '100%', '闲置', 'null', '办公室', '2025-02-12 14:23:12'],
  ['10', '501', '1#5F', '200m²', '1/1（个）', '100%', '闲置', 'null', '办公室', '2025-02-12 14:22:17'],
  ['11', '401', '1#4F', '200m²', '1/1（个）', '100%', '闲置', 'null', '办公室', '2025-02-12 14:18:19'],
  ['12', '301', '1#3F', '100m²', '10/10（个）', '100%', '在用', 'null', '办公室', '2025-02-11 17:13:38'],
  ['13', '7-11', '4#7F', '100m²', '1/1（个）', '100%', '闲置', 'null', '办公室', '2025-01-13 11:37:23'],
  ['14', '102号房间', '2#1F', '100m²', '3/3（个）', '100%', '在用', 'null,null', '男宿舍', '2025-01-13 11:34:01'],
  ['15', '202号房间', '2#2F', '100m²', '5/10（个）', '50%', '在用', 'null', '办公室', '2025-01-07 09:39:11'],
  ['16', '101号房间', '2#1F', '100m²', '5/10（个）', '50%', '在用', 'null', '办公室', '2025-01-02 14:15:45'],
  ['17', '测试302', '区域测试空间测试宿舍', '100m²', '15/20（个）', '75%', '闲置', 'null,null', '仓库', '2025-01-02 10:55:21'],
  ['18', '测试301', '区域测试空间测试宿舍', '100m²', '12/14（个）', '86%', '在用', 'null', '办公室', '2025-01-02 10:46:26']
]

export default function SpaceManagePage({ page: init }: { page: string }) {
  const [page, setPage] = useState(init || 'dashboard')
  useEffect(() => setPage(init || 'dashboard'), [init])
  const { closeView, notify, navigate } = useUi()
  const clock = useClock()

  const onMenu = (key: string) => {
    if (key === 'space') navigate({ name: 'spaceManage', page: 'dashboard' })
    else if (key === 'attendance') navigate({ name: 'attendance', page: 'dashboard' })
    else if (key === 'env') navigate({ name: 'environment', page: 'dashboard' })
    else if (key === 'vehicle') navigate({ name: 'vehicle', page: 'dashboard' })
    else if (key === 'cnTest') navigate({ name: 'spaceManage', page: 'test' })
  }

  return (
    <AdminShell tab="智慧办公" menu={menu} active={page === 'test' ? 'cnTest' : 'space'} onMenu={onMenu} wideNav>
      {page === 'room' ? (
        <RoomPage onBack={() => setPage('dashboard')} closeView={closeView} notify={notify} />
      ) : page === 'test' ? (
        <div className="adm-light">
          <Crumb items={[{ label: '首页', onClick: closeView }, { label: '测试中文', onClick: () => setPage('dashboard') }]} />
          <Card>
            <div className="adm-toolbar"><b>测试中文</b><div className="adm-toolbar__right"><Btn kind="primary" onClick={() => notify('新增测试数据')}>新 增</Btn></div></div>
            <Table cols={['序号', '名称', '状态', '更新时间'].map((l) => ({ label: l, width: l === '序号' ? '60px' : 'minmax(0,1fr)' }))} rows={[]} />
            <Pager total={0} pageSize={10} pages={1} />
          </Card>
        </div>
      ) : (
        <div className="adm-main">
          <div className="adm-sub">
            <div className="adm-sub__brand">
              <b>SUNWODA</b>
              <i>欣旺达</i>
            </div>
            <div className="adm-sub__title">空间管理</div>
            <div className="adm-sub__right">
              <label className="eg-search">
                <input placeholder="搜索房间 / 部门" />
              </label>
              <span className="eg-clock">{clock.time}</span>
            </div>
          </div>

          <main className="eg-stage adm-stage">
            <div className="adm-mapblur" aria-hidden="true" />
            <div className="adm-map" aria-hidden="true" />
            <div className="adm-mapshade" aria-hidden="true" />
            <button className="adm-float-btn" onClick={() => setPage('room')}>
              房间信息维护
            </button>
            <div className="adm-chip adm-chip--info" style={{ left: '33%', top: '1%' }}>
              <span className="adm-chip__label">2#</span>
              <span className="adm-chip__line">房间数<b>5</b>(间)</span>
              <span className="adm-chip__line">工位数<b>10/23</b>(空闲/总数)</span>
            </div>

            <section className="eg-panels">
              <div className="eg-panel">
                <h3>办公房间使用情况</h3>
                <div className="adm-usage">
                  <span className="adm-usage__ico">
                    <Users size={17} />
                  </span>
                  <div className="adm-usage__num">
                    <b>199</b>
                    <i>个</i>
                    <div className="adm-usage__legend">
                      <span>
                        在用 <b>134</b>个 <em>68%</em>
                      </span>
                      <span>
                        闲置 <b>65</b>个 <em>32%</em>
                      </span>
                    </div>
                  </div>
                  <div className="adm-ring" style={{ '--p': 68 } as CSSProperties}>
                    <b>68%</b>
                  </div>
                </div>
                <div className="adm-usage">
                  <span className="adm-usage__ico">
                    <Ruler size={17} />
                  </span>
                  <div className="adm-usage__num">
                    <b>2650</b>
                    <i>m²</i>
                    <div className="adm-usage__legend">
                      <span>
                        在用 <b>1650</b>m² <em>62%</em>
                      </span>
                      <span>
                        闲置 <b>1000</b>m² <em>38%</em>
                      </span>
                    </div>
                  </div>
                  <div className="adm-ring" style={{ '--p': 62 } as CSSProperties}>
                    <b>62%</b>
                  </div>
                </div>
              </div>

              <div className="eg-panel">
                <h3>部门面积使用排行榜（TOP5）</h3>
                <div className="adm-rankrows">
                  {deptBars.map(([no, val]) => (
                    <div className="adm-rankrow" key={no + val}>
                      <span className="adm-rankrow__no">{no}</span>
                      <span className="adm-rankrow__bar">
                        <i style={{ width: `${(Number(val) / 520) * 100}%` }} />
                      </span>
                      <span className="adm-rankrow__val">{val}㎡</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="eg-panel">
                <h3>房间工位空闲排行榜（TOP10）</h3>
                <div className="adm-rankrows">
                  {idleRooms.map(([no, name, val]) => (
                    <div className="adm-rankrow adm-rankrow--named" key={no + name}>
                      <span className="adm-rankrow__no">{no}</span>
                      <span className="adm-rankrow__name">{name}</span>
                      <span className="adm-rankrow__bar">
                        <i style={{ width: `${(Number(val) / 18) * 100}%` }} />
                      </span>
                      <span className="adm-rankrow__val">{val}个</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </main>
        </div>
      )}
    </AdminShell>
  )
}

function RoomPage({
  onBack,
  closeView,
  notify
}: {
  onBack: () => void
  closeView: () => void
  notify: (m: string) => void
}) {
  const [active, setActive] = useState(0)

  return (
    <div className="adm-light">
      <Crumb items={[{ label: '首页', onClick: closeView }, { label: '空间管理', onClick: onBack }, { label: '房间信息维护' }]} />
      <div className="adm-split">
        <aside className="adm-tree">
          <div className="adm-tree__search">
            <input placeholder="请输入关键字进行搜索" />
            <button onClick={() => notify('已按关键字检索区域')}>查询</button>
          </div>
          {treeItems.map((t, i) => (
            <button key={t} className={`adm-tree__item${i === active ? ' is-active' : ''}`} onClick={() => setActive(i)}>
              {t}
            </button>
          ))}
        </aside>

        <div className="adm-split__main">
          <Card>
            <div className="eg2-filters eg2-filters--wrap">
              <Field label="房间号："><Input placeholder="请输入" /></Field>
              <Field label="房间状态："><Select /></Field>
              <div className="eg2-filters__btns">
                <Btn onClick={() => notify('已重置查询条件')}>重 置</Btn>
                <Btn kind="primary" onClick={() => notify('查询完成：共 18 个房间')}>查 询</Btn>
                <Btn kind="link" onClick={() => notify('展开更多筛选条件')}>展开 ∨</Btn>
              </div>
            </div>
            <div className="adm-summary">
              <div>房间总数<b>18</b>个</div>
              <div>在用<b>12</b>个 <i>在用数量占比66.67%</i></div>
              <div>空闲<b>6</b>个 <i>闲置数量占比33.33%</i></div>
              <div>总面积<b>2650</b>m²</div>
              <div>已用<b>1650</b>m² <i>使用率62.26%</i></div>
              <div>空闲<b>1000</b>m² <i>空闲率37.74%</i></div>
            </div>
            <div className="adm-toolbar">
              <b>房间列表</b>
              <div className="adm-toolbar__right">
                <Btn onClick={() => notify('正在导出房间数据…')}>导 出</Btn>
              </div>
            </div>
            <Table
              minWidth={1000}
              cols={[
                { label: '序号', width: '40px' },
                { label: '房间号', width: '70px' },
                { label: '所属楼栋/楼层', width: '110px' },
                { label: '房间面积', width: '65px' },
                { label: '房间工位（空闲/总数）', width: '105px' },
                { label: '面积使用率', width: '60px' },
                { label: '房间状态', width: '55px' },
                { label: '使用部门', width: '130px' },
                { label: '房间性质', width: '55px' },
                { label: '创建时间', width: '130px' },
                { label: '操作', width: '45px' }
              ]}
              rows={roomRows.map((r) => [...r, link('编辑', () => notify('打开房间编辑窗口'))])}
            />
            <Pager total={18} pageSize={20} pages={1} />
          </Card>
        </div>
      </div>
    </div>
  )
}
