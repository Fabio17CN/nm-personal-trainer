import React, { useState } from 'react';
import { 
  CreditCard, 
  Search, 
  Plus, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Send, 
  DollarSign, 
  Calendar, 
  User, 
  Trash2,
  Sparkles
} from 'lucide-react';
import { StudentPayment, Student, PaymentStatus } from '../types';
import { formatPhoneNumber, generatePaymentReminderMessage, openWhatsAppChat } from '../utils/whatsapp';

interface PaymentsViewProps {
  payments?: StudentPayment[];
  students?: Student[];
  onAddPayment: (payment: Omit<StudentPayment, 'id'>) => void;
  onUpdatePaymentStatus: (paymentId: string, status: PaymentStatus) => void;
  onDeletePayment: (paymentId: string) => void;
}

export const PaymentsView: React.FC<PaymentsViewProps> = ({
  payments = [],
  students = [],
  onAddPayment,
  onUpdatePaymentStatus,
  onDeletePayment
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | PaymentStatus>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // New payment form
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [description, setDescription] = useState('Mensalidade - Treino Personal');
  const [amount, setAmount] = useState('350.00');
  const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
  const [pixKey, setPixKey] = useState('personal@nmcoach.com.br');

  const filteredPayments = (payments || []).filter(p => {
    if (statusFilter !== 'all' && p.status !== statusFilter) return false;
    return (
      p.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const pendingTotal = payments
    .filter(p => p.status === 'pending')
    .reduce((acc, p) => acc + p.amount, 0);

  const paidTotal = payments
    .filter(p => p.status === 'paid')
    .reduce((acc, p) => acc + p.amount, 0);

  const handleSendReminder = (payment: StudentPayment) => {
    const student = students.find(s => s.id === payment.studentId);
    if (!student) return;
    const msg = generatePaymentReminderMessage(
      student.name,
      payment.description,
      payment.amount,
      payment.dueDate,
      payment.pixKey
    );
    openWhatsAppChat(student.phone, msg);
  };

  const handleCreatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find(s => s.id === selectedStudentId);
    if (!student || !amount) return;

    onAddPayment({
      studentId: student.id,
      studentName: student.name,
      amount: Number(amount) || 0,
      dueDate,
      status: 'pending',
      description: description.trim(),
      pixKey: pixKey.trim()
    });

    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5" />
            <span>Cobranças & Mensalidades</span>
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-100 font-display">
            Controle de <span className="text-gold-gradient">Pagamentos</span>
          </h2>
          <p className="text-xs text-zinc-400">
            Ao dar baixa ("Pago"), uma receita correspondente é lançada no Financeiro automaticamente
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition cursor-pointer flex items-center gap-2"
        >
          <Plus className="w-4 h-4 text-zinc-950" />
          <span>Gerar Nova Cobrança</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="glass-card rounded-3xl p-5 border border-amber-500/30">
          <div className="flex items-center justify-between text-zinc-400 mb-1">
            <span className="text-xs font-semibold">Total a Receber (Pendente)</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl md:text-3xl font-extrabold text-amber-400 font-display">
            R$ {pendingTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
          <p className="text-[11px] text-zinc-500 mt-1">
            {payments.filter(p => p.status === 'pending').length} mensalidades em aberto
          </p>
        </div>

        <div className="glass-card rounded-3xl p-5 border border-emerald-500/30">
          <div className="flex items-center justify-between text-zinc-400 mb-1">
            <span className="text-xs font-semibold">Recebido com Sucesso</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl md:text-3xl font-extrabold text-emerald-400 font-display">
            R$ {paidTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
          <p className="text-[11px] text-zinc-500 mt-1">
            {payments.filter(p => p.status === 'paid').length} cobranças quitadas
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-zinc-900/80 p-3 rounded-2xl border border-zinc-800">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-amber-400/70 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por aluno..."
            className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-400 rounded-xl pl-9 pr-3 py-1.5 text-xs text-zinc-200 outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${statusFilter === 'all' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            Todos ({payments.length})
          </button>
          <button
            onClick={() => setStatusFilter('pending')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${statusFilter === 'pending' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            Pendentes
          </button>
          <button
            onClick={() => setStatusFilter('paid')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${statusFilter === 'paid' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            Pagos
          </button>
        </div>
      </div>

      {/* Payments List */}
      <div className="space-y-2.5">
        {filteredPayments.length === 0 ? (
          <div className="text-center py-10 text-xs text-zinc-500 bg-zinc-900/40 rounded-3xl border border-zinc-800">
            Nenhuma cobrança encontrada.
          </div>
        ) : (
          filteredPayments.map((p) => {
            const student = students.find(s => s.id === p.studentId);
            const isPaid = p.status === 'paid';

            return (
              <div
                key={p.id}
                className={`p-4 rounded-2xl border transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isPaid ? 'glass-card border-zinc-800 opacity-90' : 'glass-card border-amber-500/40 bg-zinc-900/90 shadow-md shadow-amber-500/5'
                }`}
              >
                <div className="flex items-start sm:items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${isPaid ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                    {isPaid ? <CheckCircle2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-zinc-100">{p.studentName}</h4>
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${isPaid ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/15 text-amber-400 border-amber-500/30'}`}>
                        {isPaid ? 'PAGO' : 'PENDENTE'}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">{p.description}</p>
                    <div className="flex items-center gap-2 text-[11px] text-zinc-500 mt-1">
                      <span>Vencimento: {new Date(p.dueDate).toLocaleDateString('pt-BR')}</span>
                      {p.paidAt && (
                        <span>• Baixa em {new Date(p.paidAt).toLocaleDateString('pt-BR')}</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-800">
                  <div className="text-right">
                    <span className="text-base font-extrabold text-zinc-100 font-display block">
                      R$ {p.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                    {p.pixKey && (
                      <span className="text-[10px] text-zinc-500 font-mono">PIX: {p.pixKey}</span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {!isPaid ? (
                      <>
                        <button
                          onClick={() => onUpdatePaymentStatus(p.id, 'paid')}
                          className="px-3 py-1.5 rounded-xl bg-emerald-500 text-zinc-950 text-xs font-extrabold hover:bg-emerald-400 transition cursor-pointer flex items-center gap-1 shadow-md shadow-emerald-500/20"
                          title="Dar baixa e lançar receita automaticamente"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Dar Baixa (Pago)</span>
                        </button>
                        <button
                          onClick={() => handleSendReminder(p)}
                          className="p-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30 transition cursor-pointer"
                          title="Enviar cobrança via WhatsApp"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => onUpdatePaymentStatus(p.id, 'pending')}
                        className="px-3 py-1.5 rounded-xl bg-zinc-800 text-zinc-400 text-xs font-semibold hover:text-zinc-200 transition cursor-pointer"
                      >
                        Reabrir
                      </button>
                    )}

                    <button
                      onClick={() => onDeletePayment(p.id)}
                      className="p-1.5 rounded-xl bg-zinc-800 text-zinc-500 hover:text-rose-400 transition"
                      title="Excluir"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Payment Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-[#111116] border border-amber-500/30 rounded-3xl p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-zinc-100 font-display mb-4">
              Gerar Nova Cobrança
            </h3>

            <form onSubmit={handleCreatePayment} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Aluno *</label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400 cursor-pointer"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({formatPhoneNumber(s.phone)})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Descrição</label>
                <input
                  type="text"
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ex: Mensalidade Presencial - Plano Ouro"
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
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Data de Vencimento</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Chave PIX para Pagamento</label>
                <input
                  type="text"
                  value={pixKey}
                  onChange={(e) => setPixKey(e.target.value)}
                  placeholder="CPF, Email, Telefone ou Aleatória"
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
                  Criar Cobrança
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
