import React, { useEffect } from 'react'
import { useNavigate } from 'react-router'

function Logo() {
  const navigate = useNavigate()
  useEffect(() => {
    const timer = setTimeout(() => navigate("/lockscreen"), 6000)
  }, [navigate])
  return (
    <main className="h-screen flex justify-center items-center flex-col gap-5 select-none bg-black">
      <div className="h-44 w-160 bg-red-900 mb-30 text-9xl text-white flex justify-center items-center pb-6 font-bold">Lenovo</div>
      <div className="logo-loader" />
    </main>
  )
}

export default Logo
