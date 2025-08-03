import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Activity, Clock, Zap, Target } from 'lucide-react-native';
import { Exercise } from '@/types/exercise';
import { calculateCalories } from '@/constants/exercises';
import colors from '@/constants/colors';

interface ExerciseCardProps {
  exercise: Exercise;
  onPress: (exercise: Exercise) => void;
  duration?: number; // in minutes
  userWeight?: number; // in kg
  showStats?: boolean;
  testID?: string;
}

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2; // 2 cards per row with margins

export default function ExerciseCard({ 
  exercise, 
  onPress, 
  duration = 30, 
  userWeight = 70,
  showStats = true,
  testID 
}: ExerciseCardProps) {
  const estimatedCalories = calculateCalories(exercise, duration, userWeight);
  
  const getTypeColor = (type: Exercise['type']) => {
    switch (type) {
      case 'cardio':
        return '#FF6B6B';
      case 'strength':
        return '#4ECDC4';
      case 'flexibility':
        return '#45B7D1';
      case 'balance':
        return '#96CEB4';
      default:
        return colors.primary;
    }
  };

  const getDifficultyColor = (difficulty?: string) => {
    switch (difficulty) {
      case 'beginner':
        return '#4CAF50';
      case 'intermediate':
        return '#FF9800';
      case 'advanced':
        return '#F44336';
      default:
        return '#9E9E9E';
    }
  };

  const formatMuscleGroups = (muscleGroups?: string[]) => {
    if (!muscleGroups || muscleGroups.length === 0) return 'Full body';
    return muscleGroups.slice(0, 2).map(group => 
      group.charAt(0).toUpperCase() + group.slice(1)
    ).join(', ');
  };

  return (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: getTypeColor(exercise.type) }]}
      onPress={() => onPress(exercise)}
      testID={testID}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title} numberOfLines={2}>
            {exercise.description}
          </Text>
          <View style={[styles.typeBadge, { backgroundColor: getTypeColor(exercise.type) }]}>
            <Text style={styles.typeBadgeText}>
              {exercise.type.toUpperCase()}
            </Text>
          </View>
        </View>
        
        {exercise.difficulty && (
          <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(exercise.difficulty) }]}>
            <Text style={styles.difficultyText}>
              {exercise.difficulty.charAt(0).toUpperCase() + exercise.difficulty.slice(1)}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.muscleGroups}>
        <Target size={14} color={colors.textSecondary} />
        <Text style={styles.muscleGroupsText}>
          {formatMuscleGroups(exercise.muscleGroups)}
        </Text>
      </View>

      {showStats && (
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Activity size={16} color={getTypeColor(exercise.type)} />
            <Text style={styles.statText}>
              {exercise.mets} METs
            </Text>
          </View>
          
          <View style={styles.statItem}>
            <Clock size={16} color={colors.textSecondary} />
            <Text style={styles.statText}>
              {duration}min
            </Text>
          </View>
          
          <View style={styles.statItem}>
            <Zap size={16} color='#FF6B6B' />
            <Text style={styles.statText}>
              {estimatedCalories} cal
            </Text>
          </View>
        </View>
      )}

      {exercise.equipment && exercise.equipment.length > 0 && (
        <View style={styles.equipment}>
          <Text style={styles.equipmentText}>
            Equipment: {exercise.equipment.slice(0, 2).join(', ')}\n            {exercise.equipment.length > 2 && `+${exercise.equipment.length - 2} more`}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: cardWidth,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    marginBottom: 12,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    flex: 1,
    marginRight: 8,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  typeBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.white,
  },
  difficultyBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.white,
  },
  muscleGroups: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  muscleGroupsText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: 6,
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  statText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: 4,
    fontWeight: '500',
  },
  equipment: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  equipmentText: {
    fontSize: 11,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
});