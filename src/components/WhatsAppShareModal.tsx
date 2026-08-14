import React, { useState } from 'react';
import { 
  X, 
  Send, 
  Download, 
  FileText, 
  Activity, 
  Dumbbell, 
  Check, 
  ShieldCheck,
  Sparkles,
  Phone
} from 'lucide-react';
import { Student, PhysicalAssessment, WorkoutPlan } from '../types';
import { formatPhoneNumber, openWhatsAppChat } from '../utils/whatsapp';

interface WhatsAppShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student;
  assessment?: PhysicalAssessment;
  workout?: WorkoutPlan;
}

export const WhatsAppShareModal: React.FC<WhatsAppShareModalProps> = ({
  isOpen,
  onClose,
  student,
  assessment,
  workout
}) => {
  if (!isOpen) return null;

  const [includeAssessment, setIncludeAssessment] = useState(!!assessment);
  const [includeWorkout, setIncludeWorkout] = useState(!!workout);
  const [customNote, setCustomNote] = useState(
    'Olá! Segue em anexo os relatórios atualizados da sua consultoria de treinamento NM Personal Trainer.'
  );

  const handleShareAndDownload = () => {
    // Generate text message for WhatsApp
    let message = `${customNote}\n\n*Aluno:* ${student.name}\n*Data:* ${new Date().toLocaleDateString('pt-BR')}\n`;

    if (includeAssessment && assessment) {
      message += `\n📊 *AVALIAÇÃO FÍSICA & LAUDO POSTURAL:*\n• Peso: ${assessment.measurements.weightKg} kg\n• % Gordura: ${assessment.measurements.indicators.bodyFatPercent}%\n• Massa Magra: ${assessment.measurements.indicators.leanMassKg} kg\n• TMB: ${assessment.measurements.indicators.bmr} kcal\n`;
      if (assessment.combinedPosturalVerdict) {
        message += `• Parecer Postural: ${assessment.combinedPosturalVerdict.summaryText}\n`;
      }
    }

    if (includeWorkout && workout) {
      message += `\n🏋️‍♂️ *FICHA DE TREINO (${workout.title}):*\n• Divisões: ${workout.splits.map(s => s.letter).join(' / ')}\n• Total de Exercícios: ${workout.splits.reduce((acc, s) => acc + s.exercises.length, 0)}\n• Frequência: ${workout.frequency || 'Regular'}\n`;
    }

    message += `\nQualquer dúvida estou à disposição! Bons treinos! 🔥💪`;

    // Trigger Print / PDF window
    window.print();

    // Open WhatsApp Chat
    openWhatsAppChat(student.phone, message);

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md">
      <div className="w-full max-w-lg bg-[#111116] border border-amber-500/30 rounded-3xl p-6 shadow-2xl space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <div>
            <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
              <Send className="w-3.5 h-3.5" />
              <span>Compartilhar com o Aluno</span>
            </span>
            <h3 className="text-xl font-bold text-zinc-100 font-display">
              {student.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-zinc-800 text-zinc-400 hover:text-zinc-100 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* WhatsApp Phone Indicator */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs">
          <div className="flex items-center gap-2 text-emerald-400 font-mono font-bold">
            <Phone className="w-4 h-4" />
            <span>{formatPhoneNumber(student.phone)}</span>
          </div>
          <span className="text-[10px] text-zinc-400">WhatsApp Web / App</span>
        </div>

        {/* Checkboxes for Documents to Include */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
            Selecione os Documentos para o Envio:
          </label>

          {/* Option 1: Avaliação Física */}
          <label className={`flex items-start gap-3 p-3.5 rounded-2xl border transition cursor-pointer ${
            includeAssessment ? 'bg-zinc-900 border-amber-500/50 shadow-md shadow-amber-500/5' : 'bg-zinc-950/60 border-zinc-800 opacity-60'
          }`}>
            <input
              type="checkbox"
              checked={includeAssessment}
              disabled={!assessment}
              onChange={(e) => setIncludeAssessment(e.target.checked)}
              className="mt-1 w-4 h-4 rounded text-amber-500 focus:ring-amber-400"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-100 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-amber-400" />
                  <span>Avaliação Física Completa + Fotos Posturais</span>
                </span>
                {assessment && (
                  <span className="text-[10px] text-amber-300 font-mono">
                    {new Date(assessment.date).toLocaleDateString('pt-BR')}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                {assessment ? `BF: ${assessment.measurements.indicators.bodyFatPercent}% • ${assessment.measurements.weightKg}kg • Indicadores TMB/RCEst` : 'Nenhuma avaliação disponível para anexar.'}
              </p>
            </div>
          </label>

          {/* Option 2: Ficha de Treino */}
          <label className={`flex items-start gap-3 p-3.5 rounded-2xl border transition cursor-pointer ${
            includeWorkout ? 'bg-zinc-900 border-amber-500/50 shadow-md shadow-amber-500/5' : 'bg-zinc-950/60 border-zinc-800 opacity-60'
          }`}>
            <input
              type="checkbox"
              checked={includeWorkout}
              disabled={!workout}
              onChange={(e) => setIncludeWorkout(e.target.checked)}
              className="mt-1 w-4 h-4 rounded text-amber-500 focus:ring-amber-400"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-100 flex items-center gap-1.5">
                  <Dumbbell className="w-3.5 h-3.5 text-amber-400" />
                  <span>Ficha de Treino Personalizada</span>
                </span>
                {workout && (
                  <span className="text-[10px] text-amber-300 font-mono">
                    {workout.splits.length} Divisões
                  </span>
                )}
              </div>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                {workout ? `${workout.title} (${workout.splits.map(s => s.letter).join('/')})` : 'Nenhum treino disponível para anexar.'}
              </p>
            </div>
          </label>
        </div>

        {/* Message preview */}
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1">
            Mensagem de Acompanhamento (Texto do WhatsApp)
          </label>
          <textarea
            rows={2}
            value={customNote}
            onChange={(e) => setCustomNote(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-xl p-2.5 text-xs text-zinc-100 outline-none resize-none"
          />
        </div>

        {/* Submit Combined Action Button */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold hover:bg-zinc-700 cursor-pointer"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={handleShareAndDownload}
            disabled={!includeAssessment && !includeWorkout}
            className="px-6 py-2.5 rounded-xl bg-emerald-500 text-zinc-950 font-extrabold text-xs shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 transition cursor-pointer flex items-center gap-2 disabled:opacity-40"
          >
            <Download className="w-4 h-4 text-zinc-950" />
            <span>Baixar PDF & Abrir WhatsApp</span>
            <Send className="w-4 h-4 text-zinc-950 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
};
