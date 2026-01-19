import { useEffect } from "react"
import { Navigate, Outlet } from 'react-router-dom'
import { SidebarProvider, SidebarTrigger } from "../components/ui/sidebar"
import { AppSidebar } from './navbar'
import type { Role } from '../pages/auth/types'

export const MainLayout = () => {
  const token = localStorage.getItem('token')
  const role = localStorage.getItem('role') as Role | undefined

  useEffect(() => {
    document.documentElement.classList.remove("telegram-dark")
  }, [])

  if (!token || !role) {
    return <Navigate replace to={"/"} />
  }

  return (
    <SidebarProvider>
      <AppSidebar role={role} />
      <main className='grow w-full relative overflow-hidden'>
        {/* Background Effects */}
        <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-fuchsia-600/5 rounded-full blur-3xl" />
        </div>

        {/* Header */}
        <div className='relative z-10 p-4 border-b border-white/10 bg-gradient-to-r from-slate-900/80 via-slate-800/80 to-slate-900/80 backdrop-blur-xl shadow-lg'>
          <div className="relative group inline-block">
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-xl blur opacity-0 group-hover:opacity-75 transition duration-300" />
            <SidebarTrigger className='relative cursor-pointer border border-white/20 hover:border-violet-500/50 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 hover:text-white transition-all backdrop-blur-sm'/>
          </div>
        </div>

        {/* Main Content */}
        <div className='relative z-10 p-8 min-h-screen'>
          <Outlet />
        </div>
      </main>
    </SidebarProvider>
  )
}