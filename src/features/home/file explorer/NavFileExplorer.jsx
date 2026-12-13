import { IoIosListBox, IoMdListBox } from "react-icons/io"

function NavFileExplorer() {
  return (
            <nav className="h-[4%] w-full bg-[#2b2b2b] border-t border-[#454545] flex items-center px-4 text-[#d4d4d4] justify-between">
            <span>2 Items |</span>
            <span className="ml-2 flex gap-1"><IoIosListBox className="text-[20px]" /><IoMdListBox className="text-[20px]" /></span>
        </nav>
  )
}

export default NavFileExplorer