import { publicProcedure } from '../../../create-context';
import { z } from 'zod';
import { EXERCISES_DATABASE, getExercisesByType, getExercisesByMuscleGroup } from '../../../../../constants/exercises';

export const listExercisesProcedure = publicProcedure
  .input(z.object({
    type: z.enum(['cardio', 'strength', 'flexibility', 'balance']).optional(),
    muscleGroup: z.string().optional(),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
    limit: z.number().min(1).max(100).default(20),
    offset: z.number().min(0).default(0),
  }))
  .query(async ({ input }: { input: { type?: 'cardio' | 'strength' | 'flexibility' | 'balance'; muscleGroup?: string; difficulty?: 'beginner' | 'intermediate' | 'advanced'; limit: number; offset: number; } }) => {
    console.log('Fetching exercises with filters:', input);
    
    let exercises = [...EXERCISES_DATABASE];
    
    // Apply filters
    if (input.type) {
      exercises = getExercisesByType(input.type);
    }
    
    if (input.muscleGroup) {
      exercises = getExercisesByMuscleGroup(input.muscleGroup);
    }
    
    if (input.difficulty) {
      exercises = exercises.filter(exercise => exercise.difficulty === input.difficulty);
    }
    
    // Apply pagination
    const total = exercises.length;
    const paginatedExercises = exercises.slice(input.offset, input.offset + input.limit);
    
    console.log(`Returning ${paginatedExercises.length} exercises out of ${total} total`);
    
    return {
      exercises: paginatedExercises,
      total,
      hasMore: input.offset + input.limit < total,
    };
  });