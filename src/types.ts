export type Gender = 'M' | 'F';

export interface Student {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  city: string;
  region: string;
  gym: string;
  goal: string;
  phone: string;
  avatarUrl?: string;
  createdAt: string;
  active: boolean;
  planId?: string;
  planName?: string;
  assessmentsCount?: number;
  workoutsCount?: number;
  lastAssessmentDate?: string;
}

export interface AnamnesisQuestionItem {
  id: number;
  question: string;
  answer: boolean;
  details?: string;
}

export interface AnamnesisData {
  id: string;
  studentId: string;
  date: string;
  questions: AnamnesisQuestionItem[];
  freeObservations: string;
}

export interface Perimeters {
  chest: number;
  waist: number;
  abdomen: number;
  hip: number;
  rightArmRelaxed: number;
  leftArmRelaxed: number;
  rightArmContracted: number;
  leftArmContracted: number;
  rightForearm: number;
  leftForearm: number;
  rightThigh: number;
  leftThigh: number;
  rightCalf: number;
  leftCalf: number;
  neck: number;
}

export interface Skinfolds {
  chest: number;
  triceps: number;
  subscapular: number;
  midaxillary: number;
  suprailiac: number;
  abdominal: number;
  thigh: number;
}

export interface CalculatedIndicators {
  bmi: number;
  bmiClassification: string;
  bodyFatPercent: number;
  bodyFatClassification: string;
  leanMassKg: number;
  fatMassKg: number;
  bmr: number; // Mifflin-St Jeor (Taxa Metabólica Basal)
  waistToHeightRatio: number; // RCEst
  waistToHeightRisk: string;
  conicityIndex: number; // Índice de Conicidade
  waistToHipRatio: number; // RCQ
  waistToHipRisk: string;
  idealWeightKg: number;
}

export interface BodyMeasurements {
  weightKg: number;
  heightCm: number;
  age: number;
  gender: Gender;
  perimeters: Perimeters;
  skinfolds: Skinfolds;
  indicators: CalculatedIndicators;
}

export type PosturalViewType = 'frontal' | 'lateral_right' | 'lateral_left' | 'costas';

export interface ManualDrawLine {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  label: string;
}

export interface PosturalPhotoAssessment {
  view: PosturalViewType;
  imageUrl: string;
  manualLines: ManualDrawLine[];
  aiAnalysis?: {
    shoulderAngleDeg?: number;
    pelvisAngleDeg?: number;
    trunkDeviationPercent?: number;
    headForwardProjectionCm?: number;
    armForwardProjectionCm?: number;
    trunkHeightRefPx?: number;
    attentionPoints: string[];
  };
  professionalObservation: string;
}

export interface CombinedPosturalVerdict {
  pointsOfAttention: string[];
  crossValidationEvidence: string[];
  summaryText: string;
  recommendedFocus: string[];
}

export interface PhysicalAssessment {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  weightKg: number;
  heightCm: number;
  age: number;
  gender: Gender;
  anamnesis: AnamnesisData;
  measurements: BodyMeasurements;
  posturalPhotos: Record<PosturalViewType, PosturalPhotoAssessment | null>;
  combinedPosturalVerdict?: CombinedPosturalVerdict;
  generalObservations: string;
  createdAt?: string;
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string;
  name: string;
  muscleGroup: string;
  sets: number;
  reps: string; // e.g. "10-12" or "15" or "Falha"
  weightKg?: number;
  restSeconds: number;
  technique?: string; // Drop-set, Rest-pause, Pirâmide, etc.
  notes?: string;
}

export interface WorkoutSplit {
  id: string;
  letter: string; // "A", "B", "C", "D", "E"
  name: string; // "Peito e Tríceps", "Costas e Bíceps", "Pernas Completo"
  description?: string;
  exercises: WorkoutExercise[];
}

export interface WorkoutPlan {
  id: string;
  studentId: string;
  studentName: string;
  title: string; // e.g. "Hipertrofia Fase 1"
  objective: string;
  createdAt: string;
  validUntil: string;
  frequency: string; // e.g. "4x por semana"
  splits: WorkoutSplit[];
  notes?: string;
  active: boolean;
}

