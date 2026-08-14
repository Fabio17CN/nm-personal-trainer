import React, { useState } from 'react';
import { MessageSquare, Send, Copy, Check, Sparkles, User, Phone } from 'lucide-react';
import { Student } from '../types';
import { formatPhoneNumber, openWhatsAppChat } from '../utils/whatsapp';

interface MessagesViewProps {
  students?: Student[];
}

export const MessagesView: React.FC<MessagesViewProps> = ({ students = [] }) => {
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [customMessage, setCustomMessage] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedStudent = (students || []).find(s => s.id === selectedStudentId);

  const templates = [
    {
      id: 'tpl-1',
      title: 'Boas-vindas ao Aluno',
      category: 'Início',
      getText: (name: string) =>
        `Olá, *${name}*! Seja muito bem-vindo à nossa consultoria de treinamento NM Personal Trainer. Seu perfil e anamnese já estão prontos. Vamos juntos em busca do seu objetivo!`
    },
    {
      id: 'tpl-2',
      title: 'Aviso de Nova Ficha de Treino',
      category: 'Treino',
      getText: (name: string) =>
        `Fala, *${name}*! Sua nova periodização de treinos foi atualizada e calibrada com foco em hipertrofia e simetria postural. Qualquer dúvida sobre a execução, me chama!`
    },
    {
      id: 'tpl-3',
      title: 'Parabéns pela Evolução Física',
      category: 'Motivação',
      getText: (name: string) =>
        `Sensacional os resultados da sua última reavaliação física, *${name}*! Sua evolução em massa magra e redução do % de gordura mostram que a consistência funciona. Parabéns pelo foco!`
    },
    {
      id: 'tpl-4',
      title: 'Lembrete de Cobrança / Mensalidade',
      category: 'Financeiro',
      getText: (name: string) =>
        `Olá, *${name}*! Passando para lembrar sobre a renovação da sua consultoria deste mês. Chave PIX: personal@nmcoach.com.br. Assim que transferir, me manda o comprovante por aqui. Grande abraço!`
    },
    {
      id: 'tpl-5',
      title: 'Agendamento de Reavaliação',
      category: 'Agenda',
      getText: (name: string) =>
        `Olá, *${name}*! Já completamos o ciclo de 30 dias do seu protocolo atual. Vamos agendar a sua reavaliação física postural para comparar as fotos e perímetros? Qual o melhor horário para você?`
    }
  ];

  const handleSendTemplate = (tplText: string) => {
    if (!selectedStudent) return;
    openWhatsAppChat(selectedStudent.phone, tplText);
  };

  const handleSendCustom = () => {
    if (!selectedStudent || !customMessage.trim()) return;
    openWhatsAppChat(selectedStudent.phone, customMessage.trim());
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Comunicação Direta</span>
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-100 font-display">
            Mensagens & <span className="text-gold-gradient">WhatsApp</span>
          </h2>
          <p className="text-xs text-zinc-400">
            Modelos pré-formatados e envio direto para o WhatsApp do aluno
          </p>
        </div>
      </div>

      {/* Select Target Student Card */}
      <div className="glass-card rounded-3xl p-5 border border-amber-500/30 bg-zinc-900/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
            <User className="w-6 h-6" />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-amber-400 uppercase">Aluno Selecionado</label>
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="bg-transparent text-sm font-bold text-zinc-100 outline-none cursor-pointer mt-0.5"
            >
              {students.map(s => (
                <option key={s.id} value={s.id} className="bg-zinc-900 text-zinc-100">
                  {s.name} ({formatPhoneNumber(s.phone)})
                </option>
              ))}
            </select>
          </div>
        </div>

        {selectedStudent && (
          <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/30">
            <Phone className="w-3.5 h-3.5" />
            <span>WhatsApp Ativo: {formatPhoneNumber(selectedStudent.phone)}</span>
          </div>
        )}
      </div>

      {/* Templates Grid */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
          Modelos Pré-Formatados Inteligentes
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {templates.map((tpl) => {
            const studentName = selectedStudent?.name || 'Aluno';
            const filledText = tpl.getText(studentName);
            const isCopied = copiedId === tpl.id;

            return (
              <div
                key={tpl.id}
                className="glass-card glass-card-hover rounded-3xl p-5 border border-zinc-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-zinc-200 font-display">{tpl.title}</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-zinc-800 text-amber-400">
                      {tpl.category}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 bg-zinc-950 p-3 rounded-2xl border border-zinc-800/80 leading-relaxed whitespace-pre-line font-sans">
                    {filledText}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2 pt-4 mt-4 border-t border-zinc-800">
                  <button
                    onClick={() => handleCopy(filledText, tpl.id)}
                    className="px-3 py-1.5 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-semibold hover:bg-zinc-700 transition flex items-center gap-1 cursor-pointer"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{isCopied ? 'Copiado!' : 'Copiar'}</span>
                  </button>

                  <button
                    onClick={() => handleSendTemplate(filledText)}
                    className="px-4 py-1.5 rounded-xl bg-emerald-500 text-zinc-950 text-xs font-bold hover:bg-emerald-400 transition flex items-center gap-1.5 shadow-md shadow-emerald-500/20 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Disparar no WhatsApp</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Custom Message Card */}
      <div className="glass-card rounded-3xl p-5 border border-amber-500/20 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Escrever Mensagem Personalizada Avulsa</span>
        </h3>

        <textarea
          rows={3}
          value={customMessage}
          onChange={(e) => setCustomMessage(e.target.value)}
          placeholder={`Digite aqui o texto para enviar para ${selectedStudent?.name || 'o aluno'}...`}
          className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-2xl p-3 text-xs text-zinc-100 outline-none resize-none"
        />

        <div className="flex justify-end">
          <button
            onClick={handleSendCustom}
            disabled={!customMessage.trim()}
            className="px-5 py-2 rounded-xl bg-emerald-500 text-zinc-950 font-bold text-xs hover:bg-emerald-400 disabled:opacity-40 transition flex items-center gap-1.5 shadow-md shadow-emerald-500/20 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Enviar Mensagem Avulsa</span>
          </button>
        </div>
      </div>
    </div>
  );
};
