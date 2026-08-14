import React from 'react';
import { 
  X, 
  Printer, 
  Share2, 
  Activity, 
  Calendar, 
  User, 
  Scale, 
  TrendingUp, 
  Camera, 
  ShieldCheck,
  Download
} from 'lucide-react';
import { PhysicalAssessment, Student } from '../types';

interface AssessmentReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  assessment: PhysicalAssessment;
  student?: Student;
  onShareWhatsApp: () => void;
}

export const AssessmentReportModal: React.FC<AssessmentReportModalProps> = ({
  isOpen,
  onClose,
  assessment,
  student,
  onShareWhatsApp
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const { measurements, posturalPhotos, combinedPosturalVerdict, anamnesis } = assessment;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="w-full max-w-4xl bg-[#111116] border border-amber-500/30 rounded-3xl p-6 shadow-2xl my-auto max-h-[92vh] overflow-y-auto flex flex-col print:bg-white print:text-black print:p-0 print:border-0 print:shadow-none">
        {/* Header - Screen controls vs Print Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800 shrink-0 print:hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center font-bold text-zinc-950 font-display">
              NM
            </div>
            <div>
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">
                Laudo de Avaliação Física & Postural
              </span>
              <h3 className="text-xl font-bold text-zinc-100 font-display">
                {assessment.studentName}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-200 hover:text-amber-400 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir / PDF</span>
            </button>
            <button
              onClick={onShareWhatsApp}
              className="px-4 py-2 rounded-xl bg-emerald-500 text-zinc-950 text-xs font-bold hover:bg-emerald-400 transition flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>WhatsApp</span>
            </button>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-zinc-800 text-zinc-400 hover:text-zinc-100 flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Official Header (Shown on print and top of report) */}
        <div className="py-4 space-y-6">
          <div className="p-4 rounded-2xl bg-zinc-900/80 border border-amber-500/30 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-extrabold text-zinc-100 font-display">
                NM Personal Trainer — Relatório Antropométrico & Postural
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                CREF 098765-G/SP • contato@nmcoach.com.br
              </p>
            </div>
            <div className="text-right text-xs">
              <span className="text-zinc-400">Data da Avaliação:</span>
              <p className="font-bold text-amber-300 text-sm">
                {new Date(assessment.date).toLocaleDateString('pt-BR')}
              </p>
            </div>
          </div>

          {/* Student Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3 bg-zinc-900/90 rounded-2xl border border-zinc-800">
              <span className="text-[11px] text-zinc-400">Peso Total</span>
              <p className="text-xl font-black text-zinc-100 font-display">{measurements.weightKg} kg</p>
            </div>
            <div className="p-3 bg-zinc-900/90 rounded-2xl border border-zinc-800">
              <span className="text-[11px] text-zinc-400">% de Gordura</span>
              <p className="text-xl font-black text-amber-400 font-display">{measurements.indicators.bodyFatPercent}%</p>
              <span className="text-[10px] text-amber-300">{measurements.indicators.bodyFatClassification}</span>
            </div>
            <div className="p-3 bg-zinc-900/90 rounded-2xl border border-zinc-800">
              <span className="text-[11px] text-zinc-400">Massa Magra</span>
              <p className="text-xl font-black text-emerald-400 font-display">{measurements.indicators.leanMassKg} kg</p>
            </div>
            <div className="p-3 bg-zinc-900/90 rounded-2xl border border-zinc-800">
              <span className="text-[11px] text-zinc-400">TMB Estimada</span>
              <p className="text-xl font-black text-amber-300 font-display">{measurements.indicators.bmr} kcal</p>
            </div>
          </div>

          {/* Indicadores Profissionais (TMB, RCEst, Conicidade, Peso Ideal) */}
          <div className="glass-card rounded-3xl p-5 border border-amber-500/20">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
              Indicadores de Risco & Composição
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-2.5 bg-zinc-900 rounded-xl">
                <span className="text-zinc-400 text-[10px]">IMC</span>
                <p className="font-bold text-zinc-100">{measurements.indicators.bmi} ({measurements.indicators.bmiClassification})</p>
              </div>
              <div className="p-2.5 bg-zinc-900 rounded-xl">
                <span className="text-zinc-400 text-[10px]">RCEst (Cintura/Estatura)</span>
                <p className="font-bold text-emerald-400">{measurements.indicators.waistToHeightRatio} ({measurements.indicators.waistToHeightRisk})</p>
              </div>
              <div className="p-2.5 bg-zinc-900 rounded-xl">
                <span className="text-zinc-400 text-[10px]">Índice de Conicidade</span>
                <p className="font-bold text-zinc-100">{measurements.indicators.conicityIndex}</p>
              </div>
              <div className="p-2.5 bg-zinc-900 rounded-xl">
                <span className="text-zinc-400 text-[10px]">Peso Ideal Eutrófico</span>
                <p className="font-bold text-sky-400">{measurements.indicators.idealWeightKg} kg</p>
              </div>
            </div>
          </div>

          {/* Postural Photos 4 Views & Cross Validation Verdict */}
          {combinedPosturalVerdict && (
            <div className="glass-card rounded-3xl p-5 border border-amber-500/30 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Camera className="w-4 h-4" />
                  <span>Avaliação Postural 4 Vistas & Parecer Integrado</span>
                </h4>
                <span className="text-[10px] text-zinc-400">Biofeedback Visual</span>
              </div>

              {/* 4 Photos Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {(['frontal', 'lateral_right', 'lateral_left', 'costas'] as const).map((view) => {
                  const photo = posturalPhotos[view];
                  const labels: Record<string, string> = {
                    frontal: '1. Vista Frontal',
                    lateral_right: '2. Lateral Direita',
                    lateral_left: '3. Lateral Esquerda',
                    costas: '4. Vista Costas'
                  };

                  return (
                    <div key={view} className="p-2 bg-zinc-900/90 rounded-2xl border border-zinc-800 text-center">
                      <span className="text-[10px] font-bold text-zinc-300 block mb-1.5">{labels[view]}</span>
                      <div className="w-full aspect-[3/4] bg-zinc-950 rounded-xl overflow-hidden flex items-center justify-center border border-zinc-800">
                        {photo?.imageUrl ? (
                          <img src={photo.imageUrl} alt={view} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-[10px] text-zinc-600">Sem foto</span>
                        )}
                      </div>
                      {photo?.professionalObservation && (
                        <p className="text-[10px] text-amber-300/90 mt-1 line-clamp-2 italic">
                          "{photo.professionalObservation}"
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Integrated Cross-Validation Verdict Box */}
              <div className="p-4 rounded-2xl bg-zinc-900 border border-amber-500/30 space-y-2 text-xs">
                <span className="font-bold text-amber-300 text-[11px] block uppercase">
                  Parecer Geral das 4 Vistas Cruzadas (Apoio à Prescrição)
                </span>
                <p className="text-zinc-200 leading-relaxed">{combinedPosturalVerdict.summaryText}</p>
                <div className="space-y-1 pt-1">
                  {combinedPosturalVerdict.pointsOfAttention.map((pt, idx) => (
                    <p key={idx} className="text-zinc-400 flex items-start gap-1">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{pt}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Anamnesis Notes & General Observations */}
          {anamnesis?.freeObservations && (
            <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-xs">
              <span className="font-bold text-amber-400 block mb-1">Observações da Anamnese:</span>
              <p className="text-zinc-300">{anamnesis.freeObservations}</p>
            </div>
          )}

          {assessment.generalObservations && (
            <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-xs">
              <span className="font-bold text-amber-400 block mb-1">Considerações Finais do Treinador:</span>
              <p className="text-zinc-300">{assessment.generalObservations}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
