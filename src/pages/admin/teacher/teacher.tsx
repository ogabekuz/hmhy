import { useState } from "react";
import { useTeacherList } from "../service/query/useTeacherList";
import {
    Search,
    Mail,
    Phone,
    Star,
    Trash,
    Award,
    ArrowUpDown,
    ArrowDown,
    Sparkles,
    Users,
    TrendingUp,
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar";
import { Badge } from "../../../components/ui/badge";
import { Card } from "../../../components/ui/card";
import { Skeleton } from "../../../components/ui/skeleton";
import type { Teacher } from "../../auth/admin-type";
import { TeacherDetailsModal } from "../components/teacherDetail";
import { toast } from "sonner";
import { TeacherEditModal } from "../components/teacherEdit";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../../../components/ui/select";
import { TeacherDeleteModal } from "../components/teacherDelete";
import { useChangeTeacherStatus } from "../service/mutate/useChangeActiveTeacher";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useQueryClient } from "@tanstack/react-query";

export const TeacherPage = () => {
    const { data, isPending } = useTeacherList();
    const queryClient = useQueryClient()

    const role = Cookies.get("role");
    const navigate = useNavigate();

    const [selectedTeacherId, setSelectedTeacherId] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [editTeacher, setEditTeacher] = useState<any | null>(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const { mutate: changeStatus, isPending: isStatusPending } = useChangeTeacherStatus();

    const handleEditClick = (teacher: any) => {
        setEditTeacher(teacher);
        setIsEditModalOpen(true);
    };

    const [deleteTeacher, setDeleteTeacher] = useState<any | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const handleDeleteClick = (teacher: any) => {
        setDeleteTeacher(teacher);
        setIsDeleteModalOpen(true);
    };

    if (isPending) {
        return (
            <div className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                    <Skeleton className="h-12 w-48 bg-slate-800 rounded-xl" />
                    <Skeleton className="h-12 w-64 bg-slate-800 rounded-xl" />
                </div>
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="relative">
                            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600/20 to-cyan-600/20 rounded-2xl blur" />
                            <Skeleton className="relative h-24 bg-slate-800 rounded-2xl" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    const teachers: Teacher[] = data?.data || [];

    const filteredTeachers = teachers.filter((t) =>
        (t.fullName || t.name || "").toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getInitials = (name: string) => {
        if (!name) return "??";
        return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
    };

    const handleOpenDetails = (id: string) => {
        setSelectedTeacherId(id);
        setIsModalOpen(true);
    };

    const handleStatusToggle = (id: string) => {
        queryClient.setQueryData(['teacher-list'], (oldData: any) => {
            if (!oldData) return oldData
            return {
                ...oldData,
                data: oldData.data.map((teacher: any) =>
                    teacher.id === id ? { ...teacher, isActive: !teacher.isActive } : teacher
                )
            }
        })

        changeStatus(id, {
            onSuccess: () => {
                toast.success('Status muvaffaqiyatli o\'zgartirildi!', { position: 'top-right' })
                queryClient.invalidateQueries({ queryKey: ['teacher-list'] })
            },
            onError: (error) => {
                toast.error('Xatolik yuz berdi')
                queryClient.invalidateQueries({ queryKey: ['teacher-list'] })
            },
        })
    }

    return (
        <div className="p-6 space-y-8">
            
            {/* Header */}
            <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-violet-600/20 via-fuchsia-600/20 to-cyan-600/20 rounded-3xl blur-2xl" />
                <div className="relative flex items-center justify-between bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-xl">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <Badge className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border-0 font-black px-4 py-1">
                                <Sparkles className="w-3 h-3 mr-1" />
                                Teacher Management
                            </Badge>
                        </div>
                        <h1 className="text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-violet-200 to-white">Teachers</h1>
                    </div>
                    
                    {role === "superadmin" && (
                        <div className="relative group">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-rose-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300" />
                            <Button
                                onClick={() => navigate("/admin/teachers/deleted")}
                                className="relative bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white flex items-center gap-2 font-black border-0 shadow-lg h-12 px-6"
                            >
                                <Trash className="w-4 h-4" />
                                O'chirilgan Teacher'lar
                            </Button>
                        </div>
                    )}
                </div>
            </div>

            {/* Search and Filters */}
            <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-2xl blur opacity-60 group-hover:opacity-100 transition duration-300" />
                <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-xl space-y-4">
                    
                    {/* Search Bar */}
                    <div className="flex gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <Input
                                placeholder="Search by name, email or bio"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-12 h-12 bg-slate-800/50 border-white/10 text-white placeholder:text-slate-500 focus:bg-slate-800 focus:border-violet-500/50 transition-all rounded-xl font-medium"
                            />
                        </div>
                        <div className="relative group/btn">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-xl blur opacity-0 group-hover/btn:opacity-75 transition duration-300" />
                            <Button
                                onClick={() => setSearchQuery("")}
                                className="relative h-12 px-6 font-black bg-slate-800/50 hover:bg-slate-700/50 text-white border border-white/10 rounded-xl"
                            >
                                Reset
                            </Button>
                        </div>
                    </div>

                    {/* Filter Options */}
                    <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <span className="text-slate-400 font-bold">Status:</span>
                            <Select defaultValue="all">
                                <SelectTrigger className="w-24 h-10 bg-slate-800/50 border-white/10 text-white rounded-xl font-bold">
                                    <SelectValue placeholder="All" />
                                </SelectTrigger>
                                <SelectContent className="bg-slate-900 border-white/10 text-white">
                                    <SelectItem value="all" className="font-bold">All</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="text-slate-400 font-bold">Level:</span>
                            <Select defaultValue="all">
                                <SelectTrigger className="w-32 h-10 bg-slate-800/50 border-white/10 text-white rounded-xl font-bold">
                                    <SelectValue placeholder="All Levels" />
                                </SelectTrigger>
                                <SelectContent className="bg-slate-900 border-white/10 text-white">
                                    <SelectItem value="all" className="font-bold">All Levels</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="text-slate-400 font-bold">Language:</span>
                            <Select defaultValue="all">
                                <SelectTrigger className="w-40 h-10 bg-slate-800/50 border-white/10 text-white rounded-xl font-bold">
                                    <SelectValue placeholder="All Languages" />
                                </SelectTrigger>
                                <SelectContent className="bg-slate-900 border-white/10 text-white">
                                    <SelectItem value="all" className="font-bold">All Languages</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sort Header */}
            <div className="flex items-center gap-8 text-sm px-6 py-3 bg-gradient-to-r from-slate-900/50 to-slate-800/50 rounded-xl border border-white/10 backdrop-blur-sm">
                <span className="text-slate-500 font-black uppercase tracking-wider">Sort by:</span>
                <div className="flex items-center gap-2 text-slate-400 font-bold">Name <ArrowDown className="w-4 h-4 text-violet-400" /></div>
                <div className="flex items-center gap-2 text-slate-400 font-bold">Email <ArrowUpDown className="w-4 h-4" /></div>
                <div className="flex items-center gap-2 text-slate-400 font-bold">Rating <ArrowUpDown className="w-4 h-4" /></div>
                <div className="flex items-center gap-2 text-slate-400 font-bold">Price <ArrowUpDown className="w-4 h-4" /></div>
                <div className="flex items-center gap-2 text-slate-400 font-bold">Lessons <ArrowUpDown className="w-4 h-4" /></div>
                <div className="flex items-center gap-2 text-slate-400 font-bold">Created <ArrowUpDown className="w-4 h-4" /></div>
            </div>

            {/* Teacher List */}
            <div className="space-y-4">
                {filteredTeachers.length === 0 ? (
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-violet-600/20 to-cyan-600/20 rounded-3xl blur" />
                        <Card className="relative p-20 text-center border border-dashed border-white/20 bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-xl">
                            <div className="flex flex-col items-center gap-4">
                                <div className="p-6 bg-slate-800/50 rounded-2xl border border-white/10">
                                    <Users className="w-16 h-16 text-slate-600" />
                                </div>
                                <p className="text-slate-400 font-bold text-lg">No teachers found</p>
                            </div>
                        </Card>
                    </div>
                ) : (
                    filteredTeachers.map((teacher, index) => (
                        <div key={teacher.id} className="relative group" style={{ animationDelay: `${index * 50}ms` }}>
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600/0 via-fuchsia-600/0 to-cyan-600/0 group-hover:from-violet-600/30 group-hover:via-fuchsia-600/30 group-hover:to-cyan-600/30 rounded-2xl blur transition-all duration-300" />
                            <Card className="relative pl-6 pr-6 py-6 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 shadow-xl hover:shadow-2xl transition-all backdrop-blur-xl">
                                <div className="flex items-center gap-6">
                                    
                                    {/* Avatar and Info */}
                                    <div className="flex items-center gap-4 w-[35%] min-w-[320px] shrink-0">
                                        <div className="relative">
                                            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-full blur opacity-50" />
                                            <Avatar className="relative h-16 w-16 rounded-full border-2 border-white/20">
                                                <AvatarImage src={teacher.imageUrl} className="object-cover" />
                                                <AvatarFallback className="bg-gradient-to-br from-violet-600 to-cyan-600 text-white font-black text-lg">
                                                    {getInitials(teacher.fullName || teacher.name)}
                                                </AvatarFallback>
                                            </Avatar>
                                        </div>
                                        <div className="flex flex-col gap-2 overflow-hidden">
                                            <div className="flex items-center gap-3">
                                                <h3 className="font-black text-white text-lg truncate">
                                                    {teacher.fullName || teacher.name}
                                                </h3>
                                                {teacher.isActive ? (
                                                    <Badge className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-0 text-xs h-6 font-black uppercase shadow-lg">
                                                        Active
                                                    </Badge>
                                                ) : (
                                                    <Badge className="bg-gradient-to-r from-red-600 to-rose-600 text-white border-0 text-xs h-6 font-black uppercase shadow-lg">
                                                        Inactive
                                                    </Badge>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-3 text-sm">
                                                <span className="text-blue-400 font-bold flex items-center gap-1">
                                                    🌐 {teacher.specification || "❌"}
                                                </span>
                                                <span className="flex items-center gap-1 text-amber-400 font-bold">
                                                    <Award className="w-4 h-4" />
                                                    {teacher.level || 0}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Contact Info */}
                                    <div className="flex flex-col justify-center gap-2 w-[30%] px-6 border-l border-white/10 shrink-0">
                                        <div
                                            className="flex items-center gap-3 text-sm text-slate-300 font-bold truncate cursor-pointer hover:text-violet-400 transition-colors"
                                            onClick={() => {
                                                navigator.clipboard.writeText(teacher.email);
                                                toast.success("Email copied!", { position: "top-right" });
                                            }}
                                        >
                                            <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                                            <span className="truncate">{teacher.email}</span>
                                        </div>
                                        <div
                                            className="flex items-center gap-3 text-sm text-slate-300 font-bold cursor-pointer hover:text-violet-400 transition-colors"
                                            onClick={() => {
                                                navigator.clipboard.writeText(teacher.phoneNumber);
                                                toast.success("Phone number copied!", { position: "top-right" });
                                            }}
                                        >
                                            <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                                            <span>{teacher.phoneNumber}</span>
                                        </div>
                                    </div>

                                    {/* Rating */}
                                    <div className="flex flex-col items-center justify-center w-[10%] shrink-0">
                                        <div className="flex items-center gap-1 text-amber-400 font-black text-lg">
                                            <Star className="w-5 h-5 fill-amber-400" />
                                            {Number(teacher.rating).toFixed(1)}
                                        </div>
                                        <span className="text-xs text-slate-500 font-bold uppercase mt-1">Rating</span>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center justify-end gap-2 flex-1 border-l border-white/10 pl-6">
                                        <Button
                                            className="h-10 px-4 text-xs font-black bg-slate-800/50 hover:bg-slate-700/50 text-white border border-white/10 rounded-lg"
                                            onClick={() => handleOpenDetails(teacher.id)}
                                        >
                                            More
                                        </Button>

                                        {teacher.isActive ? (
                                            <Button
                                                className="h-10 px-4 text-xs font-black bg-slate-800/50 hover:bg-slate-700/50 text-white border border-white/10 rounded-lg"
                                                onClick={() => handleStatusToggle(teacher.id)}
                                                disabled={isStatusPending}
                                            >
                                                Deactivate
                                            </Button>
                                        ) : (
                                            <div className="relative group/activate">
                                                <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg blur opacity-75 group-hover/activate:opacity-100 transition duration-300" />
                                                <Button
                                                    className="relative h-10 px-4 text-xs font-black bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white border-0 rounded-lg shadow-lg"
                                                    onClick={() => handleStatusToggle(teacher.id)}
                                                    disabled={isStatusPending}
                                                >
                                                    Activate
                                                </Button>
                                            </div>
                                        )}

                                        <Button
                                            className="h-10 px-4 text-xs font-black bg-slate-800/50 hover:bg-slate-700/50 text-white border border-white/10 rounded-lg"
                                            onClick={() => handleEditClick(teacher)}
                                        >
                                            Edit
                                        </Button>

                                        <div className="relative group/delete">
                                            <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-rose-600 rounded-lg blur opacity-75 group-hover/delete:opacity-100 transition duration-300" />
                                            <Button
                                                className="relative h-10 px-4 text-xs font-black bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white border-0 rounded-lg shadow-lg"
                                                onClick={() => handleDeleteClick(teacher)}
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    ))
                )}
            </div>

            {/* Modals */}
            {selectedTeacherId && (
                <TeacherDetailsModal
                    id={selectedTeacherId}
                    open={isModalOpen}
                    onOpenChange={setIsModalOpen}
                />
            )}

            <TeacherEditModal
                teacher={editTeacher}
                open={isEditModalOpen}
                onOpenChange={setIsEditModalOpen}
            />

            <TeacherDeleteModal
                teacher={deleteTeacher}
                open={isDeleteModalOpen}
                onOpenChange={setIsDeleteModalOpen}
            />
        </div>
    );
};