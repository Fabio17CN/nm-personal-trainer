import React, { useState } from 'react';
import { FileText, Plus, Pin, Trash2, Search, User, Star } from 'lucide-react';
import { QuickNote, Student } from '../types';

interface NotesViewProps {
  notes?: QuickNote[];
  students?: Student[];
  onAddNote: (note: Omit<QuickNote, 'id'>) => void;
  onTogglePin: (id: string) => void;
  onDeleteNote: (id: string) => void;
}

export const NotesView: React.FC<NotesViewProps> = ({
  notes = [],
  students = [],
  onAddNote,
  onTogglePin,
  onDeleteNote
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [studentId, setStudentId] = useState<string>('');
  const [isPinned, setIsPinned] = useState(false);

  const filteredNotes = (notes || [])
    .filter(n =>
      n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (n.studentName && n.studentName.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const student = students.find(s => s.id === studentId);

    onAddNote({
      title: title.trim(),
      content: content.trim(),
      studentId: student?.id,
      studentName: student?.name,
      isPinned,
      createdAt: new Date().toISOString()
    });

    setTitle('');
    setContent('');
    setStudentId('');
    setIsPinned(false);
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" />
            <span>Bloco de Anotações</span>
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-100 font-display">
            Anotações & <span className="text-gold-gradient">Lembretes</span>
          </h2>
          <p className="text-xs text-zinc-400">
            Notas rápidas do dia a dia e observações clínicas fixadas no topo
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition cursor-pointer flex items-center gap-2"
        >
          <Plus className="w-4 h-4 text-zinc-950" />
          <span>Criar Anotação</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-amber-400/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar anotações por texto ou aluno..."
          className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-zinc-100 placeholder-zinc-500 outline-none"
        />
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredNotes.length === 0 ? (
          <div className="col-span-full text-center py-12 text-xs text-zinc-500 bg-zinc-900/40 rounded-3xl border border-zinc-800">
            Nenhuma anotação encontrada.
          </div>
        ) : (
          filteredNotes.map((note) => (
            <div
              key={note.id}
              className={`rounded-3xl p-5 border transition flex flex-col justify-between ${
                note.isPinned
                  ? 'glass-card border-amber-400/60 bg-zinc-900/90 shadow-lg shadow-amber-500/10'
                  : 'glass-card glass-card-hover border-zinc-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {note.isPinned && (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-500/15 px-2 py-0.5 rounded-full border border-amber-500/30">
                        <Pin className="w-3 h-3" />
                        <span>Fixada</span>
                      </span>
                    )}
                    {note.studentName && (
                      <span className="text-[10px] text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <User className="w-3 h-3 text-amber-400/80" />
                        <span>{note.studentName}</span>
                      </span>
                    )}
                  </div>

                  <span className="text-[10px] text-zinc-500">
                    {new Date(note.createdAt).toLocaleDateString('pt-BR')}
                  </span>
                </div>

                <h3 className="text-base font-bold text-zinc-100 font-display mb-2">{note.title}</h3>
                <p className="text-xs text-zinc-300 leading-relaxed whitespace-pre-line">{note.content}</p>
              </div>

              <div className="flex items-center justify-between pt-4 mt-4 border-t border-zinc-800/80">
                <button
                  onClick={() => onTogglePin(note.id)}
                  className={`text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                    note.isPinned ? 'text-amber-400' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <Pin className="w-3.5 h-3.5" />
                  <span>{note.isPinned ? 'Desafixar' : 'Fixar no Topo'}</span>
                </button>

                <button
                  onClick={() => onDeleteNote(note.id)}
                  className="p-1.5 rounded-lg bg-zinc-800 text-zinc-500 hover:text-rose-400 transition"
                  title="Excluir Nota"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Note Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-[#111116] border border-amber-500/30 rounded-3xl p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-zinc-100 font-display mb-4">
              Nova Anotação
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Título da Nota *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex: Restrição de Carga / Pessoal"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400 font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Vincular a um Aluno (Opcional)</label>
                <select
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400 cursor-pointer"
                >
                  <option value="">Geral (Sem aluno específico)</option>
                  {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Conteúdo da Anotação *</label>
                <textarea
                  rows={4}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Escreva suas notas..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="pinCheck"
                  checked={isPinned}
                  onChange={(e) => setIsPinned(e.target.checked)}
                  className="rounded text-amber-500 focus:ring-amber-400"
                />
                <label htmlFor="pinCheck" className="text-xs text-zinc-300 cursor-pointer">
                  Fixar esta anotação em destaque no topo
                </label>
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
                  Salvar Anotação
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
