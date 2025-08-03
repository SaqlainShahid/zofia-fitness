import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Heart, Play, Clock, Star, Users } from 'lucide-react-native';
import colors from '@/constants/colors';

export default function PilatesScreen() {
  const pilatesClasses = [
    {
      id: 1,
      title: 'Morning Flow',
      instructor: 'Sarah Johnson',
      duration: '30 min',
      level: 'Beginner',
      rating: 4.8,
      participants: 1250,
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop',
    },
    {
      id: 2,
      title: 'Core Strength',
      instructor: 'Mike Chen',
      duration: '45 min',
      level: 'Intermediate',
      rating: 4.9,
      participants: 890,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
    },
    {
      id: 3,
      title: 'Flexibility Focus',
      instructor: 'Emma Wilson',
      duration: '25 min',
      level: 'All Levels',
      rating: 4.7,
      participants: 2100,
      image: 'https://images.unsplash.com/photo-1506629905607-d9c297d3d45b?w=300&h=200&fit=crop',
    },
    {
      id: 4,
      title: 'Advanced Flow',
      instructor: 'David Martinez',
      duration: '60 min',
      level: 'Advanced',
      rating: 4.9,
      participants: 650,
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=300&h=200&fit=crop',
    },
  ];

  const quickWorkouts = [
    { name: '5-Min Morning Stretch', duration: '5 min' },
    { name: 'Core Blast', duration: '10 min' },
    { name: 'Posture Perfect', duration: '15 min' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Heart size={32} color={colors.primary} />
        <Text style={styles.title}>Pilates Studio</Text>
        <Text style={styles.subtitle}>Strengthen your core and improve flexibility</Text>
      </View>

      <View style={styles.quickWorkoutsContainer}>
        <Text style={styles.sectionTitle}>Quick Workouts</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickWorkoutsList}>
          {quickWorkouts.map((workout, index) => (
            <TouchableOpacity key={index} style={styles.quickWorkoutCard}>
              <Play size={24} color={colors.primary} />
              <Text style={styles.quickWorkoutName}>{workout.name}</Text>
              <Text style={styles.quickWorkoutDuration}>{workout.duration}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.classesContainer}>
        <Text style={styles.sectionTitle}>Featured Classes</Text>
        {pilatesClasses.map((pilatesClass) => (
          <TouchableOpacity key={pilatesClass.id} style={styles.classCard}>
            <Image source={{ uri: pilatesClass.image }} style={styles.classImage} />
            <View style={styles.classContent}>
              <View style={styles.classHeader}>
                <Text style={styles.classTitle}>{pilatesClass.title}</Text>
                <View style={styles.levelBadge}>
                  <Text style={styles.levelText}>{pilatesClass.level}</Text>
                </View>
              </View>
              <Text style={styles.instructorName}>with {pilatesClass.instructor}</Text>
              
              <View style={styles.classStats}>
                <View style={styles.statItem}>
                  <Clock size={16} color={colors.textLight} />
                  <Text style={styles.statText}>{pilatesClass.duration}</Text>
                </View>
                <View style={styles.statItem}>
                  <Star size={16} color={colors.accent} />
                  <Text style={styles.statText}>{pilatesClass.rating}</Text>
                </View>
                <View style={styles.statItem}>
                  <Users size={16} color={colors.textLight} />
                  <Text style={styles.statText}>{pilatesClass.participants.toLocaleString()}</Text>
                </View>
              </View>
              
              <TouchableOpacity style={styles.playButton}>
                <Play size={16} color={colors.surface} />
                <Text style={styles.playButtonText}>Start Class</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.benefitsContainer}>
        <Text style={styles.sectionTitle}>Pilates Benefits</Text>
        <View style={styles.benefitsList}>
          <View style={styles.benefitItem}>
            <Heart size={20} color={colors.primary} />
            <Text style={styles.benefitText}>Improves core strength and stability</Text>
          </View>
          <View style={styles.benefitItem}>
            <Heart size={20} color={colors.primary} />
            <Text style={styles.benefitText}>Enhances flexibility and posture</Text>
          </View>
          <View style={styles.benefitItem}>
            <Heart size={20} color={colors.primary} />
            <Text style={styles.benefitText}>Reduces stress and promotes mindfulness</Text>
          </View>
          <View style={styles.benefitItem}>
            <Heart size={20} color={colors.primary} />
            <Text style={styles.benefitText}>Low-impact, joint-friendly exercise</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: colors.surface,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textLight,
    marginTop: 4,
    textAlign: 'center',
  },
  quickWorkoutsContainer: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  quickWorkoutsList: {
    flexDirection: 'row',
  },
  quickWorkoutCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginRight: 12,
    minWidth: 120,
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickWorkoutName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginTop: 8,
    textAlign: 'center',
  },
  quickWorkoutDuration: {
    fontSize: 12,
    color: colors.textLight,
    marginTop: 4,
  },
  classesContainer: {
    padding: 16,
  },
  classCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  classImage: {
    width: '100%',
    height: 150,
  },
  classContent: {
    padding: 16,
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  classTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
  },
  levelBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  levelText: {
    fontSize: 12,
    color: colors.surface,
    fontWeight: '600',
  },
  instructorName: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 12,
  },
  classStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 14,
    color: colors.textLight,
    marginLeft: 4,
  },
  playButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButtonText: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  benefitsContainer: {
    padding: 16,
  },
  benefitsList: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  benefitText: {
    fontSize: 14,
    color: colors.text,
    marginLeft: 12,
    flex: 1,
  },
});