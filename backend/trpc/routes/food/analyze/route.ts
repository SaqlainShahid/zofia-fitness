import { z } from 'zod';
import { publicProcedure } from '../../../create-context';

const analyzeFoodSchema = z.object({
  imageUrl: z.string().url(),
  lang: z.string().default('en'),
});

interface FoodAnalysisResponse {
  foods?: {
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    confidence: number;
  }[];
  totalCalories?: number;
  totalProtein?: number;
  totalCarbs?: number;
  totalFat?: number;
  message?: string;
  error?: string;
}

export const analyzeFoodProcedure = publicProcedure
  .input(analyzeFoodSchema)
  .mutation(async ({ input }: { input: z.infer<typeof analyzeFoodSchema> }) => {
    try {
      const response = await fetch(
        `https://ai-workout-planner-exercise-fitness-nutrition-guide.p.rapidapi.com/analyzeFoodPlate?imageUrl=${encodeURIComponent(input.imageUrl)}&lang=${input.lang}&noqueue=1`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'x-rapidapi-host': 'ai-workout-planner-exercise-fitness-nutrition-guide.p.rapidapi.com',
            'x-rapidapi-key': '9658392942mshd8883d21a4f78f0p1f0c60jsn4d5aeb026cb4',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const data: FoodAnalysisResponse = await response.json();
      return data;
    } catch (error: unknown) {
      console.error('Food analysis error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to analyze food image';
      throw new Error(errorMessage);
    }
  });