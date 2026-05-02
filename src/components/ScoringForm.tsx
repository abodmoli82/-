import { useState } from 'react';
import { Check, X, Clock, Zap, Target, Star, MoreHorizontal, User } from 'lucide-react';
import { Player, Session } from '../types';
import { cn } from '../lib/utils';

interface ScoringFormProps {
  player: Player;
  onClose: () => void;
  onSubmit: (data: Omit<Session, 'id' | 'score' | 'punishmentApplied'>) => void;
  onPlayerChange: (id: string) => void;
  allPlayers: Player[];
}

export function ScoringForm({ player, onClose, onSubmit, onPlayerChange, allPlayers }: ScoringFormProps) {
  const [attended, setAttended] = useState(true);
  const [late, setLate] = useState(false);
  const [performance, setPerformance] = useState<'complete' | 'partial' | 'weak'>('complete');
  const [bonuses, setBonuses] = useState({
    cardio: false,
    abs: false,
    progress: false,
  });
  const [note, setNote] = useState('');

  const handleFormSubmit = () => {
    onSubmit({
      date: new Date().toISOString(),
      attended,
      late: attended ? late : false,
      performance: attended ? performance : 'weak',
      bonuses: attended ? bonuses : { cardio: false, abs: false, progress: false },
      note
    });
  };

  return (
    <div className="space-y-8" dir="rtl">
      <div>
        <h2 className="text-2xl font-black tracking-tighter text-white uppercase italic">مدخلات البروتوكول</h2>
        <p className="protocol-label text-[8px] mt-1">يتطلب التحقق من المدخلات اليدوية</p>
      </div>

      {/* Player Selection */}
      <div className="grid grid-cols-2 gap-3">
        {allPlayers.map((p) => (
          <button
            key={p.id}
            onClick={() => onPlayerChange(p.id)}
            className={cn(
              "flex items-center gap-2 p-4 rounded border transition-all text-right",
              p.id === player.id 
                ? "bg-brand border-brand text-black font-black" 
                : "bg-bg-main border-border-main text-[#666] hover:border-[#444]"
            )}
          >
            <User size={16} />
            <span className="truncate uppercase text-[10px] font-bold tracking-tight">{p.name}</span>
          </button>
        ))}
      </div>

      {/* Attendance Toggle */}
      <div className="space-y-3">
        <label className="protocol-label text-[8px]">حالة الانتشار</label>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => setAttended(true)}
            className={cn(
              "flex items-center justify-center gap-2 py-4 rounded border transition-all font-black uppercase text-xs tracking-widest",
              attended ? "bg-[#4ade80]/10 border-[#4ade80] text-[#4ade80]" : "bg-bg-main border-border-main text-[#444]"
            )}
          >
            <Check size={18} />
            تم الحضور
          </button>
          <button 
            onClick={() => setAttended(false)}
            className={cn(
              "flex items-center justify-center gap-2 py-4 rounded border transition-all font-black uppercase text-xs tracking-widest",
              !attended ? "bg-[#f87171]/10 border-[#f87171] text-[#f87171]" : "bg-bg-main border-border-main text-[#444]"
            )}
          >
            <X size={18} />
            إلغاء المهمة
          </button>
        </div>
      </div>

      <div className={cn("space-y-8 transition-all", !attended && "opacity-20 pointer-events-none grayscale")}>
        {/* On Time / Late */}
        <div className="space-y-3">
          <label className="protocol-label text-[8px]">توقيت الوصول</label>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => setLate(false)}
              className={cn(
                "flex items-center gap-3 p-4 rounded border transition-all text-right",
                !late ? "bg-white border-white text-black font-black" : "bg-bg-main border-border-main text-[#444]"
              )}
            >
              <Clock size={16} />
              <div>
                <div className="text-[10px] font-black uppercase">قياسي</div>
                <div className="text-[8px] opacity-70 font-mono">+10 نقاط</div>
              </div>
            </button>
            <button 
              onClick={() => setLate(true)}
              className={cn(
                "flex items-center gap-3 p-4 rounded border transition-all text-right",
                late ? "bg-brand/10 border-brand text-brand font-black" : "bg-bg-main border-border-main text-[#444]"
              )}
            >
              <AlertTriangle size={16} />
              <div>
                <div className="text-[10px] font-black uppercase">متأخر</div>
                <div className="text-[8px] opacity-70 font-mono">+05 نقاط</div>
              </div>
            </button>
          </div>
        </div>

        {/* Performance */}
        <div className="space-y-3">
          <label className="protocol-label text-[8px]">مستوى التنفيذ</label>
          <div className="grid grid-cols-1 gap-3">
            {[
              { id: 'complete', label: 'بروتوكول كامل', points: '+10', icon: <Zap size={16}/> },
              { id: 'partial', label: 'حمل جزئي', points: '+05', icon: <Target size={16}/> },
              { id: 'weak', label: 'فشل في النظام', points: '+00', icon: <MoreHorizontal size={16}/> }
            ].map((opt) => (
              <button 
                key={opt.id}
                onClick={() => setPerformance(opt.id as any)}
                className={cn(
                  "flex items-center justify-between p-4 rounded border transition-all text-right",
                  performance === opt.id ? "bg-white border-white text-black font-black" : "bg-bg-main border-border-main text-[#444]"
                )}
              >
                <div className="flex items-center gap-3">
                  {opt.icon}
                  <span className="text-[10px] font-black tracking-widest">{opt.label}</span>
                </div>
                <span className="text-[10px] font-mono font-bold">{opt.points}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Bonuses */}
        <div className="space-y-3">
          <label className="protocol-label text-[8px]">معايير إضافية</label>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'cardio', label: 'كارديو', icon: '🏃' },
              { id: 'abs', label: 'عضلات بطن', icon: '🧘' },
              { id: 'progress', label: 'تحطيم وزن', icon: '📈' }
            ].map((bonus) => (
              <button
                key={bonus.id}
                onClick={() => setBonuses(prev => ({ ...prev, [bonus.id]: !prev[bonus.id as keyof typeof prev] }))}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded border text-[9px] font-black tracking-widest transition-all",
                  bonuses[bonus.id as keyof typeof bonuses] 
                    ? "bg-brand/20 border-brand text-brand" 
                    : "bg-bg-main border-border-main text-[#444]"
                )}
              >
                <span>{bonus.icon}</span>
                <span>{bonus.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="flex gap-3 pt-6 border-t border-border-main">
        <button 
          onClick={handleFormSubmit}
          className="flex-1 bg-brand hover:bg-[#fb923c] text-black font-black uppercase tracking-[0.2em] py-5 rounded transition-all shadow-xl shadow-brand/20 text-xs"
        >
          تنفيذ السجل
        </button>
        <button 
          onClick={onClose}
          className="px-8 bg-bg-main hover:bg-[#222] text-[#666] rounded font-black uppercase tracking-widest text-[10px] transition-all border border-border-main"
        >
          إلغاء
        </button>
      </div>
    </div>
  );
}
