import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Lock } from 'lucide-react-native';
import { useSubscription } from '@/contexts/SubscriptionContext';
import { PremiumFeature } from '@/types/subscription';
import colors from '@/constants/colors';
import PremiumBadge from './PremiumBadge';

// Analytics tracking utility
const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  console.log(`📊 Feature Gate Analytics: ${eventName}`, properties);
  // In a real app, this would send to Firebase Analytics, Mixpanel, etc.
};

interface FeatureGateProps {
  feature: PremiumFeature;
  children: React.ReactNode;
  fallback?: React.ReactNode;
  onUpgradePress?: () => void;
  showUpgradePrompt?: boolean;
}

export default function FeatureGate({ 
  feature, 
  children, 
  fallback,
  onUpgradePress,
  showUpgradePrompt = true 
}: FeatureGateProps) {
  const { hasAccess } = useSubscription();

  // Track feature gate impression
  React.useEffect(() => {
    if (!hasAccess(feature)) {
      trackEvent('feature_gate_shown', {
        feature,
        show_upgrade_prompt: showUpgradePrompt
      });
    }
  }, [feature, hasAccess, showUpgradePrompt]);

  if (hasAccess(feature)) {
    return <>{children}</>;
  }

  if (fallback) {
    return <>{fallback}</>;
  }

  if (!showUpgradePrompt) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.overlay}>
        <Lock size={32} color={colors.textLight} />
        <Text style={styles.title}>Premium Feature</Text>
        <Text style={styles.description}>
          Upgrade to premium to unlock this feature
        </Text>
        <TouchableOpacity 
          style={styles.upgradeButton}
          onPress={() => {
            trackEvent('feature_gate_upgrade_clicked', {
              feature
            });
            onUpgradePress?.();
          }}
        >
          <PremiumBadge size="small" />
          <Text style={styles.upgradeText}>Upgrade Now</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.blurredContent}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    padding: 20,
    borderRadius: 12,
  },
  blurredContent: {
    opacity: 0.3,
  },
  title: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: colors.text,
    marginTop: 12,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: colors.textLight,
    textAlign: 'center',
    marginBottom: 16,
  },
  upgradeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
  },
  upgradeText: {
    color: colors.white,
    fontWeight: '600' as const,
    marginLeft: 8,
  },
});