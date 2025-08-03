import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Apple, Clock, Target, Plus, Camera } from 'lucide-react-native';
import colors from '@/constants/colors';

export default function NutritionPlanScreen() {
  const dailyGoals = {
    calories: { current: 1850, target: 2200 },
    protein: { current: 120, target: 150 },
    carbs: { current: 180, target: 220 },
    fat: { current: 65, target: 80 },
  };

  const meals = [
    {
      id: 1,
      name: 'Breakfast',
      time: '8:00 AM',
      calories: 450,
      items: ['Oatmeal with berries', 'Greek yogurt', 'Coffee'],
    },
    {
      id: 2,
      name: 'Lunch',
      time: '12:30 PM',
      calories: 650,
      items: ['Grilled chicken salad', 'Quinoa', 'Avocado'],
    },
    {
      id: 3,
      name: 'Dinner',
      time: '7:00 PM',
      calories: 750,
      items: ['Salmon', 'Sweet potato', 'Steamed broccoli'],
    },
  ];

  const renderProgressBar = (current: number, target: number) => {
    const percentage = Math.min((current / target) * 100, 100);
    return (
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${percentage}%` }]} />
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Apple size={32} color={colors.primary} />
        <Text style={styles.title}>Nutrition Plan</Text>
        <Text style={styles.subtitle}>Track your daily nutrition goals</Text>
      </View>

      <View style={styles.goalsContainer}>
        <Text style={styles.sectionTitle}>Daily Goals</Text>
        <View style={styles.goalsGrid}>
          <View style={styles.goalCard}>
            <Text style={styles.goalLabel}>Calories</Text>
            <Text style={styles.goalValue}>
              {dailyGoals.calories.current}/{dailyGoals.calories.target}
            </Text>
            {renderProgressBar(dailyGoals.calories.current, dailyGoals.calories.target)}
          </View>
          <View style={styles.goalCard}>
            <Text style={styles.goalLabel}>Protein (g)</Text>
            <Text style={styles.goalValue}>
              {dailyGoals.protein.current}/{dailyGoals.protein.target}
            </Text>
            {renderProgressBar(dailyGoals.protein.current, dailyGoals.protein.target)}
          </View>
          <View style={styles.goalCard}>
            <Text style={styles.goalLabel}>Carbs (g)</Text>
            <Text style={styles.goalValue}>
              {dailyGoals.carbs.current}/{dailyGoals.carbs.target}
            </Text>
            {renderProgressBar(dailyGoals.carbs.current, dailyGoals.carbs.target)}
          </View>
          <View style={styles.goalCard}>
            <Text style={styles.goalLabel}>Fat (g)</Text>
            <Text style={styles.goalValue}>
              {dailyGoals.fat.current}/{dailyGoals.fat.target}
            </Text>
            {renderProgressBar(dailyGoals.fat.current, dailyGoals.fat.target)}
          </View>
        </View>
      </View>

      <View style={styles.mealsContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Meals</Text>
          <TouchableOpacity style={styles.scanButton}>
            <Camera size={20} color={colors.primary} />
            <Text style={styles.scanButtonText}>Scan Food</Text>
          </TouchableOpacity>
        </View>

        {meals.map((meal) => (
          <View key={meal.id} style={styles.mealCard}>
            <View style={styles.mealHeader}>
              <View>
                <Text style={styles.mealName}>{meal.name}</Text>
                <View style={styles.mealTime}>
                  <Clock size={14} color={colors.textLight} />
                  <Text style={styles.mealTimeText}>{meal.time}</Text>
                </View>
              </View>
              <View style={styles.mealCalories}>
                <Text style={styles.caloriesText}>{meal.calories}</Text>
                <Text style={styles.caloriesLabel}>cal</Text>
              </View>
            </View>
            <View style={styles.mealItems}>
              {meal.items.map((item, index) => (
                <Text key={index} style={styles.mealItem}>• {item}</Text>
              ))}
            </View>
            <TouchableOpacity style={styles.addFoodButton}>
              <Plus size={16} color={colors.primary} />
              <Text style={styles.addFoodText}>Add Food</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.createPlanButton}>
        <Target size={20} color={colors.surface} />
        <Text style={styles.createPlanText}>Create Custom Plan</Text>
      </TouchableOpacity>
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
  goalsContainer: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  goalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  goalCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    width: '48%',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  goalLabel: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 4,
  },
  goalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  mealsContainer: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  scanButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  mealCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  mealName: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  mealTime: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  mealTimeText: {
    fontSize: 14,
    color: colors.textLight,
    marginLeft: 4,
  },
  mealCalories: {
    alignItems: 'center',
  },
  caloriesText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  caloriesLabel: {
    fontSize: 12,
    color: colors.textLight,
  },
  mealItems: {
    marginBottom: 12,
  },
  mealItem: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 2,
  },
  addFoodButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  addFoodText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  createPlanButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    margin: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  createPlanText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});