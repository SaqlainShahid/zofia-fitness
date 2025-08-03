import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Trophy, Target, Calendar, Award } from 'lucide-react-native';
import colors from '@/constants/colors';

export default function ChallengesScreen() {
  const challenges = [
    {
      id: 1,
      title: '30-Day Push-up Challenge',
      description: 'Complete 100 push-ups daily for 30 days',
      progress: 15,
      total: 30,
      reward: '500 points',
    },
    {
      id: 2,
      title: 'Weekly Cardio Goal',
      description: 'Complete 150 minutes of cardio this week',
      progress: 90,
      total: 150,
      reward: '200 points',
    },
    {
      id: 3,
      title: 'Strength Training Streak',
      description: 'Complete strength training 3 times this week',
      progress: 2,
      total: 3,
      reward: '300 points',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Trophy size={32} color={colors.primary} />
        <Text style={styles.title}>Challenges</Text>
        <Text style={styles.subtitle}>Push your limits and earn rewards</Text>
      </View>

      <View style={styles.challengesList}>
        {challenges.map((challenge) => (
          <View key={challenge.id} style={styles.challengeCard}>
            <View style={styles.challengeHeader}>
              <Target size={24} color={colors.primary} />
              <Text style={styles.challengeTitle}>{challenge.title}</Text>
            </View>
            <Text style={styles.challengeDescription}>{challenge.description}</Text>
            
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill, 
                    { width: `${(challenge.progress / challenge.total) * 100}%` }
                  ]} 
                />
              </View>
              <Text style={styles.progressText}>
                {challenge.progress}/{challenge.total}
              </Text>
            </View>
            
            <View style={styles.rewardContainer}>
              <Award size={16} color={colors.accent} />
              <Text style={styles.rewardText}>Reward: {challenge.reward}</Text>
            </View>
          </View>
        ))}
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
  },
  challengesList: {
    padding: 16,
  },
  challengeCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  challengeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  challengeTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginLeft: 8,
    flex: 1,
  },
  challengeDescription: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 16,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    marginRight: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  rewardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rewardText: {
    fontSize: 14,
    color: colors.accent,
    marginLeft: 4,
    fontWeight: '500',
  },
});