import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../../components/ui/card'
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  DollarSign,
  CheckCircle,
  XCircle,
  Star,
  Loader2,
  TrendingUp,
  ArrowRight,
  LayoutDashboard,
  Activity,
  Zap,
  Sparkles,
  Clock,
} from 'lucide-react'
import { useDashboardStats } from '../../../hooks/use-dashboard-stats'
import { Link } from 'react-router-dom'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'

export const Dashboard = () => {
  const { data, isLoading, isError } = useDashboardStats()
  const username = localStorage.getItem('username') || 'Admin'

  if (isLoading) {
    return (
      <div className='flex items-center justify-center h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950'>
        <div className='flex flex-col items-center gap-6'>
          <div className='relative'>
            <div className='absolute inset-0 bg-violet-600 blur-3xl opacity-30 animate-pulse' />
            <Loader2 className='w-20 h-20 animate-spin text-violet-500 relative z-10' />
            <LayoutDashboard className='w-10 h-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-violet-400' />
          </div>
          <div className='text-center space-y-2'>
            <p className='text-white font-black text-2xl animate-pulse'>Platforma yuklanmoqda</p>
            <p className='text-slate-400 text-base font-bold'>Iltimos kuting...</p>
          </div>
        </div>
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div className='flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-950 to-slate-900 p-6'>
        <Card className='max-w-md w-full border-red-500/50 shadow-2xl shadow-red-500/20 bg-slate-900'>
          <CardContent className='p-8 text-center space-y-6'>
            <div className='w-24 h-24 bg-gradient-to-br from-red-600 to-red-700 rounded-3xl flex items-center justify-center mx-auto shadow-lg shadow-red-500/50'>
              <XCircle className='w-12 h-12 text-white' />
            </div>
            <div className='space-y-2'>
              <h2 className='text-3xl font-black text-white'>Xatolik yuz berdi</h2>
              <p className='text-slate-400 font-medium'>Ma'lumotlarni olishda muammo paydo bo'ldi. Iltimos, internetingizni tekshiring.</p>
            </div>
            <Button 
              onClick={() => window.location.reload()} 
              className='w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 font-black h-14 rounded-2xl shadow-lg shadow-red-500/50 text-white border-0'
            >
              Qayta urinish
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const stats = data.data

  const statsCards = [
    {
      title: 'Jami Ustozlar',
      value: stats.totalTeachers,
      trend: '+2 yangi',
      icon: Users,
      gradient: 'from-violet-600 to-purple-600',
      glowColor: 'shadow-violet-500/50',
    },
    {
      title: 'Jami Talabalar',
      value: stats.totalStudents,
      trend: '+15 yangi',
      icon: GraduationCap,
      gradient: 'from-cyan-600 to-blue-600',
      glowColor: 'shadow-cyan-500/50',
    },
    {
      title: 'Faol Darslar',
      value: stats.totalLessons,
      trend: 'Ayni vaqtda',
      icon: BookOpen,
      gradient: 'from-orange-600 to-amber-600',
      glowColor: 'shadow-orange-500/50',
    },
    {
      title: 'Umumiy Tushum',
      value: stats.totalRevenue.toLocaleString('uz-UZ'),
      trend: 'Uzs',
      icon: DollarSign,
      gradient: 'from-emerald-600 to-green-600',
      glowColor: 'shadow-emerald-500/50',
    }
  ]

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 md:p-8 relative overflow-hidden'>
      
      {/* Animated Background Elements */}
      <div className='absolute inset-0 overflow-hidden pointer-events-none'>
        <div className='absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse' />
        <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl' />
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-fuchsia-600/10 rounded-full blur-3xl animate-pulse' />
      </div>

      <div className='relative z-10 space-y-8 max-w-screen-2xl mx-auto'>
        
        {/* Premium Hero Header */}
        <div className='relative group'>
          <div className='absolute -inset-1 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-1000 animate-pulse' />
          <div className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-violet-950 to-slate-900 p-8 md:p-12 border border-white/10 backdrop-blur-xl shadow-2xl'>
            
            <div className='relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8'>
              <div className='space-y-6 flex-1'>
                <div className='flex items-center gap-3 flex-wrap'>
                  <Badge className='bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border-0 hover:shadow-lg hover:shadow-violet-500/50 font-black px-5 py-2 text-sm'>
                    <Sparkles className='w-4 h-4 mr-2' />
                    Premium Edition
                  </Badge>
                  <Badge className='bg-gradient-to-r from-cyan-600 to-blue-600 text-white border-0 font-black px-5 py-2 text-sm'>
                    <Activity className='w-4 h-4 mr-2' />
                    2026 Season
                  </Badge>
                </div>
                
                <div>
                  <h1 className='text-4xl md:text-6xl font-black tracking-tight text-white'>
                    Xush kelibsiz,
                  </h1>
                  <h2 className='text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent mt-2'>
                    {username}! 👋
                  </h2>
                </div>
                
                <p className='text-violet-200 text-lg font-bold max-w-2xl leading-relaxed'>
                  Platformangizda ajoyib o'sish kuzatilmoqda. Barcha ko'rsatkichlar yuqori darajada.
                </p>
              </div>
              
              <div className='flex flex-col gap-4'>
                <Card className='bg-gradient-to-br from-slate-800 to-slate-900 border-white/20 backdrop-blur-xl shadow-2xl shadow-emerald-500/20'>
                  <CardContent className='p-6 text-white min-w-[200px]'>
                    <p className='text-xs font-black uppercase text-emerald-300 mb-3 flex items-center gap-2 tracking-wider'>
                      <Activity className='w-4 h-4' />
                      Sistema holati
                    </p>
                    <div className='flex items-center gap-3'>
                      <div className='relative'>
                        <div className='w-4 h-4 bg-emerald-400 rounded-full animate-pulse shadow-lg shadow-emerald-500/50' />
                        <div className='w-4 h-4 bg-emerald-400 rounded-full absolute top-0 animate-ping' />
                      </div>
                      <p className='text-emerald-300 font-black text-2xl'>Online</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className='bg-gradient-to-br from-slate-800 to-slate-900 border-white/20 backdrop-blur-xl shadow-2xl shadow-orange-500/20'>
                  <CardContent className='p-6 text-white min-w-[200px]'>
                    <p className='text-xs font-black uppercase text-orange-300 mb-3 flex items-center gap-2 tracking-wider'>
                      <Clock className='w-4 h-4' />
                      Oxirgi yangilanish
                    </p>
                    <p className='text-orange-300 font-black text-xl'>5 daqiqa oldin</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Premium Stats Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
          {statsCards.map((stat) => ( 
            <div key={stat.title} className='relative group'>
              <div className={`absolute -inset-1 bg-gradient-to-r ${stat.gradient} rounded-2xl blur-lg opacity-60 group-hover:opacity-100 transition duration-500 ${stat.glowColor}`} />
              <Card className='relative bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 shadow-2xl overflow-hidden h-full backdrop-blur-xl'>
                <div className='absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500' />
                <CardContent className='p-6 relative z-10'>
                  <div className='flex justify-between items-start mb-6'>
                    <div className={`relative p-4 rounded-2xl bg-gradient-to-br ${stat.gradient} shadow-lg shadow-black/50 group-hover:scale-110 transition-transform duration-500`}>
                      <stat.icon className='relative w-8 h-8 text-white' />
                    </div>
                    <Badge className='bg-white/10 text-white border-white/20 backdrop-blur-sm font-black px-4 py-1.5 text-xs'>
                      {stat.trend}
                    </Badge>
                  </div>
                  <div className='space-y-2'>
                    <h3 className='text-slate-400 text-xs font-black uppercase tracking-widest'>{stat.title}</h3>
                    <p className='text-5xl font-black bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent'>
                      {stat.value}
                    </p>
                  </div>
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Details Section */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          
          {/* Students Card */}
          <div className='relative group'>
            <div className='absolute -inset-1 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-3xl blur-lg opacity-60 group-hover:opacity-100 transition duration-500' />
            <Card className='relative bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 shadow-2xl h-full backdrop-blur-xl'>
              <CardHeader className='pb-4'>
                <div className='flex items-center gap-4'>
                  <div className='p-4 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-2xl shadow-lg shadow-cyan-500/50'>
                    <GraduationCap className='w-7 h-7 text-white' />
                  </div>
                  <div>
                    <CardTitle className='text-2xl font-black text-white'>Talabalar</CardTitle>
                    <CardDescription className='text-sm font-black text-cyan-400'>O'sish dinamikasi</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='relative group/item overflow-hidden'>
                  <div className='absolute -inset-0.5 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl blur opacity-0 group-hover/item:opacity-75 transition duration-300' />
                  <div className='relative p-6 rounded-xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-emerald-500/30 backdrop-blur-sm flex items-center justify-between hover:border-emerald-400/50 transition-all'>
                    <div className='flex items-center gap-4'>
                      <div className='p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-lg'>
                        <CheckCircle className='w-6 h-6 text-white' />
                      </div>
                      <span className='font-black text-slate-200'>Faol foydalanuvchilar</span>
                    </div>
                    <span className='text-4xl font-black bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent'>{stats.totalStudents}</span>
                  </div>
                </div>
                
                <div className='relative group/item overflow-hidden'>
                  <div className='absolute -inset-0.5 bg-gradient-to-r from-red-600 to-rose-600 rounded-xl blur opacity-0 group-hover/item:opacity-75 transition duration-300' />
                  <div className='relative p-6 rounded-xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-red-500/30 backdrop-blur-sm flex items-center justify-between hover:border-red-400/50 transition-all'>
                    <div className='flex items-center gap-4'>
                      <div className='p-3 bg-gradient-to-br from-red-500 to-rose-600 rounded-xl shadow-lg'>
                        <XCircle className='w-6 h-6 text-white' />
                      </div>
                      <span className='font-black text-slate-200'>Bloklanganlar</span>
                    </div>
                    <span className='text-4xl font-black bg-gradient-to-r from-red-400 to-rose-400 bg-clip-text text-transparent'>0</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Teachers Card */}
          <div className='relative group'>
            <div className='absolute -inset-1 bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl blur-lg opacity-60 group-hover:opacity-100 transition duration-500' />
            <Card className='relative bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 shadow-2xl h-full backdrop-blur-xl'>
              <CardHeader className='pb-4'>
                <div className='flex items-center gap-4'>
                  <div className='p-4 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl shadow-lg shadow-violet-500/50'>
                    <Users className='w-7 h-7 text-white' />
                  </div>
                  <div>
                    <CardTitle className='text-2xl font-black text-white'>Ustozlar</CardTitle>
                    <CardDescription className='text-sm font-black text-violet-400'>Reyting ko'rsatkichlari</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='relative group/item overflow-hidden'>
                  <div className='absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl blur opacity-0 group-hover/item:opacity-75 transition duration-300' />
                  <div className='relative p-6 rounded-xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-blue-500/30 backdrop-blur-sm flex items-center justify-between hover:border-blue-400/50 transition-all'>
                    <div className='flex items-center gap-4'>
                      <div className='p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg'>
                        <TrendingUp className='w-6 h-6 text-white' />
                      </div>
                      <span className='font-black text-slate-200'>Jami mutaxassislar</span>
                    </div>
                    <span className='text-4xl font-black bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent'>{stats.totalTeachers}</span>
                  </div>
                </div>
                
                <div className='relative group/item overflow-hidden'>
                  <div className='absolute -inset-0.5 bg-gradient-to-r from-amber-600 to-yellow-600 rounded-xl blur opacity-0 group-hover/item:opacity-75 transition duration-300' />
                  <div className='relative p-6 rounded-xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-amber-500/30 backdrop-blur-sm flex items-center justify-between hover:border-amber-400/50 transition-all'>
                    <div className='flex items-center gap-4'>
                      <div className='p-3 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-xl shadow-lg'>
                        <Star className='w-6 h-6 text-white fill-white' />
                      </div>
                      <span className='font-black text-slate-200'>O'rtacha sifat</span>
                    </div>
                    <span className='text-4xl font-black bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent'>4.9</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Finance Card */}
          <div className='relative group'>
            <div className='absolute -inset-1 bg-gradient-to-r from-emerald-600 to-green-600 rounded-3xl blur-lg opacity-60 group-hover:opacity-100 transition duration-500' />
            <Card className='relative bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 shadow-2xl h-full backdrop-blur-xl'>
              <CardHeader className='pb-4'>
                <div className='flex items-center gap-4'>
                  <div className='p-4 bg-gradient-to-br from-emerald-600 to-green-600 rounded-2xl shadow-lg shadow-emerald-500/50'>
                    <BookOpen className='w-7 h-7 text-white' />
                  </div>
                  <div>
                    <CardTitle className='text-2xl font-black text-white'>Moliya & Ta'lim</CardTitle>
                    <CardDescription className='text-sm font-black text-emerald-400'>Moliyaviy hisobot</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='relative overflow-hidden group/profit'>
                  <div className='absolute -inset-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl blur opacity-75 group-hover/profit:opacity-100 transition duration-300' />
                  <div className='relative p-6 rounded-xl bg-gradient-to-br from-slate-950 to-violet-950 text-white shadow-2xl border border-white/10'>
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-4'>
                        <div className='p-3 bg-gradient-to-br from-violet-500/30 to-fuchsia-500/30 rounded-xl backdrop-blur-sm border border-violet-400/30'>
                          <DollarSign className='w-7 h-7 text-violet-300' />
                        </div>
                        <span className='font-black text-xl'>Sof foyda</span>
                      </div>
                      <div className='text-right'>
                        <span className='text-3xl font-black bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent'>
                          {(stats.totalRevenue / 1000).toFixed(1)}K
                        </span>
                        <p className='text-xs text-violet-400 uppercase font-black mt-1'>uzs</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <Button 
                  variant="outline" 
                  className='w-full h-16 rounded-xl border-2 border-dashed border-emerald-500/50 font-black group/btn hover:bg-gradient-to-r hover:from-emerald-600 hover:to-green-600 hover:border-white/50 transition-all bg-slate-800/50 backdrop-blur-sm text-emerald-300 hover:text-white' 
                  asChild
                >
                  <Link to="/app/admin/payment">
                    Barcha to'lovlarni ko'rish
                    <ArrowRight className='w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-transform' />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Premium Quick Actions */}
        <div className='relative group'>
          <div className='absolute -inset-1 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition duration-500' />
          <Card className='relative bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 shadow-2xl backdrop-blur-xl'>
            <CardHeader className='pb-6'>
              <div className='flex items-center gap-4'>
                <div className='p-3 bg-gradient-to-br from-violet-600 via-fuchsia-600 to-cyan-600 rounded-xl shadow-lg'>
                  <Zap className='w-7 h-7 text-white' />
                </div>
                <div>
                  <CardTitle className='text-3xl font-black text-white'>Tezkor Harakatlar</CardTitle>
                  <CardDescription className='font-bold text-slate-400 text-base'>Bo'limlarga tezkor o'tish tugmalari</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className='p-6'>
              <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
                {[
                  { title: 'Ustozlar', icon: Users, gradient: 'from-violet-600 to-purple-600', link: '/app/admin/teacher' },
                  { title: 'Talabalar', icon: GraduationCap, gradient: 'from-cyan-600 to-blue-600', link: '/app/admin/student' },
                  { title: 'Darslar', icon: BookOpen, gradient: 'from-orange-600 to-amber-600', link: '/app/admin/lesson' },
                  { title: "To'lovlar", icon: DollarSign, gradient: 'from-emerald-600 to-green-600', link: '/app/admin/payment' }
                ].map((item) => (
                  <Link
                    key={item.title}
                    to={item.link}
                    className='relative group/action flex flex-col items-center p-8 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 hover:border-white/30 transition-all duration-300 overflow-hidden backdrop-blur-sm'
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover/action:opacity-100 transition-opacity duration-500`} />
                    
                    <div className='relative z-10 space-y-4 flex flex-col items-center'>
                      <div className='relative p-6 rounded-2xl bg-white/10 group-hover/action:scale-110 transition-all duration-500 shadow-lg border border-white/10'>
                        <item.icon className='relative w-9 h-9 text-white' />
                      </div>
                      <p className='text-sm font-black text-slate-300 group-hover/action:text-white transition-colors text-center'>
                        {item.title}
                      </p>
                    </div>
                    
                    <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient} transform scale-x-0 group-hover/action:scale-x-100 transition-transform duration-500`} />
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}