import React, { useState } from 'react';
import { User, Phone, MapPin, Building, Target, Camera, X, Check } from 'lucide-react';
import { Student, Gender, TrainingPlan } from '../types';

interface StudentFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (studentData: Partial<Student>) => void;
  initialData?: Student | null;
  plans: TrainingPlan[];
}

export const StudentFormModal: React.FC<StudentFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  plans
}) => {
  if (!isOpen) return null;

  const [name, setName] = useState(initialData?.name || '');
  const [age, setAge] = useState(initialData?.age ? String(initialData.age) : '28');
  const [gender, setGender] = useState<Gender>(initialData?.gender || 'M');
  const [city, setCity] = useState(initialData?.city || 'São Paulo');
  const [region, setRegion] = useState(initialData?.region || 'Zona Sul');
  const [gym, setGym] = useState(initialData?.gym || '');
  const [goal, setGoal] = useState(initialData?.goal || '');
  const [phone, setPhone] = useState(initialData?.phone || '');
  const [avatarUrl, setAvatarUrl] = useState(initialData?.avatarUrl || '');
  const [planId, setPlanId] = useState(initialData?.planId || plans[0]?.id || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const selectedPlan = plans.find(p => p.id === planId);

    onSave({
      name: name.trim(),
      age: Number(age) || 25,
      gender,
      city: city.trim(),
      region: region.trim(),
      gym: gym.trim(),
      goal: goal.trim(),
      phone: phone.trim(),
      avatarUrl: avatarUrl.trim() || `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80`,
      planId,
      planName: selectedPlan?.name || 'Sem plano definido',
      active: true
    });
    onClose();
  };

  const handleAvatarPreset = (url: string) => {
    setAvatarUrl(url);
  };

  const sampleAvatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="w-full max-w-lg bg-[#111116] border border-amber-500/30 rounded-3xl p-6 shadow-2xl my-auto">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div>
            <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">
              {initialData ? 'Editar Aluno' : 'Cadastro Simplificado'}
            </span>
            <h3 className="text-xl font-bold text-zinc-100 font-display">
              {initialData ? initialData.name : 'Novo Aluno'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-zinc-800 text-zinc-400 hover:text-zinc-100 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          {/* Avatar Selector */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-2">
              Foto de Perfil
            </label>
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-zinc-800 border border-amber-500/40 overflow-hidden shrink-0 flex items-center justify-center">
                {avatarUrl ? (
                  <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <Camera className="w-6 h-6 text-zinc-500" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {sampleAvatars.map((url, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAvatarPreset(url)}
                      className={`w-9 h-9 rounded-xl overflow-hidden border-2 shrink-0 cursor-pointer transition ${avatarUrl === url ? 'border-amber-400 scale-105' : 'border-zinc-700 opacity-70 hover:opacity-100'}`}
                    >
                      <img src={url} alt="Preset" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Ou cole uma URL de imagem..."
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  className="w-full mt-1.5 bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-lg px-2.5 py-1 text-xs text-zinc-200 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Nome e Idade */}
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-zinc-300 mb-1">
                Nome Completo *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-amber-400/80 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Gabriel Albuquerque"
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-xl pl-9 pr-3 py-2 text-sm text-zinc-100 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">
                Idade *
              </label>
              <input
                type="number"
                required
                min="10"
                max="100"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-xl px-3 py-2 text-sm text-zinc-100 outline-none text-center"
              />
            </div>
          </div>

          {/* Sexo e Telefone (WhatsApp) */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">
                Sexo Biológico
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setGender('M')}
                  className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${gender === 'M' ? 'bg-amber-500/20 text-amber-300 border-amber-500/60' : 'bg-zinc-900 text-zinc-400 border-zinc-800'}`}
                >
                  Masculino
                </button>
                <button
                  type="button"
                  onClick={() => setGender('F')}
                  className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${gender === 'F' ? 'bg-amber-500/20 text-amber-300 border-amber-500/60' : 'bg-zinc-900 text-zinc-400 border-zinc-800'}`}
                >
                  Feminino
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">
                WhatsApp (com DDD) *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-emerald-400/80 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="11987654321"
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-xl pl-9 pr-3 py-2 text-sm text-zinc-100 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Cidade e Região */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">
                Cidade
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="São Paulo"
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-xl pl-9 pr-3 py-2 text-sm text-zinc-100 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">
                Região / Bairro
              </label>
              <input
                type="text"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                placeholder="Ex: Moema / Jardins"
                className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-xl px-3 py-2 text-sm text-zinc-100 outline-none"
              />
            </div>
          </div>

          {/* Academia e Plano */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">
                Academia / Local de Treino
              </label>
              <div className="relative">
                <Building className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={gym}
                  onChange={(e) => setGym(e.target.value)}
                  placeholder="Ex: SmartFit Moema"
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-xl pl-9 pr-3 py-2 text-sm text-zinc-100 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">
                Plano Vinculado
              </label>
              <select
                value={planId}
                onChange={(e) => setPlanId(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-xl px-3 py-2 text-sm text-zinc-100 outline-none cursor-pointer"
              >
                {plans.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (R$ {p.price.toFixed(0)})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Objetivo (Caixa de Texto) */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-amber-400" />
              <span>Objetivo Principal (Caixa de Texto)</span>
            </label>
            <textarea
              rows={2}
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Ex: Hipertrofia com foco em dorsais e redução de gordura corporal..."
              className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-xl p-3 text-sm text-zinc-100 outline-none resize-none"
            />
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold hover:bg-zinc-700 transition cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs tracking-wide shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition cursor-pointer flex items-center gap-1.5"
            >
              <Check className="w-4 h-4 text-zinc-950" />
              <span>{initialData ? 'Salvar Alterações' : 'Cadastrar Aluno'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
