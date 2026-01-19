import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Input } from '../../../components/ui/input'
import { Button } from '../../../components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../../components/ui/table'
import { Badge } from '../../../components/ui/badge'
import {
  DollarSign,
  Clock,
  TrendingUp,
  XCircle,
  Search,
  Download,
  Loader2,
  Sparkles,
  Activity,
  CreditCard,
  CheckCircle,
  AlertCircle,
  Filter,
  Eye,
  RefreshCw,
} from 'lucide-react'
import { usePaymentStats } from '../service/query/usePayment'

export const Payment = () => {
  const { data, isLoading, isError } = usePaymentStats()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [providerFilter, setProviderFilter] = useState('all')

  if (isLoading) {
    return (
      <div className='flex items-center justify-center h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950'>
        <div className='flex flex-col items-center gap-6'>
          <div className='relative'>
            <div className='absolute inset-0 bg-emerald-600 blur-3xl opacity-30 animate-pulse' />
            <Loader2 className='w-20 h-20 animate-spin text-emerald-500 relative z-10' />
            <CreditCard className='w-10 h-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-400' />
          </div>
          <div className='text-center space-y-2'>
            <p className='text-white font-black text-2xl animate-pulse'>To'lovlar yuklanmoqda</p>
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
              <p className='text-slate-400 font-medium'>Ma'lumotlarni yuklashda muammo. Iltimos, qayta urinib ko'ring.</p>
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

  const filteredTransactions = stats.transactions.filter((t) => {
    const matchesSearch = searchQuery === '' ||
      t.student?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.teacher?.name.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter
    const matchesProvider = providerFilter === 'all' || t.provider === providerFilter

    return matchesSearch && matchesStatus && matchesProvider
  })

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      COMPLETED: { 
        label: 'Muvaffaqiyatli', 
        className: 'bg-gradient-to-r from-emerald-500 to-green-500 text-white border-0 shadow-lg shadow-emerald-500/50',
        icon: CheckCircle 
      },
      PENDING: { 
        label: 'Kutilmoqda', 
        className: 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white border-0 shadow-lg shadow-amber-500/50',
        icon: Clock 
      },
      CANCELLED: { 
        label: 'Bekor qilingan', 
        className: 'bg-gradient-to-r from-red-500 to-rose-500 text-white border-0 shadow-lg shadow-red-500/50',
        icon: XCircle 
      },
      FAILED: { 
        label: 'Muvaffaqiyatsiz', 
        className: 'bg-gradient-to-r from-slate-500 to-gray-500 text-white border-0 shadow-lg shadow-slate-500/50',
        icon: AlertCircle 
      },
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.PENDING
    const Icon = config.icon

    return (
      <Badge className={`${config.className} font-black px-4 py-1.5 flex items-center gap-2 w-fit`}>
        <Icon className='w-3.5 h-3.5' />
        {config.label}
      </Badge>
    )
  }

  const statsCards = [
    {
      title: 'Umumiy Tushum',
      value: stats.totalRevenue.toLocaleString(),
      subtitle: `${stats.completedCount} ta to'lov`,
      icon: DollarSign,
      gradient: 'from-emerald-600 to-green-600',
      glowColor: 'shadow-emerald-500/50',
    },
    {
      title: 'Kutilayotgan',
      value: stats.pendingAmount.toLocaleString(),
      subtitle: `${stats.pendingPayments} ta kutilmoqda`,
      icon: Clock,
      gradient: 'from-amber-600 to-yellow-600',
      glowColor: 'shadow-amber-500/50',
    },
    {
      title: 'Muvaffaqiyat',
      value: `${stats.successRate}%`,
      subtitle: `${stats.completedCount} / ${stats.totalTransactions}`,
      icon: TrendingUp,
      gradient: 'from-cyan-600 to-blue-600',
      glowColor: 'shadow-cyan-500/50',
    },
    {
      title: 'Bekor qilingan',
      value: stats.canceledAmount.toLocaleString(),
      subtitle: `${stats.canceledCount} ta bekor`,
      icon: XCircle,
      gradient: 'from-red-600 to-rose-600',
      glowColor: 'shadow-red-500/50',
    }
  ]

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 md:p-8 relative overflow-hidden'>
      
      {/* Animated Background Elements */}
      <div className='absolute inset-0 overflow-hidden pointer-events-none'>
        <div className='absolute top-0 left-1/4 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl animate-pulse' />
        <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl' />
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-violet-600/10 rounded-full blur-3xl animate-pulse' />
      </div>

      <div className='relative z-10 space-y-8 max-w-screen-2xl mx-auto'>
        
        {/* Premium Hero Header */}
        <div className='relative group'>
          <div className='absolute -inset-1 bg-gradient-to-r from-emerald-600 via-cyan-600 to-blue-600 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-1000 animate-pulse' />
          <div className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 p-8 md:p-12 border border-white/10 backdrop-blur-xl shadow-2xl'>
            <div className='relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8'>
              <div className='space-y-6 flex-1'>
                <div className='flex items-center gap-3 flex-wrap'>
                  <div className='p-3 bg-gradient-to-br from-emerald-600 to-green-600 rounded-2xl shadow-lg shadow-emerald-500/50'>
                    <CreditCard className='w-7 h-7 text-white' />
                  </div>
                  <Badge className='bg-gradient-to-r from-emerald-600 to-green-600 text-white border-0 hover:shadow-lg hover:shadow-emerald-500/50 font-black px-5 py-2 text-sm'>
                    <Sparkles className='w-4 h-4 mr-2' />
                    Premium Edition
                  </Badge>
                  <Badge className='bg-gradient-to-r from-cyan-600 to-blue-600 text-white border-0 font-black px-5 py-2 text-sm'>
                    <Activity className='w-4 h-4 mr-2' />
                    Real-time
                  </Badge>
                </div>
                
                <div>
                  <h1 className='text-4xl md:text-6xl font-black tracking-tight text-white'>
                    To'lovlar
                  </h1>
                  <h2 className='text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent mt-2'>
                    Moliyaviy Hisobot 💰
                  </h2>
                </div>
                
                <p className='text-emerald-200 text-lg font-bold max-w-2xl leading-relaxed'>
                  Barcha tranzaksiyalarni kuzatib boring va moliyaviy ko'rsatkichlarni tahlil qiling
                </p>
              </div>
              
              <Button className='bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 font-black h-14 px-8 rounded-2xl shadow-lg shadow-emerald-500/50 text-white border-0 flex items-center gap-3'>
                <Download className='w-5 h-5' />
                Eksport qilish
              </Button>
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
                  </div>
                  <div className='space-y-2'>
                    <h3 className='text-slate-400 text-xs font-black uppercase tracking-widest'>{stat.title}</h3>
                    <p className='text-4xl font-black bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent'>
                      {stat.value}
                    </p>
                    <p className='text-slate-500 text-sm font-bold'>{stat.subtitle}</p>
                  </div>
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Premium Filters Card */}
        <div className='relative group'>
          <div className='absolute -inset-1 bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl blur-lg opacity-60 group-hover:opacity-100 transition duration-500' />
          <Card className='relative bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 shadow-2xl backdrop-blur-xl'>
            <CardHeader>
              <div className='flex items-center gap-4'>
                <div className='p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl shadow-lg shadow-violet-500/50'>
                  <Filter className='w-6 h-6 text-white' />
                </div>
                <CardTitle className='text-2xl font-black text-white'>Qidiruv & Filtrlash</CardTitle>
              </div>
            </CardHeader>
            <CardContent className='space-y-4'>
              <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
                <div className='md:col-span-2 relative'>
                  <Search className='absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400' />
                  <Input
                    placeholder='Talaba, ustoz yoki ID boyicha qidiring...'
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className='pl-12 bg-slate-800/50 border-2 border-white/10 rounded-xl text-white placeholder-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/20 font-bold h-12'
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className='bg-slate-800/50 border-2 border-white/10 rounded-xl text-white focus:border-violet-500 focus:ring-4 focus:ring-violet-500/20 font-bold h-12'>
                    <SelectValue placeholder='Barcha Holatlar' />
                  </SelectTrigger>
                  <SelectContent className='bg-slate-800 border-white/10'>
                    <SelectItem value='all'>Barcha Holatlar</SelectItem>
                    <SelectItem value='COMPLETED'>Muvaffaqiyatli</SelectItem>
                    <SelectItem value='PENDING'>Kutilmoqda</SelectItem>
                    <SelectItem value='CANCELLED'>Bekor qilingan</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={providerFilter} onValueChange={setProviderFilter}>
                  <SelectTrigger className='bg-slate-800/50 border-2 border-white/10 rounded-xl text-white focus:border-violet-500 focus:ring-4 focus:ring-violet-500/20 font-bold h-12'>
                    <SelectValue placeholder='Barcha Provayderlar' />
                  </SelectTrigger>
                  <SelectContent className='bg-slate-800 border-white/10'>
                    <SelectItem value='all'>Barcha Provayderlar</SelectItem>
                    <SelectItem value='Click'>Click</SelectItem>
                    <SelectItem value='Payme'>Payme</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {(searchQuery || statusFilter !== 'all' || providerFilter !== 'all') && (
                <Button
                  variant='outline'
                  className='bg-slate-800/50 border-2 border-white/10 text-white hover:bg-violet-600 hover:border-white/30 font-black rounded-xl'
                  onClick={() => {
                    setSearchQuery('')
                    setStatusFilter('all')
                    setProviderFilter('all')
                  }}
                >
                  <RefreshCw className='w-4 h-4 mr-2' />
                  Filtrlarni tozalash
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Premium Transactions Table */}
        <div className='relative group'>
          <div className='absolute -inset-1 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-3xl blur-lg opacity-60 group-hover:opacity-100 transition duration-500' />
          <Card className='relative bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 shadow-2xl backdrop-blur-xl'>
            <CardHeader>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-4'>
                  <div className='p-3 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl shadow-lg shadow-cyan-500/50'>
                    <Activity className='w-6 h-6 text-white' />
                  </div>
                  <div>
                    <CardTitle className='text-2xl font-black text-white'>
                      Tranzaksiyalar
                    </CardTitle>
                    <p className='text-sm font-bold text-cyan-400 mt-1'>
                      {filteredTransactions.length} ta tranzaksiya topildi
                    </p>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {filteredTransactions.length === 0 ? (
                <div className='relative group/empty'>
                  <div className='absolute -inset-1 bg-gradient-to-r from-slate-600 to-slate-700 rounded-2xl blur opacity-60 transition duration-500' />
                  <div className='relative text-center py-16 bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-2 border-dashed border-white/10 backdrop-blur-xl rounded-2xl'>
                    <div className='relative inline-block mb-6'>
                      <div className='absolute inset-0 bg-slate-600 blur-2xl opacity-30' />
                      <div className='relative w-20 h-20 mx-auto bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl flex items-center justify-center shadow-2xl border border-white/10'>
                        <XCircle className='w-10 h-10 text-slate-400' />
                      </div>
                    </div>
                    <h3 className='text-2xl font-black text-white mb-2'>Tranzaksiyalar topilmadi</h3>
                    <p className='text-slate-400 text-base font-bold'>Qidiruv shartlarini o'zgartiring</p>
                  </div>
                </div>
              ) : (
                <div className='overflow-x-auto rounded-xl border border-white/10'>
                  <Table>
                    <TableHeader>
                      <TableRow className='bg-slate-800/50 border-white/10 hover:bg-slate-800/70'>
                        <TableHead className='text-slate-300 font-black'>Sana</TableHead>
                        <TableHead className='text-slate-300 font-black'>Talaba</TableHead>
                        <TableHead className='text-slate-300 font-black'>Ustoz</TableHead>
                        <TableHead className='text-right text-slate-300 font-black'>Summa</TableHead>
                        <TableHead className='text-slate-300 font-black'>Holat</TableHead>
                        <TableHead className='text-slate-300 font-black'>Provayder</TableHead>
                        <TableHead className='text-right text-slate-300 font-black'>Amallar</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredTransactions.map((transaction) => (
                        <TableRow key={transaction.id} className='border-white/5 hover:bg-slate-800/30 transition-colors'>
                          <TableCell className='font-bold text-slate-300'>
                            {new Date(transaction.date).toLocaleDateString('uz-UZ')}
                          </TableCell>
                          <TableCell className='font-bold text-white'>{transaction.student?.name || 'N/A'}</TableCell>
                          <TableCell className='font-bold text-white'>{transaction.teacher?.name || 'N/A'}</TableCell>
                          <TableCell className='text-right font-black text-emerald-400'>
                            {Number(transaction.amount).toLocaleString()} so'm
                          </TableCell>
                          <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                          <TableCell>
                            <Badge className='bg-slate-700/50 text-slate-200 border border-white/10 font-bold'>
                              {transaction.provider}
                            </Badge>
                          </TableCell>
                          <TableCell className='text-right'>
                            <Button 
                              variant='ghost' 
                              size='sm'
                              className='text-cyan-400 hover:text-white hover:bg-cyan-600/20 font-bold'
                            >
                              <Eye className='w-4 h-4 mr-2' />
                              Ko'rish
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}

              <div className='mt-6 flex items-center justify-center gap-4 text-sm font-bold'>
                <span className='text-slate-400'>
                  0 dan {filteredTransactions.length} gacha, jami {stats.totalTransactions} ta
                </span>
                <span className='text-slate-500'>•</span>
                <span className='text-slate-400'>
                  Sahifada: 20 ta
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}