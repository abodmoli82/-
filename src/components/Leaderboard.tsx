import { Trophy, Medal, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Player } from '../types';
import { cn } from '../lib/utils';

interface LeaderboardProps {
  players: Player[];
}

export function Leaderboard({ players }: LeaderboardProps) {
  const sortedPlayers = [...players].sort((a, b) => b.points - a.points);
  
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-bg-card border border-border-main rounded overflow-hidden shadow-2xl"
      dir="rtl"
    >
      <div className="bg-bg-main/50 p-6 flex items-center justify-between border-b border-border-main">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">ترتيب المتصدرين</h2>
          <p className="protocol-label text-[8px] mt-1">بروتوكول ترتيب المتصدرين</p>
        </div>
        <Trophy className="text-brand" size={24} />
      </div>

      <div className="divide-y divide-border-main">
        {sortedPlayers.map((player, index) => (
          <div 
            key={player.id}
            className={cn(
              "p-6 flex items-center gap-6 transition-colors",
              index === 0 ? "bg-brand/[0.03]" : "hover:bg-bg-main/30"
            )}
          >
            {/* Rank Bubble */}
            <div className={cn(
              "w-12 h-12 rounded flex items-center justify-center font-mono font-black text-xl border",
              index === 0 ? "bg-brand border-brand text-black shadow-lg shadow-brand/20" : 
              index === 1 ? "bg-bg-main border-border-main text-white" :
              "bg-bg-main border-border-main text-[#444]"
            )}>
              {index + 1}
            </div>

            {/* Player Info */}
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-lg text-white">{player.name}</h3>
                {index === 0 && <Star size={16} className="text-brand" fill="currentColor" />}
              </div>
              <div className="flex items-center gap-3 mt-1 text-[10px] protocol-label font-bold">
                <span className="bg-bg-main px-2 py-0.5 rounded border border-border-main text-brand">{player.level}</span>
                <span>الأيام المتتالية: {player.streak}</span>
              </div>
            </div>

            {/* Points Disply */}
            <div className="text-left font-mono">
              <div className="text-2xl font-black text-white">{player.points}</div>
              <div className="protocol-label text-[8px] leading-none">نقاط</div>
            </div>
          </div>
        ))}
      </div>

      {/* Rewards Preview */}
      <div className="p-6 bg-bg-main border-t border-border-main">
        <h4 className="protocol-label text-[8px] mb-4">جوائز الترتيب</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3 p-4 bg-bg-card border border-border-main rounded">
            <div className="p-2 bg-brand rounded text-black"><Trophy size={14} /></div>
            <div>
              <p className="text-xs font-bold text-white">المركز الأول</p>
              <p className="text-[10px] text-[#888]">جائزة نقدية + وجبة مفتوحة</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 bg-bg-card border border-border-main rounded">
            <div className="p-2 bg-[#222] rounded text-white"><Medal size={14} /></div>
            <div>
              <p className="text-xs font-bold text-white">المركز الثاني</p>
              <p className="text-[10px] text-[#888]">جائزة بسيطة ومحفزة</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
