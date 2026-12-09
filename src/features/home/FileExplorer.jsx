import React, { useState } from 'react'
import { IoReload } from "react-icons/io5";
import { FaArrowLeft,  FaArrowRight, FaArrowUp, FaAngleRight,  FaHome, FaCloud, FaFolder, FaLock} from "react-icons/fa";
import { RiComputerLine } from "react-icons/ri";
import { GrGallery } from "react-icons/gr";
import { MdDesktopMac } from "react-icons/md";
import { MdDownload } from "react-icons/md";
import { TiDocumentText } from "react-icons/ti";
import { BsAppleMusic } from "react-icons/bs";
import { RiFileVideoFill } from "react-icons/ri";
import { RiComputerFill } from "react-icons/ri";
import { IoIosListBox } from "react-icons/io";
import { IoMdListBox } from "react-icons/io";
import {useNavigate} from "react-router";
import {FaCirclePlus,FaScissors,FaCopy,FaClipboard,FaShareNodes,FaTrashCan,FaArrowDownWideShort,FaChevronDown,FaBars,FaTableColumns,FaFloppyDisk,FaRegFloppyDisk,} from "react-icons/fa6";

function FileExplorer() {
    const navigate = useNavigate();
    const [isMaximized, setIsMaximized] = useState(true);

  return (
    <div className={isMaximized ? "h-screen" : "fixed inset-0 z-50 flex items-center justify-center bg-black/45"}>
   <main className={`${isMaximized ? "h-screen w-screen" : "h-[84vh] w-[88vw] rounded-lg border border-white/20 shadow-2xl"} overflow-hidden bg-zinc-500`}>
        <nav className="h-[5%] bg-[rgba(0,0,0,0.71)]  text-white p-4 flex justify-end items-center pr-0">
            <button className="text-2xl  h-10 w-13 flex justify-center items-center pb-5.5 hover:bg-[rgb(50,50,50)] transition-all duration-200 rounded-md" onClick={() => navigate('/home')}>_</button>
            <button onClick={() => setIsMaximized((maximized) => !maximized)} className="text-2xl h-10 w-13 flex justify-center items-center pb-2 hover:bg-[rgb(50,50,50)] transition-all duration-200 rounded-md">{isMaximized ? "□" : "▢"}</button>
            <button className="text-2xl pb-2  h-10 w-13 flex justify-center items-center hover:bg-red-900 transition-all duration-200 rounded-md" onClick={() => navigate('/home')}>x</button>
        </nav>
        <div className="h-[7%] bg-[rgb(68,66,66)] text-white p-4 flex justify-between items-center">
            <div className="flex gap-2">
                <button className="text-2xl  h-10 w-13 flex justify-center items-center hover:bg-[rgb(50,50,50)] transition-all duration-200 rounded-md"><FaArrowLeft size={20} /></button>
                <button className="text-2xl  h-10 w-13 flex justify-center items-center hover:bg-[rgb(50,50,50)] transition-all duration-200 rounded-md"><FaArrowRight size={20} /></button>
                <button className="text-2xl  h-10 w-13 flex justify-center items-center hover:bg-[rgb(50,50,50)] transition-all duration-200 rounded-md"><FaArrowUp size={20} /></button>
                <button className="text-2xl  h-10 w-13 flex justify-center items-center hover:bg-[rgb(50,50,50)] transition-all duration-200 rounded-md"><IoReload size={20} /></button>
            </div>
            <div className="flex  bg-[rgb(50,50,50)] h-10 w-200 rounded-md px-2 gap-0.5">
                <button className="text-2xl  h-10 w-13 flex justify-center items-center hover:bg-[rgb(32,32,32)] rounded-md transition-all duration-200"><RiComputerLine size={20} /></button>
                <button className="text-2xl  h-10 w-10 flex justify-center items-center hover:bg-[rgb(32,32,32)] rounded-md transition-all duration-200"><FaAngleRight size={18} /></button>
                <h4 className='flex justify-center w-20 rounded-md items-center hover:bg-[rgb(32,32,32)]'>This Pc</h4>
                <button className="text-2xl  h-10 w-10 flex justify-center items-center hover:bg-[rgb(32,32,32)] rounded-md transition-all duration-200"><FaAngleRight size={18} /></button>
            </div>
            <input type="text" className="bg-[rgb(50,50,50)] h-10 w-85 rounded-md px-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Search..." />
        </div>
        <div className="h-[7%] w-full border-y border-[#454545] bg-[#2b2b2b] flex items-center px-4 text-[#d4d4d4]">
            <button className="h-10 px-3 flex items-center gap-2 rounded-md text-sm hover:bg-[#3a3a3a] transition-colors duration-150"><FaCirclePlus className="text-xl text-[#a9bff9]" /><span>New</span></button>
            <div className="mx-2 h-7 w-px bg-[#555555]" />

            <div className="flex items-center">
                <button className="h-10 w-12 flex justify-center items-center rounded-md text-[#c8c8c8] hover:bg-[#3a3a3a] transition-colors duration-150" ><FaScissors size={19} /></button>
                <button className="h-10 w-12 flex justify-center items-center rounded-md text-[#c8c8c8] hover:bg-[#3a3a3a] transition-colors duration-150" ><FaCopy size={19} /></button>
                <button className="h-10 w-12 flex justify-center items-center rounded-md text-[#c8c8c8] hover:bg-[#3a3a3a] transition-colors duration-150" ><FaClipboard size={19} /></button>
                <button className="h-10 w-12 flex justify-center items-center rounded-md text-[#c8c8c8] hover:bg-[#3a3a3a] transition-colors duration-150" ><span className="border border-current text-[15px] leading-none w-5 h-5 flex items-center justify-center rounded-sm">A</span></button>
                <button className="h-10 w-12 flex justify-center items-center rounded-md text-[#c8c8c8] hover:bg-[#3a3a3a] transition-colors duration-150" ><FaShareNodes size={19} /></button>
                <button className="h-10 w-12 flex justify-center items-center rounded-md text-[#c8c8c8] hover:bg-[#3a3a3a] transition-colors duration-150" ><FaTrashCan size={19} /></button>
            </div>

            <div className="mx-2 h-7 w-px bg-[#555555]" />

            <button className="h-10 px-3 flex items-center gap-2 rounded-md text-sm hover:bg-[#3a3a3a] transition-colors duration-150" ><FaArrowDownWideShort size={19} /><span>Sort</span><FaChevronDown size={11} className="ml-1" /></button>
            <button className="h-10 px-3 flex items-center gap-2 rounded-md text-sm hover:bg-[#3a3a3a] transition-colors duration-150" ><FaBars size={17} /><span>View</span><FaChevronDown size={11} className="ml-1" /></button>
            <button className="h-10 w-12 flex justify-center items-center rounded-md text-2xl pb-3.5 font-bold tracking-widest hover:bg-[#3a3a3a] transition-colors duration-150" >...</button>
            <button className="ml-auto h-10 px-3 flex items-center gap-2 rounded-md text-sm hover:bg-[#3a3a3a] transition-colors duration-150" ><FaTableColumns size={18} /><span>Preview</span></button>
        </div>
        <section className="h-[77%] flex bg-[rgb(32,32,32)]">
            <aside className="h-full w-2/12 bg-[rgb(32,32,32)] border-r-3 border-[rgb(50,50,50)]  overflow-auto">
                <div className="flex flex-col gap-1 mt-2 border-b-3 border-[rgb(66,66,66)] pb-2">
                    <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white" ><FaHome size={23} className="mr-2 text-[rgba(175,6,6,0.95)]" /><span>Home</span></button>
                    <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white" ><GrGallery size={23} className="mr-2 text-sky-500" /><span>Gallery</span></button>
                    <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white" ><FaCloud size={23} className="mr-2 text-sky-500" /><span>CJ - Personal</span></button>
                </div>
                <div className="flex flex-col gap-1 mt-2 border-b-3 border-[rgb(66,66,66)] pb-2">
                    <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white" ><MdDesktopMac size={23} className="mr-2 text-sky-500" /><span>Desktop</span></button>
                    <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white" ><MdDownload size={23} className="mr-2 text-emerald-900" /><span>Downloads</span></button>
                    <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white" ><TiDocumentText size={23} className="mr-2 text-grey-300" /><span>Documents</span></button>
                    <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white" ><BsAppleMusic size={23} className="mr-2 text-pink-900 rouded-full" /><span>Music</span></button>
                    <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white" ><RiFileVideoFill size={23} className="mr-2 text-purple-900" /><span>Video</span></button>
                    <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white" ><FaFolder size={23} className="mr-2 text-yellow-500" /><span>Grove Street</span></button>
                    <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white" ><FaFolder size={23} className="mr-2 text-yellow-500" /><span>Ryder Pictures</span></button>
                </div>
                <div className="flex flex-col gap-1 mt-2  pb-2">
                    <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white" ><RiComputerFill size={23} className="mr-2 text-sky-500" /><span>This Pc</span></button>
                    <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white" ><FaFloppyDisk size={23} className="mr-2 text-sky-500" /><span>Local Disk (C:)</span></button>
                    <button className="h-10 w-full flex pl-10 items-center gap-2 rounded-sm text-md hover:bg-[#6c6565] transition-colors duration-150 text-white" ><FaRegFloppyDisk size={23} className="mr-2 text-sky-500" /><span>New Volume (D:)</span></button>
                </div>
            </aside>
            <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] text-white p-4">
                
                    <h2 className="flex h-9 items-center gap-2 hover:bg-[#4b4b4b] rounded-md transition-all duration-150 px-1 text-[17px] font-normal"><FaChevronDown className="text-[13px] text-[#dedede]" />Devices and drives</h2>
                    <div className="flex flex-wrap gap-5 px-4 py-2">
                        <button className="flex w-[360px] transition-all duration-150 max-w-full items-center gap-2 rounded-sm p-1 text-left hover:bg-white/10">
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

                        <button className="flex w-[360px] max-w-full items-center gap-2 rounded-sm p-1 text-left hover:bg-white/10 transition-all duration-150">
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
        </section>
        <nav className="h-[4%] w-full bg-[#2b2b2b] border-t border-[#454545] flex items-center px-4 text-[#d4d4d4] justify-between">
            <span>2 Items |</span>
            <span className="ml-2 flex gap-1"><IoIosListBox className="text-[20px]" /><IoMdListBox className="text-[20px]" /></span>
        </nav>


   </main>
    </div>
  )
}

export default FileExplorer