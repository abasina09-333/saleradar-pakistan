import React, { useState, useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  ScrollView 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { Header } from '../components/Header';
import { SaleCard } from '../components/SaleCard';
import { CategoryType, SortOption, Sale } from '../types';
import { SALES } from '../data/sales';
import { useApp } from '../context/AppContext';

const CATEGORIES: { id: CategoryType; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { id: 'all', label: 'All', icon: 'grid-outline' },
  { id: 'women', label: 'Women', icon: 'woman-outline' },
  { id: 'men', label: 'Men', icon: 'man-outline' },
  { id: 'kids', label: 'Kids', icon: 'happy-outline' },
  { id: 'shoes', label: 'Shoes', icon: 'footsteps-outline' },
  { id: 'accessories', label: 'Accessories', icon: 'bag-handle-outline' },
  { id: 'fragrances', label: 'Fragrances', icon: 'flask-outline' },
];

const SORT_OPTIONS: { id: SortOption; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { id: 'latest', label: 'Latest', icon: 'sparkles-outline' },
  { id: 'ending_soon', label: 'Ending Soon', icon: 'time-outline' },
  { id: 'highest_discount', label: 'Highest Discount', icon: 'trending-down-outline' },
  { id: 'popular', label: 'Popular', icon: 'flame-outline' },
];

export const SalesScreen: React.FC = () => {
  const { sales = SALES } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [selectedSort, setSelectedSort] = useState<SortOption>('ending_soon');

  // Filter and sort
  const filteredSales = useMemo(() => {
    let list = [...sales];

    // Category filter
    if (selectedCategory !== 'all') {
      list = list.filter(sale => {
        if (sale.primaryCategory === selectedCategory) return true;
        return sale.categoryTags.some(tag => 
          tag.toLowerCase().includes(selectedCategory.toLowerCase())
        );
      });
    }

    // Sorting
    switch (selectedSort) {
      case 'ending_soon':
        list.sort((a, b) => a.daysLeft - b.daysLeft);
        break;
      case 'highest_discount':
        list.sort((a, b) => b.discountPercent - a.discountPercent);
        break;
      case 'popular':
        list.sort((a, b) => b.popularScore - a.popularScore);
        break;
      case 'latest':
      default:
        list.sort((a, b) => a.id.localeCompare(b.id));
        break;
    }

    return list;
  }, [selectedCategory, selectedSort]);

  return (
    <View style={styles.container}>
      <Header title="🔥 All Live Sales" showGreeting={false} showSearch={true} />

      {/* Category Pills Filter */}
      <View style={styles.filtersWrapper}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {CATEGORIES.map(cat => {
            const isSelected = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[styles.categoryPill, isSelected && styles.categoryPillSelected]}
                onPress={() => setSelectedCategory(cat.id)}
                activeOpacity={0.75}
              >
                <Ionicons 
                  name={cat.icon} 
                  size={14} 
                  color={isSelected ? theme.colors.textWhite : theme.colors.textSecondary} 
                />
                <Text style={[styles.categoryPillText, isSelected && styles.categoryPillTextSelected]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Sort Options Horizontal Selector */}
        <View style={styles.sortRow}>
          <Text style={styles.sortLabel}>Sort by:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sortScroll}>
            {SORT_OPTIONS.map(opt => {
              const isSelected = selectedSort === opt.id;
              return (
                <TouchableOpacity
                  key={opt.id}
                  style={[styles.sortChip, isSelected && styles.sortChipSelected]}
                  onPress={() => setSelectedSort(opt.id)}
                  activeOpacity={0.7}
                >
                  <Ionicons 
                    name={opt.icon} 
                    size={12} 
                    color={isSelected ? theme.colors.primary : theme.colors.textMuted} 
                  />
                  <Text style={[styles.sortChipText, isSelected && styles.sortChipTextSelected]}>
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </View>

      {/* Active Count Banner */}
      <View style={styles.countRow}>
        <Text style={styles.countText}>
          Showing <Text style={styles.countHighlight}>{filteredSales.length}</Text> verified brand sales
        </Text>
        <View style={styles.liveIndicator}>
          <View style={styles.liveDot} />
          <Text style={styles.liveIndicatorText}>Updated Live</Text>
        </View>
      </View>

      {/* Sales List */}
      <FlatList
        data={filteredSales}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <SaleCard sale={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={48} color={theme.colors.textMuted} />
            <Text style={styles.emptyTitle}>No Sales Found</Text>
            <Text style={styles.emptyText}>
              No active discounts match your current category selection. Try picking "All" to browse all brand sales.
            </Text>
            <TouchableOpacity 
              style={styles.resetBtn} 
              onPress={() => { setSelectedCategory('all'); setSelectedSort('ending_soon'); }}
            >
              <Text style={styles.resetBtnText}>Reset Filters</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  filtersWrapper: {
    backgroundColor: theme.colors.surface,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  categoryScroll: {
    paddingHorizontal: theme.spacing.lg,
    gap: 8,
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceSecondary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: 6,
  },
  categoryPillSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  categoryPillText: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },
  categoryPillTextSelected: {
    color: theme.colors.textWhite,
    fontWeight: '700',
  },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    marginTop: theme.spacing.sm,
  },
  sortLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.textMuted,
    marginRight: 8,
  },
  sortScroll: {
    gap: 6,
  },
  sortChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: 4,
  },
  sortChipSelected: {
    backgroundColor: theme.colors.primaryLight,
    borderColor: theme.colors.primary,
  },
  sortChipText: {
    fontSize: 11,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  sortChipTextSelected: {
    color: theme.colors.primary,
    fontWeight: '700',
  },
  countRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: 10,
  },
  countText: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  countHighlight: {
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.success,
  },
  liveIndicatorText: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.colors.success,
  },
  listContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: 24,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xxl,
    marginTop: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.textPrimary,
    marginTop: 12,
  },
  emptyText: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
  resetBtn: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: theme.borderRadius.md,
    marginTop: 16,
  },
  resetBtnText: {
    color: theme.colors.textWhite,
    fontSize: 13,
    fontWeight: '700',
  },
});
