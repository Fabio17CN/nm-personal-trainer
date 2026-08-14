import React, { useState } from 'react';
import { BookOpen, Search, Dumbbell, Play, Info, Flame, Sparkles, Filter } from 'lucide-react';
import { ExerciseItem } from '../types';

interface ExercisesLibraryViewProps {
  exercises?: ExerciseItem[];
}

export const ExercisesLibraryView: React.FC<ExercisesLibraryViewProps> = ({ exercises = [] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMuscle, setSelectedMuscle] = useState('Todos');
  const [selectedDifficulty, setSelectedDifficulty] = useState('Todos');
  const [activeExercise, setActiveExercise] = useState<ExerciseItem | null>(null);

  const muscleCategories = [
    'Todos',
    'Peito',
    'Costas',
    'Quadríceps',
    'Posterior e Glúteos',
    'Ombros',
    'Bíceps',
    'Tríceps',
    'Abdômen e Core',
    'Panturrilhas'
  ];

  const filteredExercises = (exercises || []).filter((ex) => {
    if (selectedMuscle !== 'Todos' && ex.muscleGroup !== selectedMuscle) return false;
    if (selectedDifficulty !== 'Todos' && ex.difficulty !== selectedDifficulty) return false;
    if (searchTerm.trim()) {
      const match = ex.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    ex.equipment.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    ex.instructions.toLowerCase().includes(searchTerm.toLowerCase());
      if (!match) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Enciclopédia de Treinamento</span>
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-100 font-display">
            Biblioteca de <span className="text-gold-gradient">Exercícios</span>
          </h2>
          <p className="text-xs text-zinc-400">
            {exercises.length} movimentos catalogados com instruções biomecânicas e dicas de respiração
          </p>
        </div>
      </div>

      {/* Search & Filter Chips */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-amber-400/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar exercício por nome, barra, halteres ou máquina..."
            className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-zinc-100 placeholder-zinc-500 outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {muscleCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedMuscle(cat)}
              className={`px-3 py-1.5 rounded-2xl text-xs font-semibold shrink-0 cursor-pointer transition ${
                selectedMuscle === cat
                  ? 'bg-gold-gradient text-zinc-950 font-bold shadow-md shadow-amber-500/20 scale-105'
                  : 'bg-zinc-900/90 text-zinc-400 border border-zinc-800 hover:text-zinc-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Exercises */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredExercises.map((ex) => (
          <div
            key={ex.id}
            onClick={() => setActiveExercise(ex)}
            className="glass-card glass-card-hover rounded-3xl p-5 border border-amber-500/20 flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  {ex.muscleGroup}
                </span>
                <span className="text-[10px] text-zinc-500 font-medium">
                  {ex.equipment}
                </span>
              </div>

              <h3 className="text-base font-bold text-zinc-100 group-hover:text-amber-300 transition font-display">
                {ex.name}
              </h3>

              <p className="text-xs text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
                {ex.instructions}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs">
              <span className="text-[10px] text-zinc-400 flex items-center gap-1">
                <Flame className="w-3 h-3 text-amber-400" />
                <span>{ex.difficulty}</span>
              </span>

              <span className="text-xs text-amber-400 font-bold group-hover:underline flex items-center gap-1">
                <span>Ver Detalhes</span>
                <span>➔</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Exercise Details Modal */}
      {activeExercise && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="w-full max-w-lg bg-[#111116] border border-amber-500/30 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">
                  {activeExercise.muscleGroup} • {activeExercise.equipment}
                </span>
                <h3 className="text-xl font-bold text-zinc-100 font-display">
                  {activeExercise.name}
                </h3>
              </div>
              <button
                onClick={() => setActiveExercise(null)}
                className="w-8 h-8 rounded-full bg-zinc-800 text-zinc-400 hover:text-zinc-100 flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Biomechanical Simulated Visual Loop */}
            <div className="w-full h-44 bg-zinc-950 rounded-2xl border border-zinc-800 flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
              <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-2 animate-pulse">
                <Dumbbell className="w-8 h-8" />
              </div>
              <p className="text-xs font-bold text-zinc-300">Execução Biomecânica Perfeita</p>
              <p className="text-[11px] text-zinc-500 mt-0.5">Cadência recomendada: 2s excêntrica / 1s isométrica / 1s concêntrica</p>
            </div>

            {/* Instructions & Breathing Tips */}
            <div className="space-y-3 text-xs">
              <div className="p-3 bg-zinc-900 rounded-2xl border border-zinc-800">
                <span className="text-[11px] font-bold text-amber-300 block mb-1">Instruções de Posicionamento:</span>
                <p className="text-zinc-300 leading-relaxed">{activeExercise.instructions}</p>
              </div>

              {activeExercise.breathingTip && (
                <div className="p-3 bg-zinc-900 rounded-2xl border border-zinc-800">
                  <span className="text-[11px] font-bold text-sky-400 block mb-1">Dica de Respiração & Core:</span>
                  <p className="text-zinc-300 leading-relaxed">{activeExercise.breathingTip}</p>
                </div>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setActiveExercise(null)}
                className="px-5 py-2 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-md cursor-pointer"
              >
                Entendi, Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
