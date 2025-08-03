import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Stack, router, useRouter } from 'expo-router';
import { X, Check, Crown, Star } from 'lucide-react-native';
import { useSubscription } from '@/contexts/SubscriptionContext';
import { SUBSCRIPTION_PLANS } from '@/types/subscription';
import colors from '@/constants/colors';
import PremiumBadge from '@/components/PremiumBadge';

// Analytics tracking utility
const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  console.log(`📊 Paywall Analytics: ${eventName}`, properties);
  // In a real app, this would send to Firebase Analytics, Mixpanel, etc.
};

export default function PaywallScreen() {
  const { startTrial, subscribe, restorePurchases, isLoading } = useSubscription();
  const [selectedPlan] = useState<string>(SUBSCRIPTION_PLANS[0].id);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const navigation = useRouter();

  const safeGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.back();
    } else {
      navigation.replace('/(tabs)');
    }
  };

  // Track paywall view on mount
  React.useEffect(() => {
    trackEvent('paywall_viewed', {
      plan_id: selectedPlan,
      timestamp: new Date().toISOString()
    });
  }, [selectedPlan]);

  const handleStartTrial = async () => {
    try {
      setActionLoading('trial');
      trackEvent('trial_button_clicked', {
        plan_id: selectedPlan
      });
      
      await startTrial();
      
      trackEvent('trial_conversion_success', {
        plan_id: selectedPlan
      });
      
      Alert.alert(
        'Trial Started!',
        'Your 7-day free trial has begun. Enjoy premium features!',
        [{ text: 'OK', onPress: safeGoBack }]
      );
    } catch (error) {
      trackEvent('trial_conversion_failed', {
        plan_id: selectedPlan,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      Alert.alert('Error', 'Failed to start trial. Please try again.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleSubscribe = async () => {
    try {
      setActionLoading('subscribe');
      trackEvent('subscribe_button_clicked', {
        plan_id: selectedPlan
      });
      
      await subscribe(selectedPlan);
      
      trackEvent('subscription_conversion_success', {
        plan_id: selectedPlan
      });
      
      Alert.alert(
        'Welcome to Premium!',
        'Your subscription is now active. Enjoy all premium features!',
        [{ text: 'OK', onPress: safeGoBack }]
      );
    } catch (error) {
      trackEvent('subscription_conversion_failed', {
        plan_id: selectedPlan,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      Alert.alert('Error', 'Failed to subscribe. Please try again.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleRestorePurchases = async () => {
    try {
      setActionLoading('restore');
      trackEvent('restore_purchases_clicked');
      
      await restorePurchases();
      
      trackEvent('restore_purchases_success');
      Alert.alert('Purchases Restored', 'Your previous purchases have been restored.');
    } catch (error) {
      trackEvent('restore_purchases_failed', {
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      Alert.alert('Error', 'Failed to restore purchases. Please try again.');
    } finally {
      setActionLoading(null);
    }
  };

  const plan = SUBSCRIPTION_PLANS.find(p => p.id === selectedPlan);

  return (
    <>
      <Stack.Screen
        options={{
          title: '',
          headerTransparent: true,
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => {
                trackEvent('paywall_closed');
                safeGoBack();
              }}
              style={styles.closeButton}
            >
              <X size={24} color={colors.text} />
            </TouchableOpacity>
          ),
        }}
      />
      
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.crownContainer}>
            <Crown size={48} color={colors.accent} />
          </View>
          <Text style={styles.title}>Unlock Premium</Text>
          <Text style={styles.subtitle}>
            Get unlimited access to all workouts, meal plans, and exclusive content
          </Text>
        </View>

        <View style={styles.featuresContainer}>
          <Text style={styles.featuresTitle}>What&apos;s Included:</Text>
          {plan?.features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Check size={20} color={colors.success} />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>

        <View style={styles.planContainer}>
          <View style={styles.planCard}>
            <View style={styles.planHeader}>
              <Text style={styles.planName}>{plan?.name}</Text>
              <PremiumBadge size='small' />
            </View>
            <Text style={styles.planPrice}>{plan?.price}</Text>
            <Text style={styles.planDuration}>per {plan?.duration}</Text>
            <View style={styles.trialBadge}>
              <Star size={16} color={colors.accent} />
              <Text style={styles.trialText}>7-day free trial</Text>
            </View>
          </View>
        </View>

        <View style={styles.socialProof}>
          <Text style={styles.socialProofText}>
            &quot;This app transformed my fitness journey! The personalized workouts and meal plans are incredible.&quot;
          </Text>
          <Text style={styles.socialProofAuthor}>- Sarah M., Premium Member</Text>
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={[styles.trialButton, actionLoading === 'trial' && styles.buttonDisabled]}
            onPress={handleStartTrial}
            disabled={isLoading || actionLoading !== null}
          >
            {actionLoading === 'trial' ? (
              <ActivityIndicator color={colors.white} />
            ) : (
              <>
                <Text style={styles.trialButtonText}>Start 7-Day Free Trial</Text>
                <Text style={styles.trialButtonSubtext}>Then {plan?.price}/{plan?.duration}</Text>
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.subscribeButton, actionLoading === 'subscribe' && styles.buttonDisabled]}
            onPress={handleSubscribe}
            disabled={isLoading || actionLoading !== null}
          >
            {actionLoading === 'subscribe' ? (
              <ActivityIndicator color={colors.primary} />
            ) : (
              <Text style={styles.subscribeButtonText}>Subscribe Now</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.restoreButton}
            onPress={handleRestorePurchases}
            disabled={isLoading || actionLoading !== null}
          >
            {actionLoading === 'restore' ? (
              <ActivityIndicator color={colors.textLight} />
            ) : (
              <Text style={styles.restoreButtonText}>Restore Purchases</Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            By subscribing, you agree to our Terms of Service and Privacy Policy.
            Cancel anytime in your account settings.
          </Text>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    alignItems: 'center',
    paddingTop: 100,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  crownContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '800' as const,
    color: colors.text,
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: colors.textLight,
    textAlign: 'center',
    lineHeight: 24,
  },
  featuresContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  featuresTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: colors.text,
    marginBottom: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 16,
    color: colors.text,
    marginLeft: 12,
    flex: 1,
  },
  planContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  planCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  planName: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: colors.text,
  },
  planPrice: {
    fontSize: 36,
    fontWeight: '800' as const,
    color: colors.primary,
  },
  planDuration: {
    fontSize: 16,
    color: colors.textLight,
    marginBottom: 12,
  },
  trialBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  trialText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: colors.accent,
    marginLeft: 6,
  },
  socialProof: {
    paddingHorizontal: 20,
    marginBottom: 40,
    backgroundColor: colors.surface,
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
  },
  socialProofText: {
    fontSize: 16,
    fontStyle: 'italic',
    color: colors.text,
    lineHeight: 24,
    marginBottom: 12,
  },
  socialProofAuthor: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: colors.textLight,
  },
  buttonsContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  trialButton: {
    backgroundColor: colors.primary,
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  trialButtonText: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: colors.white,
  },
  trialButtonSubtext: {
    fontSize: 14,
    color: colors.white,
    opacity: 0.8,
    marginTop: 2,
  },
  subscribeButton: {
    backgroundColor: colors.background,
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
    marginBottom: 12,
  },
  subscribeButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.primary,
  },
  restoreButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  restoreButtonText: {
    fontSize: 16,
    color: colors.textLight,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  footerText: {
    fontSize: 12,
    color: colors.textLight,
    textAlign: 'center',
    lineHeight: 18,
  },
});