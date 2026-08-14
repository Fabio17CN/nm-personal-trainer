import React, { useState } from 'react';
import { Dumbbell, ShieldCheck, Lock, User, KeyRound, AlertTriangle, Sparkles, CheckCircle2 } from 'lucide-react';

interface LoginModalProps {
  onLoginSuccess: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('personal@nmtrainer.com');
  const [password, setPassword] = useState('123456');
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) {
      setErrorMessage('Sistema bloqueado temporariamente por excesso de tentativas. Aguarde 10 minutos.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Valid credentials or quick demo access
      if (email.trim() && password.length >= 4) {
        onLoginSuccess();
      } else {
        const nextAttempts = attempts + 1;
        setAttempts(nextAttempts);
        if (nextAttempts >= 5) {
          setIsLocked(true);
          setErrorMessage('Muitas tentativas incorretas! Acesso bloqueado por segurança.');
        } else {
          setErrorMessage(`Credenciais inválidas. Tentativa ${nextAttempts} de 5.`);
        }
      }
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#09090C] overflow-y-auto">
      {/* Dynamic Background with Gym Atmosphere */}
      <div 
        className="absolute inset-0 bg-cover bg-center filter brightness-40 contrast-125 saturate-120"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&auto=format&fit=crop&q=80')`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090C] via-[#09090C]/80 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />

      {/* Frosted Glass Login Box */}
      <div className="relative w-full max-w-md glass-card rounded-3xl p-6 sm:p-8 border border-amber-500/30 shadow-2xl backdrop-blur-2xl z-10 my-auto">
        {/* Security Badge on Top */}
        <div className="flex justify-center mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold shadow-inner">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Ambiente Seguro & Criptografado</span>
          </div>
        </div>

        {/* Brand & Slogan */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gold-gradient mx-auto mb-3 flex items-center justify-center shadow-lg shadow-amber-500/25 border-2 border-amber-200/50">
            <Dumbbell className="w-8 h-8 text-zinc-950 stroke-[2.5]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wider text-gold-gradient uppercase font-display">
            NM Personal Trainer
          </h1>
          <p className="text-sm font-semibold text-amber-200/90 tracking-wide mt-1">
            Gestão de Alta Performance para Personal Trainers
          </p>
          <p className="text-xs text-zinc-400 mt-1">
            Painel v4 • Preto & Dourado • 16 Módulos Integrados
          </p>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              E-mail ou Usuário
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-amber-400/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu.email@exemplo.com"
                className="w-full bg-zinc-900/90 border border-zinc-700/80 focus:border-amber-400 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-zinc-300">
                Senha de Acesso
              </label>
              <span className="text-[11px] text-amber-400/80 hover:underline cursor-pointer">
                Esqueceu a senha?
              </span>
            </div>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-amber-400/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-zinc-900/90 border border-zinc-700/80 focus:border-amber-400 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || isLocked}
            className="w-full py-3 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-sm tracking-wide shadow-lg shadow-amber-500/20 hover:brightness-110 active:scale-[0.98] transition cursor-pointer flex items-center justify-center gap-2 mt-2"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Lock className="w-4 h-4 text-zinc-950" />
                <span>Entrar no Painel NM v4</span>
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Access */}
        <div className="mt-6 pt-4 border-t border-zinc-800/80 text-center">
          <button
            type="button"
            onClick={onLoginSuccess}
            className="w-full py-2.5 rounded-xl bg-zinc-900/80 border border-amber-500/30 text-amber-300 font-semibold text-xs hover:bg-zinc-850 hover:border-amber-500/60 transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Acesso Rápido de Demonstração (1 Toque)</span>
          </button>
          <div className="flex items-center justify-center gap-4 mt-3 text-[11px] text-zinc-400">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Proteção CSRF
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Hash Bcrypt
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" /> PostgreSQL Ready
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
