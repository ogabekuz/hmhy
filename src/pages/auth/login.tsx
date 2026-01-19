import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from "zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../components/ui/form'
import { Input } from '../../components/ui/input'
import { Button } from '../../components/ui/button'
import { PasswordInput } from '../../components/ui/password-input'
import { UseLogin } from './service/use-login'
import { toast } from 'sonner'
import { LogIn, ShieldCheck, Sparkles } from 'lucide-react'

const formSchema = z.object({
  username: z.string().min(2, "Username kamida 2 ta belgi bo'lishi kerak").max(50),
  password: z.string().min(2, "Password kamida 2 ta belgi bo'lishi kerak").max(50),
})

const Login = () => {
  const { mutate, isPending } = UseLogin()
  const navigate = useNavigate();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "ogabek",
      password: "ogabek123!",
    },
  })

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    mutate(values, {
      onSuccess: (res) => {
        localStorage.setItem('token', res.data.accessToken)
        localStorage.setItem('role', res.data.role.toLowerCase())
        localStorage.setItem('username', res.data.username)
        toast.success(res.message.uz || 'Login muvaffaqiyatli!')
        navigate(`/app/${res.data.role.toLowerCase()}`)
      },
      onError: (err: any) => {
        toast.error(err?.response?.data?.message?.uz || "Xatolik yuz berdi")
      }
    })
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4 relative overflow-hidden'>
      
      {/* Premium orqa fon elementlari */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-fuchsia-600/10 rounded-full blur-3xl" />
      </div>

      {/* Login Card */}
      <div className='relative group z-10'>
        <div className='absolute -inset-1 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-1000 animate-pulse' />
        
        <div className='relative w-full max-w-md bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 shadow-2xl rounded-3xl p-10 backdrop-blur-xl'>
          
          {/* Header */}
          <div className='flex flex-col items-center mb-10'>
            <div className='relative mb-6'>
              <div className='absolute -inset-2 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-2xl blur opacity-75 animate-pulse' />
              <div className='relative w-20 h-20 bg-gradient-to-br from-violet-600 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/50'>
                <ShieldCheck className='text-white w-10 h-10' />
              </div>
            </div>
            
            <div className='relative inline-block mb-3'>
              <div className='absolute -inset-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full blur opacity-75' />
              <span className='relative inline-block px-4 py-1.5 text-xs font-black uppercase tracking-widest text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full border border-white/20'>
                <Sparkles className='w-3 h-3 inline mr-1' />
                Premium Access
              </span>
            </div>
            
            <h1 className='text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-violet-200 to-white tracking-tight'>
              Admin Panel
            </h1>
            <p className='text-slate-400 text-sm mt-2 text-center font-bold'>
              Tizim boshqaruvi uchun ma'lumotlaringizni kiriting
            </p>
          </div>

          {/* Form */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className='text-slate-300 font-white text-sm uppercase tracking-wider'>
                      Username
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="username kiriting"
                        {...field}
                        disabled={isPending}
                        className="h-12 bg-slate-800/50 border-white/10 text-white placeholder:text-slate-500 focus:bg-slate-800 focus:border-violet-500/50 transition-all rounded-xl font-medium [&_input]:text-white"
                      />
                    </FormControl>
                    <FormMessage className='text-red-400' />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className='text-slate-300 font-black text-sm uppercase tracking-wider'>
                      Parol
                    </FormLabel>
                    <FormControl>
                      <PasswordInput
                        placeholder="••••••••"
                        {...field}
                        disabled={isPending}
                        className="h-12 bg-slate-800/50 border-white/10 text-white placeholder:text-slate-500 focus:bg-slate-800 focus:border-violet-500/50 transition-all rounded-xl font-medium [&_input]:text-white"
                      />
                    </FormControl>
                    <FormMessage className='text-red-400' />
                  </FormItem>
                )}
              />

              <div className='relative group/btn'>
                <div className='absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-xl blur opacity-75 group-hover/btn:opacity-100 transition duration-300' />
                <Button
                  type="submit"
                  className="relative w-full h-14 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-700 hover:to-cyan-700 text-white font-black rounded-xl transition-all shadow-lg active:scale-[0.98] border-0 text-base"
                  disabled={isPending}
                >
                  {isPending ? (
                    <span className="flex items-center gap-3">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Yuklanmoqda...
                    </span>
                  ) : (
                    <span className="flex items-center gap-3">
                      <LogIn className="w-5 h-5" /> 
                      Tizimga kirish
                    </span>
                  )}
                </Button>
              </div>

              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-white/10"></span>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-gradient-to-r from-slate-900 to-slate-800 px-3 text-slate-500 font-black tracking-wider">
                    Yoki
                  </span>
                </div>
              </div>

              <div className='text-center'>
                <p className='text-sm text-slate-400 mb-3 font-bold'>O'qituvchimisiz?</p>
                <a
                  href='/teacher/login'
                  className='text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400 hover:from-violet-300 hover:to-cyan-300 font-black text-sm inline-flex items-center gap-2 transition-all'
                >
                  Ro'yxatdan o'tish 
                  <span className="text-lg">→</span>
                </a>
              </div>
            </form>
          </Form>

          {/* Footer */}
          <div className='mt-8 pt-6 border-t border-white/10'>
            <div className="h-[2px] w-16 bg-gradient-to-r from-transparent via-violet-500 to-transparent mx-auto mb-4" />
            <p className='text-xs text-center text-slate-500 leading-relaxed uppercase tracking-widest font-black'>
              Xavfsiz tizim boshqaruvi
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login