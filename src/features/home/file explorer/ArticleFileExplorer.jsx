import { FaChevronDown, FaLock } from 'react-icons/fa'
import { FaChrome, FaComputer, FaFileLines, FaFloppyDisk, FaFolderOpen, FaImage, FaMusic, FaRegFloppyDisk, FaVideo } from 'react-icons/fa6'

function ArticleFileExplorer({ section = 'drives' ,onSelectSection}) {
  if (section == 'home') {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] text-white p-4">
        <h2 className="mb-3 flex h-9 items-center rounded-md px-1 text-[17px] font-normal">Pinned</h2>
        <div className="mb-5 flex flex-wrap gap-3 px-4">
          <button type="button" className="flex w-40 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3 text-left hover:bg-white/10"><FaComputer className="text-2xl text-sky-400" /><span>This PC</span></button>
          <button type="button" onClick={() => window.open("https://www.google.com", "_blank", "noopener,noreferrer")} className="flex w-40 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3 text-left hover:bg-white/10"><FaChrome className="text-2xl text-green-500" /><span>Chrome</span></button>
          <button type="button" className="flex w-40 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3 text-left hover:bg-white/10"><FaFolderOpen className="text-2xl text-yellow-400" /><span>File Explorer</span></button>
        </div>

        <h2 className="flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">Quick access</h2>

        <div className="flex flex-wrap gap-3 px-4 py-2">
          {['Desktop', 'Downloads', 'Documents', 'Pictures', 'Music', 'Videos'].map((item) => (
              <button className="w-40 rounded-md border border-white/10 bg-white/5 p-4 text-left transition-colors hover:bg-white/10">{item}</button>
          ))}
        </div>

        <h2 className="mt-5 flex h-9 items-center rounded-md px-1 text-[17px] font-normal">Recent files</h2>
        <div className="px-4 py-2 text-sm text-[#bdbdbd]">No recent files</div>
      </article>
    )
}
  else if (section == 'gallery') {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">Gallery</h2>
        <div className="grid grid-cols-2 gap-4 px-2 sm:grid-cols-3 lg:grid-cols-4">
          {[
            { name: 'CJ.jpg', src: '/CJ.jpg' },
            { name: 'mortal.jpg', src: '/mortal.jpg' },
            { name: 'wall.jpg', src: '/wall.jpg' },
            { name: 'wallpaper.jpg', src: '/wallpaper.jpg' },].map((image) => (
            <figure  className="overflow-hidden rounded-md border border-white/10 bg-white/5">
              <img src={image.src}  className="h-36 w-full object-cover" />
              <figcaption className="truncate px-3 py-2 text-sm">{image.name}</figcaption>
            </figure>
          ))}
        </div>
      </article>
    )
  }
  else if (section == 'personal') {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">CJ - Personal</h2>

        <div className="mb-5 flex flex-wrap gap-3">
          {['Personal', 'Projects', 'Shared'].map((folder) => (
            <div  className="flex min-w-40 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3"><FaFolderOpen className="text-2xl text-yellow-400" /><span>{folder}</span></div>
          ))}
        </div>

        <div className="mb-5 grid grid-cols-2 gap-4 sm:grid-cols-3">

          <figure className="overflow-hidden rounded-md border border-white/10 bg-white/5">
            <img src="/CJ.jpg" alt="CJ profile" className="h-36 w-full object-cover" />
            <figcaption className="px-3 py-2 text-sm">CJ.jpg</figcaption>
          </figure>

          <figure className="overflow-hidden rounded-md border border-white/10 bg-white/5">
            <img src="/wall.jpg" alt="Personal wallpaper" className="h-36 w-full object-cover" />
            <figcaption className="px-3 py-2 text-sm">wall.jpg</figcaption>
          </figure>

        </div>

        <div className="flex flex-col">
          {['Budget.xlsx', 'Personal notes.txt', 'Project plan.pdf'].map((file) => (
            <div key={file} className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10">
              <FaFileLines className="text-xl text-sky-300" />
              <span>{file}</span>
            </div>
          ))}
        </div>
      </article>
    )
  }
  else if (section == 'desktop') {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">Desktop</h2>
        <div className="flex flex-wrap gap-3">
          {['Final Project', 'README.md', 'wallpaper.jpg', 'Recycle Bin'].map((item) => (
            <div  className="flex min-w-44 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3">
              {item === 'Final Project' || item === 'Recycle Bin' ? <FaFolderOpen className="text-2xl text-yellow-400" /> : <FaFileLines className="text-xl text-sky-300" />}<span>{item}</span>
            </div>
          ))}
        </div>
      </article>
    )
  }
  else if (section == 'download') {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">Downloads</h2>
        <div className="flex flex-col">
          {['project.zip', 'setup.exe', 'notes.pdf', 'wallpaper.jpg'].map((file) => (
            <div key={file} className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10">
              <FaFileLines className="text-xl text-sky-300" />
              <span>{file}</span>
            </div>
          ))}
        </div>
      </article>
    )
  }

  else if (section == 'document') {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">Documents</h2>
        <div className="flex flex-wrap gap-3">
          {['School', 'Work'].map((folder) => (
            <div key={folder} className="flex min-w-40 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3"><FaFolderOpen className="text-2xl text-yellow-400" /><span>{folder}</span></div>
          ))}
        </div>

        <div className="mt-4 flex flex-col">
          {['Resume.docx', 'Project proposal.pdf', 'Meeting notes.docx', 'Reading list.txt'].map((file) => (
            <div key={file} className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10"><FaFileLines className="text-xl text-sky-300" /><span>{file}</span></div>
          ))}
        </div>

      </article>
    )
  }
  else if (section == 'music') {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">Music</h2>
        <div className="flex flex-wrap gap-3">
          {['Playlists', 'Soundtracks'].map((folder) => (
            <div key={folder} className="flex min-w-40 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3">
              <FaFolderOpen className="text-2xl text-yellow-400" /><span>{folder}</span></div>
          ))}
        </div>

        <div className="mt-4 flex flex-col">
          {['Morning mix.mp3', 'City lights.mp3', 'Favorites.mp3', 'Grove Street theme.mp3'].map((song) => (
            <div key={song} className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10"><FaMusic className="text-xl text-pink-400" /><span>{song}</span></div>
          ))}
        </div>

      </article>
    )
  }
  else if (section == 'video') {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">Videos</h2>
        <div className="flex flex-wrap gap-3">
          {['Captures', 'Movies'].map((folder) => (
            <div key={folder} className="flex min-w-40 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3"><FaFolderOpen className="text-2xl text-yellow-400" /><span>{folder}</span></div>
          ))}
        </div>

        <div className="mt-4 flex flex-col">
          {['Project demo.mp4', 'Weekend clip.mp4', 'Grove Street tour.mp4'].map((video) => (
            <div key={video} className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10"><FaVideo className="text-xl text-purple-400" /><span>{video}</span></div>))}
        </div>
      </article>
    )
  }

  else if (section == 'grove-street') {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">Grove Street</h2>
        <div className="mb-4 flex flex-wrap gap-3">
          {['Family', 'Neighborhood'].map((folder) => (
            <div key={folder} className="flex min-w-40 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3"><FaFolderOpen className="text-2xl text-yellow-400" /><span>{folder}</span></div>
          ))}
        </div>

        <div className="flex flex-col">
          {['Meetup plan.txt', 'Grove Street map.png', 'Weekend photos.zip'].map((file) => (
            <div key={file} className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10"><FaFileLines className="text-xl text-sky-300" /><span>{file}</span></div>
          ))}
        </div>

      </article>
    )
  }

  else if (section == 'ryder') {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">Ryder Pictures</h2>
        <div className="mb-4 flex flex-wrap gap-3">
          {['Camera Roll', 'Edited'].map((folder) => (
            <div key={folder} className="flex min-w-40 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3"><FaFolderOpen className="text-2xl text-yellow-400" /><span>{folder}</span></div>
          ))}
        </div>

        <div className="flex flex-col">
          {['Ryder portrait.jpg', 'Lowrider.jpg', 'Family album.zip'].map((file) => (
            <div key={file} className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10"><FaImage className="text-xl text-sky-300" /><span>{file}</span></div>
          ))}
        </div>

      </article>
    )
  }

  else if (section == 'this-pc') {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-3 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal"><FaChevronDown className="text-[13px] text-[#dedede]" />Devices and drives</h2>
        <div className="flex flex-wrap gap-5 px-4 py-2">
          <button type="button" onClick={() => onSelectSection('local-disk')} className="flex w-[360px] max-w-full items-center gap-2 rounded-sm p-1 text-left transition-all duration-150 hover:bg-white/10">
            <span className="relative flex h-[54px] w-[68px] shrink-0 items-center justify-center">
              <FaFloppyDisk className="text-[48px] text-[#b8c5cc]" />
              <span className="absolute bottom-0 left-0 rounded-sm bg-[#1688d4] px-0.5 text-[14px] font-bold leading-4 text-white">▦</span>
              <FaLock className="absolute right-0 top-0 text-[27px] text-[#c5d0d5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="mb-1 block truncate text-[17px] leading-5">Local Disk (C:)</span>
              <span className="block h-[23px] w-full border border-[#d6d6d6] bg-[#e6e6e6]"><span className="block h-full w-[55%] bg-[#087bd1]" /></span>
              <span className="mt-1 block text-[16px] leading-5">125 GB free of 280 GB</span>
            </span>
          </button>
          <button type="button" onClick={() => onSelectSection('new-volume')} className="flex w-[360px] max-w-full items-center gap-2 rounded-sm p-1 text-left transition-all duration-150 hover:bg-white/10">
            <span className="relative flex h-[54px] w-[68px] shrink-0 items-center justify-center">
              <FaRegFloppyDisk className="text-[48px] text-[#b8c5cc]" />
              <FaLock className="absolute right-0 top-0 text-[27px] text-[#c5d0d5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="mb-1 block truncate text-[17px] leading-5">New Volume (D:)</span>
              <span className="block h-[23px] w-full border border-[#d6d6d6] bg-[#e6e6e6]"><span className="block h-full w-[33%] bg-[#087bd1]" /></span>
              <span className="mt-1 block text-[16px] leading-5">130 GB free of 195 GB</span>
            </span>
          </button>
        </div>
      </article>
    )
  }
  else if (section == 'local-disk') {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">Local Disk (C:)</h2>
        <div className="mb-4 flex flex-wrap gap-3">
          {['Program Files', 'Users', 'Windows'].map((folder) => (
            <div key={folder} className="flex min-w-44 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3"><FaFolderOpen className="text-2xl text-yellow-400" /><span>{folder}</span></div>
          ))}
        </div>

        <div className="flex flex-col">
          {['pagefile.sys', 'system.log', 'setup.ini'].map((file) => (
            <div key={file} className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10"><FaFileLines className="text-xl text-sky-300" /><span>{file}</span></div>
          ))}
        </div>

      </article>
    )
  }
  else if (section == 'new-volume') {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">New Volume (D:)</h2>
        <div className="mb-4 flex flex-wrap gap-3">
          {['Backups', 'Media', 'Projects'].map((folder) => (
            <div key={folder} className="flex min-w-44 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3"><FaFolderOpen className="text-2xl text-yellow-400" /><span>{folder}</span></div>
          ))}
        </div>

        <div className="flex flex-col">
          {['Archive.zip', 'Family backup.bak', 'Project files.zip'].map((file) => (
            <div key={file} className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10"><FaFileLines className="text-xl text-sky-300" /><span>{file}</span></div>
          ))}
        </div>

      </article>
    )
  }

  return (
    <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] text-white p-4">
                <h2 className="flex h-9 items-center gap-2 hover:bg-[#4b4b4b] rounded-md transition-all duration-150 px-1 text-[17px] font-normal"><FaChevronDown className="text-[13px] text-[#dedede]" />Devices and drives</h2>
                    <div className="flex flex-wrap gap-5 px-4 py-2">
                        <button className="flex w-[360px] transition-all duration-150 max-w-full items-center gap-2 rounded-sm p-1 text-left hover:bg-white/10"  onClick={() => onSelectSection('local-disk')}>
                            <span className="relative flex h-[54px] w-[68px] shrink-0 items-center justify-center">
                                <FaFloppyDisk className="text-[48px] text-[#b8c5cc]" />
                                <span className="absolute bottom-0 left-0 rounded-sm bg-[#1688d4] px-0.5 text-[14px] font-bold leading-4 text-white">▦</span>
                                <FaLock className="absolute right-0 top-0 text-[27px] text-[#c5d0d5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]" />
                            </span>
                            <span className="min-w-0 flex-1">
                                <span className="mb-1 block truncate text-[17px] leading-5">Local Disk (C:)</span>
                                <span className="block h-[23px] w-full border border-[#d6d6d6] bg-[#e6e6e6]">
                                    <span className="block h-full w-[55%] bg-[#087bd1]" />
                                </span>
                                <span className="mt-1 block text-[16px] leading-5">125 GB free of 280 GB</span>
                            </span>
                        </button>

                        <button className="flex w-[360px] max-w-full items-center gap-2 rounded-sm p-1 text-left hover:bg-white/10 transition-all duration-150" onClick={() => onSelectSection('new-volume')}>
                            <span className="relative flex h-[54px] w-[68px] shrink-0 items-center justify-center">
                                <FaRegFloppyDisk className="text-[48px] text-[#b8c5cc]" />
                                <FaLock className="absolute right-0 top-0 text-[27px] text-[#c5d0d5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]" />
                            </span>
                            <span className="min-w-0 flex-1">
                                <span className="mb-1 block truncate text-[17px] leading-5">New Volume (D:)</span>
                                <span className="block h-[23px] w-full border border-[#d6d6d6] bg-[#e6e6e6]">
                                    <span className="block h-full w-[33%] bg-[#087bd1]" />
                                </span>
                                <span className="mt-1 block text-[16px] leading-5">130 GB free of 195 GB</span>
                            </span>
                        </button>
                    </div>
            </article>    
)
}

export default ArticleFileExplorer
