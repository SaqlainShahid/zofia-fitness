import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Dimensions,
} from 'react-native';
import { X, Crown } from 'lucide-react-native';
import { router } from 'expo-router';
import colors from '@/constants/colors';
import PremiumBadge from './PremiumBadge';

// Analytics tracking utility
const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  console.log(`📊 Subscription Modal Analytics: ${eventName}`, properties);
  // In a real app, this would send to Firebase Analytics, Mixpanel, etc.
};

interface SubscriptionStatusModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  feature?: string;
}

const { width } = Dimensions.get('window');

export default function SubscriptionStatusModal({
  visible,
  onClose,
  title = 'Premium Feature',
  message = 'This feature is only available for premium subscribers.',
  feature
}: SubscriptionStatusModalProps) {
  
  // Track modal view
  React.useEffect(() => {
    if (visible) {
      trackEvent('subscription_modal_shown', {
        title,
        feature
      });
    }
  }, [visible, title, feature]);
  
  const handleUpgrade = () => {
    trackEvent('subscription_modal_upgrade_clicked', {
      title,
      feature
    });
    onClose();
    router.push('/paywall');
  };
  
  const handleClose = () => {
    trackEvent('subscription_modal_closed', {
      title,
      feature
    });
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
            <X size={20} color={colors.textLight} />
          </TouchableOpacity>
          
          <View style={styles.iconContainer}>
            <Crown size={40} color={colors.accent} />
          </View>
          
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          
          {feature && (
            <View style={styles.featureContainer}>
              <Text style={styles.featureLabel}>Feature:</Text>
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          )}
          
          <View style={styles.buttonsContainer}>
            <TouchableOpacity style={styles.upgradeButton} onPress={handleUpgrade}>
              <PremiumBadge size="small" showText={false} />
              <Text style={styles.upgradeButtonText}>Upgrade to Premium</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.cancelButton} onPress={handleClose}>
              <Text style={styles.cancelButtonText}>Maybe Later</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  container: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 24,
    width: width - 40,
    maxWidth: 400,
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: colors.text,
    textAlign: 'center',
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    color: colors.textLight,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
  },
  featureContainer: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    width: '100%',
    marginBottom: 24,
  },
  featureLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: colors.textLight,
    marginBottom: 4,
  },
  featureText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.text,
  },
  buttonsContainer: {
    width: '100%',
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
  cancelButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    color: colors.textLight,
  },
});