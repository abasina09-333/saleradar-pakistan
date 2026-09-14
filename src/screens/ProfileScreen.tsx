import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Switch, 
  Image 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { Header } from '../components/Header';
import { useApp } from '../context/AppContext';
import { CategoryType } from '../types';

const INTERESTS: { id: CategoryType; label: string }[] = [
  { id: 'women', label: "Women's Fashion" },
  { id: 'men', label: "Men's Fashion" },
  { id: 'kids', label: 'Kids & Juniors' },
  { id: 'shoes', label: 'Footwear & Shoes' },
  { id: 'accessories', label: 'Bags & Accessories' },
  { id: 'fragrances', label: 'Fragrances & Attars' },
];

export const ProfileScreen: React.FC = () => {
  const { 
    followedBrandIds, 
    savedSaleIds, 
    reminders, 
    userInterests, 
    setUserInterests, 
    notificationSettings, 
    updateNotificationSettings, 
    resetOnboarding,
    showToast 
  } = useApp();

  const reminderCount = Object.values(reminders).filter(Boolean).length;

  const toggleInterest = (id: CategoryType) => {
    if (userInterests.includes(id)) {
      setUserInterests(userInterests.filter(i => i !== id));
      showToast('Preference Updated', `Removed from your sale feed`, 'info');
    } else {
      setUserInterests([...userInterests, id]);
      showToast('Preference Updated', `Added to your sale feed`, 'success');
    }
  };

  return (
    <View style={styles.container}>
      <Header title="👤 Profile & Settings" showGreeting={false} showSearch={false} />

      <ScrollView 
        style={styles.scrollContainer} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* User Profile Card */}
        <View style={styles.profileCard}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80' }} 
            style={styles.avatarImage} 
          />
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>Ayesha Khan</Text>
            <Text style={styles.userLocation}>Lahore, Pakistan 🇵🇰</Text>
            <View style={styles.vipBadge}>
              <Ionicons name="sparkles" size={12} color={theme.colors.gold} />
              <Text style={styles.vipBadgeText}>SaleRadar Member</Text>
            </View>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{followedBrandIds.length}</Text>
            <Text style={styles.statLabel}>Followed Brands</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{savedSaleIds.length}</Text>
            <Text style={styles.statLabel}>Saved Sales</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{reminderCount}</Text>
            <Text style={styles.statLabel}>Reminders</Text>
          </View>
        </View>

        {/* Section: Fashion Interests */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>Your Fashion Interests</Text>
          <Text style={styles.sectionSubheading}>
            Select what you shop for to receive relevant sale notifications
          </Text>

          <View style={styles.chipsRow}>
            {INTERESTS.map(item => {
              const isSelected = userInterests.includes(item.id);
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.interestChip, isSelected && styles.interestChipSelected]}
                  onPress={() => toggleInterest(item.id)}
                  activeOpacity={0.8}
                >
                  <Ionicons 
                    name={isSelected ? 'checkmark-circle' : 'add-circle-outline'} 
                    size={16} 
                    color={isSelected ? theme.colors.textWhite : theme.colors.textSecondary} 
                  />
                  <Text style={[styles.interestChipText, isSelected && styles.interestChipTextSelected]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Section: Alert Preferences */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>Notification Preferences</Text>
          <Text style={styles.sectionSubheading}>Control when and how you receive sale updates</Text>

          <View style={styles.settingRow}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text style={styles.settingTitle}>🔥 Live Sales Alerts</Text>
              <Text style={styles.settingSub}>When followed brands start a new sale</Text>
            </View>
            <Switch
              value={notificationSettings.salesAlerts}
              onValueChange={val => updateNotificationSettings({ salesAlerts: val })}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              thumbColor={theme.colors.surface}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text style={styles.settingTitle}>⏰ Upcoming Reminders</Text>
              <Text style={styles.settingSub}>24 hours before a drop or flash sale</Text>
            </View>
            <Switch
              value={notificationSettings.upcomingReminders}
              onValueChange={val => updateNotificationSettings({ upcomingReminders: val })}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              thumbColor={theme.colors.surface}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text style={styles.settingTitle}>⚠️ Ending Soon Warnings</Text>
              <Text style={styles.settingSub}>Last day notice before prices revert</Text>
            </View>
            <Switch
              value={notificationSettings.endingSoonAlerts}
              onValueChange={val => updateNotificationSettings({ endingSoonAlerts: val })}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              thumbColor={theme.colors.surface}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text style={styles.settingTitle}>✨ New Collections</Text>
              <Text style={styles.settingSub}>Seasonal lookbooks and launch catalogs</Text>
            </View>
            <Switch
              value={notificationSettings.newCollections}
              onValueChange={val => updateNotificationSettings({ newCollections: val })}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              thumbColor={theme.colors.surface}
            />
          </View>
        </View>

        {/* Section: App Actions */}
        <View style={styles.sectionCard}>
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={resetOnboarding}
            activeOpacity={0.7}
          >
            <Ionicons name="refresh-circle-outline" size={22} color={theme.colors.primary} />
            <Text style={styles.menuItemText}>Replay Onboarding Tour</Text>
            <Ionicons name="chevron-forward" size={16} color={theme.colors.textMuted} />
          </TouchableOpacity>

          <View style={styles.menuDivider} />

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => showToast('Feedback Submitted', 'Thank you for helping us improve SaleRadar Pakistan!', 'success')}
            activeOpacity={0.7}
          >
            <Ionicons name="chatbox-ellipses-outline" size={20} color={theme.colors.textSecondary} />
            <Text style={styles.menuItemText}>Suggest a Fashion Brand</Text>
            <Ionicons name="chevron-forward" size={16} color={theme.colors.textMuted} />
          </TouchableOpacity>

          <View style={styles.menuDivider} />

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => showToast('SaleRadar Pakistan v1.0.0', 'Built for Pakistani fashion lovers.', 'info')}
            activeOpacity={0.7}
          >
            <Ionicons name="information-circle-outline" size={20} color={theme.colors.textSecondary} />
            <Text style={styles.menuItemText}>About SaleRadar Pakistan</Text>
            <Ionicons name="chevron-forward" size={16} color={theme.colors.textMuted} />
          </TouchableOpacity>
        </View>

        {/* Footer Disclaimer */}
        <View style={styles.footerInfo}>
          <Text style={styles.footerAppName}>SaleRadar Pakistan</Text>
          <Text style={styles.footerTagline}>Never Miss a Sale.</Text>
          <Text style={styles.footerLegal}>
            SaleRadar aggregates sales & collections from official brand portals. All trademarks and brand assets belong to their respective owners.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: theme.spacing.lg,
    paddingBottom: 32,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.md,
    ...theme.shadows.card,
  },
  avatarImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 14,
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  userLocation: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  vipBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: theme.borderRadius.full,
    marginTop: 6,
    alignSelf: 'flex-start',
    gap: 4,
  },
  vipBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  statsGrid: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.lg,
    alignItems: 'center',
    ...theme.shadows.subtle,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '900',
    color: theme.colors.primary,
  },
  statLabel: {
    fontSize: 11,
    color: theme.colors.textMuted,
    fontWeight: '600',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: theme.colors.borderLight,
  },
  sectionCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.subtle,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  sectionSubheading: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 2,
    marginBottom: 14,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceSecondary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: 6,
  },
  interestChipSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  interestChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },
  interestChipTextSelected: {
    color: theme.colors.textWhite,
    fontWeight: '700',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
  },
  settingTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  settingSub: {
    fontSize: 11,
    color: theme.colors.textSecondary,
    marginTop: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  menuItemText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    flex: 1,
  },
  menuDivider: {
    height: 1,
    backgroundColor: theme.colors.borderLight,
  },
  footerInfo: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
  },
  footerAppName: {
    fontSize: 14,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  footerTagline: {
    fontSize: 12,
    color: theme.colors.primary,
    fontWeight: '700',
    marginTop: 2,
  },
  footerLegal: {
    fontSize: 11,
    color: theme.colors.textMuted,
    textAlign: 'center',
    lineHeight: 16,
    marginTop: 8,
    paddingHorizontal: 20,
  },
});
