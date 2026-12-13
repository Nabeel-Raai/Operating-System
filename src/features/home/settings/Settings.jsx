import { useState } from 'react'
import { useNavigate } from 'react-router'
import Home from "../Home"
import settingsData from './data'

function SettingsContent({ section }) {
  const sectionData = settingsData.find((item) => item.title === section)
  return (
    <>
      <h2 className="mb-2 text-2xl font-semibold">{sectionData.title}</h2>
      <p className="mb-6 text-sm text-white/60">{sectionData.description}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {sectionData.settings.map((setting) => (
          <Setting title={setting.title} description={setting.description} />
        ))}
      </div>
    </>
  )
}



function Setting({ title, description }) {
  return <article className="rounded-lg border border-white/10 bg-white/5 p-4"><h3 className="font-medium">{title}</h3><p className="mt-1 text-sm text-white/60">{description}</p></article>
}

function Settings() {
  const [isMaximized, setIsMaximized] = useState(false);
  const [activeSection, setActiveSection] = useState('System')
  const navigate = useNavigate()

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0"><Home /></div>
      <main className={`${isMaximized ? "absolute inset-0 h-screen w-screen" : "absolute left-1/2 top-1/2 h-[84vh] w-[88vw] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-white/20 shadow-2xl"} overflow-hidden bg-[#202020] text-white`}>
        <header className="flex h-12 items-center justify-between bg-black/40">
          <h1 className="font-medium m-5">Settings</h1>
          <div className="flex items-center ">
            <button type="button" className="rounded px-6 py-2 hover:bg-white/10 text-3xl" onClick={() => navigate('/home')}>-</button>
            <button type="button" className="rounded px-6 py-2 pb-3 hover:bg-white/10 text-2xl" onClick={() => setIsMaximized((maximized) => !maximized)}>□</button>
            <button type="button" className="rounded px-6 py-2 hover:bg-red-700 text-2xl" onClick={() => navigate('/home')}>×</button>
          </div>
        </header>
        <div className="flex h-[calc(100%-3rem)] min-h-0">
          <aside className="w-64 shrink-0 overflow-y-auto border-r border-white/10 p-4">
            <img src="/CJ.jpg" alt="CJ Shah" className="mb-5 h-12 w-12 rounded-full object-cover" />
            <p className="mb-4 text-sm font-medium">CJ Shah</p>
            <nav className="flex flex-col gap-1">
              <button onClick={() => setActiveSection('System')} className={`rounded-md px-3 py-2 text-left text-sm hover:bg-white/10 ${activeSection === 'System' ? 'bg-white/10' : ''}`}>System</button>
              <button onClick={() => setActiveSection('Bluetooth & devices')} className={`rounded-md px-3 py-2 text-left text-sm hover:bg-white/10 ${activeSection === 'Bluetooth & devices' ? 'bg-white/10' : ''}`}>Bluetooth & devices</button>
              <button onClick={() => setActiveSection('Network & internet')} className={`rounded-md px-3 py-2 text-left text-sm hover:bg-white/10 ${activeSection === 'Network & internet' ? 'bg-white/10' : ''}`}>Network & internet</button>
              <button onClick={() => setActiveSection('Personalization')} className={`rounded-md px-3 py-2 text-left text-sm hover:bg-white/10 ${activeSection === 'Personalization' ? 'bg-white/10' : ''}`}>Personalization</button>
              <button onClick={() => setActiveSection('Apps')} className={`rounded-md px-3 py-2 text-left text-sm hover:bg-white/10 ${activeSection === 'Apps' ? 'bg-white/10' : ''}`}>Apps</button>
              <button onClick={() => setActiveSection('Accounts')} className={`rounded-md px-3 py-2 text-left text-sm hover:bg-white/10 ${activeSection === 'Accounts' ? 'bg-white/10' : ''}`}>Accounts</button>
              <button onClick={() => setActiveSection('Time & language')} className={`rounded-md px-3 py-2 text-left text-sm hover:bg-white/10 ${activeSection === 'Time & language' ? 'bg-white/10' : ''}`}>Time & language</button>
              <button onClick={() => setActiveSection('Gaming')} className={`rounded-md px-3 py-2 text-left text-sm hover:bg-white/10 ${activeSection === 'Gaming' ? 'bg-white/10' : ''}`}>Gaming</button>
              <button onClick={() => setActiveSection('Accessibility')} className={`rounded-md px-3 py-2 text-left text-sm hover:bg-white/10 ${activeSection === 'Accessibility' ? 'bg-white/10' : ''}`}>Accessibility</button>
              <button onClick={() => setActiveSection('Privacy & security')} className={`rounded-md px-3 py-2 text-left text-sm hover:bg-white/10 ${activeSection === 'Privacy & security' ? 'bg-white/10' : ''}`}>Privacy & security</button>
              <button onClick={() => setActiveSection('Windows Update')} className={`rounded-md px-3 py-2 text-left text-sm hover:bg-white/10 ${activeSection === 'Windows Update' ? 'bg-white/10' : ''}`}>Windows Update</button>
            </nav>
          </aside>
          <section className="min-w-0 flex-1 overflow-y-auto p-6"><SettingsContent section={activeSection} /></section>
        </div>
      </main>
    </div>
  )
}

export default Settings
