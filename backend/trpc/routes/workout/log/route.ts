import { publicProcedure } from '../../../create-context';
import { z } from 'zod';
import { WorkoutSession, ExerciseLog } from '../../../../../types/exercise';
import { getExerciseById, calculateCalories } from '../../../../../constants/exercises';

// In-memory storage for demo purposes
// In production, this would be stored in a database
const workoutSessions: WorkoutSession[] = [];
let sessionIdCounter = 1;

const exerciseLogSchema = z.object({
  exerciseId: z.string(),
  duration: z.number().positive(),
  sets: z.number().positive().optional(),
  reps: z.number().positive().optional(),
  weight: z.number().positive().optional(),
  notes: z.string().optional(),
});

export const logWorkoutProcedure = publicProcedure
  .input(z.object({
    userId: z.string(),
    exercises: z.array(exerciseLogSchema),
    notes: z.string().optional(),
    userWeight: z.number().positive().default(70), // kg
  }))
  .mutation(async ({ input }: { input: { userId: string; exercises: Array<{ exerciseId: string; duration: number; sets?: number; reps?: number; weight?: number; notes?: string; }>; notes?: string; userWeight: number; } }) => {
    console.log('Logging workout session:', input);
    
    const startTime = new Date();
    let totalCalories = 0;
    let totalDuration = 0;
    
    const exerciseLogs: ExerciseLog[] = [];
    
    // Process each exercise
    for (const exerciseInput of input.exercises) {
      const exercise = getExerciseById(exerciseInput.exerciseId);
      
      if (!exercise) {
        throw new Error(`Exercise with ID ${exerciseInput.exerciseId} not found`);
      }
      
      const calories = calculateCalories(exercise, exerciseInput.duration, input.userWeight);
      totalCalories += calories;
      totalDuration += exerciseInput.duration;
      
      const exerciseLog: ExerciseLog = {
        exerciseId: exerciseInput.exerciseId,
        exercise,
        duration: exerciseInput.duration,
        calories,
        sets: exerciseInput.sets,
        reps: exerciseInput.reps,
        weight: exerciseInput.weight,
        notes: exerciseInput.notes,
      };
      
      exerciseLogs.push(exerciseLog);
    }
    
    // Create workout session
    const workoutSession: WorkoutSession = {
      id: `session_${sessionIdCounter++}`,
      userId: input.userId,
      exercises: exerciseLogs,
      startTime,
      endTime: new Date(),
      totalCalories,
      totalDuration,
      notes: input.notes,
    };
    
    workoutSessions.push(workoutSession);
    
    console.log(`Workout logged successfully. Total calories: ${totalCalories}, Duration: ${totalDuration}min`);
    
    return {
      success: true,
      session: workoutSession,
      summary: {
        totalExercises: exerciseLogs.length,
        totalCalories,
        totalDuration,
        averageCaloriesPerMinute: Math.round(totalCalories / totalDuration),
      },
    };
  });

export const getWorkoutHistoryProcedure = publicProcedure
  .input(z.object({
    userId: z.string(),
    limit: z.number().min(1).max(50).default(10),
    offset: z.number().min(0).default(0),
  }))
  .query(async ({ input }: { input: { userId: string; limit: number; offset: number; } }) => {
    console.log('Fetching workout history for user:', input.userId);
    
    const userSessions = workoutSessions
      .filter(session => session.userId === input.userId)
      .sort((a, b) => b.startTime.getTime() - a.startTime.getTime());
    
    const total = userSessions.length;
    const paginatedSessions = userSessions.slice(input.offset, input.offset + input.limit);
    
    return {
      sessions: paginatedSessions,
      total,
      hasMore: input.offset + input.limit < total,
    };
  });