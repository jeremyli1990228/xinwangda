import './smartPassModules.css'

export type ModuleKey = 'visitor' | 'parking' | 'elevator'

/* ---------------- 智慧访客 ---------------- */
export function VisitorStage({ onOpen }: { onOpen: (p: string) => void }) {
  return (
    <>
      <div className="eg-stage__blur eg-stage__blur--visitor" aria-hidden="true" />
      <div className="eg-stage__map eg-stage__map--visitor" aria-hidden="true" />
      <section className="eg-panels">
        <div className="eg-panel">
          <h3>今日概况</h3>
          <div className="eg-kpis">
            {[
              ['今日预约总数', '0'],
              ['访客人数', '0'],
              ['VIP访客人数', '0'],
              ['今日离园访客数', '0'],
              ['今日在园访客人数', '0']
            ].map(([k, v]) => (
              <div className="eg-kpi" key={k}>
                <span>{k}</span>
                <b>{v}<i>人</i></b>
              </div>
            ))}
          </div>
        </div>
        <div className="eg-panel">
          <h3>今日被访部门（TOP10）</h3>
          <div className="eg-mini">
            <div className="eg-mini__head"><span>序号</span><span>被访部门</span><span>次数</span></div>
            <div className="eg-mini__empty"><i />暂无数据</div>
          </div>
        </div>
        <div className="eg-panel">
          <h3>今日预约到访情况</h3>
          <div className="eg-donut">
            <div className="eg-donut__ring"><span>0%</span></div>
            <div className="eg-donut__legend">
              <div><i className="c1" />已到访人 <b>0</b> 人 <em>0%</em></div>
              <div><i className="c2" />未到访人 <b>0</b> 人 <em>0%</em></div>
            </div>
          </div>
        </div>
      </section>
      <aside className="eg-right">
        <div className="eg-stats">
          {[
            ['全部（件）', '3', 'blue'],
            ['在线（件）', '0', 'green'],
            ['故障（件）', '0', 'gold'],
            ['离线（件）', '3', 'red']
          ].map(([k, v, tone]) => (
            <div className={`eg-stat eg-stat--${tone}`} key={k}><span>{k}</span><b>{v}</b><i /></div>
          ))}
        </div>
        <div className="eg-actions">
          {[
            ['设备管理', 'device'],
            ['预约记录', 'reservation'],
            ['访客记录', 'visitor'],
            ['来访人员', 'analysis']
          ].map(([label, page]) => (
            <button key={label} onClick={() => onOpen(page)}>{label}</button>
          ))}
        </div>
      </aside>
    </>
  )
}