export type MuscleGroup = 
  | 'Peito'
  | 'Costas'
  | 'Quadríceps'
  | 'Posterior e Glúteos'
  | 'Ombros'
  | 'Bíceps'
  | 'Tríceps'
  | 'Abdômen e Core'
  | 'Panturrilhas'
  | 'Cardio e Mobilidade';

export interface ExerciseItem {
  id: string;
  name: string;
  muscleGroup: string;
  secondaryMuscles?: string[];
  equipment: string;
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado';
  instructions?: string;
  executionSteps?: string[];
  breathingTip?: string;
  commonMistakes?: string[];
  svgFigure?: string;
}

export interface FinanceRecord {
  id: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  date: string;
  description: string;
  title?: string;
  studentId?: string;
  studentName?: string;
  paymentMethod: 'pix' | 'cartao' | 'dinheiro' | 'boleto' | 'credit_card' | 'debit_card' | 'cash' | 'transfer' | string;
  relatedPaymentId?: string;
}

export type PaymentStatus = 'pending' | 'paid' | 'overdue';

export interface StudentPayment {
  id: string;
  studentId: string;
  studentName: string;
  planId?: string;
  planName?: string;
  description?: string;
  amount: number;
  dueDate: string;
  paidAt?: string;
  paidDate?: string;
  status: PaymentStatus;
  notes?: string;
  pixKey?: string;
}

export interface TrainingPlan {
  id: string;
  name: string;
  price: number;
  durationMonths: number;
  description: string;
  features: string[];
  active?: boolean;
}

export type GoalStatus = 'in_progress' | 'completed' | 'cancelled';

export interface StudentGoal {
  id: string;
  studentId: string;
  studentName: string;
  title: string;
  type: 'weight' | 'body_fat' | 'bodyFat' | 'strength' | 'muscleMass' | 'frequency' | 'measurement';
  startValue?: number;
  initialValue?: number;
  currentValue: number;
  targetValue: number;
  unit: string;
  deadline: string;
  status: GoalStatus;
  createdAt?: string;
}

export interface QuickNote {
  id: string;
  studentId?: string;
  studentName?: string;
  title: string;
  content: string;
  isPinned: boolean;
  category?: 'Treino' | 'Dieta' | 'Dores e Lesões' | 'Feedback' | 'Geral';
  date?: string;
  createdAt?: string;
}

export interface StudentCheckIn {
  id: string;
  studentId: string;
  studentName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  workoutType?: string;
  notes?: string;
}

export interface MessageTemplate {
  id: string;
  title: string;
  category: 'Boas-vindas' | 'Lembrete de Treino' | 'Cobrança' | 'Feedback' | 'Parabéns Meta' | 'Avaliação Física' | string;
  content: string;
}

export interface MessageHistoryItem {
  id: string;
  studentId: string;
  studentName: string;
  phone: string;
  templateTitle: string;
  messageContent: string;
  sentAt: string;
}

export interface Appointment {
  id: string;
  studentId: string;
  studentName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  durationMinutes: number;
  type?: 'presencial' | 'consultoria' | 'avaliacao';
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'rescheduled';
  location?: string;
  notes?: string;
}

export type ActiveTab = 
  | 'painel'
  | 'dashboard'
  | 'alunos'
  | 'students'
  | 'treinos'
  | 'workouts'
  | 'avaliacoes'
  | 'assessments'
  | 'agenda'
  | 'financeiro'
  | 'finance'
  | 'pagamentos'
  | 'payments'
  | 'planos'
  | 'plans'
  | 'metas'
  | 'goals'
  | 'anotacoes'
  | 'notes'
  | 'checkin'
  | 'checkins'
  | 'mensagens'
  | 'messages'
  | 'exercicios'
  | 'exercises'
  | 'relatorios'
  | 'reports'
  | 'configuracoes'
  | 'settings'
  | 'go_postgres';
