import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image, 
  Modal, 
  SafeAreaView 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { useApp } from '../context/AppContext';
import { NotificationItem } from '../types';

export const NotificationsScreen: React.FC = () => {
  const { 
    isNotificationsOpen, 
    closeNotifications, 
    notifications, 
    markNotificationsAsRead, 
    simulateNotification, 
    openSaleModal, 
    openBrandModal, 
    setActiveTab, 
    unreadNotificationsCount 
  } = useApp();

  if (!isNotificationsOpen) return null;

  const handleNotificationPress = (item: NotificationItem) => {
    closeNotifications();
    if (item.targetType === 'sale' && item.targetId) {
      openSaleModal(item.targetId);
    } else if (item.targetType === 'brand' && item.targetId) {
      openBrandModal(item.targetId);
    } else if (item.targetType === 'calendar') {
      setActiveTab('calendar');
    }
  };

  const getNotifIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'sale_live':
        return { icon: 'flame', color: theme.colors.saleRed, bg: theme.colors.saleRedLight };
      case 'upcoming':
        return { icon: 'alarm', color: theme.colors.warning, bg: '#FEF3C7' };
      case 'ending_soon':
        return { icon: 'warning', color: theme.colors.saleRed, bg: '#FEE2E2' };
      case 'new_collection':
        return { icon: 'sparkles', color: theme.colors.gold, bg: theme.colors.goldLight };
      default:
        return { icon: 'notifications', color: theme.colors.primary, bg: theme.colors.primaryLight };
    }
  };

  return (
    <Modal
      visible={isNotificationsOpen}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={closeNotifications}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          {/* Top Bar */}
          <View style={styles.topBar}>
            <TouchableOpacity onPress={closeNotifications} style={styles.closeBtn}>
              <Ionicons name="close" size={24} color={theme.colors.textPrimary} />
            </TouchableOpacity>
            
            <View style={styles.titleRow}>
              <Text style={styles.topBarTitle}>Notifications</Text>
              {unreadNotificationsCount > 0 && (
                <View style={styles.unreadCountBadge}>
                  <Text style={styles.unreadCountText}>{unreadNotificationsCount} new</Text>
                </View>
              )}
            </View>

            {unreadNotificationsCount > 0 ? (
              <TouchableOpacity onPress={markNotificationsAsRead} style={styles.markReadBtn}>
                <Text style={styles.markReadText}>Mark read</Text>
              </TouchableOpacity>
            ) : <View style={{ width: 40 }} />}
          </View>

          <ScrollView 
            style={styles.scrollContainer} 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Simulation Control Deck ⭐ */}
            <View style={styles.simulatorDeck}>
              <View style={styles.deckHeader}>
                <Ionicons name="flash-outline" size={16} color={theme.colors.primary} />
                <Text style={styles.deckTitle}>Alert Simulator</Text>
                <Text style={styles.deckSubtitle}>Test live personalized alerts</Text>
              </View>

              <View style={styles.simButtonsGrid}>
                <TouchableOpacity 
                  style={[styles.simBtn, { borderColor: theme.colors.saleRedLight }]}
                  onPress={() => simulateNotification('sale_live')}
                  activeOpacity={0.8}
                >
                  <Text style={styles.simBtnText}>🔥 Live Sale</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[styles.simBtn, { borderColor: '#FEF3C7' }]}
                  onPress={() => simulateNotification('upcoming')}
                  activeOpacity={0.8}
                >
                  <Text style={styles.simBtnText}>⏰ Starts Soon</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[styles.simBtn, { borderColor: '#FECDD3' }]}
                  onPress={() => simulateNotification('ending_soon')}
                  activeOpacity={0.8}
                >
                  <Text style={styles.simBtnText}>⚠️ Ending Tonight</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[styles.simBtn, { borderColor: theme.colors.goldLight }]}
                  onPress={() => simulateNotification('new_collection')}
                  activeOpacity={0.8}
                >
                  <Text style={styles.simBtnText}>✨ New Collection</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Zero Spam Guarantee Card */}
            <View style={styles.antiSpamCard}>
              <Ionicons name="shield-checkmark" size={18} color={theme.colors.primary} />
              <View style={{ flex: 1, marginLeft: 8 }}>
                <Text style={styles.antiSpamTitle}>Zero-Spam Policy</Text>
                <Text style={styles.antiSpamSub}>
                  You will only receive alerts for brands & categories you explicitly follow.
                </Text>
              </View>
            </View>

            {/* Notifications Feed */}
            <View style={styles.feedContainer}>
              {notifications.length > 0 ? (
                notifications.map(item => {
                  const badge = getNotifIcon(item.type);
                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={[styles.notifCard, !item.read && styles.notifCardUnread]}
                      onPress={() => handleNotificationPress(item)}
                      activeOpacity={0.85}
                    >
                      <View style={styles.notifAvatarBox}>
                        <Image source={{ uri: item.brandLogo }} style={styles.notifBrandLogo} />
                        <View style={[styles.notifTypeDot, { backgroundColor: badge.bg }]}>
                          <Ionicons name={badge.icon as any} size={10} color={badge.color} />
                        </View>
                      </View>

                      <View style={styles.notifContent}>
                        <View style={styles.notifTopLine}>
                          <Text style={styles.notifTitle} numberOfLines={1}>{item.title}</Text>
                          <Text style={styles.notifTime}>{item.timestamp}</Text>
                        </View>

                        <Text style={styles.notifMessage}>{item.message}</Text>

                        <View style={styles.notifActionRow}>
                          <Text style={styles.notifActionPrompt}>Tap to view deal</Text>
                          <Ionicons name="chevron-forward" size={12} color={theme.colors.primary} />
                        </View>
                      </View>

                      {!item.read && <View style={styles.unreadBlueDot} />}
                    </TouchableOpacity>
                  );
                })
              ) : (
                <View style={styles.emptyContainer}>
                  <Ionicons name="notifications-off-outline" size={48} color={theme.colors.textMuted} />
                  <Text style={styles.emptyTitle}>No Notifications</Text>
                  <Text style={styles.emptySub}>
                    You're all caught up! You'll be alerted when followed brands launch sales.
                  </Text>
                </View>
              )}
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: 12,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  closeBtn: {
    padding: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  topBarTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  unreadCountBadge: {
    backgroundColor: theme.colors.saleRed,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.full,
  },
  unreadCountText: {
    color: theme.colors.textWhite,
    fontSize: 10,
    fontWeight: '800',
  },
  markReadBtn: {
    padding: 4,
  },
  markReadText: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.primary,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: theme.spacing.lg,
    paddingBottom: 32,
  },
  simulatorDeck: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.md,
    ...theme.shadows.subtle,
  },
  deckHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 6,
  },
  deckTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  deckSubtitle: {
    fontSize: 11,
    color: theme.colors.textMuted,
    marginLeft: 'auto',
  },
  simButtonsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'space-between',
  },
  simBtn: {
    width: '48%',
    backgroundColor: theme.colors.surfaceSecondary,
    paddingVertical: 9,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    borderWidth: 1,
  },
  simBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  antiSpamCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primaryLight,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.lg,
  },
  antiSpamTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  antiSpamSub: {
    fontSize: 11,
    color: theme.colors.primaryDark,
    marginTop: 1,
    lineHeight: 15,
  },
  feedContainer: {
    gap: 10,
  },
  notifCard: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    position: 'relative',
    ...theme.shadows.subtle,
  },
  notifCardUnread: {
    backgroundColor: '#F8FAFC',
    borderColor: theme.colors.primaryMuted,
    borderWidth: 1.5,
  },
  notifAvatarBox: {
    position: 'relative',
    marginRight: 12,
  },
  notifBrandLogo: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  notifTypeDot: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: theme.colors.surface,
  },
  notifContent: {
    flex: 1,
  },
  notifTopLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  notifTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    flex: 1,
    marginRight: 6,
  },
  notifTime: {
    fontSize: 11,
    color: theme.colors.textMuted,
  },
  notifMessage: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    lineHeight: 17,
    marginBottom: 6,
  },
  notifActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  notifActionPrompt: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  unreadBlueDot: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: theme.colors.saleRed,
  },
  emptyContainer: {
    alignItems: 'center',
    padding: theme.spacing.xxl,
    marginTop: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    marginTop: 12,
  },
  emptySub: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
    paddingHorizontal: 20,
  },
});
