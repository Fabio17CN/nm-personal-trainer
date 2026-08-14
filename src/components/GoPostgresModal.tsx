import React, { useState } from 'react';
import { 
  X, 
  Database, 
  FileCode2, 
  Copy, 
  Check, 
  Terminal, 
  Server, 
  Layers, 
  ShieldCheck, 
  Sparkles,
  Download
} from 'lucide-react';
import { GO_POSTGRES_ARCHITECTURE_DOCS } from '../data/goPostgresGuide';

interface GoPostgresModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GoPostgresModal: React.FC<GoPostgresModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'architecture' | 'schema' | 'server_go' | 'models_go' | 'deploy'>('architecture');
  const [copied, setCopied] = useState(false);

  const getCurrentCode = () => {
    switch (activeTab) {
      case 'architecture':
        return GO_POSTGRES_ARCHITECTURE_DOCS.architectureExplanation;
      case 'schema':
        return GO_POSTGRES_ARCHITECTURE_DOCS.postgresSchemaSQL;
      case 'server_go':
        return GO_POSTGRES_ARCHITECTURE_DOCS.goServerMain;
      case 'models_go':
        return GO_POSTGRES_ARCHITECTURE_DOCS.goModels;
      case 'deploy':
        return GO_POSTGRES_ARCHITECTURE_DOCS.dockerCompose;
      default:
        return '';
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCurrentCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const filenames: Record<string, string> = {
      architecture: 'ARCHITECTURE.md',
      schema: 'schema.sql',
      server_go: 'main.go',
      models_go: 'models.go',
      deploy: 'docker-compose.yml'
    };
    const content = getCurrentCode();
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filenames[activeTab] || 'code.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-md overflow-y-auto">
      <div className="w-full max-w-5xl bg-[#111116] border border-amber-500/30 rounded-3xl p-6 shadow-2xl my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center font-bold text-zinc-950 font-display">
              <Database className="w-5 h-5 text-zinc-950" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1">
                <Server className="w-3 h-3" />
                <span>Backend em Go (Golang) + PostgreSQL Nativo</span>
              </span>
              <h3 className="text-xl font-bold text-zinc-100 font-display">
                Arquitetura de Alta Performance
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="px-3.5 py-1.5 rounded-xl bg-zinc-800 text-zinc-200 text-xs font-semibold hover:bg-zinc-700 transition flex items-center gap-1.5 cursor-pointer"
              title="Baixar arquivo selecionado"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Baixar</span>
            </button>

            <button
              onClick={handleCopy}
              className="px-3.5 py-1.5 rounded-xl bg-gold-gradient text-zinc-950 text-xs font-bold hover:scale-105 transition flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copiado!' : 'Copiar Código'}</span>
            </button>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-zinc-800 text-zinc-400 hover:text-zinc-100 flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto py-3 border-b border-zinc-800/80 shrink-0">
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'architecture' ? 'bg-gold-gradient text-zinc-950' : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>1. Visão Geral & Rotas</span>
          </button>

          <button
            onClick={() => setActiveTab('schema')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'schema' ? 'bg-gold-gradient text-zinc-950' : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>2. Schema SQL (Postgres DDL)</span>
          </button>

          <button
            onClick={() => setActiveTab('server_go')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'server_go' ? 'bg-gold-gradient text-zinc-950' : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <FileCode2 className="w-3.5 h-3.5" />
            <span>3. main.go (API Gin + Auto-Receita)</span>
          </button>

          <button
            onClick={() => setActiveTab('models_go')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'models_go' ? 'bg-gold-gradient text-zinc-950' : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <FileCode2 className="w-3.5 h-3.5" />
            <span>4. models.go (GORM Structs)</span>
          </button>

          <button
            onClick={() => setActiveTab('deploy')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'deploy' ? 'bg-gold-gradient text-zinc-950' : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>5. Docker Compose & Deploy</span>
          </button>
        </div>

        {/* Code / Markdown Display Area */}
        <div className="flex-1 overflow-y-auto mt-4 p-4 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300 leading-relaxed whitespace-pre selection:bg-amber-500/30 selection:text-amber-200">
          {getCurrentCode()}
        </div>
      </div>
    </div>
  );
};
