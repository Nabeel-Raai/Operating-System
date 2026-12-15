
import { SiAccuweather, SiGooglechrome } from "react-icons/si";
import { FaWindows } from "react-icons/fa";
import { GoFileDirectoryFill } from "react-icons/go";
import { IoSettingsSharp, IoWifi } from "react-icons/io5";
import { AiOutlineSound } from "react-icons/ai";
import { FaBatteryFull } from "react-icons/fa6";
import { useState } from "react";
import Windows from "./Windows";
import { useNavigate } from "react-router";
import { IoLogoMicrosoft } from "react-icons/io5";

function Nav() {
    const navigate = useNavigate();
    const [isWindowOpen, setIsWindowOpen] = useState(false);
    const handleWindowClick = () => {
        setIsWindowOpen((isOpen) => !isOpen);
    }

    const styleBtn = "flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-200 hover:bg-white/20 cursor-pointer"


    return (

        <nav className="h-1/15 flex justify-between items-center bg-[rgb(32,32,32)] backdrop-blur-xl">
            <div className="flex justify-start items-center gap-2 ml-3  p-0.5 rounded-md h-11 w-36">
                <div className="flex justify-center items-center gap-2  ">
                    <button><SiAccuweather size={23} className="text-yellow-500  " /></button>
                </div>
                <div className="flex-col text-white flex h-10 w-26 p-1 justify-start rounded-lg transition-colors duration-200 hover:bg-white/20 cursor-pointer">
                    <p className="text-xs">50 F</p>
                    <p className="text-xs">Partly sunny</p>
                </div>
            </div>


            <div className="flex justify-center items-center gap-2 mr-26 ">
                {isWindowOpen && <Windows />}
                <button className={styleBtn} onClick={handleWindowClick}><IoLogoMicrosoft size={30} className="text-sky-500 transition duration-200 group-hover:text-cyan-300 group-hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.9)]" /></button>
                <input  className="bg-transparent border border-gray-300 w-55 rounded-xl h-8 placeholder: p-3 placeholder:text-white text-white" placeholder=" Search" />
                <button className={styleBtn} onClick={() => navigate("/file-explorer")}><GoFileDirectoryFill size={28} className="text-yellow-500" /></button>
                <button className={styleBtn} onClick={() => window.open("https://www.google.com", "_blank", "noopener,noreferrer")} ><SiGooglechrome size={28} className="text-sky-500" /></button>
                <button className={styleBtn} onClick={() => navigate("/settings")}><IoSettingsSharp size={28} className="text-gray-400" /></button>
            </div>


            <div className="flex justify-center items-center gap-2 mr-3">
                <button className="text-xs text-white flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-200 hover:bg-white/20 cursor-pointer">ENG</button>
                <button className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-200 hover:bg-white/20 cursor-pointer"><IoWifi size={21} className="text-white" /></button>
                <button className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-200 hover:bg-white/20 cursor-pointer"><AiOutlineSound size={21} className="text-white" /></button>
                <button className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-200 hover:bg-white/20 cursor-pointer "><FaBatteryFull size={21} className="text-white" /></button>
                <button className="flex flex-col justify-center items-center text-white h-11 w-17  rounded-lg transition-colors duration-200 hover:bg-white/20 cursor-pointer">
                    <p className="text-xs">11:26 PM</p>
                    <p className="text-xs">12/6/2026</p>
                </button>
            </div>

        </nav>

    )
}

export default Nav