/* ---------------- 智慧停车 ---------------- */
export function ParkingStage({ onOpen }: { onOpen: (p: string) => void }) {
  return (
    <>
      <div className="eg-stage__blur eg-stage__blur--parking" aria-hidden="true" />
      <div className="eg-stage__map eg-stage__map--parking" aria-hidden="true" />
      <div className="eg-park-kpis">
        <div className="eg-park-kpi">
          <div><span>负二层车位</span><b>375</b><em>↑</em></div>
          <div><span>车位占用</span><b>289</b></div>
          <div><span>车位空闲</span><b>86</b><em>↑</em></div>
        </div>
        <div className="eg-park-kpi">
          <span>长时停留车辆告警</span>
          <b>303</b><em>↑</em>
        </div>
        <div className="eg-park-kpi eg-park-kpi--ring">
          <div className="eg-ring"><span>77.07<em>%</em></span></div>
          <span>车位使用率</span>
        </div>
      </div>
      <section className="eg-panels eg-panels--park">
        <div className="eg-panel">
          <h3>车场概况</h3>
          <div className="eg-grid3">
            {[
              ['总车位', '788'], ['车位占用', '499'], ['车位空闲', '289'],
              ['充电桩总车位', '-'], ['充电桩车位占用', '-'], ['充电桩车位空闲', '-'],
              ['今日入园车辆', '0'], ['今日出园车辆', '0'], ['在园车辆', '499']
            ].map(([k, v]) => (
              <div key={k}><span>{k}</span><b>{v}</b></div>
            ))}
          </div>
          <div className="eg-line-kpi"><span>长期停留车辆告警总数</span><b>490</b></div>
        </div>
        <div className="eg-panel">
          <h3>停车权限统计</h3>
          <div className="eg-grid3 eg-grid3--perm">
            {[['入园停车权限总人数', '1543', '人'], ['B类车权限总人数', '118', '人'], ['免检车权限总人数', '268', '人']].map(([k, v, u]) => (
              <div key={k}><span>{k}</span><b>{v}</b><i>{u}</i></div>
            ))}
          </div>
          <div className="eg-line-kpi"><span>今日权益变更人数</span><b>1</b><i>个</i></div>
        </div>
        <div className="eg-panel">
          <h3>车辆类型统计</h3>
          <div className="eg-legend">
            {['临时车', '访客车', 'A类车', 'B类车', '免检车', 'C类车', 'D类车'].map((t, i) => (
              <span key={t}><i className={`s${i + 1}`} />{t}</span>
            ))}
          </div>
          <div className="eg-bars">
            <div><span>今日入园车辆</span><i /></div>
            <div><span>今日出园车辆</span><i /></div>
          </div>
        </div>
      </section>
      <aside className="eg-right eg-right--park">
        <div className="eg-stats eg-stats--park">
          {[['全部', '13344', '件'], ['在线', '840', '件'], ['离线', '12504', '件']].map(([k, v, u]) => (
            <div className="eg-stat eg-stat--blue" key={k}><span>{k}</span><b>{v}</b><i>{u}</i></div>
          ))}
        </div>
        <div className="eg-video">
          <h4>实时视频监控</h4>
          <div className="eg-video__box"><span className="eg-video__spin" /></div>
          <div className="eg-video__tabs"><span className="is-active">视频</span><span>查看历史 ›</span></div>
          <div className="eg-video__meta"><span>大华视频监控</span><em>在线</em><em>离线 8391250</em></div>
        </div>
        <div className="eg-actions">
          {[
            ['设备管理', 'device'],
            ['停车场视频监控', 'video'],
            ['车辆通行记录', 'access'],
            ['在园车辆', 'car'],
            ['车辆统计分析', 'statistics'],
            ['车辆白名单', 'white']
          ].map(([label, page]) => (
            <button key={label} onClick={() => onOpen(page)}>{label}</button>
          ))}
        </div>
      </aside>
    </>
  )
}

/* ---------------- 智慧梯控 ---------------- */
export function ElevatorStage({ onOpen }: { onOpen: (p: string) => void }) {
  return (
    <>
      <div className="eg-stage__blur eg-stage__blur--elevator" aria-hidden="true" />
      <div className="eg-stage__map eg-stage__map--elevator" aria-hidden="true" />
      <section className="eg-panels">
        <div className="eg-panel">
          <h3>今日梯控</h3>
          <div className="eg-kpis">
            <div className="eg-kpi"><span>今日系统梯控次数</span><b>10<i>次</i></b></div>
            <div className="eg-kpi"><span>今日刷卡记录</span><b>8<i>次</i></b></div>
          </div>
        </div>
        <div className="eg-panel">
          <h3>实时视频监控</h3>
          <div className="eg-cams">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div className="eg-cam" key={i}>
                <span className="eg-cam__pic" />
                <em>A栋3楼<i>12:06:23</i></em>
              </div>
            ))}
          </div>
        </div>
      </section>
      <aside className="eg-right">
        <div className="eg-stats">
          {[
            ['全部（件）', '20', 'blue'],
            ['在线（件）', '20', 'green'],
            ['故障（件）', '20', 'gold'],
            ['离线（件）', '20', 'red']
          ].map(([k, v, tone]) => (
            <div className={`eg-stat eg-stat--${tone}`} key={k}><span>{k}</span><b>{v}</b><i /></div>
          ))}
        </div>
        <div className="eg-actions">
          {[
            ['设备管理', 'deviceManage'],
            ['电梯视频监控', 'monitor'],
            ['派梯记录', 'dispatch'],
            ['刷卡记录', 'swipe'],
            ['数据分析', 'analysis']
          ].map(([label, page]) => (
            <button key={label} onClick={() => onOpen(page)}>{label}</button>
          ))}
        </div>
      </aside>
    </>
  )
}

export const moduleMeta: Record<ModuleKey, { title: string; search: string }> = {
  visitor: { title: '智慧访客', search: '搜索设备 / 人员' },
  parking: { title: '智慧停车', search: '搜索设备 / 车牌' },
  elevator: { title: '智慧梯控', search: '请输入设备编号' }
}
