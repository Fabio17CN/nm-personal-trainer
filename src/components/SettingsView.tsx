import React from 'react';
import { 
  Settings, 
  LogOut, 
  Database, 
  Download, 
  Upload, 
  RotateCcw, 
  ShieldCheck, 
  Check, 
  Sparkles, 
  Server,
  FileCode2,
  ExternalLink,
  Image as ImageIcon
} from 'lucide-react';
import { exportAllDataAsJSON, resetToInitialState } from '../utils/storage';
import { WallpaperConfig } from '../utils/wallpaper';
import { WallpaperSettings } from './WallpaperSettings';

interface SettingsViewProps {
  onLogout: () => void;
  onNavigateToGoGuide: () => void;
  currentWallpaper?: WallpaperConfig;
  onWallpaperChange?: (newWallpaper: WallpaperConfig) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  onLogout,
  onNavigateToGoGuide,
  currentWallpaper,
  onWallpaperChange
}) => {
  const handleExportBackup = () => {
    const jsonStr = exportAllDataAsJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nm-personal-trainer-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetData = () => {
    if (window.confirm('Tem certeza que deseja resetar todos os dados para o padrão inicial do sistema?')) {
      resetToInitialState();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
            <Settings className="w-3.5 h-3.5" />
            <span>Sistema & Segurança</span>
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-100 font-display">
            Configurações do <span className="text-gold-gradient">Painel NM</span>
          </h2>
          <p className="text-xs text-zinc-400">
            Gerenciamento de conta, segurança e integração Go + PostgreSQL
          </p>
        </div>
      </div>

      {/* Wallpaper & Background Customization (New Feature) */}
      {currentWallpaper && onWallpaperChange && (
        <WallpaperSettings 
          currentWallpaper={currentWallpaper}
          onWallpaperChange={onWallpaperChange}
        />
      )}

      {/* Profile & Security Card */}
      <div className="glass-card rounded-3xl p-6 border border-amber-500/30 space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gold-gradient flex items-center justify-center font-black text-zinc-950 text-base shadow-lg shadow-amber-500/20 font-display">
              NM
            </div>
            <div>
              <h3 className="text-base font-bold text-zinc-100 font-display">
                Personal Trainer NM
              </h3>
              <p className="text-xs text-amber-400/90 font-mono">contato@nmcoach.com.br • CREF 098765-G/SP</p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Autenticado & Seguro</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-2xl bg-zinc-900/90 border border-zinc-800">
            <span className="text-zinc-400 block mb-1">Status do Servidor</span>
            <span className="font-bold text-emerald-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Online • Gin Engine / Web App</span>
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-zinc-900/90 border border-zinc-800">
            <span className="text-zinc-400 block mb-1">Proteção de Sessão</span>
            <span className="font-bold text-zinc-200">
              Tokens CSRF + Hashing Seguro
            </span>
          </div>
        </div>
      </div>

      {/* Go & PostgreSQL Backend Card */}
      <div className="glass-card rounded-3xl p-6 border border-amber-500/30 bg-zinc-900/80 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-zinc-100 font-display">
              Backend em Go (Golang) & Banco PostgreSQL
            </h3>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Postgres 16 + GORM
          </span>
        </div>

        <p className="text-xs text-zinc-400 leading-relaxed">
          O schema DDL completo com todas as 16 tabelas relacionais (alunos, fotos posturais com cross-validation, divisões de treino, financeiro com baixa automática, check-ins únicos) e a API REST em Go / Gin estão disponíveis para deploy nativo no seu servidor Cloud.
        </p>

        <button
          onClick={onNavigateToGoGuide}
          className="px-5 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition cursor-pointer flex items-center gap-2"
        >
          <FileCode2 className="w-4 h-4 text-zinc-950" />
          <span>Ver Código Go & Schema SQL Completo</span>
          <ExternalLink className="w-3.5 h-3.5 text-zinc-950 ml-1" />
        </button>
      </div>

      {/* Backup & Reset Actions */}
      <div className="glass-card rounded-3xl p-6 border border-zinc-800 space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
          Gerenciamento de Dados & Backup
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={handleExportBackup}
            className="p-4 rounded-2xl bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-amber-500/40 text-left transition cursor-pointer flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold shrink-0">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-100">Exportar Backup JSON</h4>
              <p className="text-[11px] text-zinc-400">Baixa todos os alunos, treinos e fotos</p>
            </div>
          </button>

          <button
            onClick={handleResetData}
            className="p-4 rounded-2xl bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-rose-500/40 text-left transition cursor-pointer flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-100">Restaurar Dados Padrão</h4>
              <p className="text-[11px] text-zinc-400">Recarrega a base de demonstração</p>
            </div>
          </button>
        </div>
      </div>

      {/* Botão Sair (Requisito do dia: mudou de lugar e agora fica dentro de Configurações) */}
      <div className="glass-card rounded-3xl p-6 border border-rose-500/30 flex items-center justify-between">
        <div>
          <h4 className="text-sm font-bold text-zinc-100 font-display">Encerrar Sessão</h4>
          <p className="text-xs text-zinc-400">Desconectar o usuário atual e retornar à tela de login com selo de segurança</p>
        </div>

        <button
          onClick={onLogout}
          className="px-6 py-2.5 rounded-xl bg-rose-600/20 border border-rose-500/40 text-rose-300 hover:bg-rose-600/30 text-xs font-bold transition cursor-pointer flex items-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          <span>Sair do Sistema</span>
        </button>
      </div>
    </div>
  );
};
