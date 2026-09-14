import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { Header } from '../components/Header';
import { EventCard } from '../components/EventCard';
import { CALENDAR_EVENTS } from '../data/calendarEvents';
import { useApp } from '../context/AppContext';

export const CalendarScreen: React.FC = () => {
  const { calendarEvents = CALENDAR_EVENTS } = useApp();
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  // September 2026 starts on Tuesday (Sep 1 = Tuesday)
  // Week: Mon, Tue, Wed, Thu, Fri, Sat, Sun
  // Days in Sep 2026 = 30 days
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // Days with events
  const eventDayMap: Record<number, number> = {};
  calendarEvents.forEach(ev => {
    eventDayMap[ev.day] = (eventDayMap[ev.day] || 0) + 1;
  });

  // Calendar cells generation:
  // Sep 1 is Tuesday -> 1 empty slot on Monday (index 0)
  const daysInMonth = 30;
  const startDayOffset = 1; // 1 slot for Monday before Sep 1 (Tuesday)

  const calendarCells = [];
  for (let i = 0; i < startDayOffset; i++) {
    calendarCells.push({ isEmpty: true, day: 0 });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    calendarCells.push({ 
      isEmpty: false, 
      day: d, 
      hasEvents: !!eventDayMap[d],
      eventCount: eventDayMap[d] || 0 
    });
  }

  // Filter events based on selection
  const displayedEvents = selectedDay !== null
    ? calendarEvents.filter(e => e.day === selectedDay)
    : calendarEvents;

  return (
    <View style={styles.container}>
      <Header title="📅 Fashion Calendar" showGreeting={false} showSearch={true} />

      <ScrollView 
        style={styles.scrollContainer} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Calendar Card Widget */}
        <View style={styles.calendarCard}>
          {/* Month Header */}
          <View style={styles.monthHeader}>
            <View style={styles.monthTitleWrap}>
              <Ionicons name="calendar" size={18} color={theme.colors.primary} />
              <Text style={styles.monthTitle}>September 2026</Text>
            </View>

            {selectedDay !== null && (
              <TouchableOpacity 
                style={styles.showAllPill}
                onPress={() => setSelectedDay(null)}
              >
                <Text style={styles.showAllPillText}>Show All Days</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Weekday Labels */}
          <View style={styles.weekDaysRow}>
            {weekDays.map((wd, i) => (
              <Text key={i} style={styles.weekDayLabel}>{wd}</Text>
            ))}
          </View>

          {/* Days Grid */}
          <View style={styles.daysGrid}>
            {calendarCells.map((cell, idx) => {
              if (cell.isEmpty) {
                return <View key={`empty-${idx}`} style={styles.emptyDayCell} />;
              }

              const isSelected = selectedDay === cell.day;
              const hasEvents = cell.hasEvents;

              return (
                <TouchableOpacity
                  key={`day-${cell.day}`}
                  style={[
                    styles.dayCell,
                    isSelected && styles.dayCellSelected,
                    hasEvents && !isSelected && styles.dayCellHasEvents,
                  ]}
                  onPress={() => setSelectedDay(isSelected ? null : cell.day)}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.dayText,
                    isSelected && styles.dayTextSelected,
                    hasEvents && !isSelected && styles.dayTextWithEvents,
                  ]}>
                    {cell.day}
                  </Text>

                  {/* Dot indicator */}
                  {hasEvents && (
                    <View style={[
                      styles.eventDot,
                      isSelected && styles.eventDotSelected,
                    ]} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.legendRow}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: theme.colors.saleRed }]} />
              <Text style={styles.legendText}>Sale Drop / Launch</Text>
            </View>
            <Text style={styles.legendTip}>Tap any date to filter</Text>
          </View>
        </View>

        {/* Timeline Header */}
        <View style={styles.timelineHeader}>
          <Text style={styles.timelineTitle}>
            {selectedDay !== null ? `Drops on September ${selectedDay}, 2026` : 'Upcoming Fashion Timeline'}
          </Text>
          <Text style={styles.timelineSubtitle}>
            {displayedEvents.length} {displayedEvents.length === 1 ? 'event scheduled' : 'events scheduled'}
          </Text>
        </View>

        {/* Event Cards List */}
        {displayedEvents.length > 0 ? (
          displayedEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))
        ) : (
          <View style={styles.noEventsBox}>
            <Ionicons name="calendar-outline" size={36} color={theme.colors.textMuted} />
            <Text style={styles.noEventsTitle}>No Drops on September {selectedDay}</Text>
            <Text style={styles.noEventsSub}>
              Browse other dates or tap "Show All Days" above.
            </Text>
            <TouchableOpacity 
              style={styles.showAllBtn}
              onPress={() => setSelectedDay(null)}
            >
              <Text style={styles.showAllBtnText}>View All September Drops</Text>
            </TouchableOpacity>
          </View>
        )}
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
    paddingBottom: 28,
  },
  calendarCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
    marginBottom: theme.spacing.xl,
  },
  monthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  monthTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  showAllPill: {
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.borderRadius.full,
  },
  showAllPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  weekDaysRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
    marginBottom: 4,
  },
  weekDayLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.textMuted,
    width: 36,
    textAlign: 'center',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    paddingVertical: 4,
  },
  emptyDayCell: {
    width: 38,
    height: 42,
    marginVertical: 2,
  },
  dayCell: {
    width: 38,
    height: 42,
    marginVertical: 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.borderRadius.md,
    position: 'relative',
  },
  dayCellSelected: {
    backgroundColor: theme.colors.primary,
    ...theme.shadows.subtle,
  },
  dayCellHasEvents: {
    backgroundColor: theme.colors.surfaceSecondary,
  },
  dayText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  dayTextSelected: {
    color: theme.colors.textWhite,
    fontWeight: '800',
  },
  dayTextWithEvents: {
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  eventDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: theme.colors.saleRed,
    marginTop: 2,
  },
  eventDotSelected: {
    backgroundColor: theme.colors.textWhite,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: theme.colors.borderLight,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },
  legendTip: {
    fontSize: 11,
    color: theme.colors.textMuted,
    fontStyle: 'italic',
  },
  timelineHeader: {
    marginBottom: theme.spacing.md,
  },
  timelineTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  timelineSubtitle: {
    fontSize: 12,
    color: theme.colors.textMuted,
    marginTop: 2,
  },
  noEventsBox: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginTop: 10,
  },
  noEventsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.textPrimary,
    marginTop: 8,
  },
  noEventsSub: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 12,
  },
  showAllBtn: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: theme.borderRadius.md,
  },
  showAllBtnText: {
    color: theme.colors.textWhite,
    fontSize: 12,
    fontWeight: '700',
  },
});
