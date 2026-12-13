import { BrowserRouter, Route, Routes } from 'react-router'
import Power from '../features/power/Power.jsx'
import LockScreen from '../features/lockscreen/LockScreen.jsx'
import Logo from '../features/logo/Logo.jsx'
import Home from '../features/home/Home.jsx'
import FileExplorer from '../features/home/file explorer/FileExplorer.jsx'
import Settings from '../features/home/settings/Settings.jsx'
function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Power/>} />
        <Route path='/power' element={<Power/>} />
        <Route path='/logo' element={<Logo/>} />
        <Route path='/lockscreen' element={<LockScreen/>} />
        <Route path='/home' element={<Home/>} />
        <Route path='/file-explorer' element={<FileExplorer/>} />
        <Route path='/settings' element={<Settings/>} />

      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
