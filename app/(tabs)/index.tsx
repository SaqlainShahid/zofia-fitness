import React, { useState } from "react";
import { StyleSheet, View, Text, TouchableOpacity, Dimensions, ScrollView, ImageBackground, Image } from "react-native";
import { ProgressCircle } from 'react-native-svg-charts';
import { Play, Flame, Clock, Activity, Award } from 'lucide-react-native';
import SubscriptionStatusModal from "@/components/SubscriptionStatusModal";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { PREMIUM_FEATURES } from "@/types/subscription";

const { width: screenWidth } = Dimensions.get('window');

// Type definitions
type StatData = {
  workouts: number;
  calories: number;
  minutes: number;
  streak: number;
};

type WorkoutLevel = {
  title: string;
  types: string;
  color: string;
  textColor: string;
  image: string;
};

type ProgressCardProps = {
  title: string;
  data: StatData;
  icon: React.ReactNode;
};

type WorkoutLevelCardProps = {
  title: string;
  types: string;
  color: string;
  textColor: string;
  image: string;
};

// Color constants
const COLORS = {
  primary: '#ff3b5c',
  white: '#ffffff',
  black: '#2d3436',
  gray: '#636e72',
  lightBg: '#f8f9fa',
  cardBg: 'rgba(255, 255, 255, 0.92)',
  overlay: 'rgba(0, 0, 0, 0.4)'
};

// Image URLs
const IMAGES = {
  headerBg: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  workoutImage: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  beginner: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
  intermediate: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
  advanced: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
};

const stats = {
  weekly: {
    workouts: 82,
    calories: 4500,
    minutes: 320,
    streak: 7
  },
  monthly: {
    workouts: 45,
    calories: 18500,
    minutes: 1250,
    streak: 21
  }
};

const workoutLevels: WorkoutLevel[] = [
  {
    title: "Beginner",
    types: "6 Workout Types",
    color: "#e3f2fd",
    textColor: "#0d47a1",
    image: IMAGES.beginner,
  },
  {
    title: "Intermediate",
    types: "8 Workout Types",
    color: "#fff3e0",
    textColor: "#e65100",
    image: IMAGES.intermediate,
  },
  {
    title: "Advanced",
    types: "10 Workout Types",
    color: "#fce4ec",
    textColor: "#880e4f",
    image: IMAGES.advanced,
  },
];

