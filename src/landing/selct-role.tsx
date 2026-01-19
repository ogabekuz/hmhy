import { useNavigate } from "react-router-dom";
import { Shield, GraduationCap, Users, ArrowRight } from "lucide-react";

export default function RoleSelect() {
  const navigate = useNavigate();
  
  const roles = [
    {
      title: "Admin",
      desc: "Tizimni boshqarish va nazorat",
      icon: <Shield className="w-6 h-6" />,
      path: "/admin/login",
      color: "from-slate-800 to-slate-950",
      hover: "hover:shadow-slate-500/50"
    },
    {
      title: "O'qituvchi",
      desc: "Darslar va guruhlarni boshqarish",
      icon: <GraduationCap className="w-6 h-6" />,
      path: "/teacher/login",
      color: "from-blue-600 to-indigo-700",
      hover: "hover:shadow-blue-500/50"
    },
    {
      title: "Talaba",
      desc: "Telegram bot orqali ro'yxatdan o'tish",
      icon: <Users className="w-6 h-6" />,
      path: "/telegram",
      color: "from-emerald-500 to-teal-600",
      hover: "hover:shadow-emerald-500/50"
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 font-sans relative overflow-hidden">
      
      {/* Orqa fondagi premium dekorativ elementlar */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-fuchsia-600/10 rounded-full blur-3xl" />
      </div>

      <div className="z-10 w-full max-w-md">
        
        {/* Header qismi */}
        <div className="text-center mb-12">
          <div className="relative inline-block mb-6">
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 rounded-full blur opacity-75 animate-pulse" />
            <span className="relative inline-block px-6 py-2 text-xs font-black uppercase tracking-widest text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full border border-white/20 shadow-lg">
              Platformaga kirish
            </span>
          </div>
          
          <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-violet-200 to-white tracking-tight mb-4">
            Xush Kelibsiz
          </h2>
          
          <p className="text-slate-400 text-base font-bold">
            Tizimdan foydalanish uchun rolingizni tanlang
          </p>
        </div>

        {/* Role kartalar */}
        <div className="grid gap-6">
          {roles.map((role, index) => (
            <div key={role.path} className="relative group" style={{ animationDelay: `${index * 100}ms` }}>
              <div className={`absolute -inset-1 bg-gradient-to-r ${role.color} rounded-3xl blur-lg opacity-60 group-hover:opacity-100 transition duration-500 ${role.hover}`} />
              
              <button
                onClick={() => navigate(role.path)}
                className="relative w-full flex items-center p-6 bg-gradient-to-br from-slate-900 to-slate-800 backdrop-blur-xl border border-white/10 rounded-3xl transition-all duration-500 group-hover:scale-[1.03] shadow-2xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Ikona qismi */}
                <div className={`relative shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center text-white shadow-lg transform transition-all duration-500 group-hover:rotate-6 group-hover:scale-110`}>
                  <div className="absolute inset-0 bg-white/20 rounded-2xl blur" />
                  {role.icon}
                </div>

                {/* Text qismi */}
                <div className="ml-6 text-left grow relative z-10">
                  <h3 className="text-xl font-black text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:to-cyan-400 transition-all duration-300">
                    {role.title}
                  </h3>
                  <p className="text-sm text-slate-400 font-bold mt-1 leading-relaxed">
                    {role.desc}
                  </p>
                </div>

                {/* Strelka animatsiyasi */}
                <div className={`relative flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 text-slate-400 group-hover:bg-gradient-to-br group-hover:${role.color} group-hover:text-white transition-all duration-500 border border-white/10`}>
                  <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                </div>

                {/* Bottom gradient bar */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${role.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
              </button>
            </div>
          ))}
        </div>

        {/* Footer qismi */}
        <div className="mt-12 text-center">
          <div className="h-[2px] w-16 bg-gradient-to-r from-transparent via-violet-500 to-transparent mx-auto mb-6" />
          <p className="text-slate-500 text-xs font-black uppercase tracking-widest">
            © 2026 HMHY Platform
          </p>
        </div>
      </div>
    </div>
  );
}