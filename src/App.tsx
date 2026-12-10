import Home17 from './components/home17/Home17'
import AppViews from './AppViews'
import { UiProvider } from './ui/UiProvider'
import { DataProvider } from './ui/DataStore'

export default function App() {
  return (
    <UiProvider>
      <DataProvider>
        <Home17 />
        <AppViews />
      </DataProvider>
    </UiProvider>
  )
}
