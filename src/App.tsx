import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Users, 
  PlusCircle, 
  Plus,
  Calendar, 
  Menu, 
  Dumbbell, 
  Activity, 
  DollarSign, 
  CreditCard, 
  Award, 
  Target, 
  FileText, 
  CheckCircle2, 
  MessageSquare, 
  BookOpen, 
  BarChart3, 
  Settings, 
  Database,
  ShieldCheck, 
  LogOut, 
  UserPlus, 
  Sparkles,
  ChevronRight,
  X,
  Bell,
  LayoutGrid,
  User
} from 'lucide-react';

import { 
  Student, 
  PhysicalAssessment, 
  WorkoutPlan, 
  FinanceRecord, 
  StudentPayment, 
  Appointment, 
  TrainingPlan, 
  StudentGoal, 
  QuickNote, 
  StudentCheckIn, 
  ExerciseItem,
  PaymentStatus,
  GoalStatus
} from './types';

import {
  getStoredStudents,
  saveStoredStudents,
  getStoredAssessments,
  saveStoredAssessments,
  getStoredWorkouts,
  saveStoredWorkouts,
  getStoredFinances,
  saveStoredFinances,
  getStoredPayments,
  saveStoredPayments,
  getStoredAppointments,
  saveStoredAppointments,
  getStoredPlans,
  saveStoredPlans,
  getStoredGoals,
  saveStoredGoals,
  getStoredNotes,
  saveStoredNotes,
  getStoredCheckins,
  saveStoredCheckins,
  getStoredExercises,
  saveStoredExercises,
  getAuthState,
  setAuthState
} from './utils/storage';

import { LoginView } from './components/LoginView';
import { DashboardView } from './components/DashboardView';
import { StudentsView } from './components/StudentsView';
import { StudentFormModal } from './components/StudentFormModal';
import { AssessmentsListView } from './components/AssessmentsListView';
import { AssessmentWizardModal } from './components/AssessmentWizardModal';
import { AssessmentReportModal } from './components/AssessmentReportModal';
import { WorkoutsListView } from './components/WorkoutsListView';
import { WorkoutBuilderView } from './components/WorkoutBuilderView';
import { WorkoutSheetModal } from './components/WorkoutSheetModal';
import { FinanceView } from './components/FinanceView';
import { PaymentsView } from './components/PaymentsView';
import { PlansView } from './components/PlansView';
import { GoalsView } from './components/GoalsView';
import { NotesView } from './components/NotesView';
import { CheckInsView } from './components/CheckInsView';
import { MessagesView } from './components/MessagesView';
import { ExercisesLibraryView } from './components/ExercisesLibraryView';
import { ReportsView } from './components/ReportsView';
import { AgendaView } from './components/AgendaView';
import { SettingsView } from './components/SettingsView';
import { WhatsAppShareModal } from './components/WhatsAppShareModal';
import { GoPostgresModal } from './components/GoPostgresModal';
import { getSavedWallpaper, WallpaperConfig } from './utils/wallpaper';

