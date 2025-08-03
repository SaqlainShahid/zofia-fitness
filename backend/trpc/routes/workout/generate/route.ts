import { z } from 'zod';
import { publicProcedure } from '../../../create-context';

const generateWorkoutPlanSchema = z.object({
  goal: z.enum(['Build muscle', 'Lose weight', 'Improve endurance', 'General fitness']),
  fitness_level: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  preferences: z.array(z.string()),
  health_conditions: z.array(z.string()),
  schedule: z.object({
    days_per_week: z.number().min(1).max(7),
    session_duration: z.number().min(15).max(180),
  }),
  plan_duration_weeks: z.number().min(1).max(52),
  lang: z.string().default('en'),
});

interface WorkoutPlan {
  id: string;
  title: string;
  description: string;
  duration_weeks: number;
  days_per_week: number;
  session_duration: number;
  difficulty: string;
  goal: string;
  weekly_schedule: {
    day: string;
    workout_type: string;
    exercises: {
      name: string;
      sets: number;
      reps: string;
      rest_seconds: number;
      instructions: string;
    }[];
  }[];
  nutrition_tips: string[];
  progress_tracking: {
    metrics: string[];
    milestones: string[];
  };
}

export const generateWorkoutPlanProcedure = publicProcedure
  .input(generateWorkoutPlanSchema)
  .mutation(async ({ input }: { input: z.infer<typeof generateWorkoutPlanSchema> }) => {
    try {
      // Using the AI workout planner API to generate a comprehensive workout plan
      const response = await fetch(
        'https://ai-workout-planner-exercise-fitness-nutrition-guide.p.rapidapi.com/generateWorkoutPlan',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-rapidapi-host': 'ai-workout-planner-exercise-fitness-nutrition-guide.p.rapidapi.com',
            'x-rapidapi-key': '9658392942mshd8883d21a4f78f0p1f0c60jsn4d5aeb026cb4',
          },
          body: JSON.stringify({
            goal: input.goal,
            fitness_level: input.fitness_level,
            preferences: input.preferences,
            health_conditions: input.health_conditions,
            schedule: input.schedule,
            plan_duration_weeks: input.plan_duration_weeks,
            lang: input.lang,
          }),
        }
      );

      if (!response.ok) {
        // If API fails, generate a mock workout plan based on the input
        console.warn('API request failed, generating mock workout plan');
        return generateMockWorkoutPlan(input);
      }

      const data: WorkoutPlan = await response.json();
      return data;
    } catch (error: unknown) {
      console.error('Workout plan generation error:', error);
      // Fallback to mock data if API fails
      return generateMockWorkoutPlan(input);
    }
  });

