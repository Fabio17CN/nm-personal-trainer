import React, { useState } from 'react';
import { 
  X, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  HelpCircle, 
  Sparkles, 
  Camera, 
  Activity, 
  FileText, 
  Printer, 
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Scale
} from 'lucide-react';
import { 
  Student, 
  PhysicalAssessment, 
  AnamnesisQuestionItem, 
  Perimeters, 
  Skinfolds, 
  PosturalViewType, 
  PosturalPhotoAssessment, 
  CombinedPosturalVerdict 
} from '../types';
import { STANDARD_ANAMNESIS_QUESTIONS } from '../data/initialData';
import { computeAllIndicators, generateCombinedPosturalVerdict } from '../utils/calculations';
import { PosturalAnalyzer } from './PosturalAnalyzer';

interface AssessmentWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student;
  onSaveAssessment: (assessment: PhysicalAssessment) => void;
}

type Step = 'anamnesis' | 'measurements' | 'indicators' | 'postural_choice' | 'postural_analysis' | 'summary';

export const AssessmentWizardModal: React.FC<AssessmentWizardModalProps> = ({
  isOpen,
  onClose,
  student,
  onSaveAssessment
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<Step>('anamnesis');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);

  // 1. Anamnese State
  const [anamnesisQuestions, setAnamnesisQuestions] = useState<AnamnesisQuestionItem[]>(
    STANDARD_ANAMNESIS_QUESTIONS.map(q => ({ ...q }))
  );
  const [freeObservations, setFreeObservations] = useState('');

  // 2. Medidas & Dobras State
  const [weightKg, setWeightKg] = useState('80');
  const [heightCm, setHeightCm] = useState('178');
  const [perimeters, setPerimeters] = useState<Perimeters>({
    chest: 102,
    waist: 85,
    abdomen: 88,
    hip: 102,
    rightArmRelaxed: 37,
    leftArmRelaxed: 36.5,
    rightArmContracted: 40,
    leftArmContracted: 39.5,
    rightForearm: 30,
    leftForearm: 29.5,
    rightThigh: 60,
    leftThigh: 59.5,
    rightCalf: 38.5,
    leftCalf: 38,
    neck: 39
  });

  const [skinfolds, setSkinfolds] = useState<Skinfolds>({
    chest: 12,
    triceps: 10,
    subscapular: 15,
    midaxillary: 13,
    suprailiac: 16,
    abdominal: 18,
    thigh: 14
  });

  // 3. Postural Photos
  const [posturalPhotos, setPosturalPhotos] = useState<Record<PosturalViewType, PosturalPhotoAssessment | null>>({
    frontal: null,
    lateral_right: null,
    lateral_left: null,
    costas: null
  });

  const [combinedVerdict, setCombinedVerdict] = useState<CombinedPosturalVerdict | undefined>(undefined);
  const [generalRemarks, setGeneralRemarks] = useState('');

  // Auto-calculated indicators
  const indicators = computeAllIndicators(
    student.gender,
    student.age,
    Number(weightKg) || 75,
    Number(heightCm) || 175,
    perimeters,
    skinfolds
  );

  const handleAnswerQuestion = (answer: boolean, details?: string) => {
    const updated = [...anamnesisQuestions];
    updated[currentQuestionIdx] = {
      ...updated[currentQuestionIdx],
      answer,
      details: details || updated[currentQuestionIdx].details
    };
    setAnamnesisQuestions(updated);
    if (currentQuestionIdx < anamnesisQuestions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    }
  };

  const handleFinishAndSave = () => {
    const newAssessment: PhysicalAssessment = {
      id: `eval-${Date.now()}`,
      studentId: student.id,
      studentName: student.name,
      date: new Date().toISOString().split('T')[0],
      weightKg: Number(weightKg) || 75,
      heightCm: Number(heightCm) || 175,
      age: student.age,
      gender: student.gender,
      anamnesis: {
        id: `anam-${Date.now()}`,
        studentId: student.id,
        date: new Date().toISOString().split('T')[0],
        questions: anamnesisQuestions,
        freeObservations
      },
      measurements: {
        weightKg: Number(weightKg) || 75,
        heightCm: Number(heightCm) || 175,
        age: student.age,
        gender: student.gender,
        perimeters,
        skinfolds,
        indicators
      },
      posturalPhotos,
      combinedPosturalVerdict: combinedVerdict || generateCombinedPosturalVerdict(posturalPhotos),
      generalObservations: generalRemarks || 'Avaliação física concluída e arquivada com sucesso.'
    };

    onSaveAssessment(newAssessment);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="w-full max-w-4xl bg-[#111116] border border-amber-500/30 rounded-3xl p-5 md:p-7 shadow-2xl my-auto max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800 shrink-0">
          <div>
            <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              <span>Protocolo de Avaliação Física NM</span>
            </span>
            <h3 className="text-xl font-bold text-zinc-100 font-display">
              {student.name} ({student.age} anos • {student.gender === 'M' ? 'Masc' : 'Fem'})
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block text-xs text-zinc-400">
              Etapa: <strong className="text-amber-300 capitalize">{step.replace('_', ' ')}</strong>
            </span>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-zinc-800 text-zinc-400 hover:text-zinc-100 flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dynamic Wizard Steps */}
        <div className="py-4 overflow-y-auto flex-1 pr-1">
          {/* STEP 1: ANAMNESE (Pergunta a Pergunta - 17 itens) */}
          {step === 'anamnesis' && (
            <div className="space-y-6 max-w-2xl mx-auto py-2">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>Pergunta {currentQuestionIdx + 1} de {anamnesisQuestions.length}</span>
                <span className="font-bold text-amber-400">
                  {Math.round(((currentQuestionIdx + 1) / anamnesisQuestions.length) * 100)}% Concluído
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                <div 
                  className="h-full bg-gold-gradient transition-all duration-300"
                  style={{ width: `${((currentQuestionIdx + 1) / anamnesisQuestions.length) * 100}%` }}
                />
              </div>

              {/* Single Question Box */}
              <div className="glass-card rounded-3xl p-6 md:p-8 border border-amber-500/30 text-center">
                <span className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center justify-center font-bold text-sm mx-auto mb-4 font-mono">
                  #{anamnesisQuestions[currentQuestionIdx].id}
                </span>

                <h4 className="text-lg md:text-xl font-bold text-zinc-100 mb-6 leading-relaxed">
                  {anamnesisQuestions[currentQuestionIdx].question}
                </h4>

                <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
                  <button
                    type="button"
                    onClick={() => handleAnswerQuestion(true)}
                    className={`py-3.5 rounded-2xl font-bold text-sm transition cursor-pointer border ${
                      anamnesisQuestions[currentQuestionIdx].answer === true
                        ? 'bg-amber-500 text-zinc-950 border-amber-400 shadow-lg shadow-amber-500/20'
                        : 'bg-zinc-900 text-zinc-200 border-zinc-700 hover:border-amber-400'
                    }`}
                  >
                    SIM
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAnswerQuestion(false)}
                    className={`py-3.5 rounded-2xl font-bold text-sm transition cursor-pointer border ${
                      anamnesisQuestions[currentQuestionIdx].answer === false
                        ? 'bg-zinc-800 text-zinc-100 border-zinc-600 shadow-md'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-700 hover:border-zinc-500'
                    }`}
                  >
                    NÃO
                  </button>
                </div>

                {anamnesisQuestions[currentQuestionIdx].answer === true && (
                  <div className="mt-4 max-w-md mx-auto">
                    <input
                      type="text"
                      placeholder="Detalhes ou justificativa (opcional)..."
                      value={anamnesisQuestions[currentQuestionIdx].details || ''}
                      onChange={(e) => {
                        const updated = [...anamnesisQuestions];
                        updated[currentQuestionIdx].details = e.target.value;
                        setAnamnesisQuestions(updated);
                      }}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 outline-none focus:border-amber-400"
                    />
                  </div>
                )}
              </div>

              {/* Free Observations Field */}
              <div className="glass-card rounded-2xl p-4 border border-zinc-800">
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Observações Livres da Anamnese (vai para o PDF)
                </label>
                <textarea
                  rows={2}
                  value={freeObservations}
                  onChange={(e) => setFreeObservations(e.target.value)}
                  placeholder="Ex: Aluno em fase de recuperação de lesão leve no joelho direito, liberado pelo ortopedista..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none resize-none focus:border-amber-400"
                />
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  disabled={currentQuestionIdx === 0}
                  onClick={() => setCurrentQuestionIdx(currentQuestionIdx - 1)}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold disabled:opacity-30 cursor-pointer flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Anterior</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStep('measurements')}
                  className="px-6 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition cursor-pointer flex items-center gap-1.5"
                >
                  <span>Avançar para Medidas & Dobras</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: MEDIDAS CORPORAIS & DOBRAS CUTÂNEAS */}
          {step === 'measurements' && (
            <div className="space-y-5">
              {/* Peso e Altura */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-zinc-900/90 border border-amber-500/40">
                  <label className="block text-[11px] font-bold text-amber-300 mb-1">Peso Corporal (kg) *</label>
                  <input
                    type="number"
                    step="0.1"
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2 text-lg font-bold text-zinc-100 outline-none text-center"
                  />
                </div>

                <div className="p-3.5 rounded-2xl bg-zinc-900/90 border border-amber-500/40">
                  <label className="block text-[11px] font-bold text-amber-300 mb-1">Estatura (cm) *</label>
                  <input
                    type="number"
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2 text-lg font-bold text-zinc-100 outline-none text-center"
                  />
                </div>

                <div className="p-3.5 rounded-2xl bg-zinc-900/90 border border-zinc-800">
                  <label className="block text-[11px] font-bold text-zinc-400 mb-1">IMC Calculado</label>
                  <div className="text-lg font-bold text-zinc-100 text-center py-1">
                    {indicators.bmi} <span className="text-[10px] text-zinc-400 font-normal">kg/m²</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-zinc-900/90 border border-zinc-800">
                  <label className="block text-[11px] font-bold text-zinc-400 mb-1">% Gordura Estimado</label>
                  <div className="text-lg font-bold text-amber-300 text-center py-1">
                    {indicators.bodyFatPercent}%
                  </div>
                </div>
              </div>

              {/* Perímetros (Circunferências em cm) */}
              <div className="glass-card rounded-3xl p-5 border border-zinc-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-1.5">
                  <Scale className="w-4 h-4" />
                  <span>Perímetros Corporais (cm)</span>
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 text-xs">
                  {Object.entries(perimeters).map(([key, val]) => (
                    <div key={key} className="bg-zinc-900/80 p-2 rounded-xl border border-zinc-800">
                      <label className="block text-[10px] text-zinc-400 capitalize truncate mb-1">
                        {key.replace(/([A-Z])/g, ' $1')}
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        value={val}
                        onChange={(e) => setPerimeters({ ...perimeters, [key]: Number(e.target.value) || 0 })}
                        className="w-full bg-zinc-950 border border-zinc-700/60 rounded-lg p-1.5 text-xs text-zinc-100 text-center outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Dobras Cutâneas (mm - Pollock 7) */}
              <div className="glass-card rounded-3xl p-5 border border-zinc-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-1.5">
                  <Activity className="w-4 h-4" />
                  <span>Dobras Cutâneas (mm - Pollock 7 Dobras)</span>
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 text-xs">
                  {Object.entries(skinfolds).map(([key, val]) => (
                    <div key={key} className="bg-zinc-900/80 p-2 rounded-xl border border-zinc-800">
                      <label className="block text-[10px] text-zinc-400 capitalize truncate mb-1">
                        {key}
                      </label>
                      <input
                        type="number"
                        step="0.5"
                        value={val}
                        onChange={(e) => setSkinfolds({ ...skinfolds, [key]: Number(e.target.value) || 0 })}
                        className="w-full bg-zinc-950 border border-zinc-700/60 rounded-lg p-1.5 text-xs text-amber-300 text-center outline-none font-semibold"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep('anamnesis')}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Voltar</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStep('indicators')}
                  className="px-6 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition cursor-pointer flex items-center gap-1.5"
                >
                  <span>Ver Indicadores Calculados</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: INDICADORES PROFISSIONAIS RESULTADO (TMB, RCEst, Conicidade, Peso Ideal) */}
          {step === 'indicators' && (
            <div className="space-y-5">
              <div className="text-center max-w-lg mx-auto mb-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Resultado dos Cálculos</span>
                <h4 className="text-xl font-extrabold text-zinc-100 font-display">Indicadores Biomecânicos & Metabólicos</h4>
              </div>

              {/* Metric Highlights Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="glass-card p-4 rounded-2xl border border-amber-500/30">
                  <span className="text-xs text-zinc-400 font-medium">IMC</span>
                  <p className="text-2xl font-black text-zinc-100 mt-1 font-display">{indicators.bmi}</p>
                  <span className="text-[10px] text-amber-300 font-semibold">{indicators.bmiClassification}</span>
                </div>

                <div className="glass-card p-4 rounded-2xl border border-amber-500/30">
                  <span className="text-xs text-zinc-400 font-medium">% de Gordura</span>
                  <p className="text-2xl font-black text-amber-400 mt-1 font-display">{indicators.bodyFatPercent}%</p>
                  <span className="text-[10px] text-amber-300 font-semibold">{indicators.bodyFatClassification}</span>
                </div>

                <div className="glass-card p-4 rounded-2xl border border-emerald-500/30">
                  <span className="text-xs text-zinc-400 font-medium">Massa Magra</span>
                  <p className="text-2xl font-black text-emerald-400 mt-1 font-display">{indicators.leanMassKg} kg</p>
                  <span className="text-[10px] text-emerald-300 font-semibold">Massa Ativa</span>
                </div>

                <div className="glass-card p-4 rounded-2xl border border-rose-500/30">
                  <span className="text-xs text-zinc-400 font-medium">Massa Gorda</span>
                  <p className="text-2xl font-black text-rose-400 mt-1 font-display">{indicators.fatMassKg} kg</p>
                  <span className="text-[10px] text-rose-300 font-semibold">Gordura Corporal</span>
                </div>
              </div>

              {/* Indicadores Profissionais Novos (TMB Mifflin-St Jeor, RCEst, Conicidade, Peso Ideal) */}
              <div className="glass-card rounded-3xl p-5 border border-amber-500/30">
                <h5 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
                  Indicadores Profissionais Avançados
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-2xl bg-zinc-900/90 border border-zinc-800">
                    <span className="text-zinc-400 text-[11px] block font-medium">TMB (Mifflin-St Jeor)</span>
                    <span className="text-lg font-extrabold text-amber-300 font-display">{indicators.bmr} kcal</span>
                    <p className="text-[10px] text-zinc-500 mt-0.5">Gasto em repouso absoluto</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-zinc-900/90 border border-zinc-800">
                    <span className="text-zinc-400 text-[11px] block font-medium">RCEst (Cintura/Altura)</span>
                    <span className="text-lg font-extrabold text-zinc-100 font-display">{indicators.waistToHeightRatio}</span>
                    <p className="text-[10px] text-emerald-400 mt-0.5">{indicators.waistToHeightRisk}</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-zinc-900/90 border border-zinc-800">
                    <span className="text-zinc-400 text-[11px] block font-medium">Índice de Conicidade</span>
                    <span className="text-lg font-extrabold text-zinc-100 font-display">{indicators.conicityIndex}</span>
                    <p className="text-[10px] text-zinc-500 mt-0.5">Distribuição troncular</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-zinc-900/90 border border-zinc-800">
                    <span className="text-zinc-400 text-[11px] block font-medium">Peso Ideal de Referência</span>
                    <span className="text-lg font-extrabold text-sky-400 font-display">{indicators.idealWeightKg} kg</span>
                    <p className="text-[10px] text-zinc-500 mt-0.5">Base IMC Eutrófico 22.0</p>
                  </div>
                </div>
              </div>

              {/* Navigation to Postural Choice */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep('measurements')}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Voltar</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStep('postural_choice')}
                  className="px-6 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition cursor-pointer flex items-center gap-1.5"
                >
                  <span>Continuar para Avaliação Postural</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: POSTURAL CHOICE (Requisito: Opcional com 2 botões) */}
          {step === 'postural_choice' && (
            <div className="space-y-6 max-w-xl mx-auto py-6 text-center">
              <div className="w-16 h-16 rounded-3xl bg-gold-gradient mx-auto flex items-center justify-center shadow-xl shadow-amber-500/20 text-zinc-950">
                <Camera className="w-8 h-8 text-zinc-950" />
              </div>

              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Etapa 4</span>
                <h4 className="text-2xl font-extrabold text-zinc-100 font-display mt-1">
                  Deseja realizar a Avaliação Postural 4 Vistas?
                </h4>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  Permite analisar Frontal, Lateral Direita, Lateral Esquerda e Costas com linhas manuais ou detecção automática por IA, gerando o parecer postural integrado.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setStep('postural_analysis')}
                  className="p-5 rounded-2xl bg-gold-gradient text-zinc-950 font-bold text-sm shadow-xl shadow-amber-500/20 hover:scale-105 active:scale-95 transition cursor-pointer flex flex-col items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-5 h-5 text-zinc-950" />
                  <span>Sim, Fazer Avaliação Postural</span>
                  <span className="text-[10px] font-normal opacity-80">4 vistas com IA & Canvas</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStep('summary')}
                  className="p-5 rounded-2xl bg-zinc-900 border border-zinc-700 text-zinc-200 font-bold text-sm hover:border-amber-400/50 transition cursor-pointer flex flex-col items-center justify-center gap-1.5"
                >
                  <FileText className="w-5 h-5 text-zinc-400" />
                  <span>Pular e Concluir Avaliação</span>
                  <span className="text-[10px] text-zinc-500 font-normal">Gera relatório sem fotos</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: POSTURAL ANALYSIS (Interactive 4-view component) */}
          {step === 'postural_analysis' && (
            <div className="space-y-4">
              <PosturalAnalyzer
                photos={posturalPhotos}
                onChangePhotos={setPosturalPhotos}
                combinedVerdict={combinedVerdict}
                onUpdateVerdict={setCombinedVerdict}
              />

              <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setStep('postural_choice')}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Voltar</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStep('summary')}
                  className="px-6 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition cursor-pointer flex items-center gap-1.5"
                >
                  <span>Concluir e Ver Resumo Final</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 6: SUMMARY & FINISH */}
          {step === 'summary' && (
            <div className="space-y-5 max-w-2xl mx-auto">
              <div className="glass-card rounded-3xl p-6 border border-emerald-500/40 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-2" />
                <h4 className="text-xl font-extrabold text-zinc-100 font-display">
                  Avaliação Física Pronta para Registro!
                </h4>
                <p className="text-xs text-zinc-400 mt-1">
                  Todos os dados antropométricos, anamnese e análise postural foram calculados.
                </p>
              </div>

              {/* Parecer Combinado Preview */}
              {combinedVerdict && (
                <div className="glass-card rounded-3xl p-5 border border-amber-500/30 text-xs space-y-2">
                  <h5 className="font-bold text-amber-300 uppercase text-[11px]">
                    Parecer Integrado das 4 Vistas (Apoio Visual)
                  </h5>
                  <p className="text-zinc-300">{combinedVerdict.summaryText}</p>
                  {combinedVerdict.pointsOfAttention.map((pt, idx) => (
                    <p key={idx} className="text-zinc-400 flex items-start gap-1">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{pt}</span>
                    </p>
                  ))}
                </div>
              )}

              {/* Observações Gerais */}
              <div className="glass-card rounded-2xl p-4 border border-zinc-800">
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Considerações Finais do Treinador (vai no PDF)
                </label>
                <textarea
                  rows={2}
                  value={generalRemarks}
                  onChange={(e) => setGeneralRemarks(e.target.value)}
                  placeholder="Ex: Aluno apto para treinos com foco em hipertrofia e fortalecimento postural..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 outline-none resize-none focus:border-amber-400"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setStep('indicators')}
                  className="px-4 py-2.5 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold cursor-pointer"
                >
                  Revisar Dados
                </button>

                <button
                  type="button"
                  onClick={handleFinishAndSave}
                  className="px-6 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-extrabold text-xs shadow-lg shadow-amber-500/25 hover:scale-105 active:scale-95 transition cursor-pointer flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-zinc-950" />
                  <span>Salvar Avaliação no Sistema</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
