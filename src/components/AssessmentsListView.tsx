import React, { useState } from 'react';
import { 
  Activity, 
  Search, 
  Plus, 
  Trash2, 
  Eye, 
  Share2, 
  Calendar, 
  User, 
  TrendingUp, 
  Camera, 
  FileText 
} from 'lucide-react';
import { PhysicalAssessment, Student } from '../types';

interface AssessmentsListViewProps {
  assessments?: PhysicalAssessment[];
  students?: Student[];
  onOpenNewAssessment?: (studentId?: string) => void;
  onOpenWizard?: (student?: Student) => void;
  onViewAssessment?: (assessment: PhysicalAssessment) => void;
  onViewReport?: (assessment: PhysicalAssessment) => void;
  onDeleteAssessment: (assessmentId: string) => void;
  onShareWhatsApp: (student: Student, assessment?: PhysicalAssessment, workout?: any) => void;
}

export const AssessmentsListView: React.FC<AssessmentsListViewProps> = ({
  assessments = [],
  students = [],
  onOpenNewAssessment,
  onOpenWizard,
  onViewAssessment,
  onViewReport,
  onDeleteAssessment,
  onShareWhatsApp
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleOpenNew = () => {
    if (onOpenWizard) {
      onOpenWizard();
    } else if (onOpenNewAssessment) {
      onOpenNewAssessment();
    }
  };

  const handleView = (assessment: PhysicalAssessment) => {
    if (onViewReport) {
      onViewReport(assessment);
    } else if (onViewAssessment) {
      onViewAssessment(assessment);
    }
  };

  const filtered = (assessments || []).filter(a =>
    a.studentName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" />
            <span>Banco Global de Avaliações</span>
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-100 font-display">
            Avaliações <span className="text-gold-gradient">Físicas</span>
          </h2>
          <p className="text-xs text-zinc-400">
            {assessments.length} avaliações e laudos posturais de todos os alunos
          </p>
        </div>

        <button
          onClick={handleOpenNew}
          className="px-5 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition cursor-pointer flex items-center gap-2"
        >
          <Plus className="w-4 h-4 text-zinc-950" />
          <span>Nova Avaliação Física</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-amber-400/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar avaliação por nome do aluno..."
          className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-zinc-100 placeholder-zinc-500 outline-none"
        />
      </div>

      {/* Grid of Assessments */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center py-12 text-xs text-zinc-500 bg-zinc-900/40 rounded-3xl border border-zinc-800">
            Nenhuma avaliação física encontrada.
          </div>
        ) : (
          filtered.map((evalItem) => {
            const student = students.find(s => s.id === evalItem.studentId);
            const hasPosturalPhotos = evalItem.posturalPhotos && Object.values(evalItem.posturalPhotos).some((p: any) => !!p?.imageUrl);

            return (
              <div
                key={evalItem.id}
                className="glass-card glass-card-hover rounded-3xl p-5 border border-amber-500/20 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      BF {evalItem.measurements.indicators.bodyFatPercent}% ({evalItem.measurements.indicators.bodyFatClassification})
                    </span>
                    <span className="text-[10px] text-zinc-500">
                      {new Date(evalItem.date).toLocaleDateString('pt-BR')}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-zinc-100 font-display">
                    {evalItem.studentName}
                  </h3>

                  <div className="grid grid-cols-3 gap-2 mt-3 text-center">
                    <div className="bg-zinc-900/80 p-2 rounded-xl border border-zinc-800">
                      <span className="text-[10px] text-zinc-400 block">Peso</span>
                      <span className="text-xs font-bold text-zinc-200">{evalItem.measurements.weightKg} kg</span>
                    </div>
                    <div className="bg-zinc-900/80 p-2 rounded-xl border border-zinc-800">
                      <span className="text-[10px] text-zinc-400 block">Massa Magra</span>
                      <span className="text-xs font-bold text-emerald-400">{evalItem.measurements.indicators.leanMassKg} kg</span>
                    </div>
                    <div className="bg-zinc-900/80 p-2 rounded-xl border border-zinc-800">
                      <span className="text-[10px] text-zinc-400 block">TMB</span>
                      <span className="text-xs font-bold text-amber-300">{evalItem.measurements.indicators.bmr} kcal</span>
                    </div>
                  </div>

                  {hasPosturalPhotos && (
                    <div className="flex items-center gap-1.5 mt-3 text-[11px] text-amber-300/90 bg-amber-500/10 p-1.5 rounded-xl border border-amber-500/20">
                      <Camera className="w-3.5 h-3.5 text-amber-400" />
                      <span>Fotos e Análise Postural 4 Vistas Inclusas</span>
                    </div>
                  )}
                </div>

                {/* Footer Buttons */}
                <div className="flex items-center justify-between gap-2 pt-4 mt-4 border-t border-zinc-800/80">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleView(evalItem)}
                      className="px-3 py-1.5 rounded-xl bg-zinc-800 text-zinc-200 text-xs font-semibold hover:bg-zinc-700 transition flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-amber-400" />
                      <span>Ver Relatório</span>
                    </button>
                    {student && (
                      <button
                        onClick={() => onShareWhatsApp(student, evalItem, undefined)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold hover:bg-emerald-500/30 transition flex items-center gap-1 cursor-pointer"
                        title="Enviar via WhatsApp"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Enviar</span>
                      </button>
                    )}
                  </div>

                  <button
                    onClick={() => onDeleteAssessment(evalItem.id)}
                    className="p-1.5 rounded-xl bg-zinc-900 text-zinc-500 hover:text-rose-400 transition"
                    title="Excluir Avaliação"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
