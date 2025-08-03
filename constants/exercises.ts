import { Exercise } from '@/types/exercise';

export const EXERCISES_DATABASE: Exercise[] = [
  {
    id: "zXKDV84eqnio8a4n",
    version: "d980v43",
    type: "cardio",
    description: "Curling",
    mets: 4,
    public: true,
    difficulty: 'intermediate',
    equipment: ['dumbbells', 'barbell'],
    muscleGroups: ['biceps', 'forearms'],
    instructions: [
      'Stand with feet shoulder-width apart, holding weights at your sides',
      'Keep your elbows close to your body',
      'Slowly curl the weights up towards your shoulders',
      'Squeeze your biceps at the top of the movement',
      'Slowly lower the weights back to starting position',
      'Repeat for desired number of repetitions'
    ]
  },
  // Add more exercises here as needed
  {
    id: "cardio_running_001",
    version: "v1.0",
    type: "cardio",
    description: "Running",
    mets: 8,
    public: true,
    difficulty: 'beginner',
    equipment: [],
    muscleGroups: ['legs', 'glutes', 'core'],
    instructions: [
      'Start with a light warm-up walk',
      'Gradually increase pace to a comfortable running speed',
      'Maintain good posture with arms swinging naturally',
      'Land on the middle of your foot, not your heel',
      'Breathe rhythmically and stay hydrated'
    ]
  },
  {
    id: "strength_squats_001",
    version: "v1.0",
    type: "strength",
    description: "Squats",
    mets: 5,
    public: true,
    difficulty: 'beginner',
    equipment: [],
    muscleGroups: ['quadriceps', 'glutes', 'hamstrings', 'core'],
    instructions: [
      'Stand with feet shoulder-width apart',
      'Lower your body by bending your knees and hips',
      'Keep your chest up and back straight',
      'Go down until thighs are parallel to the floor',
      'Push through your heels to return to starting position'
    ]
  }
];

export const getExerciseById = (id: string): Exercise | undefined => {
  return EXERCISES_DATABASE.find(exercise => exercise.id === id);
};

export const getExercisesByType = (type: Exercise['type']): Exercise[] => {
  return EXERCISES_DATABASE.filter(exercise => exercise.type === type);
};

export const getExercisesByMuscleGroup = (muscleGroup: string): Exercise[] => {
  return EXERCISES_DATABASE.filter(exercise => 
    exercise.muscleGroups?.includes(muscleGroup.toLowerCase())
  );
};

export const calculateCalories = (exercise: Exercise, durationMinutes: number, weightKg: number = 70): number => {
  // Calories = METs × weight in kg × time in hours
  return Math.round(exercise.mets * weightKg * (durationMinutes / 60));
};