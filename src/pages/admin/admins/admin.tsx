import { useState, useMemo } from "react";
import {
    Search,
    Plus,
    Phone,
    Loader2,
    ChevronLeft,
    ChevronRight,
    UserCircle,
    Trash2,
    Edit3,
    Eye
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Avatar, AvatarFallback } from "../../../components/ui/avatar";
import { Badge } from "../../../components/ui/badge";
import { Card } from "../../../components/ui/card";
import { Skeleton } from "../../../components/ui/skeleton";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogTitle,
} from "../../../components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../../../components/ui/select";

import { useQueryClient } from "@tanstack/react-query";
import { useAdminList } from "../service/query/useAdminList";
import { useCreateAdmin } from "../service/mutate/useCreateAdmin";
import { useDeleteAdmin } from "../service/mutate/useDeleteAdmin";
import type { Admin } from "../../auth/admin-type";
import { toast } from "sonner";
import { AdminDetailsModal } from "../components/adminDetail";
import { DeleteConfirmationModal } from "../components/adminDelete";
import { EditAdminModal } from "../components/adminEdit";

export const AdminPage = () => {
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState<
        "username" | "createdAt" | "updatedAt"
    >("username");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

    const [openCreate, setOpenCreate] = useState(false);
    const [selectedAdminId, setSelectedAdminId] = useState<string | null>(null);
    const [adminToDelete, setAdminToDelete] = useState<Admin | null>(null);
    const [adminToEdit, setAdminToEdit] = useState<Admin | null>(null);

    const [createFormData, setCreateFormData] = useState({
        username: "",
        phoneNumber: "",
        password: "",
    });

    const queryClient = useQueryClient();
    const { data, isLoading } = useAdminList(page, pageSize);
    const { mutate: createAdmin, isPending: isCreating } = useCreateAdmin();
    const { mutate: deleteAdmin, isPending: isDeleting } = useDeleteAdmin();

    const admins = data?.data || [];
    const totalElements = data?.totalElements || 0;
    const totalPages = data?.totalPages || 1;
    const from = data?.from || 0;
    const to = data?.to || 0;

    const filteredAndSortedAdmins = useMemo(() => {
        return admins
            .filter((admin: Admin) => {
                const query = searchQuery.toLowerCase();
                return (
                    admin.username?.toLowerCase().includes(query) ||
                    admin.phoneNumber?.toLowerCase().includes(query) ||
                    admin.role?.toLowerCase().includes(query)
                );
            })
            .sort((a: Admin, b: Admin) => {
                let comparison = 0;
                if (sortBy === "username") {
                    comparison = (a.username || "").localeCompare(
                        b.username || ""
                    );
                } else if (sortBy === "createdAt") {
                    comparison =
                        new Date(a.createdAt || 0).getTime() -
                        new Date(b.createdAt || 0).getTime();
                } else if (sortBy === "updatedAt") {
                    comparison =
                        new Date(a.updatedAt || 0).getTime() -
                        new Date(b.updatedAt || 0).getTime();
                }
                return sortOrder === "asc" ? comparison : -comparison;
            });
    }, [admins, searchQuery, sortBy, sortOrder]);

    const toggleSort = (field: "username" | "createdAt" | "updatedAt") => {
        if (sortBy === field) {
            setSortOrder(sortOrder === "asc" ? "desc" : "asc");
        } else {
            setSortBy(field);
            setSortOrder("asc");
        }
    };

    const handleCreate = () => {
        if (
            !createFormData.username ||
            !createFormData.phoneNumber ||
            !createFormData.password
        ) {
            toast.error("Iltimos, barcha maydonlarni to'ldiring");
            return;
        }
        createAdmin(createFormData, {
            onSuccess: () => {
                toast.success("Admin muvaffaqiyatli yaratildi!");
                queryClient.invalidateQueries({ queryKey: ["adminList"] });
                setOpenCreate(false);
                setCreateFormData({
                    username: "",
                    phoneNumber: "",
                    password: "",
                });
            },
            onError: (error: any) =>
                toast.error(
                    error?.response?.data?.message || "Xatolik yuz berdi"
                ),
        });
    };

    const handleDelete = () => {
        if (!adminToDelete?.id) return;
        deleteAdmin(adminToDelete.id, {
            onSuccess: () => {
                toast.success("Admin o'chirildi!");
                queryClient.invalidateQueries({ queryKey: ["adminList"] });
                setAdminToDelete(null);
            },
        });
    };

    if (isLoading) {
        return (
            <div className="p-8 bg-[#f8fafc] min-h-screen">
                <div className="flex items-center justify-between mb-8 gap-4">
                    <Skeleton className="h-10 w-48" />
                    <Skeleton className="h-11 flex-1 max-w-xl" />
                    <Skeleton className="h-11 w-32" />
                </div>
                <div className="grid gap-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <Skeleton key={i} className="h-24 w-full rounded-2xl" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 md:p-8 bg-[#f8fafc] min-h-screen font-sans">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                        Admins
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">Manage system administrators and roles</p>
                </div>
                
                <div className="flex flex-1 max-w-2xl items-center gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                            placeholder="Search admins..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 h-11 bg-white border-slate-200 shadow-sm focus-visible:ring-indigo-500 rounded-xl"
                        />
                    </div>
                    <Button
                        onClick={() => setOpenCreate(true)}
                        className="h-11 px-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl flex gap-2 font-semibold shadow-lg shadow-indigo-100 transition-all active:scale-95"
                    >
                        <Plus className="h-5 w-5" /> <span className="hidden sm:inline">Add Admin</span>
                    </Button>
                </div>
            </div>

            {/* Filters Section */}
            <div className="mb-6 flex items-center gap-3 overflow-x-auto pb-2">
                <span className="text-slate-500 text-sm font-medium whitespace-nowrap">Sort by:</span>
                <Button
                    variant={sortBy === "username" ? "secondary" : "ghost"}
                    onClick={() => toggleSort("username")}
                    className="h-9 px-4 rounded-full text-sm font-medium transition-all"
                >
                    Username {sortBy === "username" && (sortOrder === "asc" ? "↑" : "↓")}
                </Button>
                <Button
                    variant={sortBy === "createdAt" ? "secondary" : "ghost"}
                    onClick={() => toggleSort("createdAt")}
                    className="h-9 px-4 rounded-full text-sm font-medium transition-all"
                >
                    Date {sortBy === "createdAt" && (sortOrder === "asc" ? "↑" : "↓")}
                </Button>
            </div>

            {/* Admin Cards List */}
            <div className="grid gap-4">
                {filteredAndSortedAdmins.length > 0 ? (
                    filteredAndSortedAdmins.map((admin: Admin) => (
                        <Card
                            key={admin.id}
                            className="group p-5 flex flex-col sm:flex-row sm:items-center justify-between border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all bg-white rounded-2xl"
                        >
                            <div className="flex items-center gap-4">
                                <Avatar className="h-14 w-14 ring-2 ring-slate-50 group-hover:ring-indigo-50 transition-all">
                                    <AvatarFallback className="bg-linear-to-br from-slate-600 to-slate-800 text-white font-bold text-lg">
                                        {admin.username?.charAt(0).toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-bold text-slate-800 text-lg leading-none">
                                            {admin.username}
                                        </h3>
                                        <Badge className="bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase px-2 py-0.5 border-none rounded-md">
                                            {admin.role || "ADMIN"}
                                        </Badge>
                                    </div>
                                    <div className="mt-1.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-slate-500">
                                        <p className="text-sm flex items-center gap-1.5">
                                            <Phone className="w-3.5 h-3.5 text-slate-400" />
                                            {admin.phoneNumber}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-none border-slate-50">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setSelectedAdminId(admin.id)}
                                    className="flex-1 sm:flex-none h-9 rounded-lg border-slate-200 hover:bg-slate-50 hover:text-indigo-600 gap-2"
                                >
                                    <Eye className="w-4 h-4" /> View
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setAdminToEdit(admin)}
                                    className="flex-1 sm:flex-none h-9 rounded-lg border-slate-200 hover:bg-slate-50 hover:text-amber-600 gap-2"
                                >
                                    <Edit3 className="w-4 h-4" /> Edit
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setAdminToDelete(admin)}
                                    className="flex-1 sm:flex-none h-9 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        </Card>
                    ))
                ) : (
                    <div className="bg-white p-20 rounded-3xl text-center text-slate-400 border-2 border-dashed border-slate-100 flex flex-col items-center gap-3">
                        <UserCircle className="w-12 h-12 text-slate-200" />
                        <p className="font-medium">No administrators found</p>
                    </div>
                )}
            </div>

            {/* Pagination Section */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-8 border-t border-slate-200 mt-8">
                <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-slate-500">
                    <p>
                        Showing <span className="font-bold text-slate-900">{from}</span>–
                        <span className="font-bold text-slate-900">{to}</span> of{" "}
                        <span className="font-bold text-slate-900">{totalElements}</span>
                    </p>
                    <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-lg border border-slate-200">
                        <span className="text-[12px] uppercase font-bold text-slate-400">Rows:</span>
                        <Select
                            value={pageSize.toString()}
                            onValueChange={(v) => {
                                setPageSize(Number(v));
                                setPage(1);
                            }}
                        >
                            <SelectTrigger className="h-7 w-16 border-none bg-transparent p-0 focus:ring-0 shadow-none font-bold">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="5">5</SelectItem>
                                <SelectItem value="10">10</SelectItem>
                                <SelectItem value="20">20</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="flex items-center gap-1.5">
                    <Button
                        variant="outline"
                        size="icon"
                        disabled={page === 1}
                        onClick={() => setPage((p) => p - 1)}
                        className="h-9 w-9 rounded-xl border-slate-200 disabled:opacity-30"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>

                    <div className="flex items-center gap-1 mx-2">
                        {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((p) => (
                            <Button
                                key={p}
                                variant={page === p ? "default" : "ghost"}
                                size="sm"
                                onClick={() => setPage(p)}
                                className={`h-9 w-9 p-0 rounded-xl font-bold transition-all ${
                                    page === p
                                        ? "bg-slate-900 text-white shadow-md shadow-slate-200"
                                        : "text-slate-600 hover:bg-slate-100"
                                }`}
                            >
                                {p}
                            </Button>
                        ))}
                    </div>

                    <Button
                        variant="outline"
                        size="icon"
                        disabled={page === totalPages}
                        onClick={() => setPage((p) => p + 1)}
                        className="h-9 w-9 rounded-xl border-slate-200 disabled:opacity-30"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            {/* Create Dialog */}
            <Dialog open={openCreate} onOpenChange={setOpenCreate}>
                <DialogContent className="sm:max-w-106.25 bg-white p-0 overflow-hidden rounded-3xl border-none shadow-2xl">
                    <div className="bg-slate-900 p-6 text-white">
                        <DialogTitle className="text-2xl font-bold">New Admin</DialogTitle>
                        <p className="text-slate-400 text-sm mt-1">Fill in the details to create a new account</p>
                    </div>
                    <div className="p-6 grid gap-5">
                        <div className="grid gap-2">
                            <Label className="text-slate-700 font-semibold text-xs uppercase tracking-wider">Username</Label>
                            <Input
                                placeholder="e.g. johndoe"
                                value={createFormData.username}
                                onChange={(e) => setCreateFormData({ ...createFormData, username: e.target.value })}
                                className="h-11 rounded-xl bg-slate-50 border-slate-100 focus:bg-white transition-all"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label className="text-slate-700 font-semibold text-xs uppercase tracking-wider">Phone number</Label>
                            <Input
                                placeholder="+998 90 123 45 67"
                                value={createFormData.phoneNumber}
                                onChange={(e) => setCreateFormData({ ...createFormData, phoneNumber: e.target.value })}
                                className="h-11 rounded-xl bg-slate-50 border-slate-100 focus:bg-white transition-all"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label className="text-slate-700 font-semibold text-xs uppercase tracking-wider">Password</Label>
                            <Input
                                type="password"
                                placeholder="••••••••"
                                value={createFormData.password}
                                onChange={(e) => setCreateFormData({ ...createFormData, password: e.target.value })}
                                className="h-11 rounded-xl bg-slate-50 border-slate-100 focus:bg-white transition-all"
                            />
                        </div>
                    </div>
                    <DialogFooter className="p-6 pt-0 flex gap-2">
                        <Button
                            variant="ghost"
                            onClick={() => setOpenCreate(false)}
                            className="flex-1 rounded-xl h-11 font-semibold"
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={handleCreate}
                            disabled={isCreating}
                            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl h-11 font-semibold shadow-lg shadow-indigo-100"
                        >
                            {isCreating ? <Loader2 className="animate-spin h-5 w-5" /> : "Create Admin"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Other Modals */}
            <AdminDetailsModal
                open={!!selectedAdminId}
                id={selectedAdminId}
                onOpenChange={() => setSelectedAdminId(null)}
            />
            <DeleteConfirmationModal
                open={!!adminToDelete}
                adminName={adminToDelete?.username}
                onConfirm={handleDelete}
                isDeleting={isDeleting}
                onOpenChange={() => setAdminToDelete(null)}
            />
            <EditAdminModal
                open={!!adminToEdit}
                admin={adminToEdit}
                onOpenChange={(isOpen) => !isOpen && setAdminToEdit(null)}
            />
        </div>
    );
};