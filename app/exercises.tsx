import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { Stack, router } from 'expo-router';
import { Search, Filter, Plus, Activity } from 'lucide-react-native';
import ExerciseCard from '@/components/ExerciseCard';
import { Exercise } from '@/types/exercise';
import { trpc } from '@/lib/trpc';
import colors from '@/constants/colors';

const { width } = Dimensions.get('window');

export default function ExercisesScreen() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedType, setSelectedType] = useState<Exercise['type'] | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'beginner' | 'intermediate' | 'advanced' | 'all'>('all');
  const [showFilters, setShowFilters] = useState<boolean>(false);

  const exercisesQuery = trpc.exercise.list.useQuery({
    type: selectedType === 'all' ? undefined : selectedType,
    difficulty: selectedDifficulty === 'all' ? undefined : selectedDifficulty,
    limit: 50,
  });

  const addExerciseMutation = trpc.exercise.add.useMutation({
    onSuccess: () => {
      exercisesQuery.refetch();
      Alert.alert('Success', 'Exercise added to your database!');
    },
    onError: (error: any) => {
      Alert.alert('Error', error.message);
    },
  });

  const filteredExercises = useMemo(() => {
    if (!exercisesQuery.data?.exercises) return [];
    
    return exercisesQuery.data.exercises.filter((exercise: Exercise) =>
      exercise.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exercise.muscleGroups?.some((group: string) => 
        group.toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
  }, [exercisesQuery.data?.exercises, searchQuery]);

  const handleExercisePress = (exercise: Exercise) => {
    Alert.alert(
      exercise.description,
      `Type: ${exercise.type}\nMETs: ${exercise.mets}\nDifficulty: ${exercise.difficulty || 'Not specified'}\n\nInstructions:\n${exercise.instructions?.join('\n• ') || 'No instructions available'}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Add to Workout', 
          onPress: () => {
            // Navigate to workout logging screen with this exercise
            console.log('Adding exercise to workout:', exercise.id);
          }
        },
      ]
    );
  };

  const handleAddCurlingExercise = () => {
    const curlingExercise = {
      id: "zXKDV84eqnio8a4n",
      version: "d980v43",
      type: "cardio" as const,
      description: "Curling",
      mets: 4,
      public: true,
      difficulty: 'intermediate' as const,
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
    };

    addExerciseMutation.mutate(curlingExercise);
  };

  const typeFilters: Array<{ key: Exercise['type'] | 'all'; label: string; color: string }> = [
    { key: 'all', label: 'All', color: colors.primary },
    { key: 'cardio', label: 'Cardio', color: '#FF6B6B' },
    { key: 'strength', label: 'Strength', color: '#4ECDC4' },
    { key: 'flexibility', label: 'Flexibility', color: '#45B7D1' },
    { key: 'balance', label: 'Balance', color: '#96CEB4' },
  ];

  const difficultyFilters: Array<{ key: 'beginner' | 'intermediate' | 'advanced' | 'all'; label: string }> = [
    { key: 'all', label: 'All Levels' },
    { key: 'beginner', label: 'Beginner' },
    { key: 'intermediate', label: 'Intermediate' },
    { key: 'advanced', label: 'Advanced' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Exercise Database',
          headerStyle: { backgroundColor: colors.primary },
          headerTintColor: colors.white,
          headerTitleStyle: { fontWeight: '600' },
        }}
      />

      {/* Search and Filter Header */}
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Search size={20} color={colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search exercises..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.textSecondary}
          />
        </View>
        
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowFilters(!showFilters)}
        >
          <Filter size={20} color={colors.primary} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddCurlingExercise}
          disabled={addExerciseMutation.isLoading}
        >
          <Plus size={20} color={colors.white} />
        </TouchableOpacity>
      </View>

      {/* Filters */}
      {showFilters && (
        <View style={styles.filtersContainer}>
          <Text style={styles.filterTitle}>Exercise Type</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
            {typeFilters.map((filter) => (
              <TouchableOpacity
                key={filter.key}
                style={[
                  styles.filterChip,
                  { backgroundColor: selectedType === filter.key ? filter.color : colors.white },
                  { borderColor: filter.color },
                ]}
                onPress={() => setSelectedType(filter.key)}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    { color: selectedType === filter.key ? colors.white : filter.color },
                  ]}
                >
                  {filter.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.filterTitle}>Difficulty</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
            {difficultyFilters.map((filter) => (
              <TouchableOpacity
                key={filter.key}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: selectedDifficulty === filter.key ? colors.primary : colors.white,
                    borderColor: colors.primary,
                  },
                ]}
                onPress={() => setSelectedDifficulty(filter.key)}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    { color: selectedDifficulty === filter.key ? colors.white : colors.primary },
                  ]}
                >
                  {filter.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Exercise List */}
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {exercisesQuery.isLoading ? (
          <View style={styles.loadingContainer}>
            <Activity size={32} color={colors.primary} />
            <Text style={styles.loadingText}>Loading exercises...</Text>
          </View>
        ) : (
          <>
            <View style={styles.statsHeader}>
              <Text style={styles.statsText}>
                {filteredExercises.length} exercise{filteredExercises.length !== 1 ? 's' : ''} found
              </Text>
            </View>

            <View style={styles.exerciseGrid}>
              {filteredExercises.map((exercise: Exercise) => (
                <ExerciseCard
                  key={exercise.id}
                  exercise={exercise}
                  onPress={handleExercisePress}
                  testID={`exercise-card-${exercise.id}`}
                />
              ))}
            </View>

            {filteredExercises.length === 0 && !exercisesQuery.isLoading && (
              <View style={styles.emptyContainer}>
                <Activity size={48} color={colors.textSecondary} />
                <Text style={styles.emptyTitle}>No exercises found</Text>
                <Text style={styles.emptyText}>
                  Try adjusting your search or filter criteria
                </Text>
              </View>
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: colors.textPrimary,
  },
  filterButton: {
    padding: 8,
    marginRight: 8,
  },
  addButton: {
    backgroundColor: colors.primary,
    padding: 8,
    borderRadius: 8,
  },
  filtersContainer: {
    backgroundColor: colors.white,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 8,
    marginTop: 8,
  },
  filterScroll: {
    marginBottom: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  statsHeader: {
    marginBottom: 16,
  },
  statsText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  exerciseGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 64,
  },
  loadingText: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 64,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});