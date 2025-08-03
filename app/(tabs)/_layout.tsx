import { Tabs } from "expo-router";
import React from "react";
import colors from "@/constants/colors";
import {
  WorkoutIcon,
  ChallengesIcon,
  ProfileIcon,
  NutritionIcon,
  PilatesIcon,
  SettingsIcon,
} from "@/components/TabIcons";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textLight,
        headerShown: true,
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: colors.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Workouts",
          headerShown: false,
          tabBarIcon: ({ focused }) => <WorkoutIcon focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="challenges"
        options={{
          title: "Challenges",
          tabBarIcon: ({ focused }) => <ChallengesIcon focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => <ProfileIcon focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="nutrition-plan"
        options={{
          title: "Nutrition",
          tabBarIcon: ({ focused }) => <NutritionIcon focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="pilates"
        options={{
          title: "Pilates",
          tabBarIcon: ({ focused }) => <PilatesIcon focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ focused }) => <SettingsIcon focused={focused} />,
        }}
      />
    </Tabs>
  );
}