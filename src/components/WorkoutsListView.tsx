import React, { useState } from 'react';
import { 
  Dumbbell, 
  Search, 
  Plus, 
  Trash2, 
  Eye, 
  Share2, 
  Calendar, 
  User, 
  Layers, 
  FileText,
  Clock
} from 'lucide-react';
import { WorkoutPlan, Student } from '../types';

interface WorkoutsListViewProps {
  workouts?: WorkoutPlan[];
  students?: Student[];
  onOpenNewWorkout?: () => void;
  onOpenBuilder?: () => void;
  onViewWorkout: (workout: WorkoutPlan) => void;
  onEditWorkout?: (workout: WorkoutPlan) => void;
  onDeleteWorkout: (workoutId: string) => void;
  onShareWhatsApp: ((student: Student, assessment?: any, workout?: WorkoutPlan) => void) | ((workout: WorkoutPlan) => void);
}

export const WorkoutsListView: React.FC<WorkoutsListViewProps> = ({
  workouts = [],
  students = [],
  onOpenNewWorkout,
  onOpenBuilder,
  onViewWorkout,
  onEditWorkout,
  onDeleteWorkout,
  onShareWhatsApp
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleOpenNew = () => {
    if (onOpenBuilder) onOpenBuilder();
    else if (onOpenNewWorkout) onOpenNewWorkout();
  };

  const filteredWorkouts = (workouts || []).filter(w =>
    w.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.studentName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
            <Dumbbell className="w-3.5 h-3.5" />
            <span>Banco Global de Fichas</span>
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-100 font-display">
            Treinos <span className="text-gold-gradient">Registrados</span>
          </h2>
          <p className="text-xs text-zinc-400">
            {workouts.length} fichas montadas para todos os alunos
          </p>
        </div>

        <button
          onClick={handleOpenNew}
          className="px-5 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition cursor-pointer flex items-center gap-2"
        >
          <Plus className="w-4 h-4 text-zinc-950" />
          <span>Montar Nova Ficha</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-amber-400/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar por nome do aluno ou título da ficha..."
          className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-zinc-100 placeholder-zinc-500 outline-none"
        />
      </div>

      {/* Workouts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredWorkouts.length === 0 ? (
          <div className="col-span-full text-center py-12 text-xs text-zinc-500 bg-zinc-900/40 rounded-3xl border border-zinc-800">
            Nenhuma ficha de treino encontrada.
          </div>
        ) : (
          filteredWorkouts.map((w) => {
            const student = students.find(s => s.id === w.studentId);
            const totalExercises = w.splits.reduce((acc, sp) => acc + sp.exercises.length, 0);

            return (
              <div
                key={w.id}
                className="glass-card glass-card-hover rounded-3xl p-5 border border-amber-500/20 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      {w.splits.length} Divisões ({w.splits.map(s => s.letter).join('/')})
                    </span>
                    <span className="text-[10px] text-zinc-500">
                      {new Date(w.createdAt).toLocaleDateString('pt-BR')}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-zinc-100 font-display">
                    {w.title}
                  </h3>

                  <div className="flex items-center gap-2 mt-1.5 text-xs text-zinc-400">
                    <User className="w-3.5 h-3.5 text-amber-400/80" />
                    <span className="font-semibold text-zinc-200">{w.studentName}</span>
                  </div>

                  {w.objective && (
                    <p className="text-xs text-zinc-400 mt-2 bg-zinc-900/80 p-2 rounded-xl border border-zinc-800 line-clamp-2">
                      {w.objective}
                    </p>
                  )}

                  <div className="flex items-center gap-3 mt-3 text-[11px] text-zinc-400">
                    <span className="flex items-center gap-1">
                      <Dumbbell className="w-3.5 h-3.5 text-amber-400" />
                      <span>{totalExercises} exercícios</span>
                    </span>
                    {w.frequency && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-zinc-500" />
                        <span>{w.frequency}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex items-center justify-between gap-2 pt-4 mt-4 border-t border-zinc-800/80">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onViewWorkout(w)}
                      className="px-3 py-1.5 rounded-xl bg-zinc-800 text-zinc-200 text-xs font-semibold hover:bg-zinc-700 transition flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-amber-400" />
                      <span>Ver Ficha</span>
                    </button>
                    {student && (
                      <button
                        onClick={() => onShareWhatsApp(student, undefined, w)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold hover:bg-emerald-500/30 transition flex items-center gap-1 cursor-pointer"
                        title="Enviar via WhatsApp"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Enviar</span>
                      </button>
                    )}
                  </div>

                  <button
                    onClick={() => onDeleteWorkout(w.id)}
                    className="p-1.5 rounded-xl bg-zinc-900 text-zinc-500 hover:text-rose-400 transition"
                    title="Excluir Ficha"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
