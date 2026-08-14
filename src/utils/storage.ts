import { 
  Student, 
  PhysicalAssessment, 
  WorkoutPlan, 
  ExerciseItem, 
  FinanceRecord, 
  StudentPayment, 
  TrainingPlan, 
  StudentGoal, 
  QuickNote, 
  StudentCheckIn, 
  MessageTemplate, 
  MessageHistoryItem, 
  Appointment 
} from '../types';

import {
  INITIAL_STUDENTS,
  INITIAL_ASSESSMENTS,
  INITIAL_WORKOUTS,
  INITIAL_EXERCISES,
  INITIAL_FINANCES,
  INITIAL_PAYMENTS,
  INITIAL_PLANS,
  INITIAL_GOALS,
  INITIAL_NOTES,
  INITIAL_CHECKINS,
  INITIAL_MESSAGE_TEMPLATES,
  INITIAL_MESSAGE_HISTORY,
  INITIAL_APPOINTMENTS
} from '../data/initialData';

const STORAGE_KEYS = {
  STUDENTS: 'nm_pt_students_v4',
  ASSESSMENTS: 'nm_pt_assessments_v4',
  WORKOUTS: 'nm_pt_workouts_v4',
  EXERCISES: 'nm_pt_exercises_v4',
  FINANCES: 'nm_pt_finances_v4',
  PAYMENTS: 'nm_pt_payments_v4',
  PLANS: 'nm_pt_plans_v4',
  GOALS: 'nm_pt_goals_v4',
  NOTES: 'nm_pt_notes_v4',
  CHECKINS: 'nm_pt_checkins_v4',
  TEMPLATES: 'nm_pt_templates_v4',
  MESSAGES: 'nm_pt_messages_v4',
  APPOINTMENTS: 'nm_pt_appointments_v4',
  AUTH: 'nm_pt_auth_v4'
};

function getOrSetDefault<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    if (!item || item === 'undefined' || item === 'null') {
      localStorage.setItem(key, JSON.stringify(defaultValue));
      return defaultValue;
    }
    const parsed = JSON.parse(item);
    if (parsed === null || parsed === undefined) {
      localStorage.setItem(key, JSON.stringify(defaultValue));
      return defaultValue;
    }
    if (Array.isArray(defaultValue) && !Array.isArray(parsed)) {
      localStorage.setItem(key, JSON.stringify(defaultValue));
      return defaultValue;
    }
    return parsed as T;
  } catch (error) {
    console.error(`Error loading storage key ${key}:`, error);
    return defaultValue;
  }
}

export function saveStorageItem<T>(keyName: keyof typeof STORAGE_KEYS, data: T): void {
  try {
    localStorage.setItem(STORAGE_KEYS[keyName], JSON.stringify(data));
  } catch (error) {
    console.error(`Failed to save ${keyName}:`, error);
  }
}

// Dedicated helpers used across views
export function getStoredStudents(): Student[] {
  return getOrSetDefault<Student[]>(STORAGE_KEYS.STUDENTS, INITIAL_STUDENTS as any);
}
export function saveStoredStudents(students: Student[]): void {
  saveStorageItem('STUDENTS', students);
}

export function getStoredAssessments(): PhysicalAssessment[] {
  return getOrSetDefault<PhysicalAssessment[]>(STORAGE_KEYS.ASSESSMENTS, INITIAL_ASSESSMENTS as any);
}
export function saveStoredAssessments(assessments: PhysicalAssessment[]): void {
  saveStorageItem('ASSESSMENTS', assessments);
}

export function getStoredWorkouts(): WorkoutPlan[] {
  return getOrSetDefault<WorkoutPlan[]>(STORAGE_KEYS.WORKOUTS, INITIAL_WORKOUTS as any);
}
export function saveStoredWorkouts(workouts: WorkoutPlan[]): void {
  saveStorageItem('WORKOUTS', workouts);
}

export function getStoredExercises(): ExerciseItem[] {
  return getOrSetDefault<ExerciseItem[]>(STORAGE_KEYS.EXERCISES, INITIAL_EXERCISES as any);
}
export function saveStoredExercises(exercises: ExerciseItem[]): void {
  saveStorageItem('EXERCISES', exercises);
}

export function getStoredFinances(): FinanceRecord[] {
  return getOrSetDefault<FinanceRecord[]>(STORAGE_KEYS.FINANCES, INITIAL_FINANCES as any);
}
export function saveStoredFinances(finances: FinanceRecord[]): void {
  saveStorageItem('FINANCES', finances);
}

export function getStoredPayments(): StudentPayment[] {
  return getOrSetDefault<StudentPayment[]>(STORAGE_KEYS.PAYMENTS, INITIAL_PAYMENTS as any);
}
export function saveStoredPayments(payments: StudentPayment[]): void {
  saveStorageItem('PAYMENTS', payments);
}

export function getStoredPlans(): TrainingPlan[] {
  return getOrSetDefault<TrainingPlan[]>(STORAGE_KEYS.PLANS, INITIAL_PLANS as any);
}
export function saveStoredPlans(plans: TrainingPlan[]): void {
  saveStorageItem('PLANS', plans);
}

export function getStoredGoals(): StudentGoal[] {
  return getOrSetDefault<StudentGoal[]>(STORAGE_KEYS.GOALS, INITIAL_GOALS as any);
}
export function saveStoredGoals(goals: StudentGoal[]): void {
  saveStorageItem('GOALS', goals);
}

export function getStoredNotes(): QuickNote[] {
  return getOrSetDefault<QuickNote[]>(STORAGE_KEYS.NOTES, INITIAL_NOTES as any);
}
export function saveStoredNotes(notes: QuickNote[]): void {
  saveStorageItem('NOTES', notes);
}

export function getStoredCheckins(): StudentCheckIn[] {
  return getOrSetDefault<StudentCheckIn[]>(STORAGE_KEYS.CHECKINS, INITIAL_CHECKINS as any);
}
export function saveStoredCheckins(checkins: StudentCheckIn[]): void {
  saveStorageItem('CHECKINS', checkins);
}

export function getStoredAppointments(): Appointment[] {
  return getOrSetDefault<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, INITIAL_APPOINTMENTS as any);
}
export function saveStoredAppointments(appointments: Appointment[]): void {
  saveStorageItem('APPOINTMENTS', appointments);
}

export function getAuthState(): boolean {
  return getOrSetDefault<boolean>(STORAGE_KEYS.AUTH, true);
}
export function setAuthState(authenticated: boolean): void {
  saveStorageItem('AUTH', authenticated);
}

export function resetToInitialState(): void {
  localStorage.clear();
}

export function exportAllDataAsJSON(): string {
  const data = {
    students: getStoredStudents(),
    assessments: getStoredAssessments(),
    workouts: getStoredWorkouts(),
    exercises: getStoredExercises(),
    finances: getStoredFinances(),
    payments: getStoredPayments(),
    plans: getStoredPlans(),
    goals: getStoredGoals(),
    notes: getStoredNotes(),
    checkins: getStoredCheckins(),
    appointments: getStoredAppointments()
  };
  return JSON.stringify(data, null, 2);
}
