export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 11) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
  } else if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)}-${cleaned.slice(6)}`;
  }
  return phone;
}

export function cleanPhoneForWhatsApp(phone: string): string {
  let cleaned = phone.replace(/\D/g, '');
  if (!cleaned.startsWith('55') && (cleaned.length === 10 || cleaned.length === 11)) {
    cleaned = '55' + cleaned;
  }
  return cleaned;
}

export function openWhatsAppChat(phone: string, message: string): void {
  const cleaned = cleanPhoneForWhatsApp(phone);
  const encodedText = encodeURIComponent(message);
  const url = `https://wa.me/${cleaned}?text=${encodedText}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function generatePaymentReminderMessage(
  studentName: string,
  description: string,
  amount: number,
  dueDate: string,
  pixKey?: string
): string {
  const formattedDate = new Date(dueDate).toLocaleDateString('pt-BR');
  const formattedAmount = amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 });

  return `Olá, *${studentName}*! Tudo bem?\n\nPassando para enviar o lembrete da sua consultoria de treinamento:\n📌 *${description}*\n💰 *Valor:* R$ ${formattedAmount}\n📅 *Vencimento:* ${formattedDate}\n${pixKey ? `🔑 *Chave PIX:* ${pixKey}\n` : ''}\nAssim que realizar o pagamento, por gentileza envie o comprovante por aqui. Muito obrigado e foco nos treinos! 💪🔥`;
}

export function replaceTemplateMacros(
  template: string,
  variables: {
    nome?: string;
    plano?: string;
    valor?: string;
    vencimento?: string;
    meta?: string;
    horario?: string;
    data?: string;
  }
): string {
  let text = template;
  if (variables.nome) text = text.replace(/\{nome\}/gi, variables.nome);
  if (variables.plano) text = text.replace(/\{plano\}/gi, variables.plano);
  if (variables.valor) text = text.replace(/\{valor\}/gi, variables.valor);
  if (variables.vencimento) text = text.replace(/\{vencimento\}/gi, variables.vencimento);
  if (variables.meta) text = text.replace(/\{meta\}/gi, variables.meta);
  if (variables.horario) text = text.replace(/\{horario\}/gi, variables.horario);
  if (variables.data) text = text.replace(/\{data\}/gi, variables.data);
  return text;
}
