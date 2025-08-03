import React, { useEffect } from 'react';
import { AppState, AppStateStatus, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import {
  SubscriptionContextType,
  UserSubscription,
  SubscriptionStatus,
  SUBSCRIPTION_PLANS,
  PREMIUM_FEATURES,
  PremiumFeature
} from '@/types/subscription';

const SUBSCRIPTION_STORAGE_KEY = 'user_subscription';

// Analytics tracking utility
const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  console.log(`📊 Analytics Event: ${eventName}`, properties);
  // In a real app, this would send to Firebase Analytics, Mixpanel, etc.
};

export const [SubscriptionProvider, useSubscription] = createContextHook<SubscriptionContextType>(() => {
  const [subscription, setSubscription] = React.useState<UserSubscription>({
    status: 'free',
    isActive: false
  });
  const [isLoading, setIsLoading] = React.useState<boolean>(true);

  // Load subscription from storage on mount
  useEffect(() => {
    loadSubscriptionFromStorage();
  }, []);

  // Check subscription status when app becomes active
  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      if (nextAppState === 'active') {
        console.log('App became active, checking subscription status');
        checkSubscriptionStatus();
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => subscription?.remove();
  }, []);

  // Auto-refresh subscription status every 10 minutes when app is active
  useEffect(() => {
    const interval = setInterval(() => {
      if (AppState.currentState === 'active') {
        console.log('Auto-refreshing subscription status');
        checkSubscriptionStatus();
      }
    }, 10 * 60 * 1000); // 10 minutes

    return () => clearInterval(interval);
  }, []);

  const loadSubscriptionFromStorage = async () => {
    try {
      setIsLoading(true);
      const stored = await AsyncStorage.getItem(SUBSCRIPTION_STORAGE_KEY);
      if (stored) {
        try {
          const parsedSubscription = JSON.parse(stored);
          // Convert date strings back to Date objects
          if (parsedSubscription.expiresAt) {
            parsedSubscription.expiresAt = new Date(parsedSubscription.expiresAt);
          }
          if (parsedSubscription.trialEndsAt) {
            parsedSubscription.trialEndsAt = new Date(parsedSubscription.trialEndsAt);
          }
          
          // Check if subscription is still valid
          const now = new Date();
          const isExpired = parsedSubscription.expiresAt && parsedSubscription.expiresAt < now;
          const isTrialExpired = parsedSubscription.trialEndsAt && parsedSubscription.trialEndsAt < now;
          
          if (isExpired || isTrialExpired) {
            // Subscription expired, reset to free
            const freeSubscription: UserSubscription = {
              status: 'free',
              isActive: false
            };
            setSubscription(freeSubscription);
            await saveSubscriptionToStorage(freeSubscription);
          } else {
            setSubscription(parsedSubscription);
          }
        } catch (parseError) {
          console.error('Error parsing stored subscription:', parseError);
          // Reset to free if parsing fails
          const freeSubscription: UserSubscription = {
            status: 'free',
            isActive: false
          };
          setSubscription(freeSubscription);
          await saveSubscriptionToStorage(freeSubscription);
        }
      }
    } catch (error) {
      console.error('Error loading subscription from storage:', error);
      // Set default free subscription on error
      const freeSubscription: UserSubscription = {
        status: 'free',
        isActive: false
      };
      setSubscription(freeSubscription);
    } finally {
      setIsLoading(false);
    }
  };

  const saveSubscriptionToStorage = async (subscriptionData: UserSubscription) => {
    try {
      await AsyncStorage.setItem(SUBSCRIPTION_STORAGE_KEY, JSON.stringify(subscriptionData));
    } catch (error) {
      console.error('Error saving subscription to storage:', error);
    }
  };

  const startTrial = async () => {
    try {
      setIsLoading(true);
      
      // Create 7-day trial
      const trialEndsAt = new Date();
      trialEndsAt.setDate(trialEndsAt.getDate() + 7);
      
      const trialSubscription: UserSubscription = {
        status: 'trial',
        plan: SUBSCRIPTION_PLANS[0],
        trialEndsAt,
        isActive: true
      };
      
      setSubscription(trialSubscription);
      await saveSubscriptionToStorage(trialSubscription);
      
      console.log('Trial started successfully');
      trackEvent('trial_started', {
        plan_id: SUBSCRIPTION_PLANS[0].id,
        trial_duration_days: 7
      });
    } catch (error) {
      console.error('Error starting trial:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const subscribe = async (planId: string) => {
    try {
      setIsLoading(true);
      
      const plan = SUBSCRIPTION_PLANS.find(p => p.id === planId);
      if (!plan) {
        throw new Error('Plan not found');
      }
      
      // Create subscription (expires in 30 days for monthly)
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 30);
      
      const premiumSubscription: UserSubscription = {
        status: 'premium',
        plan,
        expiresAt,
        isActive: true
      };
      
      setSubscription(premiumSubscription);
      await saveSubscriptionToStorage(premiumSubscription);
      
      console.log('Subscription activated successfully');
      trackEvent('subscription_activated', {
        plan_id: planId,
        plan_name: plan.name,
        price: plan.price
      });
    } catch (error) {
      console.error('Error subscribing:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const cancelSubscription = async () => {
    try {
      setIsLoading(true);
      
      const freeSubscription: UserSubscription = {
        status: 'free',
        isActive: false
      };
      
      setSubscription(freeSubscription);
      await saveSubscriptionToStorage(freeSubscription);
      
      console.log('Subscription cancelled successfully');
      trackEvent('subscription_cancelled', {
        previous_status: subscription.status,
        plan_id: subscription.plan?.id
      });
    } catch (error) {
      console.error('Error cancelling subscription:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const restorePurchases = async () => {
    try {
      setIsLoading(true);
      // In a real implementation, this would check with the app store
      // For now, we'll just reload from storage
      await loadSubscriptionFromStorage();
      console.log('Purchases restored');
      trackEvent('purchases_restored');
    } catch (error) {
      console.error('Error restoring purchases:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const checkSubscriptionStatus = async () => {
    await loadSubscriptionFromStorage();
  };

  // Check for trial ending reminder
  const checkTrialEndingReminder = () => {
    if (subscription.status === 'trial' && subscription.trialEndsAt) {
      const now = new Date();
      const trialEnd = subscription.trialEndsAt;
      const hoursUntilEnd = (trialEnd.getTime() - now.getTime()) / (1000 * 60 * 60);
      
      // Show reminder if trial ends in less than 24 hours
      if (hoursUntilEnd > 0 && hoursUntilEnd <= 24) {
        const daysLeft = Math.ceil(hoursUntilEnd / 24);
        trackEvent('trial_ending_reminder_shown', {
          hours_until_end: hoursUntilEnd,
          days_left: daysLeft
        });
        
        Alert.alert(
          'Trial Ending Soon',
          `Your free trial ends ${daysLeft === 1 ? 'tomorrow' : `in ${daysLeft} days`}. Upgrade now to continue enjoying premium features!`,
          [
            { 
              text: 'Maybe Later', 
              style: 'cancel',
              onPress: () => trackEvent('trial_reminder_dismissed')
            },
            { 
              text: 'Upgrade Now', 
              onPress: () => {
                trackEvent('trial_reminder_upgrade_clicked');
                console.log('Navigate to paywall');
              }
            }
          ]
        );
      }
    }
  };

  // Check trial reminder on app launch and periodically
  useEffect(() => {
    if (!isLoading) {
      checkTrialEndingReminder();
    }
  }, [subscription.status, subscription.trialEndsAt, isLoading]);

  const hasAccess = (feature: string): boolean => {
    if (!subscription.isActive) return false;
    
    // Trial and premium users have access to all features
    return subscription.status === 'trial' || subscription.status === 'premium';
  };

  return {
    subscription,
    isLoading,
    startTrial,
    subscribe,
    cancelSubscription,
    restorePurchases,
    checkSubscriptionStatus,
    hasAccess,
    checkTrialEndingReminder
  };
});