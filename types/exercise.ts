export interface Exercise {
  id: string;
  version: string;
  type: 'cardio' | 'strength' | 'flexibility' | 'balance';
  description: string;
  mets: number;
  public: boolean;
  duration?: number; // in minutes
  calories?: number;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  equipment?: string[];
  muscleGroups?: string[];
  instructions?: string[];
}

export interface WorkoutSession {
  id: string;
  userId: string;
  exercises: ExerciseLog[];
  startTime: Date;
  endTime?: Date;
  totalCalories: number;
  totalDuration: number; // in minutes
  notes?: string;
}

export interface ExerciseLog {
  exerciseId: string;
  exercise: Exercise;
  duration: number; // in minutes
  calories: number;
  sets?: number;
  reps?: number;
  weight?: number; // in kg
  notes?: string;
}

export interface ExerciseStats {
  exerciseId: string;
  totalSessions: number;
  totalDuration: number;
  totalCalories: number;
  averageDuration: number;
  lastPerformed?: Date;
  personalBest?: {
    duration?: number;
    weight?: number;
    reps?: number;
  };
}