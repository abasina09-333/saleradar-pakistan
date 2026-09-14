import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CalendarEvent } from '../types';
import { theme } from '../styles/theme';
import { useApp } from '../context/AppContext';

interface EventCardProps {
  event: CalendarEvent;
  compact?: boolean;
}

export const EventCard: React.FC<EventCardProps> = ({ event, compact = false }) => {
  const { 
    toggleReminder, 
    hasReminder, 
    openBrandModal 
  } = useApp();

  const isReminderSet = hasReminder(event.id);

  const getMonthAbbr = (month: number) => {
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    return months[month - 1] || 'SEP';
  };

  const getEventBadge = () => {
    switch (event.type) {
      case 'sale':
        return { label: 'SALE', bg: theme.colors.saleRedLight, text: theme.colors.saleRed, icon: 'flame' as const };
      case 'flash_sale':
        return { label: 'FLASH', bg: '#FEF3C7', text: '#D97706', icon: 'flash' as const };
      case 'collection':
        return { label: 'NEW DROP', bg: theme.colors.primaryLight, text: theme.colors.primary, icon: 'sparkles' as const };
      default:
        return { label: 'EVENT', bg: theme.colors.surfaceSecondary, text: theme.colors.textSecondary, icon: 'calendar' as const };
    }
  };

  const badge = getEventBadge();

  if (compact) {
    return (
      <View style={styles.compactContainer}>
        <View style={styles.compactDateBox}>
          <Text style={styles.compactDateDay}>{event.day}</Text>
          <Text style={styles.compactDateMonth}>{getMonthAbbr(event.month)}</Text>
        </View>

        <View style={styles.compactBody}>
          <View style={styles.brandRow}>
            <Image source={{ uri: event.brandLogo }} style={styles.compactBrandLogo} />
            <Text style={styles.compactBrandName}>{event.brandName}</Text>
          </View>
          <Text style={styles.compactTitle} numberOfLines={1}>{event.title}</Text>
          <Text style={styles.compactInfo} numberOfLines={1}>{event.discountOrInfo}</Text>
        </View>

        <TouchableOpacity
          style={[styles.compactRemindBtn, isReminderSet && styles.compactRemindBtnActive]}
          onPress={() => toggleReminder(event.id, `${event.brandName} ${event.title}`)}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isReminderSet ? 'notifications' : 'notifications-outline'}
            size={16}
            color={isReminderSet ? theme.colors.primary : theme.colors.textSecondary}
          />
          <Text style={[styles.compactRemindText, isReminderSet && styles.compactRemindTextActive]}>
            {isReminderSet ? 'Reminded' : 'Remind Me'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.cardContainer}>
      {/* Left Date Column */}
      <View style={styles.dateCol}>
        <View style={styles.dateBadge}>
          <Text style={styles.dateMonth}>{getMonthAbbr(event.month)}</Text>
          <Text style={styles.dateDay}>{event.day}</Text>
        </View>
        <View style={[styles.typeBadge, { backgroundColor: badge.bg }]}>
          <Ionicons name={badge.icon} size={10} color={badge.text} />
          <Text style={[styles.typeBadgeText, { color: badge.text }]}>{badge.label}</Text>
        </View>
      </View>

      {/* Main Content Column */}
      <View style={styles.contentCol}>
        <TouchableOpacity 
          style={styles.brandHeader}
          onPress={() => openBrandModal(event.brandId)}
          activeOpacity={0.7}
        >
          <Image source={{ uri: event.brandLogo }} style={styles.brandLogo} />
          <Text style={styles.brandName}>{event.brandName}</Text>
          <Ionicons name="chevron-forward" size={12} color={theme.colors.textMuted} />
        </TouchableOpacity>

        <Text style={styles.eventTitle}>{event.title}</Text>
        <Text style={styles.eventInfo}>{event.discountOrInfo}</Text>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.remindButton, isReminderSet && styles.remindButtonActive]}
            onPress={() => toggleReminder(event.id, `${event.brandName} ${event.title}`)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={isReminderSet ? 'notifications' : 'notifications-outline'}
              size={15}
              color={isReminderSet ? theme.colors.textWhite : theme.colors.primary}
            />
            <Text style={[styles.remindButtonText, isReminderSet && styles.remindButtonTextActive]}>
              {isReminderSet ? 'Reminder Set' : 'Remind Me'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  dateCol: {
    alignItems: 'center',
    marginRight: theme.spacing.md,
    width: 60,
  },
  dateBadge: {
    backgroundColor: theme.colors.surfaceSecondary,
    width: 56,
    paddingVertical: 8,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  dateMonth: {
    fontSize: 10,
    fontWeight: '800',
    color: theme.colors.primary,
    letterSpacing: 0.5,
  },
  dateDay: {
    fontSize: 20,
    fontWeight: '900',
    color: theme.colors.textPrimary,
    marginTop: -2,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: theme.borderRadius.full,
    marginTop: 6,
    gap: 3,
  },
  typeBadgeText: {
    fontSize: 9,
    fontWeight: '800',
  },
  contentCol: {
    flex: 1,
    justifyContent: 'space-between',
  },
  brandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  brandLogo: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 6,
  },
  brandName: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.textPrimary,
    marginRight: 2,
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    marginBottom: 3,
  },
  eventInfo: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    marginBottom: 10,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  remindButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: theme.borderRadius.md,
    gap: 6,
  },
  remindButtonActive: {
    backgroundColor: theme.colors.primary,
  },
  remindButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  remindButtonTextActive: {
    color: theme.colors.textWhite,
  },

  // Compact Style
  compactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.subtle,
  },
  compactDateBox: {
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    marginRight: theme.spacing.md,
    minWidth: 44,
  },
  compactDateDay: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.primary,
  },
  compactDateMonth: {
    fontSize: 9,
    fontWeight: '800',
    color: theme.colors.primary,
  },
  compactBody: {
    flex: 1,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  compactBrandLogo: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 4,
  },
  compactBrandName: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.textMuted,
    textTransform: 'uppercase',
  },
  compactTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  compactInfo: {
    fontSize: 11,
    color: theme.colors.textSecondary,
    marginTop: 1,
  },
  compactRemindBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceSecondary,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: theme.borderRadius.md,
    gap: 4,
  },
  compactRemindBtnActive: {
    backgroundColor: theme.colors.primaryLight,
  },
  compactRemindText: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.textSecondary,
  },
  compactRemindTextActive: {
    color: theme.colors.primary,
  },
});
