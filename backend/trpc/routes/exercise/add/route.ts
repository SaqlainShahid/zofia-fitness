import { publicProcedure } from '../../../create-context';
import { z } from 'zod';
import { Exercise } from '../../../../../types/exercise';
import { EXERCISES_DATABASE } from '../../../../../constants/exercises';

const exerciseInputSchema = z.object({
  id: z.string(),
  version: z.string(),
  type: z.enum(['cardio', 'strength', 'flexibility', 'balance']),
  description: z.string(),
  mets: z.number().positive(),
  public: z.boolean(),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
  equipment: z.array(z.string()).optional(),
  muscleGroups: z.array(z.string()).optional(),
  instructions: z.array(z.string()).optional(),
});

export const addExerciseProcedure = publicProcedure
  .input(exerciseInputSchema)
  .mutation(async ({ input }: { input: z.infer<typeof exerciseInputSchema> }) => {
    console.log('Adding new exercise:', input);
    
    // Check if exercise already exists
    const existingExercise = EXERCISES_DATABASE.find(ex => ex.id === input.id);
    if (existingExercise) {
      console.log('Exercise already exists, updating version');
      // Update existing exercise
      const index = EXERCISES_DATABASE.findIndex(ex => ex.id === input.id);
      EXERCISES_DATABASE[index] = { ...input };
      return {
        success: true,
        exercise: EXERCISES_DATABASE[index],
        message: 'Exercise updated successfully',
      };
    }
    
    // Add new exercise
    const newExercise: Exercise = {
      ...input,
    };
    
    EXERCISES_DATABASE.push(newExercise);
    
    console.log(`Exercise added successfully. Total exercises: ${EXERCISES_DATABASE.length}`);
    
    return {
      success: true,
      exercise: newExercise,
      message: 'Exercise added successfully',
    };
  });