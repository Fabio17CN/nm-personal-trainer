import React, { useState } from 'react';
import { Calendar, Plus, Clock, MapPin, CheckCircle2, XCircle, User, Trash2 } from 'lucide-react';
import { Appointment, Student } from '../types';

interface AgendaViewProps {
  appointments?: Appointment[];
  students?: Student[];
  onAddAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  onUpdateStatus: (id: string, status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled') => void;
  onDeleteAppointment: (id: string) => void;
}

export const AgendaView: React.FC<AgendaViewProps> = ({
  appointments = [],
  students = [],
  onAddAppointment,
  onUpdateStatus,
  onDeleteAppointment
}) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [time, setTime] = useState('08:00');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [location, setLocation] = useState('Academia SmartFit Moema');
  const [notes, setNotes] = useState('Treino A - Peito e Deltoide');

  const filteredAppointments = (appointments || [])
    .filter(a => a.date === selectedDate)
    .sort((a, b) => a.time.localeCompare(b.time));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find(s => s.id === selectedStudentId);
    if (!student) return;

    onAddAppointment({
      studentId: student.id,
      studentName: student.name,
      date: selectedDate,
      time,
      durationMinutes: Number(durationMinutes) || 60,
      status: 'confirmed',
      location: location.trim(),
      notes: notes.trim()
    });

    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>Grade de Horários</span>
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-100 font-display">
            Agenda & <span className="text-gold-gradient">Atendimentos</span>
          </h2>
          <p className="text-xs text-zinc-400">
            Controle os horários de treinos presenciais e consultorias
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 font-bold px-3 py-2 rounded-xl outline-none focus:border-amber-400"
          />

          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-md hover:scale-105 transition cursor-pointer flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4 text-zinc-950" />
            <span>Agendar</span>
          </button>
        </div>
      </div>

      {/* Appointments for selected date */}
      <div className="glass-card rounded-3xl p-6 border border-amber-500/30 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <h3 className="text-sm font-bold text-zinc-100 font-display flex items-center gap-2">
            <span>Atendimentos em {new Date(selectedDate + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })}</span>
          </h3>
          <span className="text-xs text-amber-400 font-bold">
            {filteredAppointments.length} agendados
          </span>
        </div>

        <div className="space-y-3">
          {filteredAppointments.length === 0 ? (
            <div className="text-center py-12 text-xs text-zinc-500 bg-zinc-900/40 rounded-2xl border border-dashed border-zinc-800">
              Nenhum atendimento agendado para esta data. Clique em "+ Agendar" para marcar um aluno.
            </div>
          ) : (
            filteredAppointments.map((apt) => (
              <div
                key={apt.id}
                className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-amber-500/40 transition"
              >
                <div className="flex items-center gap-4">
                  <div className="px-3 py-2 rounded-2xl bg-amber-500/20 text-amber-300 font-mono font-black text-sm border border-amber-500/40 text-center min-w-[70px]">
                    {apt.time}
                    <span className="block text-[9px] font-normal text-zinc-400">{apt.durationMinutes}m</span>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-zinc-100">{apt.studentName}</h4>
                    <div className="flex items-center gap-2 text-xs text-zinc-400 mt-0.5">
                      {apt.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                          <span>{apt.location}</span>
                        </span>
                      )}
                      {apt.notes && <span>• {apt.notes}</span>}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-800">
                  <div className="flex items-center gap-1.5">
                    {apt.status !== 'completed' ? (
                      <button
                        onClick={() => onUpdateStatus(apt.id, 'completed')}
                        className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold hover:bg-emerald-500/30 transition cursor-pointer"
                      >
                        Concluir
                      </button>
                    ) : (
                      <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/15 px-2.5 py-1 rounded-xl">
                        ✓ Concluído
                      </span>
                    )}

                    {apt.status !== 'cancelled' && (
                      <button
                        onClick={() => onUpdateStatus(apt.id, 'cancelled')}
                        className="px-2.5 py-1 rounded-xl bg-zinc-800 text-zinc-400 hover:text-rose-400 text-xs transition cursor-pointer"
                      >
                        Cancelar
                      </button>
                    )}
                  </div>

                  <button
                    onClick={() => onDeleteAppointment(apt.id)}
                    className="p-1.5 rounded-lg bg-zinc-800 text-zinc-500 hover:text-rose-400 transition"
                    title="Excluir"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add Appointment Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-[#111116] border border-amber-500/30 rounded-3xl p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-zinc-100 font-display mb-4">
              Agendar Atendimento
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Aluno *</label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400 cursor-pointer"
                >
                  {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Horário</label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400 text-center font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Duração (Min)</label>
                  <input
                    type="number"
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400 text-center"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Local / Academia</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Ex: SmartFit Moema"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Notas do Treino</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex: Treino C - Pernas + Panturrilhas"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400"
                />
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
                  Confirmar Agendamento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
