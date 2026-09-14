import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { TabType } from '../types';
import { useApp } from '../context/AppContext';

export const TabBar: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    followedBrandIds, 
    savedSaleIds 
  } = useApp();

  const totalFavorites = followedBrandIds.length + savedSaleIds.length;

  const tabs: { id: TabType; label: string; icon: keyof typeof Ionicons.glyphMap; activeIcon: keyof typeof Ionicons.glyphMap; badge?: number }[] = [
    { id: 'home', label: 'Home', icon: 'home-outline', activeIcon: 'home' },
    { id: 'sales', label: 'Sales', icon: 'flame-outline', activeIcon: 'flame' },
    { id: 'calendar', label: 'Calendar', icon: 'calendar-outline', activeIcon: 'calendar' },
    { id: 'favorites', label: 'Favorites', icon: 'heart-outline', activeIcon: 'heart', badge: totalFavorites },
    { id: 'profile', label: 'Profile', icon: 'person-outline', activeIcon: 'person' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {tabs.map(tab => {
          const isActive = activeTab === tab.id;
          const isSaleTab = tab.id === 'sales';

          return (
            <TouchableOpacity
              key={tab.id}
              style={styles.tabButton}
              onPress={() => setActiveTab(tab.id)}
              activeOpacity={0.7}
            >
              <View style={styles.iconContainer}>
                <Ionicons
                  name={isActive ? tab.activeIcon : tab.icon}
                  size={24}
                  color={
                    isActive 
                      ? (isSaleTab ? theme.colors.saleRed : theme.colors.primary)
                      : theme.colors.textMuted
                  }
                />
                {tab.id === 'favorites' && tab.badge !== undefined && tab.badge > 0 && (
                  <View style={styles.badgeContainer}>
                    <Text style={styles.badgeCount}>{tab.badge}</Text>
                  </View>
                )}
                {tab.id === 'sales' && (
                  <View style={styles.liveDot} />
                )}
              </View>
              <Text
                style={[
                  styles.tabLabel,
                  isActive && styles.activeTabLabel,
                  isActive && isSaleTab && { color: theme.colors.saleRed },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
    paddingTop: 8,
    ...theme.shadows.subtle,
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    flex: 1,
  },
  iconContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.colors.textMuted,
    marginTop: 3,
  },
  activeTabLabel: {
    color: theme.colors.primary,
    fontWeight: '700',
  },
  badgeContainer: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: theme.colors.primary,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeCount: {
    color: theme.colors.textWhite,
    fontSize: 9,
    fontWeight: '700',
  },
  liveDot: {
    position: 'absolute',
    top: -1,
    right: -3,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: theme.colors.saleRed,
  },
});
