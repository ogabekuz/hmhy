import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Search,
    ArrowLeft,
    ArrowUpDown,
    ArrowDown,
    AlertCircle,
    Trash2,
    Sparkles,
} from "lucide-react";
import { Input } from "../../../components/ui/input";
import { Card } from "../../../components/ui/card";
import { Skeleton } from "../../../components/ui/skeleton";
import { Badge } from "../../../components/ui/badge";
import { useDeletedTeacher } from "../service/query/useDeletedTeacher";
import { TeacherDetailsModal } from "../components/teacherDetail";
import { TeacherCard } from "../components/teacherCard";
import { useRestoreTeacher } from "../service/mutate/useRestoreTeacher";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useHardDeleteTeacher } from "../service/mutate/useHardDeleteTeacher";
import { TeacherHardDeleteModal } from "../components/teacherHardDelete";

export const DeletedTeachersPage = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedTeacherId, setSelectedTeacherId] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data, isPending } = useDeletedTeacher();
    const {} = useHardDeleteTeacher();

    const [hardDeleteTeacher, setHardDeleteTeacher] = useState<any | null>(null);
    const [isHardDeleteModalOpen, setIsHardDeleteModalOpen] = useState(false);

    const { mutate: hardDelete, isPending: isDeleting } = useHardDeleteTeacher();
    const { mutate: restoreTeacher, isPending: isRestoring } = useRestoreTeacher();

    const handleRestore = (id: string) => {
        restoreTeacher(id, {
            onSuccess: () => {
                toast.success("Ustoz muvaffaqiyatli tiklandi!", { position: "top-right" });
                queryClient.invalidateQueries({ queryKey: ["teacherDeletedList"] });
                queryClient.invalidateQueries({ queryKey: ["teachers"] });
            },
            onError: () => {
                toast.error("Tiklashda xatolik yuz berdi");
            },
        });
    };

    const handleHardDelete = () => {
        if (!hardDeleteTeacher) return;

        hardDelete(hardDeleteTeacher.id, {
            onSuccess: () => {
                toast.success("Ustoz tizimdan butunlay o'chirildi", { position: "top-right" });
                queryClient.invalidateQueries({ queryKey: ["teacherDeletedList"] });
                setIsHardDeleteModalOpen(false);
            },
            onError: () => {
                toast.error("O'chirishda xatolik yuz berdi");
            },
        });
    };

    const openHardDeleteModal = (teacher: any) => {
        setHardDeleteTeacher(teacher);
        setIsHardDeleteModalOpen(true);
    };

    const deletedTeachers: any[] = data?.data || [];

    const filteredTeachers = deletedTeachers.filter(
        (teacher) =>
            (teacher.fullName || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
            (teacher.email || "").toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getInitials = (name: string) => {
        if (!name) return "??";
        return name.trim().split(" ").map((n: any) => n[0]).join("").toUpperCase().slice(0, 2);
    };

    const handleOpenDetails = (id: string) => {
        setSelectedTeacherId(id);
        setIsModalOpen(true);
    };

    if (isPending) {
        return (
            <div className="p-8 space-y-6 min-h-screen">
                <div className="relative">
                    <div className="absolute -inset-4 bg-gradient-to-r from-red-600/20 to-rose-600/20 rounded-3xl blur-2xl" />
                    <Skeleton className="relative h-32 bg-slate-800 rounded-3xl" />
                </div>
                {[1, 2].map((i) => (
                    <div key={i} className="relative">
                        <div className="absolute -inset-1 bg-gradient-to-r from-violet-600/20 to-cyan-600/20 rounded-2xl blur" />
                        <Skeleton className="relative h-32 bg-slate-800 rounded-2xl" />
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="p-8 space-y-8 min-h-screen font-sans">
            
            {/* Header */}
            <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-red-600/20 via-rose-600/20 to-orange-600/20 rounded-3xl blur-2xl" />
                <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-xl">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-6 font-bold group"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> 
                        Orqaga
                    </button>
                    
                    <div className="flex items-start justify-between">
                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-rose-600 rounded-xl blur opacity-75" />
                                    <div className="relative p-3 bg-gradient-to-br from-red-600 to-rose-600 rounded-xl shadow-lg">
                                        <Trash2 className="w-6 h-6 text-white" />
                                    </div>
                                </div>
                                <Badge className="bg-gradient-to-r from-red-600 to-rose-600 text-white border-0 font-black px-4 py-1">
                                    <Sparkles className="w-3 h-3 mr-1" />
                                    Deleted Archive
                                </Badge>
                            </div>
                            <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-red-200 to-white">
                                O'chirilgan Ustozlar
                            </h1>
                            <p className="text-slate-400 font-bold text-lg">
                                O'chirilgan ustozlarni ko'rish va boshqarish
                            </p>
                        </div>

                        <div className="relative w-96">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <Input
                                placeholder="Ism, email yoki telefon bo'yicha"
                                className="pl-12 h-12 bg-slate-800/50 border-white/10 text-white placeholder:text-slate-500 focus:bg-slate-800 focus:border-red-500/50 transition-all rounded-xl font-medium shadow-lg"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Sort Header */}
            <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-xl blur opacity-60 group-hover:opacity-100 transition duration-300" />
                <Card className="relative p-5 px-6 flex items-center gap-6 text-sm border border-white/10 shadow-lg bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl backdrop-blur-xl">
                    <span className="text-slate-500 font-black uppercase tracking-widest text-xs">
                        Saralash:
                    </span>
                    <div className="flex items-center gap-2 text-slate-400 font-bold hover:text-white transition-colors cursor-pointer">
                        Yaratilgan vaqt <ArrowDown className="w-4 h-4 text-violet-400" />
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 font-bold hover:text-white transition-colors cursor-pointer">
                        Ism <ArrowUpDown className="w-4 h-4" />
                    </div>
                </Card>
            </div>

            {/* Teacher List */}
            <div className="space-y-5">
                {filteredTeachers.length === 0 ? (
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-red-600/20 to-rose-600/20 rounded-3xl blur" />
                        <Card className="relative p-24 flex flex-col items-center justify-center border-2 border-dashed border-white/20 bg-gradient-to-br from-slate-900/50 to-slate-800/50 rounded-3xl text-center backdrop-blur-xl">
                            <div className="p-8 bg-slate-800/50 rounded-full mb-6 border border-white/10">
                                <AlertCircle className="w-16 h-16 text-slate-600" />
                            </div>
                            <h3 className="text-2xl font-black text-white mb-2">
                                O'chirilgan ustozlar topilmadi
                            </h3>
                            <p className="text-slate-400 font-bold">
                                Hozircha o'chirilgan ustozlar mavjud emas
                            </p>
                        </Card>
                    </div>
                ) : (
                    filteredTeachers.map((teacher, index) => (
                        <div key={teacher.id} style={{ animationDelay: `${index * 50}ms` }}>
                            <TeacherCard
                                teacher={teacher}
                                onOpenDetails={handleOpenDetails}
                                getInitials={getInitials}
                                onRestore={() => handleRestore(teacher.id)}
                                isRestoring={isRestoring}
                                onHardDelete={() => openHardDeleteModal(teacher)}
                            />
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
            
            <TeacherHardDeleteModal
                teacher={hardDeleteTeacher}
                open={isHardDeleteModalOpen}
                onOpenChange={setIsHardDeleteModalOpen}
                onConfirm={handleHardDelete}
                isPending={isDeleting}
            />
        </div>
    );
};