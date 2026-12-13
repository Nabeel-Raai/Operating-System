import { BsAppleMusic } from 'react-icons/bs'
import { FaCloud, FaFolder, FaHome } from 'react-icons/fa'
import { FaFloppyDisk, FaRegFloppyDisk } from 'react-icons/fa6'
import { GrGallery } from 'react-icons/gr'
import { MdDesktopMac, MdDownload } from 'react-icons/md'
import { RiComputerFill, RiFileVideoFill } from 'react-icons/ri'
import { TiDocumentText } from 'react-icons/ti'
import { useNavigate } from 'react-router'

function AsideFileExplorer({ onSelectSection }) {



  return (
    <aside className="h-full w-2/12 bg-[rgb(32,32,32)] border-r-3 border-[rgb(50,50,50)]  overflow-auto">
                    <div className="flex flex-col gap-1 mt-2 border-b-3 border-[rgb(66,66,66)] pb-2">
                        <button       onClick={() => onSelectSection('home')} className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white" ><FaHome size={23} className="mr-2 text-[rgba(175,6,6,0.95)]" /><span>Home</span></button>
                        <button       onClick={() => onSelectSection('gallery')} className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white" ><GrGallery size={23} className="mr-2 text-sky-500" /><span>Gallery</span></button>
                        <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white"  onClick={() => onSelectSection('personal')}><FaCloud size={23} className="mr-2 text-sky-500" /><span>CJ - Personal</span></button>
                    </div>
                    <div className="flex flex-col gap-1 mt-2 border-b-3 border-[rgb(66,66,66)] pb-2">
                        <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white"  onClick={() => onSelectSection('desktop')}><MdDesktopMac size={23} className="mr-2 text-sky-500" /><span>Desktop</span></button>
                        <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white"  onClick={() => onSelectSection('download')}><MdDownload size={23} className="mr-2 text-emerald-900" /><span>Downloads</span></button>
                        <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white"  onClick={() => onSelectSection('document')}><TiDocumentText size={23} className="mr-2 text-grey-300" /><span>Documents</span></button>
                        <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white"  onClick={() => onSelectSection('music')}><BsAppleMusic size={23} className="mr-2 text-pink-900 rouded-full" /><span>Music</span></button>
                        <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white"  onClick={() => onSelectSection('video')}><RiFileVideoFill size={23} className="mr-2 text-purple-900" /><span>Video</span></button>
                        <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white"  onClick={() => onSelectSection('grove-street')}><FaFolder size={23} className="mr-2 text-yellow-500" /><span>Grove Street</span></button>
                        <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white"  onClick={() => onSelectSection('ryder')}><FaFolder size={23} className="mr-2 text-yellow-500" /><span>Ryder Pictures</span></button>
                    </div>
                    <div className="flex flex-col gap-1 mt-2  pb-2">
                        <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white"  onClick={() => onSelectSection('this-pc')}><RiComputerFill size={23} className="mr-2 text-sky-500" /><span>This Pc</span></button>
                        <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white"  onClick={() => onSelectSection('local-disk')}><FaFloppyDisk size={23} className="mr-2 text-sky-500" /><span>Local Disk (C:)</span></button>
                        <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white"  onClick={() => onSelectSection('new-volume')}><FaRegFloppyDisk size={23} className="mr-2 text-sky-500" /><span>New Volume (D:)</span></button>
                    </div>
                </aside>
  )
}

export default AsideFileExplorer
