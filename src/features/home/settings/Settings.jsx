import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { FaMagnifyingGlass, FaRotateLeft } from 'react-icons/fa6'
import Home from '../Home'
import settingsData from './data'

const wallpapers = ['/wallpaper.jpg', '/wall.jpg', '/mortal.jpg', '/CJ.jpg']
const defaults = {
  theme: 'Dark', accent: '#38bdf8', brightness: 80, volume: 65,
  notifications: true, bluetooth: true, wifi: true, airplane: false,
  nightLight: false, animations: true, transparency: true, gameMode: true,
  location: false, microphone: true, camera: true, clipboard: true,
  batterySaver: false, startupApps: true, textSize: '100%', language: 'English (United States)',
  timeFormat: '12-hour', updates: true, wallpaper: '/wallpaper.jpg',
}
const readPreferences = () => {
  try { return { ...defaults, ...JSON.parse(localStorage.getItem('desktop-settings') || '{}') } }
  catch { return defaults }
}

function Settings({ wallpaper, onWallpaperChange }) {
  const navigate = useNavigate()
  const [section, setSection] = useState('System')
  const [query, setQuery] = useState('')
  const [prefs, setPrefs] = useState(readPreferences)
  const [notice, setNotice] = useState('')
  const [maximized, setMaximized] = useState(false)

  useEffect(() => {
    localStorage.setItem('desktop-settings', JSON.stringify(prefs))
    document.documentElement.style.setProperty('--settings-accent', prefs.accent)
    document.documentElement.dataset.theme = prefs.theme.toLowerCase()
  }, [prefs])
  useEffect(() => {
    if (prefs.wallpaper !== wallpaper) onWallpaperChange?.(prefs.wallpaper)
  }, [])
  const update = (key, value) => setPrefs((current) => ({ ...current, [key]: value }))
  const flash = (message) => { setNotice(message); window.setTimeout(() => setNotice(''), 2200) }
  const sections = useMemo(() => settingsData.map(({ title }) => title), [])
  const selected = settingsData.find((item) => item.title === section)
  const filtered = selected.settings.filter((item) => `${item.title} ${item.description}`.toLowerCase().includes(query.toLowerCase()))

  const toggleKey = (title) => ({
    Notifications: 'notifications', Bluetooth: 'bluetooth', WiFi: 'wifi', 'Airplane mode': 'airplane',
    'Night light': 'nightLight', Animations: 'animations', Transparency: 'transparency',
    'Game Mode': 'gameMode', Location: 'location', Microphone: 'microphone', Camera: 'camera',
    Clipboard: 'clipboard', 'Battery saver': 'batterySaver', 'Startup apps': 'startupApps',
    'Automatic updates': 'updates',
  })[title]

  const controlFor = (title) => {
    const key = toggleKey(title)
    if (key) return <button type="button" role="switch" aria-checked={Boolean(prefs[key])} aria-label={`${title}: ${prefs[key] ? 'on' : 'off'}`} onClick={() => update(key, !prefs[key])} className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${prefs[key] ? 'bg-[var(--settings-accent)]' : 'bg-white/20'}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${prefs[key] ? 'left-6' : 'left-1'}`} /></button>
    if (title === 'Brightness' || title === 'Volume') {
      const settingKey = title.toLowerCase()
      return <div className="flex items-center gap-3"><input aria-label={title} type="range" min="0" max="100" value={prefs[settingKey]} onChange={(e) => update(settingKey, Number(e.target.value))} className="w-28 accent-[var(--settings-accent)]"/><span className="w-9 text-right text-xs text-white/60">{prefs[settingKey]}%</span></div>
    }
    if (title === 'Theme') return <select value={prefs.theme} onChange={(e) => update('theme', e.target.value)} className="rounded-md border border-white/15 bg-[#292929] px-2 py-1.5 text-sm"><option>Dark</option><option>Light</option><option>System</option></select>
    if (title === 'Text size') return <select value={prefs.textSize} onChange={(e) => update('textSize', e.target.value)} className="rounded-md border border-white/15 bg-[#292929] px-2 py-1.5 text-sm"><option>100%</option><option>110%</option><option>125%</option><option>150%</option></select>
    if (title === 'Language & region') return <select value={prefs.language} onChange={(e) => update('language', e.target.value)} className="max-w-36 rounded-md border border-white/15 bg-[#292929] px-2 py-1.5 text-xs"><option>English (United States)</option><option>English (United Kingdom)</option><option>Español</option><option>فارسی</option></select>
    if (title === 'Date & time') return <select value={prefs.timeFormat} onChange={(e) => update('timeFormat', e.target.value)} className="rounded-md border border-white/15 bg-[#292929] px-2 py-1.5 text-sm"><option>12-hour</option><option>24-hour</option></select>
    if (title === 'Colors') return <label className="flex cursor-pointer items-center gap-2 text-xs text-white/65">Accent<input aria-label="Accent color" type="color" value={prefs.accent} onChange={(e) => update('accent', e.target.value)} className="h-8 w-9 cursor-pointer rounded border-0 bg-transparent"/></label>
    if (title === 'Check for updates') return <button type="button" onClick={() => flash('You’re up to date')} className="rounded-md bg-[var(--settings-accent)] px-3 py-2 text-xs font-semibold text-slate-950">Check</button>
    if (title === 'Your info') return <span className="text-xs text-white/60">CJ Shah</span>
    return <span className="text-xs text-white/40">Ready</span>
  }

  return <div className="fixed inset-0 z-50 text-white">
    <div className="absolute inset-0"><Home wallpaper={wallpaper}/></div>
    <main className={`${maximized ? 'absolute inset-0' : 'absolute left-1/2 top-1/2 h-[min(86vh,54rem)] w-[min(94vw,76rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl'} ${prefs.theme === 'Light' ? 'border-slate-300 bg-slate-100 text-slate-900 [&_aside]:border-slate-300 [&_article]:border-slate-300 [&_article]:bg-slate-900/[0.04] [&_article_p]:text-slate-600 [&_header]:bg-white/80 [&_header]:text-slate-900 [&_select]:bg-white' : 'border-white/15 bg-[#1b1b1d]/95 text-white'} flex flex-col overflow-hidden border shadow-2xl backdrop-blur-xl`}>
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-white/10 bg-black/20 px-5"><h1 className="font-medium">Settings</h1><div className="flex"><button aria-label="Minimize settings" className="px-4 py-2 hover:bg-white/10" onClick={() => navigate('/home')}>−</button><button aria-label="Maximize settings" className="px-4 py-2 hover:bg-white/10" onClick={() => setMaximized((value) => !value)}>□</button><button aria-label="Close settings" className="px-4 py-2 hover:bg-red-600" onClick={() => navigate('/home')}>×</button></div></header>
      <div className="flex min-h-0 flex-1">
        <aside className="flex w-60 shrink-0 flex-col border-r border-white/10 p-4 sm:w-64"><img src="/CJ.jpg" alt="CJ Shah" className="mb-3 h-12 w-12 rounded-full object-cover"/><p className="mb-5 text-sm font-medium">CJ Shah</p><label className="mb-4 flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-2"><FaMagnifyingGlass className="text-sm text-white/50"/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a setting" className="min-w-0 bg-transparent text-sm outline-none placeholder:text-white/45"/></label><nav className="min-h-0 flex-1 space-y-1 overflow-y-auto">{sections.map((item) => <button key={item} onClick={() => setSection(item)} className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-white/10 ${section === item ? 'bg-white/10 before:mr-2 before:inline-block before:h-4 before:w-1 before:rounded-full before:bg-[var(--settings-accent)] before:align-middle' : ''}`}>{item}</button>)}</nav><button className="mt-3 flex items-center gap-2 rounded-md px-3 py-2 text-left text-xs text-white/55 hover:bg-white/10 hover:text-white" onClick={() => { setPrefs(defaults); onWallpaperChange?.(defaults.wallpaper); flash('Settings restored') }}><FaRotateLeft/>Reset all settings</button></aside>
        <section className="min-w-0 flex-1 overflow-y-auto p-5 sm:p-8"><div className="mx-auto max-w-4xl"><h2 className="text-2xl font-semibold">{selected.title}</h2><p className="mb-6 mt-1 text-sm text-white/55">{selected.description}</p><div className="grid gap-3 sm:grid-cols-2">{filtered.map(({ title, description }) => <article key={title} className="flex min-h-24 items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.045] p-4 transition-colors hover:bg-white/[0.075]"><div className="min-w-0"><h3 className="font-medium">{title}</h3><p className="mt-1 text-sm leading-5 text-white/55">{description}</p></div>{controlFor(title)}</article>)}</div>{filtered.length === 0 && <p className="rounded-lg border border-white/10 p-6 text-sm text-white/60">No settings match “{query}” in {section}.</p>}
          {section === 'Personalization' && <div className="mt-7"><h3 className="mb-3 text-lg font-medium">Choose your wallpaper</h3><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{wallpapers.map((picture) => <button key={picture} type="button" aria-pressed={wallpaper === picture} onClick={() => { onWallpaperChange?.(picture); update('wallpaper', picture) }} className={`overflow-hidden rounded-lg border-2 text-left transition-colors ${wallpaper === picture ? 'border-[var(--settings-accent)]' : 'border-white/10 hover:border-white/40'}`}><img src={picture} alt={`${picture.slice(1)} wallpaper preview`} className="h-24 w-full object-cover"/><span className="block px-2 py-1.5 text-sm">{picture.slice(1)}</span></button>)}</div></div>}
          {section === 'System' && <div className="mt-6 rounded-lg border border-white/10 bg-white/[0.035] p-4"><p className="text-sm font-medium">About this device</p><p className="mt-2 text-xs text-white/55">My Desktop · Desktop OS · Version 1.0</p></div>}
        </div></section>
      </div>
      {notice && <div role="status" className="absolute bottom-5 right-5 rounded-lg border border-white/10 bg-[#303033] px-4 py-3 text-sm shadow-xl">{notice}</div>}
    </main>
  </div>
}

export default Settings
