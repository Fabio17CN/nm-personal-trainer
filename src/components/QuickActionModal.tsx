import React from 'react';
import { 
  UserPlus, 
  Activity, 
  Dumbbell, 
  CreditCard, 
  CheckCircle, 
  FileText, 
  DollarSign, 
  X 
} from 'lucide-react';

interface QuickActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAction: (action: string) => void;
}

export const QuickActionModal: React.FC<QuickActionModalProps> = ({
  isOpen,
  onClose,
  onSelectAction
}) => {
  if (!isOpen) return null;

  const actions = [
    {
      id: 'new_student',
      title: 'Cadastrar Aluno',
      desc: 'Cadastro simplificado com foto e WhatsApp',
      icon: UserPlus,
      color: 'from-amber-400 to-yellow-600',
      textColor: 'text-amber-300'
    },
    {
      id: 'new_assessment',
      title: 'Nova Avaliação Física',
      desc: 'Anamnese 17 perguntas + Medidas + Postural 4 vistas',
      icon: Activity,
      color: 'from-emerald-400 to-teal-600',
      textColor: 'text-emerald-300'
    },
    {
      id: 'new_workout',
      title: 'Montar Treino',
      desc: 'Criar ficha com divisões A/B/C e exercícios animados',
      icon: Dumbbell,
      color: 'from-blue-400 to-indigo-600',
      textColor: 'text-blue-300'
    },
    {
      id: 'new_checkin',
      title: 'Check-in de Aluno',
      desc: 'Marcar presença do dia com 1 toque',
      icon: CheckCircle,
      color: 'from-purple-400 to-pink-600',
      textColor: 'text-purple-300'
    },
    {
      id: 'new_payment',
      title: 'Registrar Cobrança',
      desc: 'Criar cobrança com auto-lançamento financeiro',
      icon: CreditCard,
      color: 'from-yellow-400 to-amber-600',
      textColor: 'text-yellow-300'
    },
    {
      id: 'new_finance',
      title: 'Lançar Financeiro',
      desc: 'Receita ou despesa avulsa',
      icon: DollarSign,
      color: 'from-cyan-400 to-blue-600',
      textColor: 'text-cyan-300'
    },
    {
      id: 'new_note',
      title: 'Anotação Rápida',
      desc: 'Lembrete ou observação técnica fixável',
      icon: FileText,
      color: 'from-orange-400 to-amber-600',
      textColor: 'text-orange-300'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-[#111116] border border-amber-500/30 rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl overflow-hidden relative max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div>
            <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">
              Atalhos Rápidos
            </span>
            <h3 className="text-xl font-bold text-zinc-100 font-display">
              O que você deseja fazer agora?
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-zinc-800 text-zinc-400 hover:text-zinc-100 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Actions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 overflow-y-auto pr-1">
          {actions.map((act) => {
            const Icon = act.icon;
            return (
              <button
                key={act.id}
                onClick={() => {
                  onSelectAction(act.id);
                  onClose();
                }}
                className="flex items-start gap-3 p-3.5 rounded-2xl bg-zinc-900/90 border border-zinc-800 hover:border-amber-500/40 hover:bg-zinc-850 transition text-left group cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${act.color} flex items-center justify-center text-zinc-950 font-bold shrink-0 shadow-md group-hover:scale-105 transition-transform`}>
                  <Icon className="w-5 h-5 text-zinc-950" />
                </div>
                <div>
                  <h4 className={`text-sm font-bold ${act.textColor} group-hover:text-amber-200 transition`}>
                    {act.title}
                  </h4>
                  <p className="text-xs text-zinc-400 line-clamp-2 mt-0.5">
                    {act.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
