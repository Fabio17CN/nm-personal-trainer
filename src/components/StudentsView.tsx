import React, { useState } from 'react';
import { 
  Search, 
  UserPlus, 
  Phone, 
  MapPin, 
  Building, 
  Target, 
  Activity, 
  Dumbbell, 
  Trash2, 
  Edit3, 
  Share2, 
  FileText, 
  ChevronRight, 
  ArrowUpRight, 
  TrendingUp, 
  TrendingDown, 
  Camera, 
  CheckCircle2, 
  Calendar,
  AlertTriangle,
  Send,
  Download
} from 'lucide-react';
import { 
  Student, 
  PhysicalAssessment, 
  WorkoutPlan, 
  StudentPayment, 
  TrainingPlan 
} from '../types';
import { formatPhoneNumber, openWhatsAppChat } from '../utils/whatsapp';

interface StudentsViewProps {
  students?: Student[];
  assessments?: PhysicalAssessment[];
  workouts?: WorkoutPlan[];
  payments?: StudentPayment[];
  plans?: TrainingPlan[];
  onOpenNewStudent?: () => void;
  onAddNewStudent?: () => void;
  onEditStudent: (student: Student) => void;
  onDeleteStudent: (studentId: string) => void;
  onOpenNewAssessment?: (studentId: string) => void;
  onOpenAssessmentWizard?: (student: Student) => void;
  onOpenNewWorkout?: (studentId: string) => void;
  onOpenWorkoutBuilder?: (student: Student) => void;
  onViewAssessment: (assessment: PhysicalAssessment) => void;
  onViewWorkout: (workout: WorkoutPlan) => void;
  onShareWhatsApp: (student: Student, assessment?: PhysicalAssessment, workout?: WorkoutPlan) => void;
}

