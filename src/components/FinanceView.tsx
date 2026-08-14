import React, { useState } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Plus, 
  Trash2, 
  Calendar, 
  Tag, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter
} from 'lucide-react';
import { FinanceRecord, Student } from '../types';

interface FinanceViewProps {
  finances?: FinanceRecord[];
  students?: Student[];
  onAddRecord?: (record: Omit<FinanceRecord, 'id'>) => void;
  onAddFinanceRecord?: (record: Omit<FinanceRecord, 'id'>) => void;
  onDeleteRecord?: (id: string) => void;
  onDeleteFinanceRecord?: (id: string) => void;
}

export const FinanceView: React.FC<FinanceViewProps> = ({
  finances = [],
  students = [],
  onAddRecord,
  onAddFinanceRecord,
  onDeleteRecord,
  onDeleteFinanceRecord
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const handleAdd = (record: Omit<FinanceRecord, 'id'>) => {
    if (onAddRecord) onAddRecord(record);
    else if (onAddFinanceRecord) onAddFinanceRecord(record);
  };

  const handleDelete = (id: string) => {
    if (onDeleteRecord) onDeleteRecord(id);
    else if (onDeleteFinanceRecord) onDeleteFinanceRecord(id);
  };

  // Form states
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('income');
  const [category, setCategory] = useState('Mensalidade');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit_card' | 'debit_card' | 'cash' | 'transfer' | any>('pix');

  const totalIncome = (finances || [])
    .filter(f => f.type === 'income')
    .reduce((acc, f) => acc + f.amount, 0);

  const totalExpense = (finances || [])
    .filter(f => f.type === 'expense')
    .reduce((acc, f) => acc + f.amount, 0);

  const netBalance = totalIncome - totalExpense;

  const filteredFinances = (finances || []).filter(f => {
    if (filterType !== 'all' && f.type !== filterType) return false;
    if (filterCategory !== 'all' && f.category !== filterCategory) return false;
    return true;
  });

  const categories = Array.from(new Set((finances || []).map(f => f.category)));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !amount) return;

    handleAdd({
      title: title.trim(),
      description: title.trim(),
      amount: Number(amount) || 0,
      type,
      category,
      date,
      paymentMethod
    });

    setTitle('');
    setAmount('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5" />
            <span>Módulo Financeiro</span>
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-100 font-display">
            Controle <span className="text-gold-gradient">Financeiro</span>
          </h2>
          <p className="text-xs text-zinc-400">
            Lançamento de receitas, despesas e integração com pagamentos
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition cursor-pointer flex items-center gap-2"
        >
          <Plus className="w-4 h-4 text-zinc-950" />
          <span>Lançar Receita / Despesa</span>
        </button>
      </div>

      {/* 3 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Receitas */}
        <div className="glass-card rounded-3xl p-5 border border-emerald-500/30">
          <div className="flex items-center justify-between text-zinc-400 mb-1">
            <span className="text-xs font-semibold">Total Receitas</span>
            <ArrowUpRight className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl md:text-3xl font-extrabold text-emerald-400 font-display">
            R$ {totalIncome.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
          <p className="text-[11px] text-zinc-500 mt-1">Ganhos acumulados</p>
        </div>

        {/* Despesas */}
        <div className="glass-card rounded-3xl p-5 border border-rose-500/30">
          <div className="flex items-center justify-between text-zinc-400 mb-1">
            <span className="text-xs font-semibold">Total Despesas</span>
            <ArrowDownRight className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl md:text-3xl font-extrabold text-rose-400 font-display">
            R$ {totalExpense.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
          <p className="text-[11px] text-zinc-500 mt-1">Custos operacionais</p>
        </div>

        {/* Saldo Líquido */}
        <div className="glass-card rounded-3xl p-5 border border-amber-500/30">
          <div className="flex items-center justify-between text-zinc-400 mb-1">
            <span className="text-xs font-semibold">Saldo Líquido</span>
            <TrendingUp className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl md:text-3xl font-extrabold text-zinc-100 font-display">
            R$ {netBalance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
          <p className="text-[11px] text-amber-400/90 mt-1 font-semibold">Lucro Real do Treinador</p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900/80 p-3 rounded-2xl border border-zinc-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${filterType === 'all' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            Todos
          </button>
          <button
            onClick={() => setFilterType('income')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${filterType === 'income' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            Receitas
          </button>
          <button
            onClick={() => setFilterType('expense')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${filterType === 'expense' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            Despesas
          </button>
        </div>

        {categories.length > 0 && (
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-zinc-400" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 rounded-xl px-2.5 py-1 text-xs text-zinc-300 outline-none"
            >
              <option value="all">Todas as Categorias</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        )}
      </div>

      {/* Transaction Records List */}
      <div className="glass-card rounded-3xl p-5 border border-amber-500/20 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
          Extrato de Lançamentos ({filteredFinances.length})
        </h3>

        <div className="space-y-2">
          {filteredFinances.length === 0 ? (
            <p className="text-xs text-zinc-500 text-center py-6">Nenhum lançamento encontrado.</p>
          ) : (
            filteredFinances.map((rec) => (
              <div
                key={rec.id}
                className="p-3.5 rounded-2xl bg-zinc-900/90 border border-zinc-800 flex items-center justify-between gap-3 hover:border-zinc-700 transition"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${rec.type === 'income' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                    {rec.type === 'income' ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-zinc-100">{rec.title}</h4>
                    <div className="flex items-center gap-2 mt-0.5 text-[11px] text-zinc-400">
                      <span>{new Date(rec.date).toLocaleDateString('pt-BR')}</span>
                      <span>•</span>
                      <span className="px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-300">{rec.category}</span>
                      {rec.paymentMethod && (
                        <>
                          <span>•</span>
                          <span className="uppercase text-[10px] text-amber-400/90">{rec.paymentMethod}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`text-sm font-extrabold font-display ${rec.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {rec.type === 'income' ? '+' : '-'} R$ {rec.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>

                  <button
                    onClick={() => handleDelete(rec.id)}
                    className="p-1.5 rounded-lg bg-zinc-800 text-zinc-500 hover:text-rose-400 transition"
                    title="Excluir Lançamento"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add Finance Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-[#111116] border border-amber-500/30 rounded-3xl p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-zinc-100 font-display mb-4">
              Lançar Novo Registro Financeiro
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              {/* Type Switch */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setType('income')}
                  className={`py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${type === 'income' ? 'bg-emerald-500 text-zinc-950 border-emerald-400' : 'bg-zinc-900 text-zinc-400 border-zinc-800'}`}
                >
                  + Receita (Entrada)
                </button>
                <button
                  type="button"
                  onClick={() => setType('expense')}
                  className={`py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${type === 'expense' ? 'bg-rose-500 text-zinc-950 border-rose-400' : 'bg-zinc-900 text-zinc-400 border-zinc-800'}`}
                >
                  - Despesa (Saída)
                </button>
              </div>

              {/* Title & Amount */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Descrição</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Mensalidade Aluno Gabriel"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Valor (R$)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="250.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Data</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Categoria</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Forma</label>
                  <select
                    value={paymentMethod}
                    onChange={(e: any) => setPaymentMethod(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400"
                  >
                    <option value="pix">PIX</option>
                    <option value="credit_card">Cartão de Crédito</option>
                    <option value="debit_card">Cartão de Débito</option>
                    <option value="cash">Dinheiro</option>
                    <option value="transfer">Transferência</option>
                  </select>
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
                  Salvar Lançamento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
