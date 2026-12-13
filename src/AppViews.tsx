import { useUi } from './ui/UiProvider'
import NoticeListPage from './components/pages/NoticeListPage'
import NoticeDetailPage from './components/pages/NoticeDetailPage'
import TodoListPage from './components/pages/TodoListPage'
import TodoDetailPage from './components/pages/TodoDetailPage'
import EntranceGuardPage from './components/pages/EntranceGuardPage'
import SmartPassModulePage from './components/pages/SmartPassModulePage'
import HardwarePage from './components/pages/HardwarePage'
import SpaceManagePage from './components/pages/SpaceManagePage'
import SmartCanteenPage from './components/pages/SmartCanteenPage'
import SecurityPage from './components/pages/SecurityPage'
import CarbonPage from './components/pages/CarbonPage'
import { AttendanceModule, EnvironmentModule, VehicleModule, PdaPage } from './components/pages/SmartOfficePages'
import { CockpitModule, WorkOrderModule } from './components/pages/SmartOperationsPages'
import { DormModule, ChargingModule, MediaModule, ServiceSimpleModule } from './components/pages/SmartServicePages'
import FaceRecognitionPage from './components/pages/FaceRecognitionPage'
import IotPlatformPage from './components/pages/IotPlatformPage'
import { AssetCenterPage, ScreenCenterPage } from './components/pages/CenterPages'
import { LoginPage } from './components/UserMenuPages'
import ParkAdminApp from './components/parkadmin/ParkAdminApp'
import BigScreen from './components/bigscreen/BigScreen'

export default function AppViews() {
  const { view } = useUi()
  if (!view) return null

  switch (view.name) {
    case 'noticeList':
      return <NoticeListPage />
    case 'noticeDetail':
      return <NoticeDetailPage id={view.id} />
    case 'todoList':
      return <TodoListPage initialTab={view.tab} />
    case 'todoDetail':
      return <TodoDetailPage id={view.id} />
    case 'entranceGuard':
      return <EntranceGuardPage />
    case 'smartPass':
      return <SmartPassModulePage module={view.module} page={view.page} />
    case 'hardware':
      return <HardwarePage page={view.page} />
    case 'spaceManage':
      return <SpaceManagePage page={view.page} />
    case 'smartCanteen':
      return <SmartCanteenPage page={view.page} />
    case 'security':
      return <SecurityPage page={view.page} />
    case 'carbon':
      return <CarbonPage page={view.page} />
    case 'attendance':
      return <AttendanceModule page={view.page} />
    case 'environment':
      return <EnvironmentModule page={view.page} />
    case 'vehicle':
      return <VehicleModule page={view.page} />
    case 'dorm':
      return <DormModule page={view.page} />
    case 'media':
      return <MediaModule page={view.page} />
    case 'charging':
      return <ChargingModule page={view.page} />
    case 'serviceSimple':
      return <ServiceSimpleModule module={view.module} />
    case 'pda':
      return <PdaPage />
    case 'cockpit':
      return <CockpitModule page={view.page} />
    case 'workorder':
      return <WorkOrderModule page={view.page} />
    case 'face':
      return <FaceRecognitionPage page={view.page} />
    case 'iot':
      return <IotPlatformPage page={view.page} />
    case 'screen':
      return <ScreenCenterPage />
    case 'asset':
      return <AssetCenterPage />
    case 'parkAdmin':
      return <ParkAdminApp />
    case 'bigScreen':
      return <BigScreen />
    case 'login':
      return <LoginPage />
    default:
      return null
  }
}
