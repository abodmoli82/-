/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Flame, 
  PlusCircle, 
  LayoutDashboard, 
  TrendingUp,
  AlertTriangle,
  Wallet
} from 'lucide-react';
import { SystemState, Player, Session } from './types';
import { Level, POINTS_CONFIG, PUNISHMENTS } from './constants';
import { cn, getLevelFromPoints } from './lib/utils';
import { ScoringForm } from './components/ScoringForm';
import { Leaderboard } from './components/Leaderboard';
import { StatsCharts } from './components/StatsCharts';
import { PlayerCard } from './components/PlayerCard';

const INITIAL_STATE: SystemState = {
  players: {
    'abdulrahman': {
      id: 'abdulrahman',
      name: 'عبدالرحمن المليكي',
      points: 0,
      streak: 0,
      level: Level.BEGINNER,
      history: []
    },
    'maher': {
      id: 'maher',
      name: 'ماهر الجراش',
      points: 0,
      streak: 0,
      level: Level.BEGINNER,
      history: []
    }
  },
  wallet: 0,
  lastUpdated: new Date().toISOString()
};

export default function App() {
  const [state, setState] = useState<SystemState>(() => {
    const saved = localStorage.getItem('ids_state');
    return saved ? JSON.parse(saved) : INITIAL_STATE;
  });
  
  const [activeTab, setActiveTab] = useState<'dashboard' | 'leaderboard' | 'stats'>('dashboard');
  const [isAddingSession, setIsAddingSession] = useState(false);
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('ids_state', JSON.stringify(state));
  }, [state]);

  const addSession = (playerId: string, sessionData: Omit<Session, 'id' | 'score' | 'punishmentApplied'>) => {
    const player = state.players[playerId];
    let score = 0;

    // Attendance
    if (sessionData.attended) {
      score += sessionData.late ? POINTS_CONFIG.ATTENDANCE.LATE : POINTS_CONFIG.ATTENDANCE.ON_TIME;
    } else {
      score += POINTS_CONFIG.ATTENDANCE.ABSENT;
    }

    // Performance
    if (sessionData.attended) {
      if (sessionData.performance === 'complete') score += POINTS_CONFIG.PERFORMANCE.COMPLETE;
      else if (sessionData.performance === 'partial') score += POINTS_CONFIG.PERFORMANCE.PARTIAL;
      
      // Bonuses
      if (sessionData.bonuses.cardio) score += POINTS_CONFIG.BONUS.CARDIO;
      if (sessionData.bonuses.abs) score += POINTS_CONFIG.BONUS.ABS;
      if (sessionData.bonuses.progress) score += POINTS_CONFIG.BONUS.PROGRESS;
    }

    // Streak Logic
    let newStreak = player.streak;
    if (sessionData.attended) {
      newStreak += 1;
      // Streak Multipliers
      if (newStreak === 5) score += POINTS_CONFIG.STREAK_BONUS[5];
      if (newStreak === 10) score += POINTS_CONFIG.STREAK_BONUS[10];
      if (newStreak === 20) score += POINTS_CONFIG.STREAK_BONUS[20];
    } else {
      newStreak = 0;
    }

    // Punishment
    let walletIncrement = 0;
    let punishmentApplied = null;
    if (score < 10) {
      walletIncrement = PUNISHMENTS.FINANCIAL;
      punishmentApplied = 'penalty';
    }

    const newSession: Session = {
      ...sessionData,
      id: crypto.randomUUID(),
      score,
      punishmentApplied
    };

    const newPoints = Math.max(0, player.points + score);

    setState(prev => ({
      ...prev,
      wallet: prev.wallet + walletIncrement,
      lastUpdated: new Date().toISOString(),
      players: {
        ...prev.players,
        [playerId]: {
          ...player,
          points: newPoints,
          streak: newStreak,
          level: getLevelFromPoints(newPoints),
          history: [newSession, ...player.history]
        }
      }
    }));

    setIsAddingSession(false);
    setSelectedPlayerId(null);
  };

  const motivationMessage = useMemo(() => {
    const players = Object.values(state.players);
    const topPlayer = players.reduce((prev, current) => (prev.points > current.points) ? prev : current);
    const lead = players.find(p => p.id !== topPlayer.id);
    if (!lead || topPlayer.points === 0) return "بانتظار الوحوش لبدء التحدي! 🏋️‍♂️";
    return `الوحش ${topPlayer.name} متصدر حالياً بـ ${topPlayer.points} نقطة! 🔥`;
  }, [state]);

  return (
    <div className="min-h-screen bg-bg-main text-[#e0e0e0] font-sans selection:bg-brand selection:text-black p-4 md:p-8" dir="rtl">
      {/* Sidebar Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 md:left-6 md:translate-x-0 md:top-6 md:bottom-auto z-50">
        <div className="bg-bg-card/90 backdrop-blur-md border border-border-main p-2 rounded-lg flex md:flex-col gap-2 shadow-2xl">
          <NavButton active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<LayoutDashboard size={20} />} label="الرئيسية" />
          <NavButton active={activeTab === 'leaderboard'} onClick={() => setActiveTab('leaderboard')} icon={<Trophy size={20} />} label="المتصدرين" />
          <NavButton active={activeTab === 'stats'} onClick={() => setActiveTab('stats')} icon={<TrendingUp size={20} />} label="الإحصائيات" />
          <div className="w-px h-6 bg-border-main md:w-full md:h-px my-1" />
          <button 
            onClick={() => {
              setSelectedPlayerId('abdulrahman');
              setIsAddingSession(true);
            }}
            className="p-3 bg-brand hover:bg-[#fb923c] text-black rounded transition-all active:scale-95 shadow-lg shadow-brand/20"
          >
            <PlusCircle size={24} />
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto border-4 border-border-main p-6 md:p-10 min-h-[90vh] flex flex-col">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-border-main pb-6 mb-8 gap-6">
          <div className="flex flex-col">
            <span className="text-brand text-xs font-bold tracking-[0.3em] uppercase mb-1">بروتوكول v2.4</span>
            <h1 className="text-4xl font-black tracking-tighter text-white flex items-center gap-2">
              نظام الانضباط الحديدي <span className="text-brand">IDS</span>
            </h1>
          </div>
          
          <div className="flex flex-wrap gap-8 items-center">
            <div className="text-right">
              <p className="protocol-label mb-1">صندوق الجوائز</p>
              <p className="text-2xl font-mono text-brand leading-none">{state.wallet} <span className="text-sm">ريال</span></p>
            </div>
            <div className="hidden md:block h-10 w-px bg-border-main"></div>
            <div className="text-right">
              <p className="protocol-label mb-1">السلاسل النشطة</p>
              <div className="flex items-center gap-2">
                <p className="text-2xl font-mono text-white leading-none">
                  {state.players.abdulrahman.streak} <span className="text-sm text-[#444]">/ {state.players.maher.streak}</span>
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Layout */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-8 pb-10">
          {/* Left Sidebar */}
          <aside className="md:col-span-3 flex flex-col gap-6 order-2 md:order-1">
            <div className="bg-bg-card border border-border-main p-5 rounded-lg">
              <h3 className="protocol-label mb-4">هيكل الرتب</h3>
              <ul className="space-y-3">
                <li className="flex justify-between items-center opacity-30 text-xs"><span className="font-mono">L5</span><span>أسطورة (Legend)</span></li>
                <li className="flex justify-between items-center opacity-50 text-xs"><span className="font-mono">L4</span><span>وحش (Beast)</span></li>
                <li className="flex justify-between items-center text-white text-xs font-bold border-r-2 border-brand pr-3"><span className="font-mono">L3</span><span>محترف (Pro)</span></li>
                <li className="flex justify-between items-center text-xs text-[#888]"><span className="font-mono">L2</span><span>مقاتل (Fighter)</span></li>
                <li className="flex justify-between items-center text-xs text-[#888]"><span className="font-mono">L1</span><span>مبتدئ (Rookie)</span></li>
              </ul>
            </div>

            <div className="bg-[#1a1311] border border-[#3d1a14] p-5 rounded-lg flex-1">
              <h3 className="text-[#f24d26] text-[10px] uppercase tracking-widest mb-4 font-bold">العقوبات النشطة</h3>
              <div className="space-y-4">
                <div className="border-b border-[#3d1a14] pb-3">
                  <p className="text-white text-xs mb-1 font-bold italic">100 ضغط مستحقة</p>
                  <p className="text-[10px] text-[#888]">عندما تكون النتيجة أقل من 10</p>
                </div>
                <div className="border-b border-[#3d1a14] pb-3">
                  <p className="text-white text-xs mb-1 font-bold italic">عشاء للفائز (بيض x2)</p>
                  <p className="text-[10px] text-[#888]">تحفيز نفسي عميق</p>
                </div>
                <div className="pb-3">
                  <p className="text-white text-xs mb-1 font-bold italic font-mono tracking-tight">+500 ريال للصندوق</p>
                  <p className="text-[10px] text-[#888]">دفع فوري عند التكاسل</p>
                </div>
              </div>
            </div>
          </aside>

          {/* Center Main Area */}
          <section className="md:col-span-6 flex flex-col gap-6 order-1 md:order-2">
            <AnimatePresence mode="wait">
              {activeTab === 'dashboard' && (
                <motion.div 
                  key="dashboard"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-1 gap-6"
                >
                  {Object.values(state.players).map(player => (
                    <PlayerCard 
                      key={player.id} 
                      player={player} 
                      onAddSession={() => {
                        setSelectedPlayerId(player.id);
                        setIsAddingSession(true);
                      }}
                    />
                  ))}
                </motion.div>
              )}

              {activeTab === 'leaderboard' && (
                <Leaderboard players={Object.values(state.players)} />
              )}

              {activeTab === 'stats' && (
                <StatsCharts players={Object.values(state.players)} />
              )}
            </AnimatePresence>
          </section>

          {/* Right Sidebar */}
          <aside className="md:col-span-3 flex flex-col gap-6 order-3">
            <div className="bg-bg-card border border-border-main p-5 rounded-lg flex-1">
              <h3 className="protocol-label mb-4">محرك النقاط</h3>
              <div className="space-y-4 text-xs font-mono">
                <div className="flex justify-between border-b border-border-main pb-2"><span className="text-[#888]">حضور في الموعد</span><span className="text-[#4ade80]">+10</span></div>
                <div className="flex justify-between border-b border-border-main pb-2"><span className="text-[#888]">غياب / عدم حضور</span><span className="text-[#f87171]">-15</span></div>
                <div className="flex justify-between border-b border-border-main pb-2"><span className="text-[#888]">تمرين كامل</span><span className="text-[#4ade80]">+10</span></div>
                <div className="flex justify-between border-b border-border-main pb-2"><span className="text-[#888]">تمارين إضافية</span><span className="text-[#4ade80]">+05</span></div>
              </div>
            </div>

            <div className="bg-brand text-black p-5 rounded-lg">
              <h3 className="text-[10px] uppercase tracking-widest mb-3 font-black">محرك التحفيز</h3>
              <p className="text-sm italic font-bold leading-tight">
                "لا يوجد مزاج اليوم، لا يوجد تعويض لاحق. أي غياب يعني عقوبة فورية."
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-8 h-px bg-black"></div>
                <span className="text-[10px] font-black uppercase tracking-tighter">IDS استجابة ذكية</span>
              </div>
            </div>
          </aside>
        </div>

        {/* Footer */}
        <footer className="mt-auto pt-8 flex justify-between items-center text-[#444] text-[10px] font-mono tracking-widest uppercase border-t border-border-main">
          <div className="flex gap-6">
            <span>مزامنة النظام: نشط</span>
            <span>تخزين البيانات: محلي-آمن</span>
          </div>
          <div>© 2026 IDS أنظمة البروتوكول — لا أعذار</div>
        </footer>
      </div>

      {/* Modal - Session Logger */}
      <AnimatePresence>
        {isAddingSession && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddingSession(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-bg-card border-2 border-brand/50 p-8 rounded shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <ScoringForm 
                player={state.players[selectedPlayerId!]}
                onClose={() => setIsAddingSession(false)}
                onSubmit={(data) => addSession(selectedPlayerId!, data)}
                onPlayerChange={setSelectedPlayerId}
                allPlayers={Object.values(state.players)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "p-2.5 rounded transition-all flex flex-col items-center gap-1",
        active ? "bg-brand text-black" : "text-[#666] hover:bg-bg-main hover:text-[#e0e0e0]"
      )}
    >
      {icon}
      <span className="text-[9px] font-black uppercase tracking-tighter">{label}</span>
    </button>
  );
}
