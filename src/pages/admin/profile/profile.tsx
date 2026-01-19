import { useState } from "react";
import { toast } from "sonner";
import { 
    Pencil, Lock, User, Shield, 
    Calendar, Save, Clock, Sparkles, Crown,
} from "lucide-react";

import { useProfile } from "../service/query/useProfile";
import { useEditProfile, useChangePassword } from "../service/mutate/useEditProfile";

import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Skeleton } from "../../../components/ui/skeleton";
import { Spinner } from "../../../components/ui/spinner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs";
import { Separator } from "../../../components/ui/separator";

export const ProfilePage = () => {
    const { data, isPending, refetch } = useProfile();
    const [isEditing, setIsEditing] = useState(false);
    const [activeTab, setActiveTab] = useState("info");
    
    const [editedData, setEditedData] = useState({ username: "", phoneNumber: "" });
    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const { mutate: updateProfile, isPending: isUpdating } = useEditProfile({
        username: editedData.username,
        phone: editedData.phoneNumber,
    });
    const { mutate: changePassword, isPending: isChangingPass } = useChangePassword();

    const profile = data?.data;

    if (isPending) return <ProfileSkeleton />;

    const handleEdit = () => {
        setEditedData({
            username: profile?.username || "",
            phoneNumber: profile?.phoneNumber || "",
        });
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
        setEditedData({ username: "", phoneNumber: "" });
        setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    };

    const handleSave = () => {
        updateProfile(editedData as any, {
            onSuccess: () => {
                toast.success("Profil muvaffaqiyatli yangilandi!");
                setIsEditing(false);
                refetch();
            },
            onError: (err) => toast.error(err?.message || "Xatolik yuz berdi"),
        });
    };

    const handlePasswordChange = () => {
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            return toast.error("Yangi parollar mos kelmadi!");
        }
        changePassword({
            currentPassword: passwordData.currentPassword,
            newPassword: passwordData.newPassword,
        }, {
            onSuccess: () => {
                toast.success("Parol o'zgartirildi!");
                setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
                setActiveTab("info");
            },
            onError: (err) => toast.error(err?.message || "Xatolik yuz berdi"),
        });
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            
            {/* Header Section */}
            <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-violet-600/20 via-fuchsia-600/20 to-cyan-600/20 rounded-3xl blur-2xl" />
                <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-4 bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-xl">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="relative">
                                <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-xl blur opacity-75" />
                                <div className="relative p-2 bg-gradient-to-br from-violet-600 to-cyan-600 rounded-xl">
                                    <Crown className="w-6 h-6 text-white" />
                                </div>
                            </div>
                            <Badge className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border-0 font-black px-4 py-1">
                                <Sparkles className="w-3 h-3 mr-1" />
                                Premium Account
                            </Badge>
                        </div>
                        <h1 className="text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-violet-200 to-white">Kabinet</h1>
                        <p className="text-slate-400 mt-2 font-bold">Shaxsiy ma'lumotlaringiz va xavfsizlik sozlamalari</p>
                    </div>
                    {!isEditing && activeTab === "info" && (
                        <div className="relative group">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300" />
                            <Button onClick={handleEdit} size="lg" className="relative bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-700 hover:to-cyan-700 text-white font-black border-0 shadow-lg h-12">
                                <Pencil className="w-5 h-5 mr-2" /> Tahrirlash
                            </Button>
                        </div>
                    )}
                </div>
            </div>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <div className="relative group mb-8">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-2xl blur opacity-60 group-hover:opacity-100 transition duration-300" />
                    <TabsList className="relative grid w-full max-w-md grid-cols-2 bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 p-2 rounded-2xl backdrop-blur-xl h-14">
                        <TabsTrigger 
                            value="info"
                            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white text-slate-400 font-black rounded-xl transition-all h-10"
                        >
                            Ma'lumotlar
                        </TabsTrigger>
                        <TabsTrigger 
                            value="security"
                            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white text-slate-400 font-black rounded-xl transition-all h-10"
                        >
                            Xavfsizlik
                        </TabsTrigger>
                    </TabsList>
                </div>

                {/* Info Tab */}
                <TabsContent value="info" className="space-y-6">
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 rounded-3xl blur-lg opacity-60 group-hover:opacity-100 transition duration-500" />
                        <Card className="relative border border-white/10 shadow-2xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 backdrop-blur-xl">
                            <CardHeader className="bg-gradient-to-r from-slate-800/50 to-slate-900/50 border-b border-white/10 p-6">
                                <div className="flex items-center gap-4">
                                    <div className="relative">
                                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl blur opacity-75" />
                                        <div className="relative p-3 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl shadow-lg">
                                            <User className="w-6 h-6 text-white" />
                                        </div>
                                    </div>
                                    <div>
                                        <CardTitle className="text-2xl font-black text-white">Profil ma'lumotlari</CardTitle>
                                        <CardDescription className="font-bold text-slate-400">Boshqa foydalanuvchilar ko'radigan ma'lumotlar</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="p-8 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-sm font-black text-slate-400 uppercase tracking-wider">Foydalanuvchi nomi</label>
                                        {isEditing ? (
                                            <Input 
                                                value={editedData.username} 
                                                onChange={(e) => setEditedData({...editedData, username: e.target.value})}
                                                className="h-12 bg-slate-800/50 border-white/10 text-white placeholder:text-slate-500 focus:bg-slate-800 focus:border-violet-500/50 transition-all rounded-xl font-medium"
                                            />
                                        ) : (
                                            <div className="flex items-center text-white font-bold text-lg py-3 px-4 bg-slate-800/50 rounded-xl border border-white/10">
                                                {profile?.username || "Admin"}
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-3">
                                        <label className="text-sm font-black text-slate-400 uppercase tracking-wider">Telefon raqam</label>
                                        {isEditing ? (
                                            <Input 
                                                value={editedData.phoneNumber} 
                                                onChange={(e) => setEditedData({...editedData, phoneNumber: e.target.value})}
                                                className="h-12 bg-slate-800/50 border-white/10 text-white placeholder:text-slate-500 focus:bg-slate-800 focus:border-violet-500/50 transition-all rounded-xl font-medium"
                                            />
                                        ) : (
                                            <div className="flex items-center text-white font-bold text-lg py-3 px-4 bg-slate-800/50 rounded-xl border border-white/10">
                                                {profile?.phoneNumber || "+998 -- --- -- --"}
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-3">
                                        <label className="text-sm font-black text-slate-400 uppercase tracking-wider">Roli</label>
                                        <div>
                                            <div className="relative inline-block">
                                                <div className="absolute -inset-0.5 bg-gradient-to-r from-rose-600 to-pink-600 rounded-xl blur opacity-75" />
                                                <Badge className="relative bg-gradient-to-r from-rose-600 to-pink-600 text-white border-0 px-4 py-2 uppercase tracking-wider font-black text-sm">
                                                    <Shield className="w-4 h-4 mr-2" />
                                                    {profile?.role || "ADMIN"}
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <label className="text-sm font-black text-slate-400 uppercase tracking-wider">A'zo bo'lgan sana</label>
                                        <div className="flex items-center text-slate-300 font-bold py-3 px-4 bg-slate-800/50 rounded-xl border border-white/10">
                                            <Calendar className="w-5 h-5 mr-3 text-violet-400" />
                                            {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString('uz-UZ') : "18.12.2025"}
                                        </div>
                                    </div>
                                </div>

                                <Separator className="bg-white/10" />

                                <div className="flex items-center gap-6 text-sm text-slate-500 font-bold">
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-violet-400" />
                                        Oxirgi yangilanish: {profile?.updatedAt ? new Date(profile.updatedAt).toLocaleString('uz-UZ') : "Hozirgina"}
                                    </div>
                                </div>
                            </CardContent>
                            {isEditing && (
                                <CardFooter className="bg-gradient-to-r from-slate-800/50 to-slate-900/50 p-6 flex gap-4 border-t border-white/10">
                                    <div className="relative group">
                                        <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300" />
                                        <Button onClick={handleSave} disabled={isUpdating} className="relative bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-700 hover:to-cyan-700 text-white font-black border-0 h-12">
                                            {isUpdating ? <Spinner className="mr-2" /> : <Save className="w-5 h-5 mr-2" />}
                                            Saqlash
                                        </Button>
                                    </div>
                                    <Button onClick={handleCancel} className="bg-slate-800/50 hover:bg-slate-700/50 text-white border border-white/10 font-bold h-12">
                                        Bekor qilish
                                    </Button>
                                </CardFooter>
                            )}
                        </Card>
                    </div>
                </TabsContent>

                {/* Security Tab */}
                <TabsContent value="security">
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl blur-lg opacity-60 group-hover:opacity-100 transition duration-500" />
                        <Card className="relative border border-white/10 shadow-2xl bg-gradient-to-br from-slate-900 to-slate-800 backdrop-blur-xl">
                            <CardHeader className="p-6">
                                <div className="flex items-center gap-4">
                                    <div className="relative">
                                        <div className="absolute -inset-1 bg-gradient-to-r from-amber-600 to-orange-600 rounded-xl blur opacity-75" />
                                        <div className="relative p-3 bg-gradient-to-br from-amber-600 to-orange-600 rounded-xl shadow-lg">
                                            <Lock className="w-6 h-6 text-white" />
                                        </div>
                                    </div>
                                    <CardTitle className="text-2xl font-black text-white">Xavfsizlik sozlamalari</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6 max-w-md p-6">
                                <div className="space-y-3">
                                    <label className="text-sm font-black text-slate-400 uppercase tracking-wider">Hozirgi parol</label>
                                    <Input 
                                        type="password" 
                                        placeholder="••••••••"
                                        value={passwordData.currentPassword}
                                        onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                                        className="h-12 bg-slate-800/50 border-white/10 text-white placeholder:text-slate-500 focus:bg-slate-800 focus:border-amber-500/50 transition-all rounded-xl font-medium"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-sm font-black text-slate-400 uppercase tracking-wider">Yangi parol</label>
                                    <Input 
                                        type="password" 
                                        placeholder="Kamida 6 belgi"
                                        value={passwordData.newPassword}
                                        onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                                        className="h-12 bg-slate-800/50 border-white/10 text-white placeholder:text-slate-500 focus:bg-slate-800 focus:border-amber-500/50 transition-all rounded-xl font-medium"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-sm font-black text-slate-400 uppercase tracking-wider">Yangi parolni tasdiqlang</label>
                                    <Input 
                                        type="password" 
                                        placeholder="••••••••"
                                        value={passwordData.confirmPassword}
                                        onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                                        className="h-12 bg-slate-800/50 border-white/10 text-white placeholder:text-slate-500 focus:bg-slate-800 focus:border-amber-500/50 transition-all rounded-xl font-medium"
                                    />
                                </div>
                            </CardContent>
                            <CardFooter className="border-t border-white/10 p-6 mt-4">
                                <div className="relative group">
                                    <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-600 to-orange-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300" />
                                    <Button 
                                        onClick={handlePasswordChange} 
                                        disabled={isChangingPass}
                                        className="relative bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-black border-0 h-12"
                                    >
                                        {isChangingPass ? <Spinner className="mr-2" /> : <Lock className="w-5 h-5 mr-2" />}
                                        Parolni yangilash
                                    </Button>
                                </div>
                            </CardFooter>
                        </Card>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
};

const ProfileSkeleton = () => (
    <div className="space-y-8 p-4">
        <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-violet-600/20 via-fuchsia-600/20 to-cyan-600/20 rounded-3xl blur-2xl" />
            <div className="relative flex justify-between items-end bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl border border-white/10">
                <div className="space-y-3">
                    <Skeleton className="h-12 w-48 bg-slate-700" />
                    <Skeleton className="h-4 w-64 bg-slate-700" />
                </div>
                <Skeleton className="h-12 w-32 bg-slate-700" />
            </div>
        </div>
        <Skeleton className="h-14 w-full max-w-md bg-slate-800 rounded-2xl" />
        <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600/20 via-fuchsia-600/20 to-cyan-600/20 rounded-3xl blur-xl" />
            <Card className="relative border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800">
                <CardHeader className="p-6">
                    <Skeleton className="h-20 w-full bg-slate-700" />
                </CardHeader>
                <CardContent className="space-y-6 p-8">
                    <div className="grid grid-cols-2 gap-8">
                        {[1,2,3,4].map(i => <Skeleton key={i} className="h-16 w-full bg-slate-700 rounded-xl" />)}
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
);