import { useState } from "react"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router"

function LockScreen() {
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const { register, handleSubmit } = useForm()
  const navigate = useNavigate()

  const onSubmit = (data) => {
    setErrorMessage("")
    setIsLoading(true)

    if (data.password === "ahmadwalisharify") {
      setTimeout(() => navigate("/home"), 5000)
    }
    else {
      setTimeout(() => {
        setIsLoading(false)
        setErrorMessage("Incorrect password. Please try again.")
      }, 2000)
    }
  }

  return (
    <main className="h-screen flex justify-center items-center flex-col gap-5 bg-[url(mortal.jpg)] select-none bg-cover">
    <div className="h-55 w-55  bg-cover rounded-full"><img src="CJ.jpg" className="h-full w-full object-cover rounded-full" alt="Profile" /></div>
    
        <h1 className="text-2xl font-bold text-white">CJ Shah</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="flex  gap-4 justify-center items-center">
          <input type="password" {...register("password", { required: "Password is required" })} className="w-65 h-10 rounded-md border placeholder:text-gray-500 text-white border-gray-300 px-3 py-2  focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:border-zinc-500 sm:text-sm ml-20" placeholder="Enter Your password"/>
          <button  className="w-28 h-10 rounded-lg border border-white/20 bg-zinc-900/80 text-white font-semibold shadow-lg shadow-black/20 transition hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-zinc-900 disabled:cursor-wait disabled:opacity-80">
            {isLoading ? <span className="flex items-center justify-center gap-2"><span className="lock-spinner"  />Loading ...</span> : "Enter"}
          </button>
        </form>
        {errorMessage && <p className="text-sm text-red-300" >{errorMessage}</p>}
    </main>
  )
}

export default LockScreen
