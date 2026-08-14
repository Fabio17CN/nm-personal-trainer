import React, { useState } from 'react';
import { Target, Plus, CheckCircle2, TrendingUp, User, Trash2, Calendar, Award } from 'lucide-react';
import { StudentGoal, Student, GoalStatus } from '../types';

interface GoalsViewProps {
  goals?: StudentGoal[];
  students?: Student[];
  onAddGoal: (goal: Omit<StudentGoal, 'id'>) => void;
  onUpdateGoalProgress: (id: string, currentValue: number, status?: GoalStatus) => void;
  onDeleteGoal: (id: string) => void;
}

export const GoalsView: React.FC<GoalsViewProps> = ({
  goals = [],
  students = [],
  onAddGoal,
  onUpdateGoalProgress,
  onDeleteGoal
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [title, setTitle] = useState('Redução de % de Gordura');
  const [type, setType] = useState<'weight' | 'body_fat' | 'strength' | 'frequency' | 'measurement'>('body_fat');
  const [startValue, setStartValue] = useState('18.0');
  const [targetValue, setTargetValue] = useState('12.0');
  const [currentValue, setCurrentValue] = useState('14.5');
  const [unit, setUnit] = useState('%');
  const [deadline, setDeadline] = useState('2026-12-31');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find(s => s.id === selectedStudentId);
    if (!student) return;

    onAddGoal({
      studentId: student.id,
      studentName: student.name,
      title: title.trim(),
      type,
      startValue: Number(startValue) || 0,
      targetValue: Number(targetValue) || 0,
      currentValue: Number(currentValue) || Number(startValue) || 0,
      unit,
      deadline,
      status: 'in_progress',
      createdAt: new Date().toISOString().split('T')[0]
    });

    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5" />
            <span>Engajamento & Metas</span>
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-100 font-display">
            Metas dos <span className="text-gold-gradient">Alunos</span>
          </h2>
          <p className="text-xs text-zinc-400">
            Acompanhe o progresso de peso, % de gordura e cargas máximas
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition cursor-pointer flex items-center gap-2"
        >
          <Plus className="w-4 h-4 text-zinc-950" />
          <span>Criar Nova Meta</span>
        </button>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {goals.map((g) => {
          const isDecrease = g.startValue > g.targetValue;
          const totalDist = Math.abs(g.targetValue - g.startValue) || 1;
          const currentProgressDist = isDecrease 
            ? Math.max(0, g.startValue - g.currentValue) 
            : Math.max(0, g.currentValue - g.startValue);
          const percent = Math.min(100, Math.max(0, Math.round((currentProgressDist / totalDist) * 100)));
          const isCompleted = percent >= 100 || g.status === 'completed';

          return (
            <div
              key={g.id}
              className={`glass-card rounded-3xl p-5 border transition flex flex-col justify-between ${
                isCompleted ? 'border-emerald-500/50 bg-zinc-900/90' : 'border-amber-500/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                    isCompleted ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  }`}>
                    {isCompleted ? 'META CONCLUÍDA 🎉' : `${percent}% CONCLUÍDO`}
                  </span>
                  <span className="text-[10px] text-zinc-500">
                    Prazo: {new Date(g.deadline).toLocaleDateString('pt-BR')}
                  </span>
                </div>

                <h3 className="text-base font-bold text-zinc-100 font-display">{g.title}</h3>
                <div className="flex items-center gap-1.5 text-xs text-zinc-400 mt-1">
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  <span>{g.studentName}</span>
                </div>

                {/* Progress Visual Bar */}
                <div className="my-4">
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="text-zinc-500">Início: {g.startValue}{g.unit}</span>
                    <span className="text-amber-300 font-bold">Atual: {g.currentValue}{g.unit}</span>
                    <span className="text-emerald-400 font-bold">Alvo: {g.targetValue}{g.unit}</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-zinc-950 border border-zinc-800 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${isCompleted ? 'bg-emerald-400' : 'bg-gold-gradient'}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>

                {/* Update Current Value Inline */}
                <div className="flex items-center gap-2 bg-zinc-900/90 p-2 rounded-xl border border-zinc-800 text-xs">
                  <span className="text-[11px] text-zinc-400">Atualizar Progresso:</span>
                  <input
                    type="number"
                    step="0.1"
                    defaultValue={g.currentValue}
                    onBlur={(e) => {
                      const val = Number(e.target.value);
                      if (!isNaN(val)) onUpdateGoalProgress(g.id, val);
                    }}
                    className="w-16 bg-zinc-950 border border-zinc-700 rounded-lg p-1 text-center font-bold text-amber-300 outline-none"
                  />
                  <span className="text-zinc-500">{g.unit}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 mt-4 border-t border-zinc-800/80">
                {isCompleted ? (
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Conquistado!</span>
                  </span>
                ) : (
                  <button
                    onClick={() => onUpdateGoalProgress(g.id, g.targetValue, 'completed')}
                    className="text-xs text-amber-400 font-bold hover:underline cursor-pointer"
                  >
                    Marcar como Batida
                  </button>
                )}

                <button
                  onClick={() => onDeleteGoal(g.id)}
                  className="p-1.5 rounded-lg bg-zinc-800 text-zinc-500 hover:text-rose-400 transition"
                  title="Excluir Meta"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Goal Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-[#111116] border border-amber-500/30 rounded-3xl p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-zinc-100 font-display mb-4">
              Definir Nova Meta
            </h3>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Aluno</label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400 cursor-pointer"
                >
                  {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Título da Meta</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex: Alcançar 10% de BF"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Início</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={startValue}
                    onChange={(e) => setStartValue(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none text-center"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Atual</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={currentValue}
                    onChange={(e) => setCurrentValue(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-amber-300 font-bold outline-none text-center"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Alvo</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={targetValue}
                    onChange={(e) => setTargetValue(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-emerald-400 font-bold outline-none text-center"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Unidade</label>
                  <input
                    type="text"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    placeholder="%, kg, cm, reps"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Data Limite</label>
                  <input
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-md"
                >
                  Salvar Meta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
