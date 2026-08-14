import React from 'react';
import { 
  X, 
  Printer, 
  Share2, 
  Dumbbell, 
  Calendar, 
  User, 
  Clock, 
  Layers, 
  CheckCircle2,
  Flame
} from 'lucide-react';
import { WorkoutPlan, Student } from '../types';

interface WorkoutSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  workout: WorkoutPlan;
  student?: Student;
  onShareWhatsApp: () => void;
}

export const WorkoutSheetModal: React.FC<WorkoutSheetModalProps> = ({
  isOpen,
  onClose,
  workout,
  student,
  onShareWhatsApp
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="w-full max-w-4xl bg-[#111116] border border-amber-500/30 rounded-3xl p-6 shadow-2xl my-auto max-h-[92vh] overflow-y-auto flex flex-col print:bg-white print:text-black print:p-0 print:border-0 print:shadow-none">
        {/* Header toolbar */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800 shrink-0 print:hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center font-bold text-zinc-950 font-display">
              NM
            </div>
            <div>
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">
                Ficha de Treino Personalizada
              </span>
              <h3 className="text-xl font-bold text-zinc-100 font-display">
                {workout.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-200 hover:text-amber-400 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir / PDF</span>
            </button>
            <button
              onClick={onShareWhatsApp}
              className="px-4 py-2 rounded-xl bg-emerald-500 text-zinc-950 text-xs font-bold hover:bg-emerald-400 transition flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>WhatsApp</span>
            </button>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-zinc-800 text-zinc-400 hover:text-zinc-100 flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Workout Details Content */}
        <div className="py-4 space-y-6">
          {/* Metadata Banner */}
          <div className="p-4 rounded-2xl bg-zinc-900/80 border border-amber-500/30 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-extrabold text-zinc-100 font-display">
                  {workout.studentName}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  {workout.splits.length} Divisões ({workout.splits.map(s => s.letter).join('/')})
                </span>
              </div>
              {workout.objective && (
                <p className="text-xs text-zinc-300 mt-1">
                  <strong>Objetivo:</strong> {workout.objective}
                </p>
              )}
            </div>

            <div className="text-right text-xs text-zinc-400">
              <p>Frequência: <strong className="text-zinc-200">{workout.frequency || '4x/semana'}</strong></p>
              <p>Validade: <strong className="text-amber-300">{workout.validUntil ? new Date(workout.validUntil).toLocaleDateString('pt-BR') : 'Indeterminada'}</strong></p>
            </div>
          </div>

          {/* Splits Breakdown */}
          <div className="space-y-6">
            {workout.splits.map((split) => (
              <div key={split.id} className="glass-card rounded-3xl p-5 border border-zinc-800 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-xl bg-gold-gradient text-zinc-950 font-black text-sm flex items-center justify-center font-display">
                      {split.letter}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-zinc-100 font-display">{split.name}</h4>
                      {split.description && <p className="text-[11px] text-zinc-400">{split.description}</p>}
                    </div>
                  </div>

                  <span className="text-xs text-amber-400 font-bold">
                    {split.exercises.length} Exercícios
                  </span>
                </div>

                {/* Exercises Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="text-zinc-400 border-b border-zinc-800 text-[11px]">
                        <th className="py-2 font-semibold">Exercício</th>
                        <th className="py-2 font-semibold">Grupo</th>
                        <th className="py-2 text-center font-semibold">Séries</th>
                        <th className="py-2 text-center font-semibold">Repetições</th>
                        <th className="py-2 text-center font-semibold">Carga</th>
                        <th className="py-2 text-center font-semibold">Descanso</th>
                        <th className="py-2 font-semibold">Técnica / Obs</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/60 text-zinc-200">
                      {split.exercises.map((ex, idx) => (
                        <tr key={ex.id} className="hover:bg-zinc-900/50 transition">
                          <td className="py-2.5 font-bold text-zinc-100 flex items-center gap-2">
                            <span className="text-zinc-500 font-mono text-[10px]">{idx + 1}.</span>
                            <span>{ex.name}</span>
                          </td>
                          <td className="py-2.5 text-zinc-400">{ex.muscleGroup}</td>
                          <td className="py-2.5 text-center font-bold text-amber-300">{ex.sets}</td>
                          <td className="py-2.5 text-center font-bold text-zinc-100">{ex.reps}</td>
                          <td className="py-2.5 text-center">{ex.weightKg ? `${ex.weightKg} kg` : '-'}</td>
                          <td className="py-2.5 text-center text-zinc-400">{ex.restSeconds}s</td>
                          <td className="py-2.5 text-zinc-300 italic">{ex.technique || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
