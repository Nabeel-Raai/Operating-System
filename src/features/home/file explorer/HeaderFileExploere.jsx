import { useNavigate } from 'react-router'
import { RiComputerLine } from "react-icons/ri";
import { IoReload } from "react-icons/io5";
import { FaArrowLeft,  FaArrowRight, FaArrowUp, FaAngleRight } from "react-icons/fa";
import { FaCirclePlus, FaScissors, FaCopy, FaClipboard, FaShareNodes, FaTrashCan, FaArrowDownWideShort, FaChevronDown, FaBars, FaTableColumns } from "react-icons/fa6";


function HeaderFileExplorer({ isMaximized, onToggleMaximize, canGoBack, canGoForward, onBack, onForward }) {
    const navigate = useNavigate();

  return (
    <>
    <nav className="h-[5%] bg-[rgba(0,0,0,0.71)]  text-white p-4 flex justify-end items-center pr-0">
                <button className="text-2xl  h-10 w-13 flex justify-center items-center pb-5.5 hover:bg-[rgb(50,50,50)] transition-all duration-200 rounded-md" onClick={() => navigate('/home')}>_</button>
                <button onClick={onToggleMaximize} className="text-2xl h-10 w-13 flex justify-center items-center pb-2 hover:bg-[rgb(50,50,50)] transition-all duration-200 rounded-md">{isMaximized ? "□" : "▢"}</button>
                <button className="text-2xl pb-2  h-10 w-13 flex justify-center items-center hover:bg-red-900 transition-all duration-200 rounded-md" onClick={() => navigate('/home')}>x</button>
            </nav>
            <div className="h-[7%] bg-[rgb(68,66,66)] text-white p-4 flex justify-between items-center">
                <div className="flex gap-2">
                    <button disabled={!canGoBack} onClick={onBack} className="text-2xl h-10 w-13 flex justify-center items-center rounded-md transition-all duration-200 hover:bg-[rgb(50,50,50)] disabled:opacity-40"><FaArrowLeft size={20} /></button>
                    <button disabled={!canGoForward} onClick={onForward} className="text-2xl h-10 w-13 flex justify-center items-center rounded-md transition-all duration-200 hover:bg-[rgb(50,50,50)] disabled:opacity-40"><FaArrowRight size={20} /></button>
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
    </>
  )
}

export default HeaderFileExplorer
