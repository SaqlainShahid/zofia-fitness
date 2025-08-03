import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Crown } from 'lucide-react-native';
import colors from '@/constants/colors';

interface PremiumBadgeProps {
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
}

export default function PremiumBadge({ size = 'medium', showText = true }: PremiumBadgeProps) {
  const iconSize = size === 'small' ? 12 : size === 'medium' ? 16 : 20;
  const fontSize = size === 'small' ? 10 : size === 'medium' ? 12 : 14;

  return (
    <View style={[styles.container, styles[size]]}>
      <Crown size={iconSize} color={colors.white} />
      {showText && (
        <Text style={[styles.text, { fontSize }]}>
          PREMIUM
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  small: {
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  medium: {
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  large: {
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  text: {
    color: colors.white,
    fontWeight: '700' as const,
    marginLeft: 4,
    letterSpacing: 0.5,
  },
});