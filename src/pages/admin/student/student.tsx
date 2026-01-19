import { useState } from "react";
import { 
  Search, 
  Eye, 
  Edit, 
  // Ban, 
  Trash2, 
  UserCheck, 
  Users, 
  UserMinus,
  MessageSquare,
  Sparkles,
  TrendingUp
} from "lucide-react";
import { useStudentList, useStudentStats, type Student } from "../../../hooks/useStudents";
import { StudentDetailModal } from "./StudentDetailModal";
import { StudentEditModal } from "./StudentEditModal";
import { StudentBlockModal } from "./StudentBlockModal";
import { StudentDeleteModal } from "./StudentDeleteModal";

import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Card, CardContent } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { Skeleton } from "../../../components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";

export default function StudentPage() {
  const { data: studentsData, isLoading } = useStudentList();
  const { data: statsData } = useStudentStats();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const [modalType, setModalType] = useState<"detail" | "edit" | "block" | "delete" | null>(null);

  const students: Student[] = Array.isArray(studentsData?.data) ? studentsData.data : [];
  const stats = statsData ?? {
    totalStudents: 0,
    activeStudents: 0,
    blockedStudents: 0,
  };

  const filteredStudents = students.filter(
    (student) =>
      student.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (student.phoneNumber || "").includes(searchQuery) ||
      (student.tgUsername?.toLowerCase() || "").includes(searchQuery.toLowerCase())
  );

  const openModal = (type: typeof modalType, studentId: string) => {
    setSelectedStudent(studentId);
    setModalType(type);
  };

  const closeModal = () => {
    setSelectedStudent(null);
    setModalType(null);
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-violet-600/20 to-cyan-600/20 rounded-2xl blur" />
              <Skeleton className="relative h-40 w-full rounded-2xl bg-slate-800" />
            </div>
          ))}
        </div>
        <Skeleton className="h-24 w-full rounded-2xl bg-slate-800" />
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-24 w-full rounded-2xl bg-slate-800" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 min-h-screen">
      
      {/* Header */}
      <div className="relative">
        <div className="absolute -inset-4 bg-gradient-to-r from-violet-600/20 via-fuchsia-600/20 to-cyan-600/20 rounded-3xl blur-2xl" />
        <div className="relative flex justify-between items-end bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-xl">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Badge className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border-0 font-black px-4 py-1">
                <Sparkles className="w-3 h-3 mr-1" />
                Student Management
              </Badge>
            </div>
            <h1 className="text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-violet-200 to-white">Students</h1>
            <p className="text-slate-400 mt-2 font-bold">Manage student accounts and permissions</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard 
          title="Total Students" 
          value={stats.totalStudents} 
          icon={<Users className="w-6 h-6 text-white" />} 
          description="All registered students"
          gradient="from-blue-600 to-cyan-600"
        />
        <StatsCard 
          title="Active Students" 
          value={stats.activeStudents} 
          icon={<UserCheck className="w-6 h-6 text-white" />} 
          description="Access permitted"
          gradient="from-emerald-600 to-teal-600"
        />
        <StatsCard 
          title="Blocked Students" 
          value={stats.blockedStudents} 
          icon={<UserMinus className="w-6 h-6 text-white" />} 
          description="Access restricted"
          gradient="from-red-600 to-rose-600"
        />
      </div>

      {/* Search and Filter */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-2xl blur opacity-60 group-hover:opacity-100 transition duration-300" />
        <Card className="relative border border-white/10 shadow-2xl bg-gradient-to-br from-slate-900 to-slate-800 backdrop-blur-xl">
          <CardContent className="p-6 flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                placeholder="Search by name, phone, telegram ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 bg-slate-800/50 border-white/10 text-white placeholder:text-slate-500 focus:bg-slate-800 focus:border-violet-500/50 transition-all rounded-xl font-medium"
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-full md:w-[200px] h-12 bg-slate-800/50 border-white/10 text-white rounded-xl font-bold">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-white/10 text-white">
                <SelectItem value="all" className="font-bold">All Students</SelectItem>
                <SelectItem value="active" className="font-bold">Active Only</SelectItem>
                <SelectItem value="blocked" className="font-bold">Blocked Only</SelectItem>
              </SelectContent>
            </Select>
            <div className="relative group/btn">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-xl blur opacity-0 group-hover/btn:opacity-75 transition duration-300" />
              <Button 
                className="relative h-12 px-6 font-black bg-slate-800/50 hover:bg-slate-700/50 text-white border border-white/10 rounded-xl" 
                onClick={() => setSearchQuery("")}
              >
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table Header */}
      <div className="flex items-center justify-between px-6 py-3 bg-gradient-to-r from-slate-900/50 to-slate-800/50 rounded-xl border border-white/10 backdrop-blur-sm">
        <div className="flex gap-20">
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Student Info</span>
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest ml-24">Telegram / Contact</span>
        </div>
        <div className="flex gap-12 mr-10">
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Joined Date</span>
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Actions</span>
        </div>
      </div>

      {/* Student List */}
      <div className="space-y-4">
        {filteredStudents.length === 0 ? (
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600/20 to-cyan-600/20 rounded-3xl blur" />
            <Card className="relative p-20 text-center border border-dashed border-white/20 bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-xl">
              <div className="flex flex-col items-center gap-4">
                <div className="p-6 bg-slate-800/50 rounded-2xl border border-white/10">
                  <Users className="w-16 h-16 text-slate-600" />
                </div>
                <p className="text-slate-400 font-bold text-lg">No students found matching your search</p>
              </div>
            </Card>
          </div>
        ) : (
          filteredStudents.map((student, index) => (
            <div key={student.id} className="relative group" style={{ animationDelay: `${index * 50}ms` }}>
              <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600/0 via-fuchsia-600/0 to-cyan-600/0 group-hover:from-violet-600/30 group-hover:via-fuchsia-600/30 group-hover:to-cyan-600/30 rounded-2xl blur transition-all duration-300" />
              <Card className="relative border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-slate-900 to-slate-800 backdrop-blur-xl">
                <CardContent className="p-6 flex items-center justify-between">
                  
                  {/* Student Info */}
                  <div className="flex items-center gap-4 w-[30%]">
                    <div className="relative">
                      <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-full blur opacity-50" />
                      <div className="relative h-14 w-14 rounded-full bg-gradient-to-br from-violet-600 to-cyan-600 flex items-center justify-center font-black text-white text-lg border-2 border-white/20 uppercase shadow-lg">
                        {student.firstName[0]}{student.lastName[0]}
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-3">
                        <h3 className="font-black text-white leading-none text-lg">
                          {student.firstName} {student.lastName}
                        </h3>
                        {student.isBlocked ? (
                          <Badge className="bg-gradient-to-r from-red-600 to-rose-600 text-white border-0 text-xs h-6 font-black uppercase shadow-lg">
                            Blocked
                          </Badge>
                        ) : (
                          <Badge className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-0 text-xs h-6 font-black uppercase shadow-lg">
                            Active
                          </Badge>
                        )}
                      </div>
                      <span className="text-xs text-slate-500 mt-1.5 font-bold">ID: {student.id.slice(0, 8)}...</span>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="flex flex-col gap-2 w-[30%]">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-300">
                      <MessageSquare className="w-4 h-4 text-blue-400" />
                      {student.tgUsername ? (
                        <span className="text-white">@{student.tgUsername}</span>
                      ) : (
                        <span className="text-slate-600 font-medium italic">no username</span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 font-bold ml-6">
                      {student.phoneNumber || "No phone"}
                    </div>
                  </div>

                  {/* Join Date */}
                  <div className="flex items-center gap-2 w-[15%]">
                    <TrendingUp className="w-4 h-4 text-violet-400" />
                    <span className="text-sm font-bold text-slate-300">
                      {new Date(student.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <ActionButton icon={<Eye className="w-4 h-4" />} label="View" gradient="from-blue-600 to-cyan-600" onClick={() => openModal("detail", student.id)} />
                    <ActionButton icon={<Edit className="w-4 h-4" />} label="Edit" gradient="from-violet-600 to-purple-600" onClick={() => openModal("edit", student.id)} />
                    <ActionButton icon={<Trash2 className="w-4 h-4" />} label="Delete" gradient="from-red-600 to-rose-600" onClick={() => openModal("delete", student.id)} />
                  </div>
                </CardContent>
              </Card>
            </div>
          ))
        )}
      </div>

      {/* Modals */}
      {modalType === "detail" && selectedStudent && <StudentDetailModal studentId={selectedStudent} onClose={closeModal} />}
      {modalType === "edit" && selectedStudent && <StudentEditModal studentId={selectedStudent} onClose={closeModal} />}
      {modalType === "block" && selectedStudent && <StudentBlockModal studentId={selectedStudent} onClose={closeModal} />}
      {modalType === "delete" && selectedStudent && <StudentDeleteModal studentId={selectedStudent} onClose={closeModal} />}
    </div>
  );
}

function StatsCard({ title, value, icon, description, gradient }: any) {
  return (
    <div className="relative group">
      <div className={`absolute -inset-1 bg-gradient-to-r ${gradient} rounded-2xl blur opacity-60 group-hover:opacity-100 transition duration-500`} />
      <Card className="relative border border-white/10 shadow-2xl bg-gradient-to-br from-slate-900 to-slate-800 backdrop-blur-xl overflow-hidden">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div className={`relative p-3 bg-gradient-to-br ${gradient} rounded-xl shadow-lg`}>
              <div className="absolute inset-0 bg-white/20 rounded-xl blur" />
              {icon}
            </div>
          </div>
          <div>
            <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300 tracking-tight">{value}</div>
            <p className="text-sm font-black text-slate-400 mt-2 uppercase tracking-wider">{title}</p>
            <p className="text-xs text-slate-600 font-bold mt-2">{description}</p>
          </div>
          <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient}`} />
        </CardContent>
      </Card>
    </div>
  );
}

function ActionButton({ icon, label, gradient, onClick }: any) {
  return (
    <div className="relative group/action">
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${gradient} rounded-lg blur opacity-0 group-hover/action:opacity-75 transition duration-300`} />
      <Button 
        size="sm" 
        className={`relative h-10 gap-2 font-black text-xs bg-gradient-to-r ${gradient} text-white border-0 rounded-lg shadow-lg transition-all`}
        onClick={onClick}
      >
        {icon}
        <span className="hidden lg:inline">{label}</span>
      </Button>
    </div>
  );
}