export type SubscriptionStatus = 'free' | 'premium' | 'trial';

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: string;
  duration: string;
  features: string[];
  isPopular?: boolean;
}

export interface UserSubscription {
  status: SubscriptionStatus;
  plan?: SubscriptionPlan;
  expiresAt?: Date;
  trialEndsAt?: Date;
  isActive: boolean;
}

export interface SubscriptionContextType {
  subscription: UserSubscription;
  isLoading: boolean;
  startTrial: () => Promise<void>;
  subscribe: (planId: string) => Promise<void>;
  cancelSubscription: () => Promise<void>;
  restorePurchases: () => Promise<void>;
  checkSubscriptionStatus: () => Promise<void>;
  hasAccess: (feature: string) => boolean;
  checkTrialEndingReminder: () => void;
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'monthly_premium',
    name: 'Monthly Premium',
    price: '$9.99',
    duration: 'month',
    features: [
      'Full workout plans',
      'Meal plans & recipes',
      'Progress tracking',
      'Meditation & mindset',
      'Personalized programs',
      'Cycle syncing',
      'Premium support'
    ],
    isPopular: true
  }
];

export const PREMIUM_FEATURES = {
  FULL_WORKOUTS: 'full_workouts',
  MEAL_PLANS: 'meal_plans',
  PROGRESS_TRACKING: 'progress_tracking',
  MEDITATION: 'meditation',
  PERSONALIZED_PROGRAMS: 'personalized_programs',
  CYCLE_SYNCING: 'cycle_syncing'
} as const;

export type PremiumFeature = typeof PREMIUM_FEATURES[keyof typeof PREMIUM_FEATURES];