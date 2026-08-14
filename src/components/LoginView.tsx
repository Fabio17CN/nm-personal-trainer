import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  User, 
  UserPlus, 
  Eye, 
  EyeOff, 
  ChevronRight,
  Headphones
} from 'lucide-react';
import { getSavedWallpaper, WallpaperConfig } from '../utils/wallpaper';

interface LoginViewProps {
  onLoginSuccess: () => void;
  currentWallpaper?: WallpaperConfig;
}

export const LoginView: React.FC<LoginViewProps> = ({ 
  onLoginSuccess,
  currentWallpaper 
}) => {
  const activeWp = currentWallpaper || getSavedWallpaper();
  const [username, setUsername] = useState('fabiopersonal');
  const [password, setPassword] = useState('123456');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    setTimeout(() => {
      if (username.trim() && password.length >= 4) {
        onLoginSuccess();
      } else {
        setErrorMessage('Por favor, informe seu usuário e senha.');
        setIsLoading(false);
      }
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 flex items-center justify-center p-3 sm:p-6 relative overflow-hidden font-sans select-none">
      {/* Dark Gym Atmosphere Background with Dynamic Settings */}
      <div 
        className="absolute inset-0 bg-cover bg-center pointer-events-none scale-105 transition-all duration-700"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 20%, rgba(245, 180, 50, 0.15), transparent 70%), linear-gradient(180deg, rgba(6,6,8,0.85) 0%, rgba(10,10,14,0.92) 100%), url('${activeWp.url}')`,
          opacity: Math.max(0.25, activeWp.opacity * 1.1),
          filter: `blur(${activeWp.blur}px) brightness(${activeWp.brightness})`
        }}
      />

      {/* Atmospheric Golden Glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[380px] sm:w-[500px] h-[350px] bg-amber-500/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[300px] h-[250px] bg-amber-600/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Smartphone / Luxury Glassmorphic Outer Card Frame */}
      <div className="w-full max-w-[430px] relative z-10 mx-auto">
        <div className="nm-glass-frame rounded-[36px] sm:rounded-[44px] p-6 sm:p-8 space-y-6 relative overflow-hidden border border-amber-500/35 shadow-[0_0_60px_rgba(0,0,0,0.9),0_0_30px_rgba(212,175,55,0.14)]">
          
          {/* Subtle Ambient Reflection Highlight */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-32 bg-gradient-to-b from-amber-400/20 to-transparent blur-2xl pointer-events-none" />

          {/* 1. Geometric 3D Gold Logo & Monogram */}
          <div className="text-center pt-1 space-y-2">
            {/* NM Monogram Emblem */}
            <div className="relative inline-flex items-center justify-center">
              <svg className="w-24 h-24 drop-shadow-[0_4px_16px_rgba(212,175,55,0.4)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="goldLight" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF2B2" />
                    <stop offset="30%" stopColor="#F5D372" />
                    <stop offset="60%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#996515" />
                  </linearGradient>
                  <linearGradient id="goldDark" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#E2B342" />
                    <stop offset="50%" stopColor="#B8860B" />
                    <stop offset="100%" stopColor="#664608" />
                  </linearGradient>
                </defs>
                {/* Left Leg of N */}
                <path d="M20 82V20L34 20V65L20 82Z" fill="url(#goldLight)" />
                {/* Diagonal of N */}
                <path d="M34 20L56 78H44L20 20H34Z" fill="url(#goldDark)" />
                {/* Right / Center Peak of M */}
                <path d="M46 78L66 20H78V82H66V38L52 78H46Z" fill="url(#goldLight)" />
                {/* Right Leg of M */}
                <path d="M66 38L78 20V82H66V38Z" fill="url(#goldDark)" />
                {/* Center Sharp Prism Highlights */}
                <path d="M48 20L58 52L46 78L36 48L48 20Z" fill="url(#goldLight)" opacity="0.9" />
              </svg>
            </div>

            {/* NATANAEL MENEZES PERSONAL TRAINER */}
            <div className="space-y-0.5">
              <h1 className="text-xl sm:text-2xl font-black tracking-[0.25em] text-gold-metallic font-brand uppercase">
                Natanael
              </h1>
              <h2 className="text-lg sm:text-xl font-black tracking-[0.25em] text-gold-metallic font-brand uppercase -mt-1">
                Menezes
              </h2>
              <p className="text-[10px] sm:text-[11px] font-bold tracking-[0.35em] text-amber-400/90 uppercase pt-1">
                Personal Trainer
              </p>
            </div>
          </div>

          {/* 2. Welcome Title & Slogan */}
          <div className="text-center space-y-1 pt-1">
            <h3 className="text-xl sm:text-2xl font-black tracking-wider font-brand">
              <span className="text-gold-gradient">BEM-VINDO</span>
            </h3>
            <h4 className="text-sm sm:text-base font-bold tracking-[0.2em] text-zinc-100 uppercase font-brand">
              Ao Seu Sistema
            </h4>
            <p className="text-xs sm:text-sm font-signature text-amber-300/90 italic pt-1 tracking-wide">
              —Sua evolução, o meu compromisso.—
            </p>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="p-3 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs text-center font-medium">
              {errorMessage}
            </div>
          )}

          {/* 3. Inset Form Card */}
          <div className="bg-[#121217]/90 border border-zinc-800/90 rounded-3xl p-5 sm:p-6 space-y-4 shadow-inner">
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Field 1: Usuário */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  Usuário
                </label>
                <div className="relative">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center">
                    <User className="w-4 h-4 text-amber-400" />
                  </div>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Digite seu usuário"
                    className="w-full bg-zinc-950/90 border border-zinc-800 hover:border-zinc-700 focus:border-amber-400/80 focus:ring-1 focus:ring-amber-400/40 rounded-2xl pl-11 pr-4 py-3 text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 outline-none transition"
                  />
                </div>
              </div>

              {/* Field 2: Senha */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  Senha
                </label>
                <div className="relative">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center">
                    <Lock className="w-4 h-4 text-amber-400" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Digite sua senha"
                    className="w-full bg-zinc-950/90 border border-zinc-800 hover:border-zinc-700 focus:border-amber-400/80 focus:ring-1 focus:ring-amber-400/40 rounded-2xl pl-11 pr-11 py-3 text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-amber-400 transition cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                <div className="flex justify-end pt-0.5">
                  <button
                    type="button"
                    onClick={() => alert('Para redefinir a senha, utilize o email de suporte: contato@nmcoach.com.br')}
                    className="text-[11px] font-semibold text-amber-400/90 hover:text-amber-300 hover:underline cursor-pointer"
                  >
                    Esqueceu a senha?
                  </button>
                </div>
              </div>

              {/* Button: ENTRAR NO SISTEMA */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#d97706] via-[#f59e0b] to-[#b45309] hover:brightness-110 active:scale-[0.98] text-zinc-950 font-black text-xs sm:text-sm tracking-wider uppercase shadow-lg shadow-amber-500/25 transition duration-200 cursor-pointer flex items-center justify-center gap-2 mt-2 font-brand"
              >
                {isLoading ? (
                  <span>Acessando...</span>
                ) : (
                  <>
                    <span>Entrar no Sistema</span>
                    <ChevronRight className="w-4 h-4 stroke-[3] text-zinc-950" />
                  </>
                )}
              </button>
            </form>

            {/* Separator "ou" */}
            <div className="relative flex items-center justify-center my-3">
              <div className="w-full border-t border-zinc-800" />
              <span className="bg-[#121217] px-3 text-[11px] text-zinc-500 font-medium lowercase">
                ou
              </span>
            </div>

            {/* Button: CRIAR NOVA CONTA */}
            <button
              type="button"
              onClick={onLoginSuccess}
              className="w-full py-3 px-4 rounded-2xl bg-zinc-950/80 border border-amber-500/40 hover:border-amber-400 text-amber-300 hover:text-amber-200 font-bold text-xs tracking-wider uppercase transition cursor-pointer flex items-center justify-center gap-2 font-brand hover:bg-amber-500/10"
            >
              <span>Criar Nova Conta</span>
              <UserPlus className="w-4 h-4 text-amber-400" />
            </button>
          </div>

          {/* 4. Three Bottom Security / Trust Badges */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-zinc-800/80 text-center">
            <div className="flex flex-col items-center gap-1 p-1">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
              <div className="text-[10px] leading-tight">
                <span className="block text-zinc-300 font-semibold">Segurança</span>
                <span className="block text-zinc-500">Avançada</span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-1 p-1 border-x border-zinc-800/60">
              <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
              <div className="text-[10px] leading-tight">
                <span className="block text-zinc-300 font-semibold">Dados</span>
                <span className="block text-zinc-500">Protegidos</span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-1 p-1">
              <Headphones className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
              <div className="text-[10px] leading-tight">
                <span className="block text-zinc-300 font-semibold">Suporte</span>
                <span className="block text-zinc-500">Dedicado</span>
              </div>
            </div>
          </div>

          {/* Footer Copyright */}
          <div className="text-center pt-1">
            <p className="text-[10px] sm:text-[11px] text-zinc-500 tracking-wide">
              © 2024 Natanael Menezes Personal Trainer
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