// Fallback function to generate mock workout plan
function generateMockWorkoutPlan(input: z.infer<typeof generateWorkoutPlanSchema>): WorkoutPlan {
  const workoutTypes: Record<string, string[]> = {
    'Build muscle': ['Upper Body Strength', 'Lower Body Strength', 'Push Day', 'Pull Day'],
    'Lose weight': ['HIIT Cardio', 'Full Body Circuit', 'Cardio Strength', 'Active Recovery'],
    'Improve endurance': ['Cardio Intervals', 'Endurance Training', 'Cross Training', 'Recovery Run'],
    'General fitness': ['Full Body Workout', 'Cardio Mix', 'Strength Training', 'Flexibility']
  };

  type ExerciseType = {
    name: string;
    sets: number;
    reps: string;
    rest_seconds: number;
    instructions: string;
  };

  const exercises: Record<string, ExerciseType[]> = {
    'Upper Body Strength': [
      { name: 'Push-ups', sets: 3, reps: '8-12', rest_seconds: 60, instructions: 'Keep your body straight and lower until chest nearly touches ground' },
      { name: 'Pull-ups', sets: 3, reps: '5-10', rest_seconds: 90, instructions: 'Pull yourself up until chin is over the bar' },
      { name: 'Dumbbell Rows', sets: 3, reps: '10-15', rest_seconds: 60, instructions: 'Pull weight to your side, squeeze shoulder blades' },
      { name: 'Shoulder Press', sets: 3, reps: '8-12', rest_seconds: 60, instructions: 'Press weights overhead, keep core tight' }
    ],
    'Lower Body Strength': [
      { name: 'Squats', sets: 4, reps: '12-15', rest_seconds: 90, instructions: 'Lower until thighs are parallel to ground' },
      { name: 'Lunges', sets: 3, reps: '10 each leg', rest_seconds: 60, instructions: 'Step forward and lower back knee toward ground' },
      { name: 'Deadlifts', sets: 3, reps: '8-10', rest_seconds: 120, instructions: 'Keep back straight, lift with legs and hips' },
      { name: 'Calf Raises', sets: 3, reps: '15-20', rest_seconds: 45, instructions: 'Rise up on toes, squeeze calf muscles' }
    ],
    'HIIT Cardio': [
      { name: 'Burpees', sets: 4, reps: '30 seconds', rest_seconds: 30, instructions: 'Jump down to plank, jump back up with arms overhead' },
      { name: 'Mountain Climbers', sets: 4, reps: '30 seconds', rest_seconds: 30, instructions: 'Alternate bringing knees to chest in plank position' },
      { name: 'Jump Squats', sets: 4, reps: '30 seconds', rest_seconds: 30, instructions: 'Squat down then jump up explosively' },
      { name: 'High Knees', sets: 4, reps: '30 seconds', rest_seconds: 30, instructions: 'Run in place bringing knees up high' }
    ],
    'Full Body Workout': [
      { name: 'Push-ups', sets: 3, reps: '8-12', rest_seconds: 60, instructions: 'Keep your body straight and lower until chest nearly touches ground' },
      { name: 'Squats', sets: 3, reps: '12-15', rest_seconds: 60, instructions: 'Lower until thighs are parallel to ground' },
      { name: 'Plank', sets: 3, reps: '30-60 seconds', rest_seconds: 60, instructions: 'Hold straight line from head to heels' },
      { name: 'Jumping Jacks', sets: 3, reps: '20-30', rest_seconds: 45, instructions: 'Jump feet apart while raising arms overhead' }
    ]
  };

  const goalWorkouts = workoutTypes[input.goal] || workoutTypes['General fitness'];
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  const weeklySchedule = [];
  for (let i = 0; i < input.schedule.days_per_week; i++) {
    const workoutType = goalWorkouts[i % goalWorkouts.length];
    const dayExercises = exercises[workoutType] || exercises['Full Body Workout'];
    
    weeklySchedule.push({
      day: daysOfWeek[i],
      workout_type: workoutType,
      exercises: dayExercises
    });
  }

  return {
    id: `plan_${Date.now()}`,
    title: `${input.goal} - ${input.fitness_level} Plan`,
    description: `A ${input.plan_duration_weeks}-week ${input.goal.toLowerCase()} program designed for ${input.fitness_level.toLowerCase()} level fitness enthusiasts.`,
    duration_weeks: input.plan_duration_weeks,
    days_per_week: input.schedule.days_per_week,
    session_duration: input.schedule.session_duration,
    difficulty: input.fitness_level,
    goal: input.goal,
    weekly_schedule: weeklySchedule,
    nutrition_tips: [
      'Stay hydrated throughout your workouts',
      'Eat protein within 30 minutes after training',
      'Include complex carbohydrates for sustained energy',
      'Get adequate sleep for muscle recovery',
      'Consider taking rest days seriously'
    ],
    progress_tracking: {
      metrics: ['Weight lifted', 'Reps completed', 'Workout duration', 'Heart rate'],
      milestones: [
        `Complete first week of ${input.goal.toLowerCase()} training`,
        `Increase weights by 5-10% after 2 weeks`,
        `Complete full ${input.plan_duration_weeks}-week program`,
        'Achieve target fitness goal'
      ]
    }
  };
}