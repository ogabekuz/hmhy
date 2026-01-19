import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../components/ui/sidebar"
import { links } from "./layout-data"
import { Link } from "react-router-dom"
import { Button } from "../components/ui/button"
import { LogOut, Sparkles } from "lucide-react"
import { useLogout } from "../hooks/use-logout"
import { ActiveLink } from "../components/active-link"
import type { Role } from "../pages/auth/types"

export function AppSidebar({ role }: { role: Role }) {
  const logout = useLogout()
  const roleLinks = links[role as keyof typeof links] || []
  
  return (
    <Sidebar className="border-r border-white/10 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      
      {/* Header */}
      <SidebarHeader className="relative items-center h-24 p-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-950 via-slate-900 to-cyan-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 via-fuchsia-600/20 to-cyan-600/20" />
        
        <Link to={role === 'teacher' ? '/teacher' : `/app/${role}`} className="relative z-10 group">
          <div className="relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-75 transition duration-500 animate-pulse" />
            <div className="relative flex items-center mt-2 font-black">
              <h1 className="text-white text-5xl italic drop-shadow-lg">HM</h1>
              <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 text-5xl italic drop-shadow-lg">H</h1>
              <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 text-5xl italic drop-shadow-lg">Y</h1>
            </div>
          </div>
          <div className="relative mt-2 inline-block">
            <span className="text-[10px] font-black uppercase tracking-widest text-violet-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Premium
            </span>
          </div>
        </Link>
      </SidebarHeader>

      {/* Content */}
      <SidebarContent className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900" />
        
        <SidebarGroupContent className="relative p-3 h-full">
          <SidebarMenu className="space-y-2">
            {roleLinks.map((item, index) => (
              <SidebarMenuItem key={item.title} style={{ animationDelay: `${index * 50}ms` }}>
                <SidebarMenuButton asChild>
                  <ActiveLink 
                    href={item.url}
                    className="group relative flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 hover:bg-white/5 border border-transparent hover:border-white/10"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-600/0 via-fuchsia-600/0 to-cyan-600/0 group-hover:from-violet-600/10 group-hover:via-fuchsia-600/10 group-hover:to-cyan-600/10 rounded-xl transition-all duration-300" />
                    
                    <div className="relative p-2 rounded-lg bg-white/5 group-hover:bg-gradient-to-br group-hover:from-violet-600/20 group-hover:to-cyan-600/20 transition-all duration-300 border border-white/10">
                      <item.icon className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
                    </div>
                    
                    <span className="relative text-slate-300 font-bold group-hover:text-white transition-colors">
                      {item.title}
                    </span>
                    
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />
                  </ActiveLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="relative p-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-red-950/50 via-rose-950/50 to-red-950/50" />
        
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-rose-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300" />
          <Button
            variant="destructive"
            className="relative w-full flex items-center gap-3 justify-center h-12 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-black rounded-xl transition-all border-0 shadow-lg"
            onClick={logout}
          >
            <LogOut className="w-5 h-5" />
            <span>Chiqish</span>
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}