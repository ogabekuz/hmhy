import { Trash2, AlertTriangle, Skull } from 'lucide-react';
import { useStudentDetail } from '../../../hooks/useStudents';
import { useDeleteStudent } from '../../../hooks/useStudentMutations';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../../components/ui/dialog";
import { Button } from "../../../components/ui/button";

export function StudentDeleteModal({ studentId, onClose }: { studentId: string; onClose: () => void }) {
  const { data } = useStudentDetail(studentId);
  const deleteStudent = useDeleteStudent();
  
  const student = data?.data;

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 text-white backdrop-blur-xl shadow-2xl">
        <DialogHeader>
          <div className="flex items-center gap-4 mb-4">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-rose-600 rounded-xl blur opacity-75 animate-pulse" />
              <div className="relative p-4 rounded-xl bg-gradient-to-br from-red-600 to-rose-600 shadow-lg">
                <Skull className="w-7 h-7 text-white" />
              </div>
            </div>
            <div>
              <DialogTitle className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-400">
                Permanent Delete
              </DialogTitle>
              <p className="text-sm font-bold text-red-400 mt-1">⚠️ Irreversible Action</p>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Student Info */}
          <div className="relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-rose-600 rounded-xl blur opacity-75" />
            <div className="relative bg-red-950/50 p-6 rounded-xl border border-red-500/30 backdrop-blur-sm">
              <p className="text-xs font-black text-red-400 uppercase tracking-widest mb-3">Student to be removed</p>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-rose-600 rounded-full blur opacity-50" />
                  <div className="relative h-12 w-12 rounded-full bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center font-black text-white text-lg border-2 border-white/20 uppercase">
                    {student?.firstName?.[0]}{student?.lastName?.[0]}
                  </div>
                </div>
                <div>
                  <p className="text-lg font-black text-white">{student?.firstName} {student?.lastName}</p>
                  <p className="text-sm text-red-300 font-bold mt-1">@{student?.tgUsername || 'no-username'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Warning Message */}
          <div className="relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-600 to-orange-600 rounded-xl blur opacity-60" />
            <div className="relative flex gap-4 p-6 bg-slate-950/80 rounded-xl border border-amber-500/30 backdrop-blur-sm">
              <div className="flex-shrink-0">
                <div className="p-2 bg-amber-500/20 rounded-lg border border-amber-500/30">
                  <AlertTriangle className="w-6 h-6 text-amber-400" />
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-amber-200 leading-relaxed font-bold">
                  This action <span className="text-amber-400 font-black">cannot be undone</span>. All data will be permanently destroyed:
                </p>
                <ul className="text-xs text-slate-400 space-y-1 ml-4 font-bold">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    Learning history and progress
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    Payment records and transactions
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    Profile data and account information
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-3 sm:gap-3 mt-6">
          <Button 
            onClick={onClose} 
            className="font-black bg-slate-800/50 hover:bg-slate-700/50 text-white border border-white/10 h-12 px-6"
          >
            Cancel
          </Button>
          
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-rose-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300 animate-pulse" />
            <Button 
              onClick={() => deleteStudent.mutate(studentId, { onSuccess: onClose })}
              className="relative font-black border-0 h-12 px-6 shadow-lg bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white"
              disabled={deleteStudent.isPending}
            >
              {deleteStudent.isPending ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Deleting...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Trash2 className="w-4 h-4" />
                  Delete Permanently
                </span>
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}