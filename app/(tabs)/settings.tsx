import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { Settings as SettingsIcon, User, Bell, Shield, HelpCircle, LogOut, ChevronRight, CreditCard, Crown } from 'lucide-react-native';
import { router } from 'expo-router';
import { useSubscription } from '@/contexts/SubscriptionContext';
import colors from '@/constants/colors';
import PremiumBadge from '@/components/PremiumBadge';

export default function SettingsScreen() {
  const { subscription } = useSubscription();
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState<boolean>(false);
  const [autoSyncEnabled, setAutoSyncEnabled] = useState<boolean>(true);

  const settingsGroups = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Profile Settings', onPress: () => console.log('Profile Settings') },
        { 
          icon: CreditCard, 
          label: 'Billing & Subscription', 
          onPress: () => router.push('/billing'),
          showBadge: subscription.status !== 'free'
        },
        { icon: Shield, label: 'Privacy & Security', onPress: () => console.log('Privacy & Security') },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: Bell,
          label: 'Push Notifications',
          hasSwitch: true,
          value: notificationsEnabled,
          onToggle: setNotificationsEnabled,
        },
        {
          icon: SettingsIcon,
          label: 'Dark Mode',
          hasSwitch: true,
          value: darkModeEnabled,
          onToggle: setDarkModeEnabled,
        },
        {
          icon: SettingsIcon,
          label: 'Auto Sync',
          hasSwitch: true,
          value: autoSyncEnabled,
          onToggle: setAutoSyncEnabled,
        },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help & FAQ', onPress: () => console.log('Help & FAQ') },
        { icon: HelpCircle, label: 'Contact Support', onPress: () => console.log('Contact Support') },
      ],
    },
  ];

  const renderSettingItem = (item: any, index: number) => {
    const IconComponent = item.icon;
    
    if (item.hasSwitch) {
      return (
        <View key={index} style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <IconComponent size={20} color={colors.textLight} />
            <Text style={styles.settingLabel}>{item.label}</Text>
          </View>
          <Switch
            value={item.value}
            onValueChange={item.onToggle}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.surface}
          />
        </View>
      );
    }

    return (
      <TouchableOpacity key={index} style={styles.settingItem} onPress={item.onPress}>
        <View style={styles.settingLeft}>
          <IconComponent size={20} color={colors.textLight} />
          <Text style={styles.settingLabel}>{item.label}</Text>
          {item.showBadge && (
            <View style={styles.badgeContainer}>
              <PremiumBadge size="small" />
            </View>
          )}
        </View>
        <ChevronRight size={20} color={colors.textLight} />
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <SettingsIcon size={32} color={colors.primary} />
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Customize your app experience</Text>
        
        {subscription.status === 'free' && (
          <TouchableOpacity 
            style={styles.upgradePrompt}
            onPress={() => router.push('/paywall')}
          >
            <Crown size={20} color={colors.accent} />
            <Text style={styles.upgradeText}>Upgrade to Premium</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.settingsContainer}>
        {settingsGroups.map((group, groupIndex) => (
          <View key={groupIndex} style={styles.settingsGroup}>
            <Text style={styles.groupTitle}>{group.title}</Text>
            <View style={styles.groupItems}>
              {group.items.map((item, itemIndex) => renderSettingItem(item, itemIndex))}
            </View>
          </View>
        ))}

        <View style={styles.settingsGroup}>
          <View style={styles.groupItems}>
            <TouchableOpacity style={styles.logoutButton}>
              <LogOut size={20} color={colors.error} />
              <Text style={styles.logoutText}>Sign Out</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.appInfo}>
        <Text style={styles.appVersion}>Version 1.0.0</Text>
        <Text style={styles.appCopyright}>© 2024 Fitness App</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: colors.surface,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textLight,
    marginTop: 4,
  },
  settingsContainer: {
    padding: 16,
  },
  settingsGroup: {
    marginBottom: 24,
  },
  groupTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
    marginLeft: 4,
  },
  groupItems: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    color: colors.text,
    marginLeft: 12,
    flex: 1,
  },
  badgeContainer: {
    marginLeft: 8,
  },
  upgradePrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 16,
  },
  upgradeText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: colors.accent,
    marginLeft: 6,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    justifyContent: 'center',
  },
  logoutText: {
    fontSize: 16,
    color: colors.error,
    marginLeft: 8,
    fontWeight: '600',
  },
  appInfo: {
    alignItems: 'center',
    padding: 24,
    marginTop: 24,
  },
  appVersion: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 4,
  },
  appCopyright: {
    fontSize: 12,
    color: colors.textLight,
  },
});