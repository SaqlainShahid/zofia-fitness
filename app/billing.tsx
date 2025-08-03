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
import { 
  Crown, 
  Calendar, 
  CreditCard, 
  RefreshCw, 
  AlertCircle,
  CheckCircle 
} from 'lucide-react-native';
import { useSubscription } from '@/contexts/SubscriptionContext';
import colors from '@/constants/colors';
import PremiumBadge from '@/components/PremiumBadge';

export default function BillingScreen() {
  const { 
    subscription, 
    cancelSubscription, 
    restorePurchases, 
    checkSubscriptionStatus,
    isLoading 
  } = useSubscription();
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const navigation = useRouter();

  const safeGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.back();
    } else {
      navigation.replace('/(tabs)');
    }
  };

  const handleCancelSubscription = () => {
    Alert.alert(
      'Cancel Subscription',
      'Are you sure you want to cancel your subscription? You will lose access to premium features at the end of your billing period.',
      [
        { text: 'Keep Subscription', style: 'cancel' },
        {
          text: 'Cancel',
          style: 'destructive',
          onPress: async () => {
            try {
              setActionLoading('cancel');
              await cancelSubscription();
              Alert.alert(
                'Subscription Cancelled',
                'Your subscription has been cancelled. You can resubscribe anytime.',
                [{ text: 'OK', onPress: safeGoBack }]
              );
            } catch (error) {
              Alert.alert('Error', 'Failed to cancel subscription. Please try again.');
            } finally {
              setActionLoading(null);
            }
          }
        }
      ]
    );
  };

  const handleRestorePurchases = async () => {
    try {
      setActionLoading('restore');
      await restorePurchases();
      Alert.alert('Success', 'Your purchases have been restored.');
    } catch (error) {
      Alert.alert('Error', 'Failed to restore purchases. Please try again.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleRefreshStatus = async () => {
    try {
      setActionLoading('refresh');
      await checkSubscriptionStatus();
    } catch (error) {
      Alert.alert('Error', 'Failed to refresh subscription status.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleUpgrade = () => {
    router.push('/paywall');
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = () => {
    switch (subscription.status) {
      case 'premium':
        return colors.success;
      case 'trial':
        return colors.accent;
      default:
        return colors.textLight;
    }
  };

  const getStatusText = () => {
    switch (subscription.status) {
      case 'premium':
        return 'Active Premium';
      case 'trial':
        return 'Free Trial';
      default:
        return 'Free Plan';
    }
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Billing & Subscription',
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
        }}
      />
      
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Current Plan Status */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <View style={styles.statusInfo}>
              <Text style={styles.statusTitle}>Current Plan</Text>
              <View style={styles.statusBadge}>
                <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
                <Text style={[styles.statusText, { color: getStatusColor() }]}>
                  {getStatusText()}
                </Text>
              </View>
            </View>
            {subscription.status !== 'free' && (
              <PremiumBadge size="small" />
            )}
          </View>

          {subscription.plan && (
            <View style={styles.planDetails}>
              <Text style={styles.planName}>{subscription.plan.name}</Text>
              <Text style={styles.planPrice}>{subscription.plan.price}/month</Text>
            </View>
          )}

          {subscription.expiresAt && (
            <View style={styles.expiryInfo}>
              <Calendar size={16} color={colors.textLight} />
              <Text style={styles.expiryText}>
                Renews on {formatDate(subscription.expiresAt)}
              </Text>
            </View>
          )}

          {subscription.trialEndsAt && (
            <View style={styles.expiryInfo}>
              <AlertCircle size={16} color={colors.accent} />
              <Text style={[styles.expiryText, { color: colors.accent }]}>
                Trial ends on {formatDate(subscription.trialEndsAt)}
              </Text>
            </View>
          )}
        </View>

        {/* Actions */}
        <View style={styles.actionsContainer}>
          {subscription.status === 'free' ? (
            <TouchableOpacity style={styles.upgradeButton} onPress={handleUpgrade}>
              <Crown size={20} color={colors.white} />
              <Text style={styles.upgradeButtonText}>Upgrade to Premium</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity 
              style={styles.manageButton}
              onPress={handleCancelSubscription}
              disabled={actionLoading === 'cancel'}
            >
              {actionLoading === 'cancel' ? (
                <ActivityIndicator color={colors.error} />
              ) : (
                <>
                  <CreditCard size={20} color={colors.error} />
                  <Text style={styles.manageButtonText}>Cancel Subscription</Text>
                </>
              )}
            </TouchableOpacity>
          )}

          <TouchableOpacity 
            style={styles.restoreButton}
            onPress={handleRestorePurchases}
            disabled={actionLoading === 'restore'}
          >
            {actionLoading === 'restore' ? (
              <ActivityIndicator color={colors.textLight} />
            ) : (
              <>
                <RefreshCw size={20} color={colors.textLight} />
                <Text style={styles.restoreButtonText}>Restore Purchases</Text>
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.refreshButton}
            onPress={handleRefreshStatus}
            disabled={actionLoading === 'refresh'}
          >
            {actionLoading === 'refresh' ? (
              <ActivityIndicator color={colors.primary} />
            ) : (
              <>
                <RefreshCw size={20} color={colors.primary} />
                <Text style={styles.refreshButtonText}>Refresh Status</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Premium Features */}
        {subscription.status !== 'free' && (
          <View style={styles.featuresCard}>
            <Text style={styles.featuresTitle}>Your Premium Features</Text>
            {subscription.plan?.features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <CheckCircle size={16} color={colors.success} />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Support Info */}
        <View style={styles.supportCard}>
          <Text style={styles.supportTitle}>Need Help?</Text>
          <Text style={styles.supportText}>
            If you have any questions about your subscription or billing, 
            please contact our support team.
          </Text>
          <TouchableOpacity style={styles.supportButton}>
            <Text style={styles.supportButtonText}>Contact Support</Text>
          </TouchableOpacity>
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
  statusCard: {
    backgroundColor: colors.white,
    margin: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  statusInfo: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: colors.text,
    marginBottom: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
  planDetails: {
    marginBottom: 16,
  },
  planName: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.text,
    marginBottom: 4,
  },
  planPrice: {
    fontSize: 24,
    fontWeight: '800' as const,
    color: colors.primary,
  },
  expiryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 12,
    borderRadius: 8,
  },
  expiryText: {
    fontSize: 14,
    color: colors.textLight,
    marginLeft: 8,
  },
  actionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  upgradeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 25,
    paddingVertical: 16,
    marginBottom: 12,
  },
  upgradeButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.white,
    marginLeft: 8,
  },
  manageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderRadius: 25,
    paddingVertical: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.error,
  },
  manageButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.error,
    marginLeft: 8,
  },
  restoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginBottom: 8,
  },
  restoreButtonText: {
    fontSize: 16,
    color: colors.textLight,
    marginLeft: 8,
  },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  refreshButtonText: {
    fontSize: 16,
    color: colors.primary,
    marginLeft: 8,
  },
  featuresCard: {
    backgroundColor: colors.white,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  featuresTitle: {
    fontSize: 18,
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
  supportCard: {
    backgroundColor: colors.surface,
    marginHorizontal: 20,
    marginBottom: 40,
    borderRadius: 16,
    padding: 20,
  },
  supportTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: colors.text,
    marginBottom: 12,
  },
  supportText: {
    fontSize: 14,
    color: colors.textLight,
    lineHeight: 20,
    marginBottom: 16,
  },
  supportButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  supportButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.white,
  },
});