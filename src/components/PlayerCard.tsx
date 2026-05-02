import { motion } from 'motion/react';
import { Flame, Trophy, Plus, ChevronLeft } from 'lucide-react';
import { Player } from '../types';
import { cn, formatDate } from '../lib/utils';

interface PlayerCardProps {
  player: Player;
  onAddSession: () => void;
}

export function PlayerCard({ player, onAddSession }: PlayerCardProps) {
  const latestSession = player.history[0];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-bg-card border border-border-main p-6 relative overflow-hidden group"
    >
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">{player.name}</h2>
          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] uppercase font-black bg-brand/10 text-brand mt-2 border border-brand/20">
            {player.level}
          </span>
        </div>
        
        <div className="flex flex-col items-end">
          <span className="text-5xl font-mono text-white leading-none tracking-tighter">{player.points}</span>
          <span className="protocol-label text-[8px] mt-1">النقاط المتراكمة</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-bg-main border border-border-main p-4 rounded">
          <div className="flex items-center gap-2 text-brand mb-1">
            <Flame size={14} />
            <span className="protocol-label text-[8px]">سلسلة الانضباط</span>
          </div>
          <p className="text-xl font-mono font-bold leading-none">{player.streak} <span className="text-[10px] text-[#444]">أيام</span></p>
        </div>
        
        <div className="bg-bg-main border border-border-main p-4 rounded">
          <div className="flex items-center gap-2 text-[#4ade80] mb-1">
            <Trophy size={14} />
            <span className="protocol-label text-[8px]">آخر نتيجة</span>
          </div>
          <p className={cn(
            "text-xl font-mono font-bold leading-none",
            latestSession?.score >= 0 ? "text-[#4ade80]" : "text-[#f87171]"
          )}>
            {latestSession ? (latestSession.score > 0 ? `+${latestSession.score}` : latestSession.score) : '—'}
          </p>
        </div>
      </div>

      <button 
        onClick={onAddSession}
        className="w-full py-4 bg-brand hover:bg-[#fb923c] text-black font-black uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-2"
      >
        <Plus size={16} />
        تسجيل تمرين اليوم
      </button>

      {/* Mini History */}
      {player.history.length > 0 && (
        <div className="mt-8 pt-6 border-t border-border-main">
          <h4 className="protocol-label text-[8px] mb-4">سجل البروتوكول</h4>
          <div className="space-y-2">
            {player.history.slice(0, 3).map(session => (
              <div key={session.id} className="flex justify-between items-center text-[10px] font-mono">
                <span className="text-[#666]">{formatDate(new Date(session.date))}</span>
                <span className={cn(
                  "font-bold",
                  session.score > 0 ? "text-[#4ade80]" : "text-[#f87171]"
                )}>
                  {session.score > 0 ? `+${session.score}` : session.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
