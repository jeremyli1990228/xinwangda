import { useState } from 'react'
import { useUi } from '../../ui/UiProvider'
import { adminTabs, goAdminTab } from './AdminShell'
import { BizHomeBtn, BizUserMenu } from './BizHeader'
import { ElevatorStage, ParkingStage, VisitorStage, moduleMeta, type ModuleKey } from './SmartPassDashboards'
import {
  ElevatorAnalysisPage,
  ElevatorDevicePage,
  ElevatorDispatchPage,
  ElevatorMonitorPage,
  ElevatorRunLogPage,
  ElevatorSwipePage,
  ParkingAccessPage,
  ParkingCarPage,
  ParkingDevicePage,
  ParkingStatisticsPage,
  ParkingVideoPage,
  ParkingWhitePage,
  VisitorAnalysisPage,
  VisitorDevicePage,
  VisitorRecordsPage,
  VisitorReservationPage
} from './SmartPassLists'
import './entranceGuard.css'

const side = [
  { key: 'guard', label: '智慧门禁' },
  { key: 'visitor', label: '智慧访客' },
  { key: 'parking', label: '智慧停车' },
  { key: 'elevator', label: '智慧梯控' }
]

const pageTitles: Record<ModuleKey, Record<string, string>> = {
  visitor: { device: '设备管理', reservation: '预约记录', visitor: '访客记录', analysis: '来访人员' },
  parking: { device: '设备管理', video: '停车场视频监控', access: '车辆通行记录', car: '在园车辆', statistics: '车辆统计分析', white: '车辆白名单' },
  elevator: { deviceManage: '设备管理', monitor: '电梯视频监控', runLog: '智慧梯控', dispatch: '派梯记录', swipe: '刷卡记录', analysis: '数据分析' }
}

export default function SmartPassModulePage({ module, page: initPage }: { module: ModuleKey; page: string }) {
  const { navigate, closeView } = useUi()
  const [page, setPage] = useState(initPage || 'dashboard')
  const meta = moduleMeta[module]
  const title = pageTitles[module][page] || ''

  const openModule = (key: string) => {
    if (key === 'guard') {
      navigate({ name: 'entranceGuard' })
      return
    }
    navigate({ name: 'smartPass', module: key as ModuleKey, page: 'dashboard' })
    setPage('dashboard')
  }

  const body =
    page === 'dashboard' ? (
      <>
        <div className="eg-sub">
          <div className="eg-sub__title">
            <span className="eg-sub__logo">SUNWODA</span>
            <span>欣旺达</span>
            <em>|</em>
            <b>{meta.title}</b>
          </div>
          <div className="eg-sub__right">
            <label className="eg-search">
              <input placeholder={meta.search} />
            </label>
            <span className="eg-clock">2026-12-10 13:07:19 星期四</span>
          </div>
        </div>
        <div className="eg-body">
          <aside className="eg-side">
            {side.map((s) => (
              <button key={s.key} className={`eg-side__item${s.key === module ? ' is-active' : ''}`} onClick={() => openModule(s.key)}>
                {s.label}
              </button>
            ))}
          </aside>
          <main className="eg-stage">
            {module === 'visitor' && <VisitorStage onOpen={setPage} />}
            {module === 'parking' && <ParkingStage onOpen={setPage} />}
            {module === 'elevator' && <ElevatorStage onOpen={setPage} />}
          </main>
        </div>
      </>
    ) : (
      <div className="eg-body">
        <aside className="eg-side">
          {side.map((s) => (
            <button key={s.key} className={`eg-side__item${s.key === module ? ' is-active' : ''}`} onClick={() => openModule(s.key)}>
              {s.label}
            </button>
          ))}
        </aside>
        <main className="eg-subpage">
          <div className="eg2-crumb">
            <button onClick={closeView}>首页</button>
            <em>/</em>
            <button onClick={() => setPage('dashboard')}>{meta.title}</button>
            {page !== 'runLog' && (
              <>
                <em>/</em>
                <b>{title}</b>
              </>
            )}
          </div>
          {module === 'visitor' && page === 'device' && <VisitorDevicePage />}
          {module === 'visitor' && page === 'reservation' && <VisitorReservationPage />}
          {module === 'visitor' && page === 'visitor' && <VisitorRecordsPage />}
          {module === 'visitor' && page === 'analysis' && <VisitorAnalysisPage />}
          {module === 'parking' && page === 'device' && <ParkingDevicePage />}
          {module === 'parking' && page === 'video' && <ParkingVideoPage />}
          {module === 'parking' && page === 'access' && <ParkingAccessPage />}
          {module === 'parking' && page === 'car' && <ParkingCarPage />}
          {module === 'parking' && page === 'statistics' && <ParkingStatisticsPage />}
          {module === 'parking' && page === 'white' && <ParkingWhitePage />}
          {module === 'elevator' && page === 'deviceManage' && <ElevatorDevicePage />}
          {module === 'elevator' && page === 'monitor' && <ElevatorMonitorPage />}
          {module === 'elevator' && page === 'runLog' && <ElevatorRunLogPage />}
          {module === 'elevator' && page === 'dispatch' && <ElevatorDispatchPage />}
          {module === 'elevator' && page === 'swipe' && <ElevatorSwipePage />}
          {module === 'elevator' && page === 'analysis' && <ElevatorAnalysisPage />}
        </main>
      </div>
    )

  return (
    <div className="eg">
      <header className="eg-head">
        <div className="eg-brand" onClick={closeView} title="返回门户首页">
          <span className="eg-brand__logo">
            SUNWODA
            <i>欣旺达</i>
          </span>
          <span className="eg-brand__name">智慧园区综合管理平台</span>
        </div>
        <BizHomeBtn />
        <nav className="eg-tabs">
          {adminTabs.map((t) => (
            <button
              key={t}
              className={`eg-tab${t === '智慧通行' ? ' is-active' : ''}`}
              onClick={() => {
                if (t !== '智慧通行') goAdminTab(t, navigate)
              }}
            >
              {t}
            </button>
          ))}
        </nav>
        <div className="eg-meta">
          <span>2026年12月10日 星期四 农历初二</span>
          <span className="eg-meta__dot" />
          <BizUserMenu />
        </div>
      </header>
      {body}
    </div>
  )
}
