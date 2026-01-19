import { useState } from 'react';
import { useTeachers } from '../../teacher/service/query/useTeachers';
import type { SortField, TeacherFilters } from '../../auth/types';
import TeacherCard from '../../admin/lesson/components/TeacherCard';
import { Search, SlidersHorizontal, TrendingUp, Star, Calendar, Sparkles, Users } from 'lucide-react';

const Lesson = () => {
    const [filters, setFilters] = useState<TeacherFilters>({
        search: '',
        level: '',
        minRating: undefined,
        maxRating: undefined,
        sortBy: 'fullName',
        sortOrder: 'ASC',
        page: 1,
        limit: 12,
    });

    const { data, isLoading } = useTeachers(filters);
    console.log(data);

    const teachers = data?.data ?? [];
    const pagination = data;

    const handleSearch = (value: string) => {
        setFilters((prev) => ({ ...prev, search: value, page: 1 }));
    };

    const handleSort = (sortBy: SortField) => {
        setFilters((prev) => ({
            ...prev,
            sortBy,
            sortOrder: prev.sortOrder === 'ASC' ? 'DESC' : 'ASC',
            page: 1,
        }));
    };

    const handlePageChange = (page: number) => {
        setFilters((prev) => ({ ...prev, page }));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const sortButtons = [
        { field: 'fullName', label: 'Ism', icon: Users },
        { field: 'rating', label: 'Reyting', icon: Star },
        { field: 'createdAt', label: 'Sana', icon: Calendar },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 md:p-8 relative overflow-hidden">
            
            {/* Animated Background Elements */}
            <div className='absolute inset-0 overflow-hidden pointer-events-none'>
                <div className='absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse' />
                <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl' />
                <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-fuchsia-600/10 rounded-full blur-3xl animate-pulse' />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto space-y-8">

                {/* Premium Hero Header */}
                <div className='relative group'>
                    <div className='absolute -inset-1 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-1000 animate-pulse' />
                    <div className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-violet-950 to-slate-900 p-8 md:p-12 border border-white/10 backdrop-blur-xl shadow-2xl'>
                        <div className='relative z-10'>
                            <div className='flex items-center gap-3 mb-4'>
                                <div className='p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl shadow-lg shadow-violet-500/50'>
                                    <Users className='w-7 h-7 text-white' />
                                </div>
                                <div className='bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border-0 hover:shadow-lg hover:shadow-violet-500/50 font-black px-5 py-2 text-sm rounded-full inline-flex items-center gap-2'>
                                    <Sparkles className='w-4 h-4' />
                                    Premium Edition
                                </div>
                            </div>
                            
                            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-2">
                                Ustozlar
                            </h1>
                            <p className="text-violet-200 text-lg font-bold max-w-2xl leading-relaxed">
                                Eng yaxshi mutaxassislarni toping va ular bilan ishlashni boshlang
                            </p>
                        </div>
                    </div>
                </div>

                {/* Premium Filters Card */}
                <div className='relative group'>
                    <div className='absolute -inset-1 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-3xl blur-lg opacity-60 group-hover:opacity-100 transition duration-500' />
                    <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 shadow-2xl backdrop-blur-xl rounded-3xl p-6">
                        <div className='flex items-center gap-3 mb-6'>
                            <div className='p-3 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl shadow-lg'>
                                <SlidersHorizontal className='w-6 h-6 text-white' />
                            </div>
                            <h2 className='text-2xl font-black text-white'>Qidiruv & Filtrlash</h2>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                            {/* Search Input */}
                            <div className="relative lg:col-span-1">
                                <div className='absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl blur opacity-0 group-hover:opacity-75 transition duration-300' />
                                <div className="relative">
                                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Ustoz nomini kiriting..."
                                        value={filters.search || ''}
                                        onChange={(e) => handleSearch(e.target.value)}
                                        className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border-2 border-white/10 rounded-xl text-white placeholder-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/20 outline-none transition-all duration-200 font-bold backdrop-blur-sm"
                                    />
                                </div>
                            </div>

                            {/* Level Select */}
                            <div className="relative">
                                <select
                                    className="w-full px-5 py-4 bg-slate-800/50 border-2 border-white/10 rounded-xl text-white focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20 outline-none transition-all duration-200 font-bold backdrop-blur-sm appearance-none cursor-pointer"
                                    value={filters.level || ''}
                                    onChange={(e) =>
                                        setFilters((prev) => ({ ...prev, level: e.target.value, page: 1 }))
                                    }
                                >
                                    <option value="">Barcha Darajalar</option>
                                    <option value="A1">A1 - Boshlang'ich</option>
                                    <option value="A2">A2 - Elementar</option>
                                    <option value="B1">B1 - O'rta</option>
                                    <option value="B2">B2 - Yuqori O'rta</option>
                                    <option value="C1">C1 - Ilg'or</option>
                                </select>
                            </div>

                            {/* Rating Select */}
                            <div className="relative">
                                <select
                                    className="w-full px-5 py-4 bg-slate-800/50 border-2 border-white/10 rounded-xl text-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 outline-none transition-all duration-200 font-bold backdrop-blur-sm appearance-none cursor-pointer"
                                    value={filters.minRating ?? ''}
                                    onChange={(e) =>
                                        setFilters((prev) => ({
                                            ...prev,
                                            minRating: e.target.value ? Number(e.target.value) : undefined,
                                            page: 1,
                                        }))
                                    }
                                >
                                    <option value="">Barcha Reytinglar</option>
                                    <option value="4">4+ ⭐ A'lo</option>
                                    <option value="3">3+ ⭐ Yaxshi</option>
                                    <option value="2">2+ ⭐ O'rtacha</option>
                                </select>
                            </div>
                        </div>

                        {/* Sort Buttons */}
                        <div className="flex items-center gap-3 flex-wrap">
                            <div className='flex items-center gap-2 text-slate-400 font-black text-sm'>
                                <TrendingUp className='w-5 h-5' />
                                Saralash:
                            </div>
                            {sortButtons.map((btn) => (
                                <button
                                    key={btn.field}
                                    onClick={() => handleSort(btn.field as SortField)}
                                    className={`relative group/btn px-6 py-3 rounded-xl font-black transition-all duration-300 flex items-center gap-2 overflow-hidden ${
                                        filters.sortBy === btn.field
                                            ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/50'
                                            : 'bg-slate-800/50 text-slate-300 border-2 border-white/10 hover:border-violet-500/50 hover:text-white'
                                    }`}
                                >
                                    <btn.icon className='w-4 h-4' />
                                    {btn.label}
                                    {filters.sortBy === btn.field && (
                                        <span className='text-xs'>
                                            {filters.sortOrder === 'ASC' ? '↑' : '↓'}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Loading State */}
                {isLoading && (
                    <div className='flex items-center justify-center py-20'>
                        <div className='flex flex-col items-center gap-6'>
                            <div className='relative'>
                                <div className='absolute inset-0 bg-violet-600 blur-3xl opacity-30 animate-pulse' />
                                <div className='w-20 h-20 border-4 border-violet-200 border-t-violet-600 rounded-full animate-spin relative z-10' />
                            </div>
                            <div className='text-center space-y-2'>
                                <p className='text-white font-black text-2xl animate-pulse'>Ustozlar yuklanmoqda</p>
                                <p className='text-slate-400 text-base font-bold'>Iltimos kuting...</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Teachers Grid */}
                {!isLoading && teachers.length > 0 && (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {teachers.map((teacher: any) => (
                                <TeacherCard key={teacher.id} teacher={teacher} />
                            ))}
                        </div>

                        {/* Premium Pagination */}
                        {pagination && pagination.totalPages > 1 && (
                            <div className='relative group'>
                                <div className='absolute -inset-1 bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl blur-lg opacity-60 group-hover:opacity-100 transition duration-500' />
                                <div className="relative flex justify-center items-center gap-3 flex-wrap bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 shadow-2xl backdrop-blur-xl rounded-2xl p-6">
                                    <button
                                        onClick={() => handlePageChange(pagination.currentPage - 1)}
                                        disabled={pagination.currentPage === 1}
                                        className="px-6 py-3 bg-slate-800/50 border-2 border-white/10 rounded-xl font-black text-white hover:bg-gradient-to-r hover:from-violet-600 hover:to-purple-600 hover:border-white/30 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-slate-800/50 disabled:hover:from-transparent disabled:hover:to-transparent transition-all duration-300 shadow-lg"
                                    >
                                        ← Oldingi
                                    </button>

                                    <div className="flex gap-2">
                                        {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(
                                            (page) => (
                                                <button
                                                    key={page}
                                                    onClick={() => handlePageChange(page)}
                                                    className={`relative min-w-[48px] px-4 py-3 rounded-xl font-black transition-all duration-300 shadow-lg overflow-hidden ${
                                                        page === pagination.currentPage
                                                            ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-violet-500/50 scale-110'
                                                            : 'bg-slate-800/50 border-2 border-white/10 text-slate-300 hover:bg-slate-700/50 hover:border-violet-500/50 hover:text-white'
                                                    }`}
                                                >
                                                    {page === pagination.currentPage && (
                                                        <div className="absolute inset-0 bg-gradient-to-r from-violet-400/20 to-purple-400/20 animate-pulse" />
                                                    )}
                                                    <span className="relative z-10">{page}</span>
                                                </button>
                                            )
                                        )}
                                    </div>

                                    <button
                                        onClick={() => handlePageChange(pagination.currentPage + 1)}
                                        disabled={pagination.currentPage === pagination.totalPages}
                                        className="px-6 py-3 bg-slate-800/50 border-2 border-white/10 rounded-xl font-black text-white hover:bg-gradient-to-r hover:from-violet-600 hover:to-purple-600 hover:border-white/30 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-slate-800/50 disabled:hover:from-transparent disabled:hover:to-transparent transition-all duration-300 shadow-lg"
                                    >
                                        Keyingi →
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                )}

                {/* Empty State */}
                {!isLoading && teachers.length === 0 && (
                    <div className='relative group'>
                        <div className='absolute -inset-1 bg-gradient-to-r from-slate-600 to-slate-700 rounded-3xl blur-lg opacity-60 transition duration-500' />
                        <div className="relative text-center py-20 bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-dashed border-white/20 backdrop-blur-xl rounded-3xl">
                            <div className='relative inline-block mb-6'>
                                <div className='absolute inset-0 bg-slate-600 blur-2xl opacity-30' />
                                <div className="relative w-24 h-24 mx-auto bg-gradient-to-br from-slate-700 to-slate-800 rounded-3xl flex items-center justify-center shadow-2xl border border-white/10">
                                    <Users className="w-12 h-12 text-slate-400" />
                                </div>
                            </div>
                            <h3 className="text-3xl font-black text-white mb-2">Ustozlar topilmadi</h3>
                            <p className="text-slate-400 text-lg font-bold">Qidiruv shartlarini o'zgartiring</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Lesson;