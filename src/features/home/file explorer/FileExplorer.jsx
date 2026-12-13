import { useState } from 'react'
import { FaLock } from "react-icons/fa";
import Home from "../Home.jsx";
import HeaderFileExplorer from './HeaderFileExploere';
import AsideFileExplorer from './AsideFileExplorer.jsx';
import ArticleFileExplorer from './ArticleFileExplorer.jsx';
import NavFileExplorer from './NavFileExplorer.jsx';

function FileExplorer() {
  const [isMaximized, setIsMaximized] = useState(false);
  const [section, setSection] = useState('drives');
  const [history, setHistory] = useState(['drives']);
  const [historyIndex, setHistoryIndex] = useState(0);

  const openSection = (nextSection) => {
    if (section === nextSection) return;
    const nextHistory = [...history.slice(0, historyIndex + 1), nextSection];
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
    setSection(nextSection);
  };

  const goBack = () => {
    const index = historyIndex - 1;
    if (index < 0) return;
    setHistoryIndex(index);
    setSection(history[index]);
  };

  const goForward = () => {
    const index = historyIndex + 1;
    if (index >= history.length) return;
    setHistoryIndex(index);
    setSection(history[index]);
  };
  
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0"><Home /></div>

        <main className={`${isMaximized ? "absolute inset-0 h-screen w-screen" : "absolute left-1/2 top-1/2 h-[84vh] w-[88vw] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-white/20 shadow-2xl"} overflow-hidden bg-zinc-500`}>
            <HeaderFileExplorer
              isMaximized={isMaximized}
              onToggleMaximize={() => setIsMaximized((maximized) => !maximized)}
              canGoBack={historyIndex > 0}
              canGoForward={historyIndex < history.length - 1}
              onBack={goBack}
              onForward={goForward}
            />

            <section className="h-[77%] flex bg-[rgb(32,32,32)]">
                <AsideFileExplorer onSelectSection={openSection}/>
                <ArticleFileExplorer section={section} onSelectSection={openSection}/>
            </section>
            
            <NavFileExplorer/>
        </main>
    </div>
  )
}

export default FileExplorer