export const StudentsView: React.FC<StudentsViewProps> = ({
  students = [],
  assessments = [],
  workouts = [],
  plans = [],
  onOpenNewStudent,
  onAddNewStudent,
  onEditStudent,
  onDeleteStudent,
  onOpenNewAssessment,
  onOpenAssessmentWizard,
  onOpenNewWorkout,
  onOpenWorkoutBuilder,
  onViewAssessment,
  onViewWorkout,
  onShareWhatsApp
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(students[0]?.id || null);
  const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState(false);

  const handleCreateStudent = () => {
    if (onAddNewStudent) onAddNewStudent();
    else if (onOpenNewStudent) onOpenNewStudent();
  };

  const handleCreateAssessment = (student: Student) => {
    if (onOpenAssessmentWizard) onOpenAssessmentWizard(student);
    else if (onOpenNewAssessment) onOpenNewAssessment(student.id);
  };

  const handleCreateWorkout = (student: Student) => {
    if (onOpenWorkoutBuilder) onOpenWorkoutBuilder(student);
    else if (onOpenNewWorkout) onOpenNewWorkout(student.id);
  };

  // Search only by name as requested
  const filteredStudents = (students || []).filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedStudent = (students || []).find(s => s.id === selectedStudentId) || students[0];

  // Student assessments sorted by date desc
  const studentAssessments = (assessments || [])
    .filter(a => a.studentId === selectedStudent?.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Student workouts
  const studentWorkouts = (workouts || [])
    .filter(w => w.studentId === selectedStudent?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const latestAssessment = studentAssessments[0];
  const previousAssessment = studentAssessments[1];

  // Evolution comparisons between latest and previous assessment
  const calculateDiff = (currentVal?: number, prevVal?: number) => {
    if (currentVal === undefined || prevVal === undefined) return null;
    const diff = Number((currentVal - prevVal).toFixed(1));
    return {
      diff,
      isIncrease: diff > 0,
      isDecrease: diff < 0,
      text: diff > 0 ? `+${diff}` : `${diff}`
    };
  };

  const weightDiff = calculateDiff(latestAssessment?.measurements.weightKg, previousAssessment?.measurements.weightKg);
  const bfDiff = calculateDiff(latestAssessment?.measurements.indicators.bodyFatPercent, previousAssessment?.measurements.indicators.bodyFatPercent);
  const leanMassDiff = calculateDiff(latestAssessment?.measurements.indicators.leanMassKg, previousAssessment?.measurements.indicators.leanMassKg);
  const fatMassDiff = calculateDiff(latestAssessment?.measurements.indicators.fatMassKg, previousAssessment?.measurements.indicators.fatMassKg);
  const chestDiff = calculateDiff(latestAssessment?.measurements.perimeters.chest, previousAssessment?.measurements.perimeters.chest);
  const waistDiff = calculateDiff(latestAssessment?.measurements.perimeters.waist, previousAssessment?.measurements.perimeters.waist);
  const armDiff = calculateDiff(latestAssessment?.measurements.perimeters.rightArmContracted, previousAssessment?.measurements.perimeters.rightArmContracted);

  // Smooth Area Evolution Graph generator (Pure SVG)
  const renderEvolutionGraph = () => {
    if (studentAssessments.length === 0) return null;
    const chronologicalAssessments = [...studentAssessments].reverse();
    const dataPoints = chronologicalAssessments.map((a, i) => ({
      date: new Date(a.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
      weight: a.measurements.weightKg,
      bf: a.measurements.indicators.bodyFatPercent
    }));

    const width = 360;
    const height = 140;
    const padding = 25;

    const minWeight = Math.min(...dataPoints.map(d => d.weight)) - 2;
    const maxWeight = Math.max(...dataPoints.map(d => d.weight)) + 2;
    const range = maxWeight - minWeight || 1;

    const points = dataPoints.map((d, idx) => {
      const x = padding + (idx / Math.max(dataPoints.length - 1, 1)) * (width - 2 * padding);
      const y = height - padding - ((d.weight - minWeight) / range) * (height - 2 * padding);
      return { x, y, ...d };
    });

    const pathD = points.length === 1 
      ? `M ${points[0].x - 30} ${points[0].y} L ${points[0].x + 30} ${points[0].y}`
      : points.reduce((acc, p, i) => i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`, '');

    const areaD = points.length === 1
      ? ''
      : `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

    return (
      <div className="w-full overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-32 md:h-36 overflow-visible">
          <defs>
            <linearGradient id="goldAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F3C766" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#272730" strokeWidth="1" />
          <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#272730" strokeWidth="1" strokeDasharray="3 3" />

          {/* Area fill */}
          {areaD && <path d={areaD} fill="url(#goldAreaGrad)" />}

          {/* Line stroke */}
          <path d={pathD} fill="none" stroke="#F3C766" strokeWidth="3" strokeLinecap="round" />

          {/* Points & Labels */}
          {points.map((p, idx) => (
            <g key={idx}>
              <circle cx={p.x} cy={p.y} r="5" fill="#F3C766" stroke="#0B0B0C" strokeWidth="2" />
              <text x={p.x} y={p.y - 10} textAnchor="middle" fill="#FFE28A" fontSize="10" fontWeight="bold">
                {p.weight} kg
              </text>
              <text x={p.x} y={height - 8} textAnchor="middle" fill="#A1A1AA" fontSize="9">
                {p.date}
              </text>
            </g>
          ))}
        </svg>
        <div className="flex items-center justify-between text-[11px] text-zinc-400 mt-1 px-2">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-400 inline-block"></span>
            <span>Linha de Peso Corporal (kg)</span>
          </span>
          <span>{dataPoints.length} avaliações registradas</span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      {/* Top Search & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-zinc-100 font-display">
            Gerenciamento de <span className="text-gold-gradient">Alunos</span>
          </h2>
          <p className="text-xs text-zinc-400">
            {students.length} alunos cadastrados • Busca exclusivamente por nome
          </p>
        </div>

        <button
          onClick={handleCreateStudent}
          className="px-5 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs tracking-wide shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition cursor-pointer flex items-center justify-center gap-2"
        >
          <UserPlus className="w-4 h-4 text-zinc-950" />
          <span>Cadastrar Novo Aluno</span>
        </button>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Student List & Search (4 Cols) */}
        <div className="lg:col-span-4 space-y-3">
          {/* Search by Name */}
          <div className="relative">
            <Search className="w-4 h-4 text-amber-400/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar aluno por nome..."
              className="w-full bg-zinc-900/90 border border-zinc-800 focus:border-amber-400 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-zinc-100 placeholder-zinc-500 outline-none transition"
            />
          </div>

          {/* Student Cards List */}
          <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-1">
            {filteredStudents.length === 0 ? (
              <div className="text-center py-10 text-xs text-zinc-500 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                Nenhum aluno encontrado para "{searchTerm}".
              </div>
            ) : (
              filteredStudents.map((s) => {
                const isSelected = selectedStudent?.id === s.id;
                return (
                  <div
                    key={s.id}
                    onClick={() => setSelectedStudentId(s.id)}
                    className={`p-3 rounded-2xl transition cursor-pointer flex items-center justify-between border ${
                      isSelected
                        ? 'bg-zinc-850 border-amber-500/60 shadow-lg shadow-amber-500/10'
                        : 'glass-card glass-card-hover border-zinc-800/80'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={s.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80'}
                          alt={s.name}
                          className="w-11 h-11 rounded-xl object-cover border border-amber-500/30"
                        />
                        <span className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-[#111116] ${s.active ? 'bg-emerald-500' : 'bg-zinc-500'}`} />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-zinc-100 flex items-center gap-1.5">
                          <span>{s.name}</span>
                        </h4>
                        <p className="text-[11px] text-zinc-400 truncate max-w-[140px]">
                          {s.planName || 'Sem plano'}
                        </p>
                        <p className="text-[10px] text-amber-400/80 font-mono">
                          {formatPhoneNumber(s.phone)}
                        </p>
                      </div>
                    </div>

                    <ChevronRight className={`w-4 h-4 transition ${isSelected ? 'text-amber-400 translate-x-1' : 'text-zinc-600'}`} />
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Selected Student Full Profile & History (8 Cols) */}
        {selectedStudent ? (
          <div className="lg:col-span-8 space-y-5">
            {/* Student Header Card */}
            <div className="glass-card rounded-3xl p-5 md:p-6 border border-amber-500/30 relative">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative group">
                    <img
                      src={selectedStudent.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80'}
                      alt={selectedStudent.name}
                      className="w-18 h-18 rounded-2xl object-cover border-2 border-amber-400/60 shadow-xl shadow-amber-500/10"
                    />
                    <button
                      onClick={() => onEditStudent(selectedStudent)}
                      title="Adicionar / Trocar Foto"
                      className="absolute inset-0 bg-black/60 rounded-2xl opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-amber-300 text-[10px] font-bold cursor-pointer"
                    >
                      <Camera className="w-4 h-4 mb-1" />
                    </button>
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-extrabold text-zinc-100 font-display">
                        {selectedStudent.name}
                      </h3>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                        {selectedStudent.age} anos • {selectedStudent.gender === 'M' ? 'Masc' : 'Fem'}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-zinc-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-400/80" />
                        <span>{selectedStudent.region || selectedStudent.city}</span>
                      </span>
                      {selectedStudent.gym && (
                        <span className="flex items-center gap-1">
                          <Building className="w-3.5 h-3.5 text-zinc-500" />
                          <span>{selectedStudent.gym}</span>
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-emerald-400 font-mono">
                        <Phone className="w-3.5 h-3.5" />
                        <span>{formatPhoneNumber(selectedStudent.phone)}</span>
                      </span>
                    </div>

                    {selectedStudent.goal && (
                      <p className="text-xs text-zinc-300 bg-zinc-900/80 border border-zinc-800 rounded-xl p-2 mt-2 flex items-start gap-1.5">
                        <Target className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span><strong>Objetivo:</strong> {selectedStudent.goal}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Quick Actions for this student */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-zinc-800">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onShareWhatsApp(selectedStudent, latestAssessment, studentWorkouts[0])}
                      className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold hover:bg-emerald-500/30 transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </button>
                    <button
                      onClick={() => onEditStudent(selectedStudent)}
                      className="p-2 rounded-xl bg-zinc-800 text-zinc-300 hover:text-amber-400 transition cursor-pointer"
                      title="Editar Aluno"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setShowDeleteConfirmModal(true)}
                      className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500/20 transition cursor-pointer"
                      title="Excluir Aluno"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-[10px] text-zinc-500">
                    Cadastrado em {new Date(selectedStudent.createdAt).toLocaleDateString('pt-BR')}
                  </span>
                </div>
              </div>
            </div>

            {/* Comparativo de Evolução Card (Requisito: compara última com anterior ▲ verde / ▼ vermelho) */}
            <div className="glass-card rounded-3xl p-5 md:p-6 border border-amber-500/30">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-amber-400" />
                  <h4 className="text-sm md:text-base font-bold text-zinc-100 font-display">
                    Comparativo de Evolução
                  </h4>
                </div>
                {previousAssessment && latestAssessment ? (
                  <span className="text-[11px] font-semibold text-zinc-400">
                    Comparando {new Date(previousAssessment.date).toLocaleDateString('pt-BR')} ➔ {new Date(latestAssessment.date).toLocaleDateString('pt-BR')}
                  </span>
                ) : (
                  <span className="text-[11px] text-zinc-500">
                    {latestAssessment ? 'Primeira avaliação registrada' : 'Nenhuma avaliação cadastrada'}
                  </span>
                )}
              </div>

              {latestAssessment ? (
                <div className="space-y-4">
                  {/* Metric Chips with Up / Down Indicators */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {/* Peso */}
                    <div className="p-3 rounded-2xl bg-zinc-900/90 border border-zinc-800">
                      <span className="text-[11px] text-zinc-400 block font-medium">Peso Corporal</span>
                      <div className="flex items-baseline justify-between mt-1">
                        <span className="text-lg font-black text-zinc-100 font-display">
                          {latestAssessment.measurements.weightKg} kg
                        </span>
                        {weightDiff && (
                          <span className={`text-xs font-bold flex items-center gap-0.5 ${weightDiff.diff <= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {weightDiff.diff <= 0 ? <TrendingDown className="w-3.5 h-3.5" /> : <TrendingUp className="w-3.5 h-3.5" />}
                            {weightDiff.text} kg
                          </span>
                        )}
                      </div>
                    </div>

                    {/* % Gordura (BF) */}
                    <div className="p-3 rounded-2xl bg-zinc-900/90 border border-zinc-800">
                      <span className="text-[11px] text-zinc-400 block font-medium">% de Gordura (BF)</span>
                      <div className="flex items-baseline justify-between mt-1">
                        <span className="text-lg font-black text-zinc-100 font-display">
                          {latestAssessment.measurements.indicators.bodyFatPercent}%
                        </span>
                        {bfDiff && (
                          <span className={`text-xs font-bold flex items-center gap-0.5 ${bfDiff.diff <= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {bfDiff.diff <= 0 ? <TrendingDown className="w-3.5 h-3.5" /> : <TrendingUp className="w-3.5 h-3.5" />}
                            {bfDiff.text}%
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Massa Magra */}
                    <div className="p-3 rounded-2xl bg-zinc-900/90 border border-zinc-800">
                      <span className="text-[11px] text-zinc-400 block font-medium">Massa Magra</span>
                      <div className="flex items-baseline justify-between mt-1">
                        <span className="text-lg font-black text-emerald-400 font-display">
                          {latestAssessment.measurements.indicators.leanMassKg} kg
                        </span>
                        {leanMassDiff && (
                          <span className={`text-xs font-bold flex items-center gap-0.5 ${leanMassDiff.diff >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {leanMassDiff.diff >= 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                            {leanMassDiff.text} kg
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Massa Gorda */}
                    <div className="p-3 rounded-2xl bg-zinc-900/90 border border-zinc-800">
                      <span className="text-[11px] text-zinc-400 block font-medium">Massa Gorda</span>
                      <div className="flex items-baseline justify-between mt-1">
                        <span className="text-lg font-black text-amber-300 font-display">
                          {latestAssessment.measurements.indicators.fatMassKg} kg
                        </span>
                        {fatMassDiff && (
                          <span className={`text-xs font-bold flex items-center gap-0.5 ${fatMassDiff.diff <= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {fatMassDiff.diff <= 0 ? <TrendingDown className="w-3.5 h-3.5" /> : <TrendingUp className="w-3.5 h-3.5" />}
                            {fatMassDiff.text} kg
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Evolution Chart */}
                  <div className="pt-2">
                    <h5 className="text-xs font-bold text-zinc-300 mb-2 flex items-center gap-1.5">
                      <span>Curva de Evolução Temporal</span>
                    </h5>
                    {renderEvolutionGraph()}
                  </div>
                </div>
              ) : (
                <div className="text-center py-6">
                  <p className="text-xs text-zinc-400 mb-3">
                    Este aluno ainda não possui avaliações físicas salvas.
                  </p>
                  <button
                    onClick={() => selectedStudent && handleCreateAssessment(selectedStudent)}
                    className="px-4 py-2 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-md cursor-pointer"
                  >
                    Realizar Primeira Avaliação Física
                  </button>
                </div>
              )}
            </div>

            {/* Avaliações & Treinos Lists */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Avaliações List */}
              <div className="glass-card rounded-3xl p-5 border border-amber-500/20">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <Activity className="w-4 h-4" />
                    <span>Avaliações Físicas ({studentAssessments.length})</span>
                  </h4>
                  <button
                    onClick={() => selectedStudent && handleCreateAssessment(selectedStudent)}
                    className="text-xs text-amber-400 font-bold hover:underline cursor-pointer"
                  >
                    + Nova
                  </button>
                </div>

                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {studentAssessments.length === 0 ? (
                    <p className="text-xs text-zinc-500 text-center py-4">Nenhuma avaliação.</p>
                  ) : (
                    studentAssessments.map((evalItem) => (
                      <div
                        key={evalItem.id}
                        onClick={() => onViewAssessment(evalItem)}
                        className="p-3 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-amber-500/40 transition cursor-pointer flex items-center justify-between group"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-zinc-200">
                              {new Date(evalItem.date).toLocaleDateString('pt-BR')}
                            </span>
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-300">
                              BF: {evalItem.measurements.indicators.bodyFatPercent}%
                            </span>
                          </div>
                          <p className="text-[11px] text-zinc-400 mt-0.5">
                            Peso: {evalItem.measurements.weightKg} kg • IMC: {evalItem.measurements.indicators.bmi}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onShareWhatsApp(selectedStudent, evalItem, undefined);
                            }}
                            title="Compartilhar / Baixar PDF"
                            className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                          >
                            <Send className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Fichas de Treino List */}
              <div className="glass-card rounded-3xl p-5 border border-amber-500/20">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <Dumbbell className="w-4 h-4" />
                    <span>Fichas de Treino ({studentWorkouts.length})</span>
                  </h4>
                  <button
                    onClick={() => selectedStudent && handleCreateWorkout(selectedStudent)}
                    className="text-xs text-amber-400 font-bold hover:underline cursor-pointer"
                  >
                    + Montar
                  </button>
                </div>

                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {studentWorkouts.length === 0 ? (
                    <p className="text-xs text-zinc-500 text-center py-4">Nenhum treino montado.</p>
                  ) : (
                    studentWorkouts.map((w) => (
                      <div
                        key={w.id}
                        onClick={() => onViewWorkout(w)}
                        className="p-3 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-amber-500/40 transition cursor-pointer flex items-center justify-between group"
                      >
                        <div>
                          <h5 className="text-xs font-bold text-zinc-200">{w.title}</h5>
                          <p className="text-[11px] text-zinc-400 mt-0.5">
                            {w.splits.length} Divisões ({w.splits.map(sp => sp.letter).join('/')})
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onShareWhatsApp(selectedStudent, undefined, w);
                            }}
                            title="Compartilhar no WhatsApp"
                            className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                          >
                            <Send className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-8 flex items-center justify-center p-12 text-center text-zinc-500">
            Selecione um aluno para ver seu perfil completo.
          </div>
        )}
      </div>

      {/* Delete Student Confirmation Modal (Cascade check) */}
      {showDeleteConfirmModal && selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-[#111116] border border-rose-500/40 rounded-3xl p-6 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 mb-4 mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-bold text-zinc-100 text-center font-display">
              Excluir Aluno Definitivamente?
            </h3>
            <p className="text-xs text-zinc-400 text-center mt-2 leading-relaxed">
              Você está prestes a excluir <strong>{selectedStudent.name}</strong>. Esta ação é irreversível e apagará automaticamente:
            </p>

            <div className="my-3 p-3 bg-zinc-900/90 rounded-xl border border-zinc-800 text-xs text-zinc-300 space-y-1">
              <p>• Todas as avaliações físicas e fotos posturais</p>
              <p>• Fichas de treino e divisões</p>
              <p>• Histórico de cobranças e pagamentos</p>
              <p>• Metas, check-ins e anotações vinculadas</p>
            </div>

            <div className="flex items-center justify-end gap-3 mt-5">
              <button
                type="button"
                onClick={() => setShowDeleteConfirmModal(false)}
                className="px-4 py-2.5 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold hover:bg-zinc-700 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteStudent(selectedStudent.id);
                  setShowDeleteConfirmModal(false);
                }}
                className="px-5 py-2.5 rounded-xl bg-rose-600 text-white font-bold text-xs shadow-lg shadow-rose-600/30 hover:bg-rose-500 cursor-pointer flex items-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                <span>Sim, Excluir Aluno</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
