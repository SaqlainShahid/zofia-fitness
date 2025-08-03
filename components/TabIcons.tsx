import React from 'react';
import { Image, StyleSheet, View, Text } from 'react-native';

interface TabIconProps {
  focused: boolean;
  size?: number;
}

const iconSize = 28;

// Fallback component for when images fail to load
const FallbackIcon: React.FC<{ focused: boolean; size: number }> = ({ focused, size }) => (
  <View style={[styles.fallbackContainer, { width: size, height: size }]}>
    <Text style={[styles.fallbackText, { opacity: focused ? 1 : 0.6 }]}>●</Text>
  </View>
);

export const WorkoutIcon: React.FC<TabIconProps> = ({ focused, size = iconSize }) => (
  <Image
    source={{ uri: 'https://r2-pub.rork.com/generated-images/172ce86b-c513-40eb-86ab-aefc017e2557.png' }}
    style={[styles.icon, { width: size, height: size, opacity: focused ? 1 : 0.6 }]}
    resizeMode="contain"
    onError={() => console.log('WorkoutIcon failed to load')}
    defaultSource={require('@/assets/images/icon.png')}
  />
);

export const ChallengesIcon: React.FC<TabIconProps> = ({ focused, size = iconSize }) => (
  <Image
    source={{ uri: 'https://r2-pub.rork.com/generated-images/6f4fe6fe-02f5-4477-8f85-661833d8fec1.png' }}
    style={[styles.icon, { width: size, height: size, opacity: focused ? 1 : 0.6 }]}
    resizeMode="contain"
    onError={() => console.log('ChallengesIcon failed to load')}
    defaultSource={require('@/assets/images/icon.png')}
  />
);

export const ProfileIcon: React.FC<TabIconProps> = ({ focused, size = iconSize }) => (
  <Image
    source={{ uri: 'https://r2-pub.rork.com/generated-images/fdcce856-f4de-4c2e-912e-97ba47ca99e7.png' }}
    style={[styles.icon, { width: size, height: size, opacity: focused ? 1 : 0.6 }]}
    resizeMode="contain"
    onError={() => console.log('ProfileIcon failed to load')}
    defaultSource={require('@/assets/images/icon.png')}
  />
);

export const NutritionIcon: React.FC<TabIconProps> = ({ focused, size = iconSize }) => (
  <Image
    source={{ uri: 'https://r2-pub.rork.com/generated-images/eae1c972-acb1-400d-821c-d8e5b25c3f08.png' }}
    style={[styles.icon, { width: size, height: size, opacity: focused ? 1 : 0.6 }]}
    resizeMode="contain"
    onError={() => console.log('NutritionIcon failed to load')}
    defaultSource={require('@/assets/images/icon.png')}
  />
);

export const PilatesIcon: React.FC<TabIconProps> = ({ focused, size = iconSize }) => (
  <Image
    source={{ uri: 'https://r2-pub.rork.com/generated-images/dbf755f6-5b01-46a2-b6bf-bb4b491eac37.png' }}
    style={[styles.icon, { width: size, height: size, opacity: focused ? 1 : 0.6 }]}
    resizeMode="contain"
    onError={() => console.log('PilatesIcon failed to load')}
    defaultSource={require('@/assets/images/icon.png')}
  />
);

export const SettingsIcon: React.FC<TabIconProps> = ({ focused, size = iconSize }) => (
  <Image
    source={{ uri: 'https://r2-pub.rork.com/generated-images/c54057ac-8d8f-408b-8a8d-3b4f07f9fa19.png' }}
    style={[styles.icon, { width: size, height: size, opacity: focused ? 1 : 0.6 }]}
    resizeMode="contain"
    onError={() => console.log('SettingsIcon failed to load')}
    defaultSource={require('@/assets/images/icon.png')}
  />
);

const styles = StyleSheet.create({
  icon: {
    tintColor: undefined,
  },
  fallbackContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
  },
  fallbackText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
});