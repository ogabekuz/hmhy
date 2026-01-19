import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { request, BASE_URL } from '../../config/request'
import { LogIn, ShieldCheck, Sparkles } from 'lucide-react'

export const TeacherLogin = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('boymirzayev523@gmail.com')
  const [password, setPassword] = useState('teacher123!')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error('Please fill all fields')
      return
    }

    setLoading(true)
    try {
      const res = await request.post('/signin/teacher', { email, password })
      console.log('LOGIN RESPONSE:', res.data)

      const token = res.data.data
      localStorage.setItem('token', token)
      localStorage.setItem('role', 'teacher')

      toast.success('Login successful!')
      navigate('/teacher/lesson')
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = () => {
    console.log('🔗 Redirecting to Google OAuth')
    window.location.href = `${BASE_URL}/teacher/google`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      
      {/* Premium orqa fon elementlari */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-fuchsia-600/10 rounded-full blur-3xl" />
      </div>

      {/* Login Card */}
      <div className="relative group z-10 w-full max-w-md">
        <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-1000 animate-pulse" />
        
        <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 shadow-2xl rounded-3xl p-8 md:p-10 backdrop-blur-xl">
          
          {/* Header */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-6">
              <div className="absolute -inset-2 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-2xl blur opacity-75 animate-pulse" />
              <div className="relative w-20 h-20 bg-gradient-to-br from-violet-600 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/50 text-white">
                 <ShieldCheck className="w-10 h-10" />
              </div>
            </div>
            
            <div className="relative inline-block mb-3">
              <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full blur opacity-75" />
              <span className="relative inline-block px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full border border-white/20">
                <Sparkles className="w-3 h-3 inline mr-1" />
                Teacher Portal
              </span>
            </div>
            
            <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-violet-200 to-white tracking-tight">
              HMHY
            </h1>
            <p className="text-slate-400 text-sm mt-2 text-center font-bold">
              Welcome Back! 👋 Sign in to continue
            </p>
          </div>

          {/* Google Login */}
          <button
            onClick={handleGoogleLogin}
            type="button"
            className="w-full h-12 flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white text-sm font-semibold transition-all mb-6"
          >
            <span className="text-xl">🔗</span>
            Continue with Google
          </button>

          <div className="flex items-center gap-4 mb-6 text-slate-500">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs font-black uppercase tracking-widest">or</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Form Fields */}
          <div className="space-y-5">
            <div>
              <label className="block text-slate-300 font-bold text-xs uppercase tracking-wider mb-2 ml-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="teacher@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                className="w-full h-12 bg-slate-800/50 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-500/50 transition-all rounded-xl px-4 font-medium"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold text-xs uppercase tracking-wider mb-2 ml-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  disabled={loading}
                  className="w-full h-12 bg-slate-800/50 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-500/50 transition-all rounded-xl px-4 pr-12 font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors p-1"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="relative group/btn pt-2">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-xl blur opacity-75 group-hover/btn:opacity-100 transition duration-300" />
              <button
                onClick={handleLogin}
                disabled={loading}
                className="relative w-full h-14 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-700 hover:to-cyan-700 text-white font-black rounded-xl transition-all shadow-lg active:scale-[0.98] flex items-center justify-center gap-3 text-base"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <LogIn className="w-5 h-5" />
                    Sign In
                  </>
                )}
              </button>
            </div>
          </div>

          <p className="text-[10px] text-center text-slate-500 mt-6 leading-relaxed uppercase tracking-widest font-bold">
            By continuing, you agree to HMHY's Terms and Policy
          </p>

          <div className="mt-8 pt-6 border-t border-white/10 text-center">
             <a 
              href="/" 
              className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 to-cyan-400 hover:from-violet-300 hover:to-cyan-300 font-black text-sm inline-flex items-center gap-2 transition-all"
            >
              ← Login as Admin
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}