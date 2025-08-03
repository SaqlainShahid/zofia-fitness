import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Stack } from 'expo-router';
import { 
  Calendar, 
  Clock, 
  Target, 
  TrendingUp, 
  Play,
  CheckCircle,
  Info
} from 'lucide-react-native';
import colors from '@/constants/colors';
import { trpc } from '@/lib/trpc';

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

export default function WorkoutPlanScreen() {
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null);
  const [selectedDay, setSelectedDay] = useState<number>(0);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const generateWorkoutPlan = trpc.workout.generate.useMutation({
    onSuccess: (data: WorkoutPlan) => {
      setWorkoutPlan(data);
      setIsGenerating(false);
      console.log('Workout plan generated successfully:', data.title);
    },
    onError: (error: any) => {
      setIsGenerating(false);
      Alert.alert('Error', 'Failed to generate workout plan. Please try again.');
      console.error('Workout plan generation error:', error);
    },
  });

  const handleGeneratePlan = () => {
    setIsGenerating(true);
    
    // Using the parameters you provided
    const workoutParams = {
      goal: 'Build muscle' as const,
      fitness_level: 'Intermediate' as const,
      preferences: ['Weight training', 'Cardio'],
      health_conditions: ['None'],
      schedule: {
        days_per_week: 4,
        session_duration: 60,
      },
      plan_duration_weeks: 4,
      lang: 'en',
    };

    generateWorkoutPlan.mutate(workoutParams);
  };

  const handleStartWorkout = (dayIndex: number) => {
    if (workoutPlan) {
      const workout = workoutPlan.weekly_schedule[dayIndex];
      Alert.alert(
        'Start Workout',
        `Ready to start ${workout.workout_type}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Start', 
            onPress: () => {
              console.log(`Starting workout: ${workout.workout_type}`);
              // Here you could navigate to a workout session screen
            }
          }
        ]
      );
    }
  };

  if (!workoutPlan) {
    return (
      <View style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <Stack.Screen
            options={{
              title: 'Workout Plan Generator',
              headerStyle: {
                backgroundColor: colors.primary,
              },
              headerTintColor: colors.white,
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            }}
          />
          
          <View style={styles.emptyState}>
            <Target size={80} color={colors.primary} />
            <Text style={styles.emptyTitle}>Generate Your Workout Plan</Text>
            <Text style={styles.emptySubtitle}>
              Get a personalized 4-week muscle building program designed for intermediate level training
            </Text>
            
            <View style={styles.planPreview}>
              <View style={styles.previewItem}>
                <Calendar size={20} color={colors.primary} />
                <Text style={styles.previewText}>4 days per week</Text>
              </View>
              <View style={styles.previewItem}>
                <Clock size={20} color={colors.primary} />
                <Text style={styles.previewText}>60 minutes per session</Text>
              </View>
              <View style={styles.previewItem}>
                <TrendingUp size={20} color={colors.primary} />
                <Text style={styles.previewText}>Intermediate level</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.generateButton}
              onPress={handleGeneratePlan}
              disabled={isGenerating}
              testID="generate-workout-plan-button"
            >
              {isGenerating ? (
                <ActivityIndicator color={colors.white} size="small" />
              ) : (
                <Play size={24} color={colors.white} />
              )}
              <Text style={styles.generateButtonText}>
                {isGenerating ? 'Generating...' : 'Generate Workout Plan'}
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <Stack.Screen
          options={{
            title: workoutPlan.title,
            headerStyle: {
              backgroundColor: colors.primary,
            },
            headerTintColor: colors.white,
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
        
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          testID="workout-plan-scroll-view"
        >
          <View style={styles.planHeader}>
            <Text style={styles.planTitle}>{workoutPlan.title}</Text>
            <Text style={styles.planDescription}>{workoutPlan.description}</Text>
            
            <View style={styles.planStats}>
              <View style={styles.statItem}>
                <Calendar size={20} color={colors.primary} />
                <Text style={styles.statLabel}>{workoutPlan.duration_weeks} weeks</Text>
              </View>
              <View style={styles.statItem}>
                <Clock size={20} color={colors.primary} />
                <Text style={styles.statLabel}>{workoutPlan.session_duration} min</Text>
              </View>
              <View style={styles.statItem}>
                <Target size={20} color={colors.primary} />
                <Text style={styles.statLabel}>{workoutPlan.difficulty}</Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Weekly Schedule</Text>
            {workoutPlan.weekly_schedule.map((day, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.dayCard,
                  selectedDay === index && styles.selectedDayCard
                ]}
                onPress={() => setSelectedDay(index)}
                testID={`workout-day-${index}`}
              >
                <View style={styles.dayHeader}>
                  <Text style={styles.dayName}>{day.day}</Text>
                  <Text style={styles.workoutType}>{day.workout_type}</Text>
                </View>
                
                {selectedDay === index && (
                  <View style={styles.exercisesList}>
                    {day.exercises.map((exercise, exerciseIndex) => (
                      <View key={exerciseIndex} style={styles.exerciseItem}>
                        <Text style={styles.exerciseName}>{exercise.name}</Text>
                        <Text style={styles.exerciseDetails}>
                          {exercise.sets} sets × {exercise.reps} | Rest: {exercise.rest_seconds}s
                        </Text>
                        <Text style={styles.exerciseInstructions}>
                          {exercise.instructions}
                        </Text>
                      </View>
                    ))}
                    
                    <TouchableOpacity
                      style={styles.startWorkoutButton}
                      onPress={() => handleStartWorkout(index)}
                      testID={`start-workout-${index}`}
                    >
                      <Play size={20} color={colors.white} />
                      <Text style={styles.startWorkoutText}>Start Workout</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Nutrition Tips</Text>
            <View style={styles.tipsContainer}>
              {workoutPlan.nutrition_tips.map((tip, index) => (
                <View key={index} style={styles.tipItem}>
                  <CheckCircle size={16} color={colors.primary} />
                  <Text style={styles.tipText}>{tip}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Progress Tracking</Text>
            <View style={styles.progressContainer}>
              <Text style={styles.progressSubtitle}>Metrics to Track:</Text>
              {workoutPlan.progress_tracking.metrics.map((metric, index) => (
                <View key={index} style={styles.metricItem}>
                  <Info size={16} color={colors.textLight} />
                  <Text style={styles.metricText}>{metric}</Text>
                </View>
              ))}
              
              <Text style={styles.progressSubtitle}>Milestones:</Text>
              {workoutPlan.progress_tracking.milestones.map((milestone, index) => (
                <View key={index} style={styles.milestoneItem}>
                  <Target size={16} color={colors.primary} />
                  <Text style={styles.milestoneText}>{milestone}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFE4E8',
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 24,
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: colors.textLight,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  planPreview: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  previewItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  previewText: {
    fontSize: 16,
    color: colors.text,
    marginLeft: 12,
    fontWeight: '500',
  },
  generateButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minWidth: 200,
  },
  generateButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  planHeader: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  planTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  planDescription: {
    fontSize: 16,
    color: colors.textLight,
    lineHeight: 24,
    marginBottom: 20,
  },
  planStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 14,
    color: colors.text,
    marginTop: 4,
    fontWeight: '500',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  dayCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedDayCard: {
    borderColor: colors.primary,
    backgroundColor: '#FFF5F6',
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dayName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  workoutType: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '600',
    backgroundColor: '#FFE4E8',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  exercisesList: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  exerciseItem: {
    marginBottom: 16,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  exerciseDetails: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '600',
    marginBottom: 4,
  },
  exerciseInstructions: {
    fontSize: 14,
    color: colors.textLight,
    lineHeight: 20,
  },
  startWorkoutButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  startWorkoutText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  tipsContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tipText: {
    fontSize: 14,
    color: colors.text,
    marginLeft: 12,
    flex: 1,
    lineHeight: 20,
  },
  progressContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  progressSubtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
    marginTop: 8,
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  metricText: {
    fontSize: 14,
    color: colors.textLight,
    marginLeft: 12,
  },
  milestoneItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  milestoneText: {
    fontSize: 14,
    color: colors.text,
    marginLeft: 12,
    flex: 1,
    lineHeight: 20,
  },
});