import React, { useState } from 'react';
import { Award, Plus, Check, Edit2, Trash2, ShieldCheck, Sparkles } from 'lucide-react';
import { TrainingPlan } from '../types';

interface PlansViewProps {
  plans?: TrainingPlan[];
  onAddPlan: (plan: Omit<TrainingPlan, 'id'>) => void;
  onUpdatePlan: (id: string, plan: Partial<TrainingPlan>) => void;
  onDeletePlan: (id: string) => void;
}

export const PlansView: React.FC<PlansViewProps> = ({
  plans = [],
  onAddPlan,
  onUpdatePlan,
  onDeletePlan
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingPlan, setEditingPlan] = useState<TrainingPlan | null>(null);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('350');
  const [durationMonths, setDurationMonths] = useState('1');
  const [features, setFeatures] = useState('Acompanhamento presencial\nAvaliação física 3D\nFichas de treino exclusivas\nSuporte WhatsApp diário');

  const handleOpenAdd = () => {
    setEditingPlan(null);
    setName('');
    setDescription('');
    setPrice('350');
    setDurationMonths('1');
    setFeatures('Acompanhamento presencial\nAvaliação física\nFicha de treino personalizada\nSuporte WhatsApp');
    setShowAddModal(true);
  };

  const handleOpenEdit = (p: TrainingPlan) => {
    setEditingPlan(p);
    setName(p.name);
    setDescription(p.description);
    setPrice(String(p.price));
    setDurationMonths(String(p.durationMonths));
    setFeatures(p.features.join('\n'));
    setShowAddModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const featureList = features
      .split('\n')
      .map(f => f.trim())
      .filter(f => f.length > 0);

    if (editingPlan) {
      onUpdatePlan(editingPlan.id, {
        name: name.trim(),
        description: description.trim(),
        price: Number(price) || 0,
        durationMonths: Number(durationMonths) || 1,
        features: featureList
      });
    } else {
      onAddPlan({
        name: name.trim(),
        description: description.trim(),
        price: Number(price) || 0,
        durationMonths: Number(durationMonths) || 1,
        features: featureList,
        active: true
      });
    }

    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" />
            <span>Pacotes de Consultoria</span>
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-100 font-display">
            Planos <span className="text-gold-gradient">Personalizados</span>
          </h2>
          <p className="text-xs text-zinc-400">
            Cadastre os planos de consultoria e valores cobrados de seus alunos
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition cursor-pointer flex items-center gap-2"
        >
          <Plus className="w-4 h-4 text-zinc-950" />
          <span>Cadastrar Novo Plano</span>
        </button>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {plans.map((p, idx) => {
          const isGold = idx === 1; // highlight second as popular
          return (
            <div
              key={p.id}
              className={`rounded-3xl p-6 relative flex flex-col justify-between transition ${
                isGold
                  ? 'glass-card border-2 border-amber-400 shadow-2xl shadow-amber-500/20 bg-zinc-900/90'
                  : 'glass-card glass-card-hover border border-amber-500/20'
              }`}
            >
              {isGold && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gold-gradient text-zinc-950 text-[10px] font-extrabold shadow-md uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-zinc-950" />
                  <span>Mais Recomendado</span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-zinc-100 font-display">{p.name}</h3>
                  <span className="text-[11px] text-zinc-400">{p.durationMonths} {p.durationMonths === 1 ? 'mês' : 'meses'}</span>
                </div>

                <p className="text-xs text-zinc-400 mt-1 min-h-[32px]">{p.description}</p>

                <div className="my-5 pb-5 border-b border-zinc-800">
                  <span className="text-xs text-zinc-400">R$</span>
                  <span className="text-3xl font-black text-amber-400 font-display ml-1">
                    {p.price.toFixed(0)}
                  </span>
                  <span className="text-xs text-zinc-500"> / período</span>
                </div>

                <div className="space-y-2.5">
                  {p.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-zinc-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-6 mt-6 border-t border-zinc-800/80">
                <button
                  onClick={() => handleOpenEdit(p)}
                  className="px-3.5 py-1.5 rounded-xl bg-zinc-800 text-zinc-200 text-xs font-semibold hover:bg-zinc-700 transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Editar</span>
                </button>

                <button
                  onClick={() => onDeletePlan(p.id)}
                  className="p-1.5 rounded-xl bg-zinc-900 text-zinc-500 hover:text-rose-400 transition"
                  title="Excluir Plano"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-[#111116] border border-amber-500/30 rounded-3xl p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-zinc-100 font-display mb-4">
              {editingPlan ? 'Editar Plano' : 'Novo Plano de Treino'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Nome do Plano</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Plano Trimestral VIP"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Descrição Curta</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ex: 3x na semana presencial + periodização 3D"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Preço (R$)</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Duração (Meses)</label>
                  <input
                    type="number"
                    min="1"
                    value={durationMonths}
                    onChange={(e) => setDurationMonths(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Benefícios Inclusos (1 por linha)
                </label>
                <textarea
                  rows={4}
                  value={features}
                  onChange={(e) => setFeatures(e.target.value)}
                  placeholder="Acompanhamento presencial&#10;Avaliação física 3D..."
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
                  Salvar Plano
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
