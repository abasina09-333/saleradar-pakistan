import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { useApp } from '../context/AppContext';

interface HeaderProps {
  title?: string;
  showGreeting?: boolean;
  showSearch?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showGreeting = true,
  showSearch = true,
}) => {
  const { 
    openSearch, 
    openNotifications, 
    unreadNotificationsCount 
  } = useApp();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning 👋';
    if (hour < 18) return 'Good afternoon 👋';
    return 'Good evening 👋';
  };

  return (
    <View style={styles.container}>
      {/* Brand Top Bar */}
      <View style={styles.topRow}>
        <View style={styles.logoRow}>
          <View style={styles.radarIconBox}>
            <Ionicons name="radio-outline" size={18} color={theme.colors.textWhite} />
          </View>
          <View>
            <View style={styles.titleRow}>
              <Text style={styles.appTitle}>SaleRadar</Text>
              <View style={styles.pakistanBadge}>
                <Text style={styles.pakistanBadgeText}>PK</Text>
              </View>
            </View>
            <Text style={styles.appTagline}>Never Miss a Sale</Text>
          </View>
        </View>

        {/* Action icons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={openNotifications}
            activeOpacity={0.7}
            accessibilityLabel="Notifications"
          >
            <Ionicons name="notifications-outline" size={22} color={theme.colors.textPrimary} />
            {unreadNotificationsCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Greeting and search if specified */}
      {showGreeting && (
        <View style={styles.greetingSection}>
          <Text style={styles.greetingText}>{getGreeting()}</Text>
          <Text style={styles.subGreetingText}>What are you looking for?</Text>
        </View>
      )}

      {showSearch && (
        <TouchableOpacity 
          style={styles.searchBar}
          onPress={openSearch}
          activeOpacity={0.8}
        >
          <Ionicons name="search-outline" size={18} color={theme.colors.textMuted} />
          <Text style={styles.searchPlaceholder}>Search brands, sales, collections...</Text>
          <View style={styles.filterChipShortcut}>
            <Ionicons name="options-outline" size={14} color={theme.colors.primary} />
          </View>
        </TouchableOpacity>
      )}

      {title && !showGreeting && (
        <View style={styles.pageTitleContainer}>
          <Text style={styles.pageTitle}>{title}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: Platform.OS === 'ios' ? 12 : 16,
    paddingBottom: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radarIconBox: {
    width: 32,
    height: 32,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    letterSpacing: -0.3,
  },
  pakistanBadge: {
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
    marginLeft: 6,
  },
  pakistanBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  appTagline: {
    fontSize: 11,
    fontWeight: '500',
    color: theme.colors.textMuted,
    marginTop: -1,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 3,
    right: 3,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: theme.colors.saleRed,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: theme.colors.textWhite,
    fontSize: 9,
    fontWeight: '700',
  },
  greetingSection: {
    marginBottom: theme.spacing.md,
  },
  greetingText: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  subGreetingText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceSecondary,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 14,
    color: theme.colors.textMuted,
    marginLeft: theme.spacing.sm,
  },
  filterChipShortcut: {
    backgroundColor: theme.colors.primaryLight,
    padding: 4,
    borderRadius: theme.borderRadius.sm,
  },
  pageTitleContainer: {
    marginTop: 4,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    letterSpacing: -0.5,
  },
});
