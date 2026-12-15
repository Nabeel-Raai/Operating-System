import Nav from "./Nav";
import { RiComputerFill } from "react-icons/ri";
import { FaChrome } from "react-icons/fa6";
import { IoCalculator, IoLogoMicrosoft, IoSettingsSharp } from "react-icons/io5";
import { useNavigate } from "react-router";
import { FaEdge } from "react-icons/fa";
                        
function Home({ wallpaper = "/wallpaper.jpg" }) {
    const navigate = useNavigate();
    return (
        <main className="h-screen flex flex-col overflow-hidden">
            <section className="h-14/15 bg-cover flex flex-col p-3 gap-4" style={{ backgroundImage: `url("${wallpaper}")` }}>
                <div className="flex flex-col justify-center items-center hover:bg-[rgba(222,217,217,0.2)] bg-transparent   h-19 w-19 rounded-md transition-colors duration-200 cursor-pointer" onDoubleClick={() => navigate("/file-explorer")}>
                    <button className="text-4xl"><RiComputerFill size={44} className="text-sky-700" /></button>
                    <p className="text-md text-white">This Pc</p>
                </div>
                <div onDoubleClick={() => open("https://www.google.com", "_blank", "noopener,noreferrer")} className="flex flex-col justify-center items-center hover:bg-[rgba(222,217,217,0.2)] bg-transparent   h-19 w-19 rounded-md transition-colors duration-200 cursor-pointer">
                    <button className="text-4xl" ><FaChrome size={44} className="text-amber-500" /></button>
                    <p className="text-md text-white">Chrome</p>
                </div>
                <div onDoubleClick={() => navigate("/settings")} className="flex flex-col justify-center items-center hover:bg-[rgba(222,217,217,0.2)] bg-transparent   h-19 w-19 rounded-md transition-colors duration-200 cursor-pointer">
                    <button className="text-4xl"><IoSettingsSharp size={44} className="text-gray-500" /></button>
                    <p className="text-md text-white">Settings</p>
                </div>
                <div className="flex flex-col justify-center items-center hover:bg-[rgba(222,217,217,0.2)] bg-transparent   h-19 w-19 rounded-md transition-colors duration-200 cursor-pointer">
                    <button className="text-4xl" onDoubleClick={() => location.assign("/Calculator/index.html")} ><IoCalculator size={44} className="text-gray-600" /></button>
                    <p className="text-md text-white">Calculator</p>
                </div>
                <div className="flex flex-col justify-center items-center hover:bg-[rgba(222,217,217,0.2)] bg-transparent   h-19 w-19 rounded-md transition-colors duration-200 cursor-pointer" onClick={() => window.open("microsoft-edge:https://www.bing.com", "_blank")}>
                    <button className="text-4xl"><FaEdge size={44} className="text-sky-700" /></button>
                    <p className="text-md text-white">Edge</p>
                </div>
           

            </section>
            <Nav />
        </main>
    )
}

export default Home
