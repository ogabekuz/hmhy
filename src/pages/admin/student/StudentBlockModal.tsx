import { AlertTriangle, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useStudentDetail } from '../../../hooks/useStudents';
import { useBlockStudent } from '../../../hooks/useStudentMutations';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "../../../components/ui/dialog";
import { Button } from "../../../components/ui/button";
import { Skeleton } from "../../../components/ui/skeleton";

export function StudentBlockModal({ studentId, onClose }: { studentId: string; onClose: () => void }) {
  const { data, isLoading } = useStudentDetail(studentId);
  const blockStudent = useBlockStudent();
  
  const student = data?.data;
  
  const handleBlock = () => {
    blockStudent.mutate(studentId, { onSuccess: onClose });
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 text-white backdrop-blur-xl shadow-2xl">
        <DialogHeader>
          <div className="flex items-center gap-4 mb-4">
            <div className="relative">
              <div className={`absolute -inset-1 bg-gradient-to-r ${student?.isBlocked ? 'from-emerald-600 to-teal-600' : 'from-orange-600 to-red-600'} rounded-xl blur opacity-75`} />
              <div className={`relative p-4 rounded-xl bg-gradient-to-br ${student?.isBlocked ? 'from-emerald-600 to-teal-600' : 'from-orange-600 to-red-600'} shadow-lg`}>
                {student?.isBlocked ? (
                  <ShieldCheck className="w-7 h-7 text-white" />
                ) : (
                  <ShieldAlert className="w-7 h-7 text-white" />
                )}
              </div>
            </div>
            <div>
              <DialogTitle className="text-2xl font-black text-white">
                {student?.isBlocked ? 'Unblock Student' : 'Block Student'}
              </DialogTitle>
              <DialogDescription className="font-bold text-slate-400 text-base">
                {student?.isBlocked ? 'Restore platform access' : 'Restrict platform access'}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {isLoading ? (
          <div className="space-y-4 p-4">
            <Skeleton className="h-24 w-full bg-slate-700 rounded-xl" />
            <Skeleton className="h-20 w-full bg-slate-700 rounded-xl" />
          </div>
        ) : (
          <div className="space-y-6 py-4">
            {/* Student Info */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-xl blur opacity-60 group-hover:opacity-100 transition duration-300" />
              <div className="relative bg-slate-800/80 p-6 rounded-xl border border-white/10 backdrop-blur-sm">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-full blur opacity-50" />
                    <div className="relative h-12 w-12 rounded-full bg-gradient-to-br from-violet-600 to-cyan-600 flex items-center justify-center font-black text-white text-lg border-2 border-white/20 uppercase">
                      {student?.firstName?.[0]}{student?.lastName?.[0]}
                    </div>
                  </div>
                  <div>
                    <p className="text-lg font-black text-white">{student?.firstName} {student?.lastName}</p>
                    <p className="text-sm text-slate-400 font-bold mt-1">@{student?.tgUsername || 'no-username'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Warning Message */}
            <div className="relative">
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${student?.isBlocked ? 'from-emerald-600 to-teal-600' : 'from-orange-600 to-red-600'} rounded-xl blur opacity-75`} />
              <div className={`relative p-6 rounded-xl border backdrop-blur-sm ${
                student?.isBlocked 
                  ? 'bg-emerald-950/50 border-emerald-500/30' 
                  : 'bg-orange-950/50 border-orange-500/30'
              }`}>
                <div className="flex items-start gap-3">
                  <AlertTriangle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                    student?.isBlocked ? 'text-emerald-400' : 'text-orange-400'
                  }`} />
                  <p className={`text-sm font-bold leading-relaxed ${
                    student?.isBlocked ? 'text-emerald-200' : 'text-orange-200'
                  }`}>
                    {student?.isBlocked 
                      ? "Are you sure? This will restore the student's ability to login and use all features."
                      : "Warning: Blocking will immediately prevent the student from accessing their dashboard."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        <DialogFooter className="gap-3 sm:gap-3">
          <Button 
            onClick={onClose} 
            className="font-black bg-slate-800/50 hover:bg-slate-700/50 text-white border border-white/10 h-12 px-6"
          >
            Cancel
          </Button>
          
          <div className="relative group">
            <div className={`absolute -inset-0.5 bg-gradient-to-r ${student?.isBlocked ? 'from-emerald-600 to-teal-600' : 'from-orange-600 to-red-600'} rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300`} />
            <Button 
              onClick={handleBlock} 
              disabled={blockStudent.isPending}
              className={`relative font-black border-0 h-12 px-6 shadow-lg bg-gradient-to-r ${
                student?.isBlocked 
                  ? 'from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700' 
                  : 'from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700'
              } text-white`}
            >
              {blockStudent.isPending ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </span>
              ) : (
                student?.isBlocked ? 'Confirm Unblock' : 'Confirm Block'
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}