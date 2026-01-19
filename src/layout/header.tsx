import { SidebarTrigger } from "../components/ui/sidebar";
import { Button } from "../components/ui/button";
import { LogOut, User, Crown } from "lucide-react";
import Cookies from "js-cookie";
import type { Role } from "../pages/auth/types";
import { useNavigate } from "react-router-dom";

export function AppHeader({ role }: { role: Role }) {
  const navigate = useNavigate();
  
  return (
    <header className="sticky top-0 z-50 border-b bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-white/10 px-6 py-4 flex items-center justify-between backdrop-blur-xl shadow-lg shadow-black/20">
      
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 via-fuchsia-600/10 to-cyan-600/10 opacity-50" />
      
      <div className="flex items-center gap-4 relative z-10">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-300" />
          <SidebarTrigger className="relative text-slate-300 hover:text-white hover:bg-white/10 rounded-lg p-2 transition-all border border-white/10 backdrop-blur-sm" />
        </div>
        
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-lg blur opacity-75 animate-pulse" />
            <div className="relative p-2 bg-gradient-to-br from-violet-600 to-cyan-600 rounded-lg">
              <Crown className="h-5 w-5 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-violet-200 to-white">
            Admin Panel
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-4 relative z-10">
        
        {/* User Profile Button */}
        <div
          className="relative group cursor-pointer"
          onClick={() =>
            navigate(
              role === "superadmin"
                ? "/admin/profile"
                : `/${role}/profile`
            )
          }
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-300" />
          
          <div className="relative flex items-center gap-4 px-4 py-2 bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-2xl border border-white/10 backdrop-blur-sm hover:border-white/20 transition-all">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-violet-600/20 to-cyan-600/20 rounded-lg border border-white/10">
                <User className="h-5 w-5 text-violet-400" />
              </div>
              <span className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors">
                {role}
              </span>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg blur opacity-75" />
              <span className="relative px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-black rounded-lg uppercase tracking-wider shadow-lg">
                {role}
              </span>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-rose-600 rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-300" />
          <Button
            variant="ghost"
            size="icon"
            className="relative h-11 w-11 text-slate-300 hover:text-white hover:bg-gradient-to-br hover:from-red-600/20 hover:to-rose-600/20 border border-white/10 hover:border-red-500/50 rounded-lg transition-all backdrop-blur-sm"
            onClick={() => {
              Cookies.remove("token2");
              Cookies.remove("role");
              window.location.href = "/login/admin";
            }}
          >
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}