import { useState } from "react";
import { useNavigate } from "react-router";
import { FaArrowUpFromBracket, FaBagShopping, FaCalculator, FaChevronRight, FaClock, FaEdge, FaEnvelope, FaFolderOpen, FaGear, FaLinkedin, FaMagnifyingGlass, FaMobileScreenButton, FaPhone, FaPowerOff, FaRegFileImage, FaRegImage, FaRegMessage, } from "react-icons/fa6";

const pinnedApps = [
  { name: "Microsoft Edge", icon: FaEdge, color: "text-cyan-400" },
  { name: "Outlook", icon: FaEnvelope, color: "text-sky-400" },
  { name: "Microsoft Store", icon: FaBagShopping, color: "text-white" },
  { name: "Photos", icon: FaRegImage, color: "text-blue-400" },
  { name: "LinkedIn", icon: FaLinkedin, color: "text-sky-500" },
  { name: "Settings", icon: FaGear, color: "text-slate-300" },
  { name: "Solitaire & Casual Games", icon: FaRegImage, color: "text-indigo-300" },
  { name: "Calculator", icon: FaCalculator, color: "text-slate-300" },
  { name: "Clock", icon: FaClock, color: "text-slate-200" },
  { name: "File Explorer", icon: FaFolderOpen, color: "text-amber-300" },
  { name: "Final Project", icon: FaFolderOpen, color: "text-amber-300" },
];

const recentFiles = [
  "Screenshot 2026-12-09 100123.png",
  "Screenshot 2026-12-09 095502.png",
  "Screenshot 2026-12-09 091658.png",
  "Screenshot 2026-12-09 091039.png",
];

