import { useUi } from './ui/UiProvider'
import NoticeListPage from './components/pages/NoticeListPage'
import NoticeDetailPage from './components/pages/NoticeDetailPage'
import TodoListPage from './components/pages/TodoListPage'
import TodoDetailPage from './components/pages/TodoDetailPage'
import EntranceGuardPage from './components/pages/EntranceGuardPage'
import SmartPassModulePage from './components/pages/SmartPassModulePage'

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
    default:
      return null
  }
}
