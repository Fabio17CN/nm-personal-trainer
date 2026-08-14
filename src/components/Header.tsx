import React from 'react';
import { Dumbbell, ShieldCheck, Bell, Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenNotifications?: () => void;
  onOpenSettings: () => void;
  pendingPaymentsCount: number;
  todayCheckinsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSettings,
  pendingPaymentsCount,
  todayCheckinsCount
}) => {
  const currentDate = new Date().toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });

  return (
    <header className="sticky top-0 z-30 w-full glass-card border-b border-amber-500/20 px-4 py-3 md:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand & Slogan */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center shadow-lg shadow-amber-500/20 text-zinc-950 font-black">
            <Dumbbell className="w-5 h-5 text-zinc-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-base md:text-lg tracking-wider text-gold-gradient uppercase">
                NM Personal Trainer
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                v4 PAINEL NM
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 font-medium tracking-wide flex items-center gap-1.5">
              <span>Gestão de Alta Performance</span>
              <span className="w-1 h-1 rounded-full bg-amber-400/60 inline-block"></span>
              <span className="capitalize">{currentDate}</span>
            </p>
          </div>
        </div>

        {/* Right Actions & Badges */}
        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[11px] font-medium text-emerald-400/90">Ambiente Seguro</span>
          </div>

          {/* Quick Notifications Indicator */}
          {pendingPaymentsCount > 0 && (
            <button
              onClick={onOpenSettings}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold hover:bg-amber-500/20 transition cursor-pointer"
              title={`${pendingPaymentsCount} cobranças pendentes`}
            >
              <Bell className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span className="text-[11px]">{pendingPaymentsCount} pendência(s)</span>
            </button>
          )}

          <div className="flex items-center gap-2 pl-1 border-l border-zinc-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500/40 to-yellow-200/20 border border-amber-500/40 flex items-center justify-center text-xs font-bold text-amber-300">
              NM
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