function Windows() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const normalizedSearch = search.trim().toLowerCase();
  const filteredApps = pinnedApps.filter((app) =>
    app.name.toLowerCase().includes(normalizedSearch),
  );
  const filteredRecentFiles = recentFiles.filter((file) =>
    file.toLowerCase().includes(normalizedSearch),
  );
  const handlePowerClick = () => {
    setTimeout(() => navigate("/power"), 1000);
  };

  return (
    <article className="fixed bottom-14 left-1/2 z-50 flex h-[min(90vh,46rem)] w-[min(90vw,48rem)] -translate-x-1/2 gap-2 text-white lg:w-auto">

      <section className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#202020]/95 shadow-2xl backdrop-blur-2xl lg:w-[min(72vw,48rem)] lg:flex-none">

        {/* Search Bar */}
        <div className="flex h-20 shrink-0 items-center justify-center bg-[#1a1a1b]/90 px-6">
          <label className="flex h-10 w-full max-w-[42rem] items-center gap-3 rounded-full border border-white/10 bg-[#242424] px-4 shadow-inner focus-within:border-sky-400/70">
            <FaMagnifyingGlass className="shrink-0 text-sky-400" />
            <input className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-white/50" onChange={(event) => setSearch(event.target.value)} placeholder="Search for apps, settings, and documents" type="search" />
          </label>
          <FaMobileScreenButton className="ml-4 hidden text-lg text-white/80 sm:block" />
        </div>

        {/* Pinned Apps */}
        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6 sm:px-10">
          <section>
            <h2 className="mb-5 text-base font-semibold">Pinned</h2>
            <div className="grid grid-cols-3 gap-x-2 gap-y-3 sm:grid-cols-4 md:grid-cols-6">
              {filteredApps.map(({ name, icon: Icon, color }) => (
                <button onClick={() => {
                  if (name === "Calculator") window.location.assign("/Calculator/index.html");
                  if (name === "Microsoft Edge") window.open("microsoft-edge:https://www.bing.com", "_blank");
                }} className="flex min-h-[5.5rem] flex-col items-center justify-start gap-2 rounded-lg px-1 py-2 text-center transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-sky-400" type="button">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.06]"><Icon className={`text-[1.65rem] ${color}`} /></span>
                  <span className="line-clamp-2 text-xs leading-4">{name}</span>
                </button>
              ))}

              {filteredApps.length === 0 && (<p className="col-span-full py-3 text-sm text-white/60">No pinned apps found.</p>)}
            </div>
          </section>


          {/* Recent Apps */}
          <section className="mt-7">

            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-semibold">Recent</h2>
              <button className="flex items-center gap-1 rounded px-2 py-1 text-sm text-white/85 transition-colors hover:bg-white/10">Show all <FaChevronRight aria-hidden="true" className="text-xs" /></button>
            </div>

            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 sm:gap-x-5">
              {filteredRecentFiles.map((file, index) => (
                <button className="flex min-w-0 items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-white/10">
                  <FaRegFileImage className="shrink-0 text-3xl text-sky-300" />
                  <span className="min-w-0">
                    <span className="block truncate text-sm">{file}</span>
                    <span className="block text-xs text-white/55">{index === 0 ? "1h ago" : "2h ago"}</span>
                  </span>
                </button>
              ))}

              {filteredRecentFiles.length === 0 && normalizedSearch && (
                <p className="col-span-full py-2 text-sm text-white/60">No recent files found.</p>
              )}
            </div>
          </section>

          <div className="mt-8 flex items-center justify-between text-sm">
            <span className="font-medium">All</span>
            <button className="flex items-center gap-2 rounded px-2 py-1 text-white/75 hover:bg-white/10" >View: Category <span>⌄</span></button>
          </div>
        </div>

        <footer className="flex h-[4.5rem] shrink-0 items-center justify-between border-t border-white/5 bg-black/10 px-6 sm:px-10">
          <button className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-white/10" >
            <span className="flex  h-9 w-9 items-center justify-center rounded-full text-sm font-semibold">
              <img src="/CJ.jpg" className="h-full w-full object-cover rounded-full" alt="CJ Shah" />
            </span>
            <span className="text-sm font-medium">CJ Shah</span>
          </button>

          <button onClick={handlePowerClick} className="rounded-lg p-2.5 transition-colors hover:bg-white/10"><FaPowerOff className="text-lg" /></button>
        </footer>

      </section>

      {/* Mobile Connection */}
      <aside className="hidden w-64 shrink-0 flex-col items-center rounded-xl border border-white/10 bg-[#202020]/95 px-5 py-8 shadow-2xl backdrop-blur-2xl lg:flex">
        <div className="mt-1 flex h-[4.5rem] w-10 items-center justify-center rounded-md border-2 border-black bg-gradient-to-b from-sky-500 to-blue-600 shadow-[0_0_0_1px_rgba(255,255,255,0.2)]"><FaMobileScreenButton className="text-2xl text-white" /></div>
        <h2 className="mt-5 text-center text-base font-semibold">Your mobile device</h2>
        <p className="text-sm text-white/60">Setup needed</p>

        <div className="mt-8 flex w-full flex-col gap-5">
          <div className="flex items-center gap-4 text-sm"><FaRegMessage aria-hidden="true" className="text-lg text-white/75" />Messages</div>
          <div className="flex items-center gap-4 text-sm"><FaPhone className="text-lg text-white/75" />Calls</div>
          <div className="flex items-center gap-4 text-sm"><FaArrowUpFromBracket className="text-lg text-white/75" />Send file</div>
        </div>

        <p className="mt-10 text-center text-sm leading-5 text-white/65">Set up your mobile device to see calls, messages, and recent activity in Start.</p>
        <p className="mt-7 text-sm font-medium">Select device</p>

        <div className="mt-3 flex w-full gap-1.5">
          <button className="flex-1 rounded-md bg-white/10 px-2 py-2 text-xs transition-colors hover:bg-white/15" type="button">Android™</button>
          <button className="flex-1 rounded-md bg-white/10 px-2 py-2 text-xs transition-colors hover:bg-white/15" type="button">iPhone®</button>
        </div>

        <button className="mt-auto rounded-lg px-3 py-1 text-white/75 hover:bg-white/10">•••</button>
      </aside>
    </article>
  );
}

export default Windows;
