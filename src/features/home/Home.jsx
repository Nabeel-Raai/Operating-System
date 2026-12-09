import Nav from "./Nav";
import { RiComputerFill } from "react-icons/ri";
import { FaChrome } from "react-icons/fa6";
import { IoSettingsSharp } from "react-icons/io5";
import { useNavigate } from "react-router";
import FileExplorer from "./FileExplorer";

function Home() {
    const navigate = useNavigate();
    return (
        <main className="h-screen flex flex-col overflow-hidden">
            <section className="h-14/15 bg-[url('/wallpaper.jpg')] bg-cover flex flex-col p-3 gap-4">
                <div className="flex flex-col justify-center items-center hover:bg-[rgba(222,217,217,0.2)] bg-transparent   h-19 w-19 rounded-md transition-colors duration-200 cursor-pointer" onDoubleClick={() => navigate("/file-explorer")}>
                    <button className="text-4xl"><RiComputerFill size={44} className="text-sky-700" /></button>
                    <p className="text-md text-white">This Pc</p>
                </div>
                <div className="flex flex-col justify-center items-center hover:bg-[rgba(222,217,217,0.2)] bg-transparent   h-19 w-19 rounded-md transition-colors duration-200 cursor-pointer">
                    <button className="text-4xl"><FaChrome size={44} className="text-green-500" /></button>
                    <p className="text-md text-white">Chrome</p>
                </div>
                <div className="flex flex-col justify-center items-center hover:bg-[rgba(222,217,217,0.2)] bg-transparent   h-19 w-19 rounded-md transition-colors duration-200 cursor-pointer">
                    <button className="text-4xl"><IoSettingsSharp size={44} className="text-gray-500" /></button>
                    <p className="text-md text-white">Settings</p>
                </div>
            </section>
            <Nav />
        </main>
    )
}

export default Home