export default function App() {
  // Wallpaper / Background Atmosphere State
  const [wallpaper, setWallpaper] = useState<WallpaperConfig>(() => getSavedWallpaper());

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => getAuthState());

  // Navigation State
  const [activeTab, setActiveTab] = useState<string>('painel'); // 'painel' | 'alunos' | 'agenda' | 'mais' | 'treinos' | 'avaliacoes' | 'financeiro' | 'pagamentos' | 'planos' | 'metas' | 'anotacoes' | 'checkin' | 'mensagens' | 'exercicios' | 'relatorios' | 'configuracoes'
  
  // Data States
  const [students, setStudents] = useState<Student[]>(() => getStoredStudents());
  const [assessments, setAssessments] = useState<PhysicalAssessment[]>(() => getStoredAssessments());
  const [workouts, setWorkouts] = useState<WorkoutPlan[]>(() => getStoredWorkouts());
  const [finances, setFinances] = useState<FinanceRecord[]>(() => getStoredFinances());
  const [payments, setPayments] = useState<StudentPayment[]>(() => getStoredPayments());
  const [appointments, setAppointments] = useState<Appointment[]>(() => getStoredAppointments());
  const [plans, setPlans] = useState<TrainingPlan[]>(() => getStoredPlans());
  const [goals, setGoals] = useState<StudentGoal[]>(() => getStoredGoals());
  const [notes, setNotes] = useState<QuickNote[]>(() => getStoredNotes());
  const [checkins, setCheckins] = useState<StudentCheckIn[]>(() => getStoredCheckins());
  const [exercises, setExercises] = useState<ExerciseItem[]>(() => getStoredExercises());

  // Modals States
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const [showAssessmentWizard, setShowAssessmentWizard] = useState(false);
  const [preselectedStudentForAssessment, setPreselectedStudentForAssessment] = useState<Student | undefined>(undefined);

  const [viewingAssessment, setViewingAssessment] = useState<PhysicalAssessment | null>(null);
  const [viewingWorkout, setViewingWorkout] = useState<WorkoutPlan | null>(null);

  const [isBuildingWorkout, setIsBuildingWorkout] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState<WorkoutPlan | undefined>(undefined);
  const [preselectedStudentForWorkout, setPreselectedStudentForWorkout] = useState<Student | undefined>(undefined);

  const [showQuickActionDrawer, setShowQuickActionDrawer] = useState(false);
  const [showWhatsAppShareModal, setShowWhatsAppShareModal] = useState(false);
  const [shareTargetStudent, setShareTargetStudent] = useState<Student | null>(null);
  const [shareTargetAssessment, setShareTargetAssessment] = useState<PhysicalAssessment | undefined>(undefined);
  const [shareTargetWorkout, setShareTargetWorkout] = useState<WorkoutPlan | undefined>(undefined);

  const [showGoGuideModal, setShowGoGuideModal] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    saveStoredStudents(students);
  }, [students]);

  useEffect(() => {
    saveStoredAssessments(assessments);
  }, [assessments]);

  useEffect(() => {
    saveStoredWorkouts(workouts);
  }, [workouts]);

  useEffect(() => {
    saveStoredFinances(finances);
  }, [finances]);

  useEffect(() => {
    saveStoredPayments(payments);
  }, [payments]);

  useEffect(() => {
    saveStoredAppointments(appointments);
  }, [appointments]);

  useEffect(() => {
    saveStoredPlans(plans);
  }, [plans]);

  useEffect(() => {
    saveStoredGoals(goals);
  }, [goals]);

  useEffect(() => {
    saveStoredNotes(notes);
  }, [notes]);

  useEffect(() => {
    saveStoredCheckins(checkins);
  }, [checkins]);

  useEffect(() => {
    saveStoredExercises(exercises);
  }, [exercises]);

  // Auth Handlers
  const handleLoginSuccess = () => {
    setAuthState(true);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setAuthState(false);
    setIsAuthenticated(false);
  };

  // Student Handlers
  const handleSaveStudent = (data: Omit<Student, 'id' | 'createdAt' | 'assessmentsCount' | 'workoutsCount'>) => {
    if (editingStudent) {
      setStudents(prev => prev.map(s => s.id === editingStudent.id ? { ...s, ...data } : s));
      setEditingStudent(null);
    } else {
      const newStudent: Student = {
        ...data,
        id: `std-${Date.now()}`,
        createdAt: new Date().toISOString().split('T')[0],
        assessmentsCount: 0,
        workoutsCount: 0
      };
      setStudents(prev => [newStudent, ...prev]);
    }
  };

  const handleDeleteStudent = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este aluno e todos os seus registros?')) {
      setStudents(prev => prev.filter(s => s.id !== id));
      setAssessments(prev => prev.filter(a => a.studentId !== id));
      setWorkouts(prev => prev.filter(w => w.studentId !== id));
      setPayments(prev => prev.filter(p => p.studentId !== id));
      setAppointments(prev => prev.filter(a => a.studentId !== id));
      setGoals(prev => prev.filter(g => g.studentId !== id));
      setCheckins(prev => prev.filter(c => c.studentId !== id));
    }
  };

  // Assessment Handlers
  const handleSaveAssessment = (assessmentData: Omit<PhysicalAssessment, 'id' | 'createdAt'>) => {
    const newAssessment: PhysicalAssessment = {
      ...assessmentData,
      id: `asm-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setAssessments(prev => [newAssessment, ...prev]);

    // Update student's assessment count
    setStudents(prev => prev.map(s => {
      if (s.id === assessmentData.studentId) {
        return {
          ...s,
          assessmentsCount: s.assessmentsCount + 1,
          lastAssessmentDate: assessmentData.date
        };
      }
      return s;
    }));
  };

  const handleDeleteAssessment = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta avaliação física?')) {
      const target = assessments.find(a => a.id === id);
      setAssessments(prev => prev.filter(a => a.id !== id));
      if (target) {
        setStudents(prev => prev.map(s => {
          if (s.id === target.studentId) {
            return { ...s, assessmentsCount: Math.max(0, s.assessmentsCount - 1) };
          }
          return s;
        }));
      }
    }
  };

  // Workout Handlers
  const handleSaveWorkout = (workoutData: Omit<WorkoutPlan, 'id' | 'createdAt'>) => {
    if (editingWorkout) {
      setWorkouts(prev => prev.map(w => w.id === editingWorkout.id ? { ...w, ...workoutData } : w));
      setEditingWorkout(undefined);
    } else {
      const newWorkout: WorkoutPlan = {
        ...workoutData,
        id: `wkt-${Date.now()}`,
        createdAt: new Date().toISOString()
      };
      setWorkouts(prev => [newWorkout, ...prev]);

      // Update student's workout count
      setStudents(prev => prev.map(s => {
        if (s.id === workoutData.studentId) {
          return { ...s, workoutsCount: s.workoutsCount + 1 };
        }
        return s;
      }));
    }
    setIsBuildingWorkout(false);
  };

  const handleDeleteWorkout = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta ficha de treino?')) {
      const target = workouts.find(w => w.id === id);
      setWorkouts(prev => prev.filter(w => w.id !== id));
      if (target) {
        setStudents(prev => prev.map(s => {
          if (s.id === target.studentId) {
            return { ...s, workoutsCount: Math.max(0, s.workoutsCount - 1) };
          }
          return s;
        }));
      }
    }
  };

  // Finance & Auto-Payment Handlers
  const handleAddFinance = (record: Omit<FinanceRecord, 'id'>) => {
    const newRecord: FinanceRecord = {
      ...record,
      id: `fin-${Date.now()}`
    };
    setFinances(prev => [newRecord, ...prev]);
  };

  const handleDeleteFinance = (id: string) => {
    setFinances(prev => prev.filter(f => f.id !== id));
  };

  // Payments & Auto-Finance Registration (Critical Requirement)
  const handleAddPayment = (payment: Omit<StudentPayment, 'id'>) => {
    const newPayment: StudentPayment = {
      ...payment,
      id: `pay-${Date.now()}`
    };
    setPayments(prev => [newPayment, ...prev]);
  };

  const handleUpdatePaymentStatus = (paymentId: string, status: PaymentStatus) => {
    const payment = payments.find(p => p.id === paymentId);
    if (!payment) return;

    const paidAtStr = status === 'paid' ? new Date().toISOString().split('T')[0] : undefined;

    setPayments(prev => prev.map(p => {
      if (p.id === paymentId) {
        return { ...p, status, paidAt: paidAtStr };
      }
      return p;
    }));

    // Auto-Register Income in Finance if marked as paid
    if (status === 'paid') {
      const financeEntry: Omit<FinanceRecord, 'id'> = {
        date: paidAtStr || new Date().toISOString().split('T')[0],
        type: 'income',
        category: 'Mensalidade',
        amount: payment.amount,
        description: `Recebimento: ${payment.description} - Aluno: ${payment.studentName}`,
        paymentMethod: 'pix',
        studentId: payment.studentId,
        studentName: payment.studentName
      };
      handleAddFinance(financeEntry);
    }
  };

  const handleDeletePayment = (paymentId: string) => {
    setPayments(prev => prev.filter(p => p.id !== paymentId));
  };

  // Check-in with 1x per day validation (Requirement)
  const handleAddCheckIn = (checkinData: Omit<StudentCheckIn, 'id'>): boolean => {
    const alreadyCheckedInToday = checkins.some(
      c => c.studentId === checkinData.studentId && c.date === checkinData.date
    );

    if (alreadyCheckedInToday) {
      return false; // Prevent duplicate
    }

    const newCheckin: StudentCheckIn = {
      ...checkinData,
      id: `chk-${Date.now()}`
    };
    setCheckins(prev => [newCheckin, ...prev]);
    return true;
  };

  const handleDeleteCheckIn = (id: string) => {
    setCheckins(prev => prev.filter(c => c.id !== id));
  };

  // Goals Handlers
  const handleAddGoal = (goalData: Omit<StudentGoal, 'id'>) => {
    const newGoal: StudentGoal = {
      ...goalData,
      id: `goal-${Date.now()}`
    };
    setGoals(prev => [newGoal, ...prev]);
  };

  const handleUpdateGoalProgress = (id: string, currentValue: number, status?: GoalStatus) => {
    setGoals(prev => prev.map(g => {
      if (g.id === id) {
        return {
          ...g,
          currentValue,
          status: status || (currentValue === g.targetValue ? 'completed' : 'in_progress')
        };
      }
      return g;
    }));
  };

  const handleDeleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  // Notes Handlers
  const handleAddNote = (noteData: Omit<QuickNote, 'id'>) => {
    const newNote: QuickNote = {
      ...noteData,
      id: `nt-${Date.now()}`
    };
    setNotes(prev => [newNote, ...prev]);
  };

  const handleTogglePinNote = (id: string) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, isPinned: !n.isPinned } : n));
  };

  const handleDeleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  // Plans Handlers
  const handleAddPlan = (planData: Omit<TrainingPlan, 'id'>) => {
    const newPlan: TrainingPlan = {
      ...planData,
      id: `pln-${Date.now()}`
    };
    setPlans(prev => [newPlan, ...prev]);
  };

  const handleUpdatePlan = (id: string, partial: Partial<TrainingPlan>) => {
    setPlans(prev => prev.map(p => p.id === id ? { ...p, ...partial } : p));
  };

  const handleDeletePlan = (id: string) => {
    setPlans(prev => prev.filter(p => p.id !== id));
  };

  // Agenda Handlers
  const handleAddAppointment = (appointmentData: Omit<Appointment, 'id'>) => {
    const newApt: Appointment = {
      ...appointmentData,
      id: `apt-${Date.now()}`
    };
    setAppointments(prev => [newApt, ...prev]);
  };

  const handleUpdateAppointmentStatus = (id: string, status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled') => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  const handleDeleteAppointment = (id: string) => {
    setAppointments(prev => prev.filter(a => a.id !== id));
  };

  // Shortcut Navigator from Dashboard 16 cards
  const handleDashboardNavigate = (action: string) => {
    switch (action) {
      case 'cadastrar_aluno':
        setEditingStudent(null);
        setShowStudentModal(true);
        break;
      case 'gerenciar_alunos':
        setActiveTab('alunos');
        break;
      case 'montar_treino':
        setEditingWorkout(undefined);
        setPreselectedStudentForWorkout(students[0]);
        setIsBuildingWorkout(true);
        break;
      case 'agenda':
        setActiveTab('agenda');
        break;
      case 'treinos_registrados':
        setActiveTab('treinos');
        break;
      case 'avaliacoes_fisicas':
        setActiveTab('avaliacoes');
        break;
      case 'financeiro':
        setActiveTab('financeiro');
        break;
      case 'pagamentos':
        setActiveTab('pagamentos');
        break;
      case 'planos':
        setActiveTab('planos');
        break;
      case 'metas':
        setActiveTab('metas');
        break;
      case 'anotacoes':
        setActiveTab('anotacoes');
        break;
      case 'checkin':
        setActiveTab('checkin');
        break;
      case 'mensagens':
        setActiveTab('mensagens');
        break;
      case 'exercicios':
        setActiveTab('exercicios');
        break;
      case 'relatorios':
        setActiveTab('relatorios');
        break;
      case 'configuracoes':
        setActiveTab('configuracoes');
        break;
      default:
        setActiveTab(action);
    }
  };

  // Open Share Dialog
  const handleOpenShare = (student: Student, assessment?: PhysicalAssessment, workout?: WorkoutPlan) => {
    setShareTargetStudent(student);
    setShareTargetAssessment(assessment);
    setShareTargetWorkout(workout);
    setShowWhatsAppShareModal(true);
  };

  // If Not Authenticated, Show Protected Login Screen with Security Seal
  if (!isAuthenticated) {
    return <LoginView onLoginSuccess={handleLoginSuccess} currentWallpaper={wallpaper} />;
  }

  // If currently in Workout Builder View mode
  if (isBuildingWorkout) {
    return (
      <div className="min-h-screen bg-[#0a0a0c] text-zinc-100 p-4 sm:p-6 lg:p-8 relative">
        {/* Ambient Wallpaper Layer */}
        <div 
          className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <img 
            src={wallpaper.url} 
            alt="" 
            className="w-full h-full object-cover object-center transition-all duration-700 scale-105"
            style={{
              opacity: wallpaper.opacity,
              filter: `blur(${wallpaper.blur}px) brightness(${wallpaper.brightness})`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c]/85 via-[#0a0a0c]/70 to-[#0a0a0c]/90" />
        </div>

        <div className="relative z-10">
          <WorkoutBuilderView
            students={students}
            preselectedStudent={preselectedStudentForWorkout}
            exercisesLibrary={exercises}
            existingWorkout={editingWorkout}
            onSave={handleSaveWorkout}
            onCancel={() => setIsBuildingWorkout(false)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-zinc-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-200 relative overflow-hidden">
      {/* Dynamic Ambient Wallpaper Background Layer */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <img 
          src={wallpaper.url} 
          alt="" 
          className="w-full h-full object-cover object-center transition-all duration-700 scale-105"
          style={{
            opacity: wallpaper.opacity,
            filter: `blur(${wallpaper.blur}px) brightness(${wallpaper.brightness})`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c]/80 via-[#0a0a0c]/60 to-[#0a0a0c]/85 backdrop-contrast-110" />
      </div>

      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 bg-[#0c0c10]/95 backdrop-blur-xl border-b border-amber-500/20 px-4 sm:px-6 py-2.5 flex items-center justify-between shadow-lg shadow-black/60 max-w-[480px] mx-auto w-full relative">
        {/* Left: Hamburger & Brand Name */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button 
            onClick={() => setActiveTab(activeTab === 'mais' ? 'painel' : 'mais')}
            className="p-1.5 -ml-1.5 rounded-xl hover:bg-zinc-800 text-zinc-100 hover:text-amber-400 transition cursor-pointer"
            title="Menu do Sistema"
          >
            <Menu className="w-6 h-6 stroke-[2.4]" />
          </button>
          
          <div 
            onClick={() => setActiveTab('painel')}
            className="cursor-pointer flex items-center gap-2"
          >
            <h1 className="text-base sm:text-lg font-black tracking-widest text-zinc-100 font-brand uppercase">
              PAINEL NM
            </h1>
          </div>
        </div>

        {/* Right: Notifications & Profile with Online Status */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Notification Bell with Badge '3' */}
          <button
            onClick={() => setShowQuickActionDrawer(true)}
            className="relative p-1.5 rounded-xl text-zinc-100 hover:text-amber-400 hover:bg-zinc-800 transition cursor-pointer"
            title="3 Notificações"
          >
            <Bell className="w-5 h-5 stroke-[2]" />
            <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-400 text-zinc-950 text-[10px] font-black flex items-center justify-center shadow-md shadow-amber-500/50 border border-amber-300">
              3
            </span>
          </button>

          {/* Coach Avatar & Online Badge */}
          <div 
            onClick={() => setActiveTab('configuracoes')}
            className="flex items-center gap-2 cursor-pointer group"
            title="Configurações e Perfil"
          >
            <div className="relative">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-amber-500/90 p-0.5 overflow-hidden bg-zinc-900 shadow-md shadow-amber-500/20 group-hover:scale-105 transition">
                <img 
                  src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=160&q=80" 
                  alt="Fabio Personal" 
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.9)]"></span>
              <span className="text-[11px] font-normal text-zinc-300">Online</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main App Body Container */}
      <main className={`flex-1 w-full mx-auto ${
        activeTab === 'painel' 
          ? 'h-[calc(100vh-53px-65px)] overflow-hidden p-2 sm:p-3 flex flex-col justify-center' 
          : 'max-w-7xl p-4 sm:p-6 lg:p-8 pb-24 overflow-y-auto'
      }`}>
        {activeTab === 'painel' && (
          <DashboardView
            students={students}
            assessments={assessments}
            workouts={workouts}
            finances={finances}
            payments={payments}
            goals={goals}
            notes={notes}
            checkins={checkins}
            appointments={appointments}
            onNavigate={handleDashboardNavigate}
            onOpenQuickAction={() => setShowQuickActionDrawer(true)}
          />
        )}

        {activeTab === 'alunos' && (
          <StudentsView
            students={students}
            assessments={assessments}
            workouts={workouts}
            onAddNewStudent={() => {
              setEditingStudent(null);
              setShowStudentModal(true);
            }}
            onEditStudent={(s) => {
              setEditingStudent(s);
              setShowStudentModal(true);
            }}
            onDeleteStudent={handleDeleteStudent}
            onOpenAssessmentWizard={(s) => {
              setPreselectedStudentForAssessment(s);
              setShowAssessmentWizard(true);
            }}
            onOpenWorkoutBuilder={(s) => {
              setPreselectedStudentForWorkout(s);
              setEditingWorkout(undefined);
              setIsBuildingWorkout(true);
            }}
            onViewAssessment={(a) => setViewingAssessment(a)}
            onViewWorkout={(w) => setViewingWorkout(w)}
            onShareWhatsApp={(s, a, w) => handleOpenShare(s, a, w)}
          />
        )}

        {activeTab === 'agenda' && (
          <AgendaView
            appointments={appointments}
            students={students}
            onAddAppointment={handleAddAppointment}
            onUpdateStatus={handleUpdateAppointmentStatus}
            onDeleteAppointment={handleDeleteAppointment}
          />
        )}

        {activeTab === 'treinos' && (
          <WorkoutsListView
            workouts={workouts}
            students={students}
            onOpenBuilder={() => {
              setEditingWorkout(undefined);
              setPreselectedStudentForWorkout(students[0]);
              setIsBuildingWorkout(true);
            }}
            onViewWorkout={(w) => setViewingWorkout(w)}
            onEditWorkout={(w) => {
              setEditingWorkout(w);
              setIsBuildingWorkout(true);
            }}
            onDeleteWorkout={handleDeleteWorkout}
            onShareWhatsApp={(w) => {
              const student = students.find(s => s.id === w.studentId);
              if (student) handleOpenShare(student, undefined, w);
            }}
          />
        )}

        {activeTab === 'avaliacoes' && (
          <AssessmentsListView
            assessments={assessments}
            students={students}
            onOpenWizard={() => {
              setPreselectedStudentForAssessment(students[0]);
              setShowAssessmentWizard(true);
            }}
            onViewReport={(a) => setViewingAssessment(a)}
            onDeleteAssessment={handleDeleteAssessment}
            onShareWhatsApp={(a) => {
              const student = students.find(s => s.id === a.studentId);
              if (student) handleOpenShare(student, a, undefined);
            }}
          />
        )}

        {activeTab === 'financeiro' && (
          <FinanceView
            finances={finances}
            students={students}
            onAddRecord={handleAddFinance}
            onDeleteRecord={handleDeleteFinance}
          />
        )}

        {activeTab === 'pagamentos' && (
          <PaymentsView
            payments={payments}
            students={students}
            onAddPayment={handleAddPayment}
            onUpdatePaymentStatus={handleUpdatePaymentStatus}
            onDeletePayment={handleDeletePayment}
          />
        )}

        {activeTab === 'planos' && (
          <PlansView
            plans={plans}
            onAddPlan={handleAddPlan}
            onUpdatePlan={handleUpdatePlan}
            onDeletePlan={handleDeletePlan}
          />
        )}

        {activeTab === 'metas' && (
          <GoalsView
            goals={goals}
            students={students}
            onAddGoal={handleAddGoal}
            onUpdateGoalProgress={handleUpdateGoalProgress}
            onDeleteGoal={handleDeleteGoal}
          />
        )}

        {activeTab === 'anotacoes' && (
          <NotesView
            notes={notes}
            students={students}
            onAddNote={handleAddNote}
            onTogglePin={handleTogglePinNote}
            onDeleteNote={handleDeleteNote}
          />
        )}

        {activeTab === 'checkin' && (
          <CheckInsView
            checkins={checkins}
            students={students}
            onAddCheckIn={handleAddCheckIn}
            onDeleteCheckIn={handleDeleteCheckIn}
          />
        )}

        {activeTab === 'mensagens' && (
          <MessagesView students={students} />
        )}

        {activeTab === 'exercicios' && (
          <ExercisesLibraryView exercises={exercises} />
        )}

        {activeTab === 'relatorios' && (
          <ReportsView
            students={students}
            assessments={assessments}
            finances={finances}
            checkins={checkins}
          />
        )}

        {activeTab === 'configuracoes' && (
          <SettingsView
            onLogout={handleLogout}
            onNavigateToGoGuide={() => setShowGoGuideModal(true)}
            currentWallpaper={wallpaper}
            onWallpaperChange={setWallpaper}
          />
        )}

        {/* Tab "Mais" - Hub of other modules */}
        {activeTab === 'mais' && (
          <div className="space-y-6 pb-20 animate-in fade-in duration-300">
            <div>
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">
                Menu Expandido
              </span>
              <h2 className="text-2xl font-extrabold text-zinc-100 font-display">
                Mais <span className="text-gold-gradient">Módulos</span>
              </h2>
              <p className="text-xs text-zinc-400">
                Acesse todas as ferramentas de gestão, treinos, finanças e configurações
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { id: 'treinos', label: 'Treinos Registrados', desc: 'Fichas e divisões de todos os alunos', icon: Dumbbell },
                { id: 'avaliacoes', label: 'Avaliações Físicas', desc: 'Laudos antropométricos e posturais', icon: Activity },
                { id: 'financeiro', label: 'Financeiro', desc: 'Receitas, despesas e fluxo mensal', icon: DollarSign },
                { id: 'pagamentos', label: 'Controle de Pagamentos', desc: 'Cobranças, baixa e auto-receita', icon: CreditCard },
                { id: 'planos', label: 'Planos de Consultoria', desc: 'Pacotes personalizados e preços', icon: Award },
                { id: 'metas', label: 'Metas dos Alunos', desc: 'Controle de %BF, peso e cargas', icon: Target },
                { id: 'anotacoes', label: 'Anotações Rápidas', desc: 'Notas e lembretes com fixação', icon: FileText },
                { id: 'checkin', label: 'Check-in de Alunos', desc: 'Registro diário de presenças', icon: CheckCircle2 },
                { id: 'mensagens', label: 'Mensagens WhatsApp', desc: 'Modelos e disparos inteligentes', icon: MessageSquare },
                { id: 'exercicios', label: 'Biblioteca de Exercícios', desc: '100+ exercícios com biomecânica', icon: BookOpen },
                { id: 'relatorios', label: 'Relatórios Avançados', desc: 'Gráficos e estatísticas 30 dias', icon: BarChart3 },
                { id: 'configuracoes', label: 'Configurações & Sair', desc: 'Backup, segurança e botão Sair', icon: Settings },
              ].map(item => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className="glass-card glass-card-hover rounded-3xl p-5 border border-zinc-800 flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold group-hover:bg-gold-gradient group-hover:text-zinc-950 transition">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-zinc-100 group-hover:text-amber-300 transition">
                          {item.label}
                        </h4>
                        <p className="text-xs text-zinc-400">{item.desc}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-amber-400 group-hover:translate-x-0.5 transition" />
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation Bar (Painel / Alunos / ➕ / Agenda / Mais) */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#0c0c10]/95 backdrop-blur-2xl border-t border-amber-500/25 px-2 py-1.5 flex items-center justify-around max-w-[440px] mx-auto rounded-t-3xl shadow-[0_-5px_25px_rgba(0,0,0,0.8)]">
        <button
          onClick={() => setActiveTab('painel')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition cursor-pointer ${
            activeTab === 'painel' ? 'text-amber-400 font-bold' : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Home className="w-5 h-5 stroke-[2.2] text-amber-400 fill-amber-400/20" />
          <span className="text-[10px] font-brand font-bold tracking-wide text-amber-400">Painel</span>
        </button>

        <button
          onClick={() => setActiveTab('alunos')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition cursor-pointer ${
            activeTab === 'alunos' ? 'text-amber-400 font-bold' : 'text-zinc-300 hover:text-zinc-100'
          }`}
        >
          <User className="w-5 h-5 stroke-[1.8]" />
          <span className="text-[10px] font-brand tracking-wide">Alunos</span>
        </button>

        {/* Central Prominent Add (+) Button */}
        <button
          onClick={() => setShowQuickActionDrawer(true)}
          className="w-12 h-12 -mt-5 rounded-full bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-400 flex items-center justify-center text-zinc-950 font-black shadow-[0_0_20px_rgba(212,175,55,0.4)] border border-amber-300/60 hover:scale-105 active:scale-95 transition cursor-pointer"
          title="Ações Rápidas"
        >
          <Plus className="w-6 h-6 text-zinc-950 stroke-[3]" />
        </button>

        <button
          onClick={() => setActiveTab('agenda')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition cursor-pointer ${
            activeTab === 'agenda' ? 'text-amber-400 font-bold' : 'text-zinc-300 hover:text-zinc-100'
          }`}
        >
          <Calendar className="w-5 h-5 stroke-[1.8]" />
          <span className="text-[10px] font-brand tracking-wide">Agenda</span>
        </button>

        <button
          onClick={() => setActiveTab('mais')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition cursor-pointer ${
            activeTab === 'mais' || ['treinos', 'avaliacoes', 'financeiro', 'pagamentos', 'planos', 'metas', 'anotacoes', 'checkin', 'mensagens', 'exercicios', 'relatorios', 'configuracoes'].includes(activeTab)
              ? 'text-amber-400 font-bold'
              : 'text-zinc-300 hover:text-zinc-100'
          }`}
        >
          <LayoutGrid className="w-5 h-5 stroke-[1.8]" />
          <span className="text-[10px] font-brand tracking-wide">Mais</span>
        </button>
      </nav>

      {/* Quick Action Drawer / Modal */}
      {showQuickActionDrawer && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-sm bg-[#121218] border border-amber-500/30 rounded-3xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                Ações Rápidas do Painel NM
              </span>
              <button
                onClick={() => setShowQuickActionDrawer(false)}
                className="p-1 text-zinc-400 hover:text-zinc-100 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => {
                  setShowQuickActionDrawer(false);
                  setEditingStudent(null);
                  setShowStudentModal(true);
                }}
                className="w-full p-3 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-amber-500/40 text-left transition flex items-center gap-3 cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <UserPlus className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-100">Cadastrar Novo Aluno</h4>
                  <p className="text-[10px] text-zinc-400">Criar cadastro com dados e anamnese</p>
                </div>
              </button>

              <button
                onClick={() => {
                  setShowQuickActionDrawer(false);
                  setPreselectedStudentForAssessment(students[0]);
                  setShowAssessmentWizard(true);
                }}
                className="w-full p-3 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-amber-500/40 text-left transition flex items-center gap-3 cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Activity className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-100">Nova Avaliação Física 3D</h4>
                  <p className="text-[10px] text-zinc-400">Medidas, 4 fotos e parecer cruzado</p>
                </div>
              </button>

              <button
                onClick={() => {
                  setShowQuickActionDrawer(false);
                  setEditingWorkout(undefined);
                  setPreselectedStudentForWorkout(students[0]);
                  setIsBuildingWorkout(true);
                }}
                className="w-full p-3 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-amber-500/40 text-left transition flex items-center gap-3 cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
                  <Dumbbell className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-100">Montar Nova Ficha de Treino</h4>
                  <p className="text-[10px] text-zinc-400">Periodização completa (A, B, C, D...)</p>
                </div>
              </button>

              <button
                onClick={() => {
                  setShowQuickActionDrawer(false);
                  setActiveTab('checkin');
                }}
                className="w-full p-3 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-amber-500/40 text-left transition flex items-center gap-3 cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-100">Registrar Check-in Diário</h4>
                  <p className="text-[10px] text-zinc-400">Presença do aluno na academia</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Student Form Modal */}
      <StudentFormModal
        isOpen={showStudentModal}
        onClose={() => {
          setShowStudentModal(false);
          setEditingStudent(null);
        }}
        student={editingStudent || undefined}
        onSave={handleSaveStudent}
      />

      {/* Assessment Wizard Modal */}
      <AssessmentWizardModal
        isOpen={showAssessmentWizard}
        onClose={() => {
          setShowAssessmentWizard(false);
          setPreselectedStudentForAssessment(undefined);
        }}
        students={students}
        preselectedStudent={preselectedStudentForAssessment}
        onSave={handleSaveAssessment}
      />

      {/* Assessment Report Modal */}
      {viewingAssessment && (
        <AssessmentReportModal
          isOpen={true}
          onClose={() => setViewingAssessment(null)}
          assessment={viewingAssessment}
          student={students.find(s => s.id === viewingAssessment.studentId)}
          onShareWhatsApp={() => {
            const student = students.find(s => s.id === viewingAssessment.studentId);
            if (student) handleOpenShare(student, viewingAssessment, undefined);
          }}
        />
      )}

      {/* Workout Sheet Modal */}
      {viewingWorkout && (
        <WorkoutSheetModal
          isOpen={true}
          onClose={() => setViewingWorkout(null)}
          workout={viewingWorkout}
          student={students.find(s => s.id === viewingWorkout.studentId)}
          onShareWhatsApp={() => {
            const student = students.find(s => s.id === viewingWorkout.studentId);
            if (student) handleOpenShare(student, undefined, viewingWorkout);
          }}
        />
      )}

      {/* WhatsApp Share Modal with Checkboxes (Physical Assessment and/or Workout Sheet) */}
      {shareTargetStudent && (
        <WhatsAppShareModal
          isOpen={showWhatsAppShareModal}
          onClose={() => {
            setShowWhatsAppShareModal(false);
            setShareTargetStudent(null);
          }}
          student={shareTargetStudent}
          assessment={shareTargetAssessment || assessments.find(a => a.studentId === shareTargetStudent.id)}
          workout={shareTargetWorkout || workouts.find(w => w.studentId === shareTargetStudent.id)}
        />
      )}

      {/* Go Backend + PostgreSQL Architecture Guide Modal */}
      <GoPostgresModal
        isOpen={showGoGuideModal}
        onClose={() => setShowGoGuideModal(false)}
      />
    </div>
  );
}
