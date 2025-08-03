import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Stack } from 'expo-router';
import { Plus, Calendar, Users } from 'lucide-react-native';
import colors from '@/constants/colors';

interface MealPlan {
  id: string;
  name: string;
  duration: string;
  servings: number;
  calories: number;
  description: string;
  meals: string[];
}

const sampleMealPlans: MealPlan[] = [
  {
    id: '1',
    name: 'Mediterranean Diet',
    duration: '7 days',
    servings: 4,
    calories: 1800,
    description: 'Heart-healthy Mediterranean-inspired meals',
    meals: ['Greek Salad', 'Grilled Salmon', 'Quinoa Bowl', 'Hummus & Veggies']
  },
  {
    id: '2',
    name: 'High Protein Plan',
    duration: '5 days',
    servings: 2,
    calories: 2200,
    description: 'Muscle-building high protein meals',
    meals: ['Chicken Breast', 'Protein Smoothie', 'Lean Beef', 'Greek Yogurt']
  },
  {
    id: '3',
    name: 'Vegetarian Delight',
    duration: '7 days',
    servings: 3,
    calories: 1600,
    description: 'Plant-based nutritious meals',
    meals: ['Lentil Curry', 'Veggie Stir-fry', 'Chickpea Salad', 'Tofu Scramble']
  },
  {
    id: '4',
    name: 'Keto Friendly',
    duration: '14 days',
    servings: 2,
    calories: 1900,
    description: 'Low-carb, high-fat ketogenic meals',
    meals: ['Avocado Salad', 'Bacon & Eggs', 'Cauliflower Rice', 'Cheese Platter']
  },
];

export default function MealPlansScreen() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handlePlanPress = (planId: string) => {
    setSelectedPlan(planId);
    console.log(`Selected meal plan: ${planId}`);
  };

  const handleCreatePlan = () => {
    console.log('Create new meal plan');
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <Stack.Screen
          options={{
            title: 'Meal Plans',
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
          testID="meal-plans-scroll-view"
        >
          <View style={styles.header}>
            <Text style={styles.title}>Nutrition Planner</Text>
            <Text style={styles.subtitle}>Plan your meals for optimal nutrition</Text>
          </View>

          <TouchableOpacity 
            style={styles.createButton}
            onPress={handleCreatePlan}
            testID="create-meal-plan-button"
          >
            <Plus size={24} color={colors.white} />
            <Text style={styles.createButtonText}>Create New Meal Plan</Text>
          </TouchableOpacity>

          <View style={styles.plansContainer}>
            <Text style={styles.sectionTitle}>Your Meal Plans</Text>
            
            {sampleMealPlans.map((plan) => (
              <TouchableOpacity
                key={plan.id}
                style={[
                  styles.planCard,
                  selectedPlan === plan.id && styles.selectedPlanCard
                ]}
                onPress={() => handlePlanPress(plan.id)}
                testID={`meal-plan-${plan.id}`}
              >
                <View style={styles.planHeader}>
                  <Text style={styles.planName}>{plan.name}</Text>
                  <Text style={styles.planCalories}>{plan.calories} cal</Text>
                </View>
                
                <Text style={styles.planDescription}>{plan.description}</Text>
                
                <View style={styles.planDetails}>
                  <View style={styles.planDetail}>
                    <Calendar size={16} color={colors.textLight} />
                    <Text style={styles.planDetailText}>{plan.duration}</Text>
                  </View>
                  
                  <View style={styles.planDetail}>
                    <Users size={16} color={colors.textLight} />
                    <Text style={styles.planDetailText}>{plan.servings} servings</Text>
                  </View>
                </View>
                
                <View style={styles.mealsPreview}>
                  <Text style={styles.mealsTitle}>Sample Meals:</Text>
                  <Text style={styles.mealsText}>
                    {plan.meals.slice(0, 2).join(', ')}
                    {plan.meals.length > 2 && ` +${plan.meals.length - 2} more`}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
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
  header: {
    marginBottom: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textLight,
    textAlign: 'center',
  },
  createButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  createButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  plansContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  planCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedPlanCard: {
    borderColor: colors.primary,
    backgroundColor: '#FFF5F6',
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  planName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    flex: 1,
  },
  planCalories: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    backgroundColor: '#FFE4E8',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  planDescription: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 12,
    lineHeight: 20,
  },
  planDetails: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  planDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  planDetailText: {
    fontSize: 14,
    color: colors.textLight,
    marginLeft: 4,
  },
  mealsPreview: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 12,
  },
  mealsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  mealsText: {
    fontSize: 14,
    color: colors.textLight,
    lineHeight: 18,
  },
});