export default function GymDashboard() {
  const { hasAccess } = useSubscription();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState('');
  
  const handleWorkoutPress = () => {
    if (!hasAccess(PREMIUM_FEATURES.FULL_WORKOUTS)) {
      setSelectedFeature("Full Workouts");
      setShowUpgradeModal(true);
    } else {
      console.log("Viewing workout details");
    }
  };

  const ProgressCard = ({ title, data, icon }: ProgressCardProps) => (
    <View style={styles.progressCard}>
      <View style={styles.cardHeader}>
        {icon}
        <Text style={styles.cardTitle}>{title}</Text>
      </View>
      
      <View style={styles.progressGrid}>
        <View style={styles.progressItem}>
          <View style={styles.progressIconContainer}>
            <Activity size={16} color={COLORS.primary} />
          </View>
          <ProgressCircle
            style={styles.smallProgressCircle}
            progress={data.workouts/100}
            progressColor={COLORS.primary}
            strokeWidth={6}
            backgroundColor={'rgba(255,59,92,0.1)'}
          />
          <View style={styles.progressTextContainer}>
            <Text style={styles.progressValue}>{data.workouts}%</Text>
            <Text style={styles.progressLabel}>Workouts</Text>
          </View>
        </View>
        
        <View style={styles.progressItem}>
          <View style={styles.progressIconContainer}>
            <Flame size={16} color="#4a90e2" />
          </View>
          <ProgressCircle
            style={styles.smallProgressCircle}
            progress={data.calories/20000}
            progressColor={'#4a90e2'}
            strokeWidth={6}
            backgroundColor={'rgba(74,144,226,0.1)'}
          />
          <View style={styles.progressTextContainer}>
            <Text style={styles.progressValue}>{(data.calories/1000).toFixed(1)}k</Text>
            <Text style={styles.progressLabel}>Calories</Text>
          </View>
        </View>
        
        <View style={styles.progressItem}>
          <View style={styles.progressIconContainer}>
            <Clock size={16} color="#7ed321" />
          </View>
          <ProgressCircle
            style={styles.smallProgressCircle}
            progress={data.minutes/1500}
            progressColor={'#7ed321'}
            strokeWidth={6}
            backgroundColor={'rgba(126,211,33,0.1)'}
          />
          <View style={styles.progressTextContainer}>
            <Text style={styles.progressValue}>{data.minutes}</Text>
            <Text style={styles.progressLabel}>Minutes</Text>
          </View>
        </View>
        
        <View style={styles.progressItem}>
          <View style={styles.progressIconContainer}>
            <Award size={16} color="#bd10e0" />
          </View>
          <ProgressCircle
            style={styles.smallProgressCircle}
            progress={data.streak/30}
            progressColor={'#bd10e0'}
            strokeWidth={6}
            backgroundColor={'rgba(189,16,224,0.1)'}
          />
          <View style={styles.progressTextContainer}>
            <Text style={styles.progressValue}>{data.streak}</Text>
            <Text style={styles.progressLabel}>Day Streak</Text>
          </View>
        </View>
      </View>
    </View>
  );

  const WorkoutLevelCard = ({ title, types, color, textColor, image }: WorkoutLevelCardProps) => (
    <TouchableOpacity style={[styles.levelCard, { backgroundColor: color }]}>
      <View style={styles.levelTextContainer}>
        <Text style={[styles.levelTitle, { color: textColor }]}>{title}</Text>
        <Text style={styles.levelSubtitle}>{types}</Text>
      </View>
      <Image
        source={{ uri: image }}
        style={styles.levelImage}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <ImageBackground 
          source={{ uri: IMAGES.headerBg }} 
          style={styles.headerBackground}
          resizeMode="cover"
        >
          <View style={styles.headerOverlay}>
            <Text style={styles.greeting}>Welcome Back,</Text>
            <Text style={styles.userName}>Alex</Text>
            <Text style={styles.subtitle}>Your current fitness progress</Text>
          </View>
        </ImageBackground>

        <View style={styles.content}>
          <View style={styles.cardsContainer}>
            <ProgressCard 
              title="Weekly Stats" 
              data={stats.weekly} 
              icon={<Activity size={18} color={COLORS.primary} />} 
            />
            <ProgressCard 
              title="Monthly Stats" 
              data={stats.monthly} 
              icon={<Award size={18} color={COLORS.primary} />} 
            />
          </View>

          <View style={styles.featuredContainer}>
            <Text style={styles.sectionTitle}>Featured Workout</Text>
            <ImageBackground 
              source={{ uri: IMAGES.workoutImage }} 
              style={styles.workoutImage}
              borderRadius={12}
              resizeMode="cover"
            >
              <View style={styles.workoutOverlay}>
                <Text style={styles.workoutTitle}>Full Body Burn</Text>
                <Text style={styles.workoutSubtitle}>45 min • Advanced</Text>
                <TouchableOpacity
                  style={styles.startWorkoutButton}
                  onPress={handleWorkoutPress}
                >
                  <Play size={16} color={COLORS.white} />
                  <Text style={styles.startWorkoutText}>Start Now</Text>
                </TouchableOpacity>
              </View>
            </ImageBackground>
          </View>

          <View style={styles.levelsContainer}>
            {workoutLevels.map((item, index) => (
              <WorkoutLevelCard key={index} {...item} />
            ))}
          </View>
        </View>
      </ScrollView>

      <SubscriptionStatusModal
        visible={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        title="Premium Workout"
        message="This workout is only available for premium subscribers. Upgrade now to unlock all workouts!"
        feature={selectedFeature}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightBg,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  headerBackground: {
    height: 220,
    width: '100%',
    justifyContent: 'flex-end',
  },
  headerOverlay: {
    backgroundColor: COLORS.overlay,
    padding: 24,
    paddingBottom: 30,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.white,
    marginBottom: 4,
  },
  userName: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.white,
    opacity: 0.9,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    marginTop: 20,
  },
  progressCard: {
    width: (screenWidth - 50) / 2,
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.black,
    marginLeft: 8,
  },
  progressGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  progressItem: {
    width: '50%',
    alignItems: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  progressIconContainer: {
    position: 'absolute',
    top: 18,
    zIndex: 2,
    backgroundColor: COLORS.white,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  smallProgressCircle: {
    height: 60,
    width: 60,
    marginBottom: 8,
  },
  progressTextContainer: {
    alignItems: 'center',
  },
  progressValue: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.black,
  },
  progressLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
  },
  featuredContainer: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: 16,
  },
  workoutImage: {
    height: 180,
    width: '100%',
    justifyContent: 'flex-end',
    overflow: 'hidden',
    borderRadius: 12,
  },
  workoutOverlay: {
    backgroundColor: COLORS.overlay,
    padding: 20,
  },
  workoutTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: 4,
  },
  workoutSubtitle: {
    fontSize: 14,
    color: COLORS.white,
    opacity: 0.9,
    marginBottom: 16,
  },
  startWorkoutButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  startWorkoutText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  levelsContainer: {
    marginBottom: 40,
    gap: 16,
  },
  levelCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    height: 120,
  },
  levelTextContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  levelTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  levelSubtitle: {
    fontSize: 14,
    color: '#555',
  },
  levelImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
});