import React, { useState } from 'react';
import { CheckCircle2, Search, Plus, Calendar, Clock, User, Trash2, ShieldAlert } from 'lucide-react';
import { StudentCheckIn, Student } from '../types';

interface CheckInsViewProps {
  checkins?: StudentCheckIn[];
  students?: Student[];
  onAddCheckIn: (checkin: Omit<StudentCheckIn, 'id'>) => boolean;
  onDeleteCheckIn: (id: string) => void;
}

export const CheckInsView: React.FC<CheckInsViewProps> = ({
  checkins = [],
  students = [],
  onAddCheckIn,
  onDeleteCheckIn
}) => {
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [workoutType, setWorkoutType] = useState('Treino A - Peito e Tríceps');
  const [notes, setNotes] = useState('Foco e intensidade excelentes');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];

  const todayCheckins = (checkins || []).filter(c => c.date === todayStr);

  const handleRegisterCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const student = students.find(s => s.id === selectedStudentId);
    if (!student) return;

    const timeStr = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    const success = onAddCheckIn({
      studentId: student.id,
      studentName: student.name,
      date: todayStr,
      time: timeStr,
      workoutType,
      notes
    });

    if (!success) {
      setErrorMsg(`O aluno ${student.name} já realizou o check-in de hoje (${todayStr})! Regra de unicidade ativa.`);
    } else {
      setNotes('');
    }
  };

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Frequência & Presença</span>
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-100 font-display">
            Check-in de <span className="text-gold-gradient">Alunos</span>
          </h2>
          <p className="text-xs text-zinc-400">
            Registro diário de presença na academia (validação de 1 check-in por dia por aluno)
          </p>
        </div>
      </div>

      {/* Top Action Box: Register Today Check-in */}
      <div className="glass-card rounded-3xl p-6 border border-amber-500/40 bg-zinc-900/90 shadow-xl shadow-amber-500/5">
        <h3 className="text-sm font-bold text-amber-300 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-400" />
          <span>Registrar Presença Hoje ({new Date().toLocaleDateString('pt-BR')})</span>
        </h3>

        {errorMsg && (
          <div className="p-3 mb-4 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleRegisterCheckIn} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">Selecione o Aluno</label>
            <select
              value={selectedStudentId}
              onChange={(e) => {
                setSelectedStudentId(e.target.value);
                setErrorMsg(null);
              }}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400 cursor-pointer"
            >
              {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">Treino Executado</label>
            <input
              type="text"
              value={workoutType}
              onChange={(e) => setWorkoutType(e.target.value)}
              placeholder="Ex: Treino B - Costas"
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">Observações do Treino</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex: Cargas aumentadas no leg press"
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition cursor-pointer flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4 text-zinc-950" />
              <span>Confirmar Presença</span>
            </button>
          </div>
        </form>
      </div>

      {/* History of Check-ins */}
      <div className="glass-card rounded-3xl p-6 border border-amber-500/20 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <h3 className="text-sm font-bold text-zinc-100 font-display">
            Histórico Recente de Check-ins ({checkins.length})
          </h3>
          <span className="text-xs text-amber-400 font-bold">
            {todayCheckins.length} presenças registradas hoje
          </span>
        </div>

        <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
          {checkins.length === 0 ? (
            <p className="text-xs text-zinc-500 text-center py-8">Nenhum check-in registrado ainda.</p>
          ) : (
            checkins.map((chk) => (
              <div
                key={chk.id}
                className="p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex items-center justify-between gap-3 hover:border-zinc-700 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-zinc-100">{chk.studentName}</h4>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-zinc-800 text-amber-300 font-mono">
                        {chk.time}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-0.5">
                      {chk.workoutType || 'Treino Concluído'} {chk.notes ? `• "${chk.notes}"` : ''}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-zinc-500 font-mono">
                    {new Date(chk.date).toLocaleDateString('pt-BR')}
                  </span>

                  <button
                    onClick={() => onDeleteCheckIn(chk.id)}
                    className="p-1.5 rounded-lg bg-zinc-800 text-zinc-500 hover:text-rose-400 transition"
                    title="Excluir Check-in"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
