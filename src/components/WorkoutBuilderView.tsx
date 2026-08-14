import React, { useState } from 'react';
import { 
  Dumbbell, 
  Plus, 
  Trash2, 
  Save, 
  ChevronRight, 
  Layers, 
  Clock, 
  Flame, 
  Info, 
  X,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { 
  Student, 
  WorkoutPlan, 
  WorkoutSplit, 
  WorkoutExercise, 
  ExerciseItem 
} from '../types';

interface WorkoutBuilderViewProps {
  students?: Student[];
  exercises?: ExerciseItem[];
  initialStudentId?: string;
  initialWorkout?: WorkoutPlan;
  onSaveWorkout: (workout: WorkoutPlan) => void;
  onCancel: () => void;
}

export const WorkoutBuilderView: React.FC<WorkoutBuilderViewProps> = ({
  students = [],
  exercises = [],
  initialStudentId,
  initialWorkout,
  onSaveWorkout,
  onCancel
}) => {
  const [selectedStudentId, setSelectedStudentId] = useState(
    initialWorkout?.studentId || initialStudentId || students[0]?.id || ''
  );
  const [title, setTitle] = useState(initialWorkout?.title || 'Periodização ABC - Hipertrofia & Definição');
  const [objective, setObjective] = useState(initialWorkout?.objective || 'Ganho de massa magra e fortalecimento postural');
  const [frequency, setFrequency] = useState(initialWorkout?.frequency || '4x a 5x por semana');
  const [validUntil, setValidUntil] = useState(initialWorkout?.validUntil || '2026-10-30');

  // Workout splits (A, B, C, D)
  const [splits, setSplits] = useState<WorkoutSplit[]>(
    initialWorkout?.splits || [
      {
        id: 'split-a',
        letter: 'A',
        name: 'Peito, Deltoide Anterior e Tríceps',
        description: 'Foco em peitoral com ênfase no feixe clavicular',
        exercises: [
          { id: 'we-1', exerciseId: 'ex-1', name: 'Supino Reto com Barra', muscleGroup: 'Peito', sets: 4, reps: '8-10', weightKg: 75, restSeconds: 90, technique: 'Progressão de Carga' },
          { id: 'we-2', exerciseId: 'ex-2', name: 'Supino Inclinado com Halteres', muscleGroup: 'Peito', sets: 4, reps: '10-12', weightKg: 26, restSeconds: 60 },
          { id: 'we-3', exerciseId: 'ex-16', name: 'Tríceps Corda no Crossover', muscleGroup: 'Tríceps', sets: 4, reps: '12', weightKg: 25, restSeconds: 45 }
        ]
      },
      {
        id: 'split-b',
        letter: 'B',
        name: 'Costas, Deltoide Posterior e Bíceps',
        description: 'Expansão de dorsais e espessura torácica',
        exercises: [
          { id: 'we-4', exerciseId: 'ex-4', name: 'Puxada Frontal na Polia', muscleGroup: 'Costas', sets: 4, reps: '10-12', weightKg: 60, restSeconds: 60 },
          { id: 'we-5', exerciseId: 'ex-15', name: 'Rosca Direta com Barra W', muscleGroup: 'Bíceps', sets: 4, reps: '10-12', weightKg: 28, restSeconds: 60 }
        ]
      },
      {
        id: 'split-c',
        letter: 'C',
        name: 'Membros Inferiores Completo',
        description: 'Quadríceps, posteriores e panturrilhas',
        exercises: [
          { id: 'we-6', exerciseId: 'ex-7', name: 'Agachamento Livre com Barra', muscleGroup: 'Quadríceps', sets: 4, reps: '8-10', weightKg: 90, restSeconds: 120 },
          { id: 'we-7', exerciseId: 'ex-10', name: 'Stiff com Barra', muscleGroup: 'Posterior e Glúteos', sets: 4, reps: '10', weightKg: 60, restSeconds: 90 }
        ]
      }
    ]
  );

  const [activeSplitIdx, setActiveSplitIdx] = useState(0);
  const [showExercisePicker, setShowExercisePicker] = useState(false);
  const [exerciseFilterMuscle, setExerciseFilterMuscle] = useState<string>('Todos');

  const selectedStudent = students.find(s => s.id === selectedStudentId);

  // Add new split
  const handleAddSplit = () => {
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    const nextLetter = letters[splits.length] || `X${splits.length + 1}`;
    const newSplit: WorkoutSplit = {
      id: `split-${Date.now()}`,
      letter: nextLetter,
      name: `Treino ${nextLetter} - Novo Grupo`,
      exercises: []
    };
    setSplits([...splits, newSplit]);
    setActiveSplitIdx(splits.length);
  };

  const handleRemoveSplit = (idx: number) => {
    if (splits.length <= 1) return;
    const updated = splits.filter((_, i) => i !== idx);
    setSplits(updated);
    setActiveSplitIdx(Math.max(0, idx - 1));
  };

  const handleAddExerciseToCurrentSplit = (ex: ExerciseItem) => {
    const newEx: WorkoutExercise = {
      id: `we-${Date.now()}`,
      exerciseId: ex.id,
      name: ex.name,
      muscleGroup: ex.muscleGroup,
      sets: 3,
      reps: '10-12',
      weightKg: 20,
      restSeconds: 60,
      technique: 'Cadência 2020'
    };

    const updatedSplits = [...splits];
    updatedSplits[activeSplitIdx].exercises.push(newEx);
    setSplits(updatedSplits);
    setShowExercisePicker(false);
  };

  const handleRemoveExercise = (exIdx: number) => {
    const updatedSplits = [...splits];
    updatedSplits[activeSplitIdx].exercises.splice(exIdx, 1);
    setSplits(updatedSplits);
  };

  const handleSave = () => {
    if (!selectedStudent) return;
    const newWorkout: WorkoutPlan = {
      id: `workout-${Date.now()}`,
      studentId: selectedStudent.id,
      studentName: selectedStudent.name,
      title: title.trim() || 'Ficha de Treino Personalizada',
      objective: objective.trim(),
      createdAt: new Date().toISOString().split('T')[0],
      validUntil,
      frequency,
      splits,
      active: true
    };
    onSaveWorkout(newWorkout);
  };

  const filteredExercises = exerciseFilterMuscle === 'Todos'
    ? exercises
    : exercises.filter(e => e.muscleGroup === exerciseFilterMuscle);

  const muscleCategories = ['Todos', 'Peito', 'Costas', 'Quadríceps', 'Posterior e Glúteos', 'Ombros', 'Bíceps', 'Tríceps', 'Abdômen e Core', 'Panturrilhas'];

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1">
            <Dumbbell className="w-3.5 h-3.5" />
            <span>Criador de Fichas de Treino</span>
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-100 font-display">
            Montar Treino <span className="text-gold-gradient">Profissional</span>
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold hover:bg-zinc-700 transition cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition cursor-pointer flex items-center gap-1.5"
          >
            <Save className="w-4 h-4 text-zinc-950" />
            <span>Salvar Ficha de Treino</span>
          </button>
        </div>
      </div>

      {/* Main Details Configuration Card */}
      <div className="glass-card rounded-3xl p-5 md:p-6 border border-amber-500/30 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Select Aluno */}
          <div>
            <label className="block text-xs font-bold text-zinc-300 mb-1">
              Aluno Destinatário *
            </label>
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-700 focus:border-amber-400 rounded-xl px-3 py-2.5 text-xs text-zinc-100 outline-none cursor-pointer"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.goal || 'Sem objetivo'})
                </option>
              ))}
            </select>
          </div>

          {/* Nome da Ficha */}
          <div>
            <label className="block text-xs font-bold text-zinc-300 mb-1">
              Título da Ficha de Treino
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Hipertrofia ABCD Avançado"
              className="w-full bg-zinc-900 border border-zinc-700 focus:border-amber-400 rounded-xl px-3 py-2 text-xs text-zinc-100 outline-none"
            />
          </div>

          {/* Frequência & Validade */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1">Frequência</label>
              <input
                type="text"
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                placeholder="4x/sem"
                className="w-full bg-zinc-900 border border-zinc-700 focus:border-amber-400 rounded-xl px-2.5 py-2 text-xs text-zinc-100 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1">Validade</label>
              <input
                type="date"
                value={validUntil}
                onChange={(e) => setValidUntil(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700 focus:border-amber-400 rounded-xl px-2 py-2 text-xs text-zinc-100 outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Splits Tabs (A, B, C, D...) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {splits.map((sp, idx) => (
              <button
                key={sp.id}
                onClick={() => setActiveSplitIdx(idx)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition cursor-pointer flex items-center gap-2 border ${
                  activeSplitIdx === idx
                    ? 'bg-gold-gradient text-zinc-950 border-amber-300 shadow-md shadow-amber-500/20 scale-105'
                    : 'bg-zinc-900/90 text-zinc-300 border-zinc-800 hover:border-amber-500/40'
                }`}
              >
                <span>Treino {sp.letter}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${activeSplitIdx === idx ? 'bg-zinc-950/20 text-zinc-950' : 'bg-zinc-800 text-zinc-400'}`}>
                  {sp.exercises.length}
                </span>
              </button>
            ))}

            <button
              onClick={handleAddSplit}
              className="px-3 py-2.5 rounded-2xl bg-zinc-800/80 border border-dashed border-zinc-700 text-zinc-400 hover:text-amber-300 hover:border-amber-400 text-xs font-bold transition flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>+ Divisão</span>
            </button>
          </div>

          {splits.length > 1 && (
            <button
              onClick={() => handleRemoveSplit(activeSplitIdx)}
              className="text-xs text-rose-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Excluir Treino {splits[activeSplitIdx]?.letter}</span>
            </button>
          )}
        </div>

        {/* Current Active Split Editor */}
        {splits[activeSplitIdx] && (
          <div className="glass-card rounded-3xl p-5 md:p-6 border border-amber-500/30 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-3 border-b border-zinc-800">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Nome da Divisão (Ex: Peito e Tríceps)
                </label>
                <input
                  type="text"
                  value={splits[activeSplitIdx].name}
                  onChange={(e) => {
                    const updated = [...splits];
                    updated[activeSplitIdx].name = e.target.value;
                    setSplits(updated);
                  }}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-100 outline-none focus:border-amber-400 font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Descrição / Foco Biomecânico
                </label>
                <input
                  type="text"
                  value={splits[activeSplitIdx].description || ''}
                  onChange={(e) => {
                    const updated = [...splits];
                    updated[activeSplitIdx].description = e.target.value;
                    setSplits(updated);
                  }}
                  placeholder="Ex: Ênfase em volume e amplitude de movimento..."
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-100 outline-none focus:border-amber-400"
                />
              </div>
            </div>

            {/* Exercises List in this Split */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                  <Dumbbell className="w-4 h-4" />
                  <span>Exercícios da Divisão {splits[activeSplitIdx].letter} ({splits[activeSplitIdx].exercises.length})</span>
                </h4>

                <button
                  onClick={() => setShowExercisePicker(true)}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold hover:bg-amber-500/30 transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Adicionar Exercício da Biblioteca</span>
                </button>
              </div>

              {splits[activeSplitIdx].exercises.length === 0 ? (
                <div className="text-center py-8 text-xs text-zinc-500 bg-zinc-900/50 rounded-2xl border border-dashed border-zinc-800">
                  Nenhum exercício adicionado a esta divisão ainda. Clique no botão acima para escolher da biblioteca de 1.112 exercícios!
                </div>
              ) : (
                <div className="space-y-2">
                  {splits[activeSplitIdx].exercises.map((ex, exIdx) => (
                    <div
                      key={ex.id}
                      className="p-3 rounded-2xl bg-zinc-900/90 border border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 font-bold text-xs flex items-center justify-center font-mono">
                          {exIdx + 1}
                        </span>
                        <div>
                          <h5 className="text-xs font-bold text-zinc-100">{ex.name}</h5>
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-zinc-800 text-amber-400 font-medium">
                            {ex.muscleGroup}
                          </span>
                        </div>
                      </div>

                      {/* Sets, Reps, Weight, Rest, Technique Inputs */}
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <div className="flex items-center gap-1 bg-zinc-950 px-2 py-1 rounded-lg border border-zinc-800">
                          <span className="text-[10px] text-zinc-400">Séries:</span>
                          <input
                            type="number"
                            value={ex.sets}
                            onChange={(e) => {
                              const updated = [...splits];
                              updated[activeSplitIdx].exercises[exIdx].sets = Number(e.target.value) || 1;
                              setSplits(updated);
                            }}
                            className="w-10 bg-transparent text-amber-300 font-bold text-center outline-none"
                          />
                        </div>

                        <div className="flex items-center gap-1 bg-zinc-950 px-2 py-1 rounded-lg border border-zinc-800">
                          <span className="text-[10px] text-zinc-400">Reps:</span>
                          <input
                            type="text"
                            value={ex.reps}
                            onChange={(e) => {
                              const updated = [...splits];
                              updated[activeSplitIdx].exercises[exIdx].reps = e.target.value;
                              setSplits(updated);
                            }}
                            className="w-14 bg-transparent text-zinc-100 font-bold text-center outline-none"
                          />
                        </div>

                        <div className="flex items-center gap-1 bg-zinc-950 px-2 py-1 rounded-lg border border-zinc-800">
                          <span className="text-[10px] text-zinc-400">Carga:</span>
                          <input
                            type="number"
                            value={ex.weightKg || 0}
                            onChange={(e) => {
                              const updated = [...splits];
                              updated[activeSplitIdx].exercises[exIdx].weightKg = Number(e.target.value) || 0;
                              setSplits(updated);
                            }}
                            className="w-12 bg-transparent text-zinc-100 font-bold text-center outline-none"
                          />
                          <span className="text-[10px] text-zinc-500">kg</span>
                        </div>

                        <div className="flex items-center gap-1 bg-zinc-950 px-2 py-1 rounded-lg border border-zinc-800">
                          <Clock className="w-3 h-3 text-zinc-400" />
                          <input
                            type="number"
                            value={ex.restSeconds}
                            onChange={(e) => {
                              const updated = [...splits];
                              updated[activeSplitIdx].exercises[exIdx].restSeconds = Number(e.target.value) || 30;
                              setSplits(updated);
                            }}
                            className="w-10 bg-transparent text-zinc-100 font-bold text-center outline-none"
                          />
                          <span className="text-[10px] text-zinc-500">s</span>
                        </div>

                        <div className="flex items-center gap-1 bg-zinc-950 px-2 py-1 rounded-lg border border-zinc-800">
                          <input
                            type="text"
                            placeholder="Técnica (ex: Drop-set)"
                            value={ex.technique || ''}
                            onChange={(e) => {
                              const updated = [...splits];
                              updated[activeSplitIdx].exercises[exIdx].technique = e.target.value;
                              setSplits(updated);
                            }}
                            className="w-28 bg-transparent text-xs text-zinc-300 outline-none"
                          />
                        </div>

                        <button
                          onClick={() => handleRemoveExercise(exIdx)}
                          className="p-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-rose-400 transition"
                          title="Remover Exercício"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Exercise Picker Modal */}
      {showExercisePicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-3xl bg-[#111116] border border-amber-500/30 rounded-3xl p-6 shadow-2xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <div>
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">
                  Biblioteca de Exercícios
                </span>
                <h3 className="text-lg font-bold text-zinc-100 font-display">
                  Selecione um Exercício para a Divisão {splits[activeSplitIdx]?.letter}
                </h3>
              </div>
              <button
                onClick={() => setShowExercisePicker(false)}
                className="w-8 h-8 rounded-full bg-zinc-800 text-zinc-400 hover:text-zinc-100 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Muscle Category Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-3 shrink-0">
              {muscleCategories.map((grp) => (
                <button
                  key={grp}
                  onClick={() => setExerciseFilterMuscle(grp)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 cursor-pointer transition ${
                    exerciseFilterMuscle === grp
                      ? 'bg-gold-gradient text-zinc-950 font-bold'
                      : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-zinc-200'
                  }`}
                >
                  {grp}
                </button>
              ))}
            </div>

            {/* Exercises Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto pr-1 flex-1">
              {filteredExercises.map((ex) => (
                <div
                  key={ex.id}
                  onClick={() => handleAddExerciseToCurrentSplit(ex)}
                  className="p-3.5 rounded-2xl bg-zinc-900/90 border border-zinc-800 hover:border-amber-500/50 hover:bg-zinc-850 transition cursor-pointer flex items-center justify-between group"
                >
                  <div>
                    <h5 className="text-xs font-bold text-zinc-100 group-hover:text-amber-300 transition">
                      {ex.name}
                    </h5>
                    <span className="text-[10px] text-zinc-400">
                      {ex.muscleGroup} • {ex.equipment}
                    </span>
                    <p className="text-[10px] text-amber-400/80 mt-1">
                      {ex.difficulty} • {ex.breathingTip}
                    </p>
                  </div>
                  <Plus className="w-5 h-5 text-amber-400 group-hover:scale-125 transition-transform shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
