import { FaPowerOff } from "react-icons/fa6"
import { useState } from "react"
import { useNavigate } from "react-router"

function Power() {
  const [isOn, setIsOn] = useState(false)
  const navigate = useNavigate()
  const color = isOn ? "text-green-500" : "text-red-500"
  const shadow = isOn ? "shadow-[0_0_90px_rgba(0,255,0,0.5)] shadow-green-500" : "shadow-[0_0_90px_rgba(255,0,0,0.5)] shadow-red-500"
  

  const handlePowerClick = () => {
    if (!isOn) {
      setIsOn(true)
      setTimeout(() => navigate("/logo"), 4500)
    }
  }

  return (
    <main className="h-screen bg-black flex justify-center items-center">
        <button onClick={handlePowerClick} aria-label="Power on" className={`text-white w-60 h-60 rounded-full flex justify-center items-center ${shadow}`}><FaPowerOff size={80} className={color} /></button>
    </main>
  )
}

export default Power
