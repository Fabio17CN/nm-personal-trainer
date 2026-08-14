import React from 'react';
import { LayoutDashboard, Users, Plus, Calendar, MoreHorizontal } from 'lucide-react';
import { ActiveTab } from '../types';

interface BottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenQuickAction: () => void;
  unreadCount?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  onOpenQuickAction
}) => {
  const isMaisTab = [
    'workouts',
    'assessments',
    'finance',
    'payments',
    'plans',
    'goals',
    'notes',
    'checkins',
    'messages',
    'exercises',
    'reports',
    'settings',
    'go_postgres'
  ].includes(activeTab);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#0E0E12]/95 backdrop-blur-xl border-t border-amber-500/20 px-3 py-2 md:py-3 shadow-2xl safe-area-bottom">
      <div className="max-w-md mx-auto flex items-center justify-around relative">
        {/* 1. Painel */}
        <button
          onClick={() => onSelectTab('dashboard')}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition cursor-pointer ${
            activeTab === 'dashboard'
              ? 'text-amber-400 font-bold'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <LayoutDashboard className={`w-5 h-5 ${activeTab === 'dashboard' ? 'text-amber-400 stroke-[2.5]' : ''}`} />
          <span className="text-[10px] tracking-tight">Painel</span>
        </button>

        {/* 2. Alunos */}
        <button
          onClick={() => onSelectTab('students')}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition cursor-pointer ${
            activeTab === 'students'
              ? 'text-amber-400 font-bold'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Users className={`w-5 h-5 ${activeTab === 'students' ? 'text-amber-400 stroke-[2.5]' : ''}`} />
          <span className="text-[10px] tracking-tight">Alunos</span>
        </button>

        {/* 3. ➕ Central Floating Action Button */}
        <div className="-mt-7">
          <button
            onClick={onOpenQuickAction}
            aria-label="Ações Rápidas"
            className="w-13 h-13 rounded-full bg-gold-gradient shadow-xl shadow-amber-500/30 flex items-center justify-center text-zinc-950 font-black hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-amber-300/40 cursor-pointer"
          >
            <Plus className="w-7 h-7 stroke-[3] text-zinc-950" />
          </button>
        </div>

        {/* 4. Agenda */}
        <button
          onClick={() => onSelectTab('agenda')}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition cursor-pointer ${
            activeTab === 'agenda'
              ? 'text-amber-400 font-bold'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Calendar className={`w-5 h-5 ${activeTab === 'agenda' ? 'text-amber-400 stroke-[2.5]' : ''}`} />
          <span className="text-[10px] tracking-tight">Agenda</span>
        </button>

        {/* 5. Mais */}
        <button
          onClick={() => onSelectTab('settings')}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition cursor-pointer ${
            isMaisTab
              ? 'text-amber-400 font-bold'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <MoreHorizontal className={`w-5 h-5 ${isMaisTab ? 'text-amber-400 stroke-[2.5]' : ''}`} />
          <span className="text-[10px] tracking-tight">Mais</span>
        </button>
      </div>
    </nav>
  );
};
