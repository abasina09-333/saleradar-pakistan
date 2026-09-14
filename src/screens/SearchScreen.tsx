import React, { useState, useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  ScrollView, 
  TouchableOpacity, 
  Image, 
  Modal, 
  SafeAreaView 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { useApp } from '../context/AppContext';
import { BRANDS } from '../data/brands';
import { SALES } from '../data/sales';
import { COLLECTIONS } from '../data/collections';
import { CALENDAR_EVENTS } from '../data/calendarEvents';

const POPULAR_SEARCHES = ['Sapphire', 'Khaadi', 'Gul Ahmed', 'Outfitters', '50% OFF', 'Lawn', 'Pret', 'Kurta', 'Winter'];

export const SearchScreen: React.FC = () => {
  const { 
    isSearchOpen, 
    closeSearch, 
    openBrandModal, 
    openSaleModal, 
    openShopUrl 
  } = useApp();

  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!trimmed) {
      return {
        brands: [],
        sales: [],
        collections: [],
        events: [],
      };
    }

    const matchedBrands = BRANDS.filter(b => 
      b.name.toLowerCase().includes(trimmed) || 
      b.tagline.toLowerCase().includes(trimmed) ||
      b.categories.some(c => c.toLowerCase().includes(trimmed))
    );

    const matchedSales = SALES.filter(s => 
      s.title.toLowerCase().includes(trimmed) ||
      s.brandName.toLowerCase().includes(trimmed) ||
      s.discountTag.toLowerCase().includes(trimmed) ||
      s.categoryTags.some(t => t.toLowerCase().includes(trimmed))
    );

    const matchedCollections = COLLECTIONS.filter(c => 
      c.title.toLowerCase().includes(trimmed) ||
      c.brandName.toLowerCase().includes(trimmed) ||
      c.season.toLowerCase().includes(trimmed)
    );

    const matchedEvents = CALENDAR_EVENTS.filter(e => 
      e.title.toLowerCase().includes(trimmed) ||
      e.brandName.toLowerCase().includes(trimmed) ||
      e.discountOrInfo.toLowerCase().includes(trimmed)
    );

    return {
      brands: matchedBrands,
      sales: matchedSales,
      collections: matchedCollections,
      events: matchedEvents,
    };
  }, [trimmed]);

  const totalResults = results.brands.length + results.sales.length + results.collections.length + results.events.length;

  if (!isSearchOpen) return null;

  return (
    <Modal
      visible={isSearchOpen}
      animationType="slide"
      onRequestClose={closeSearch}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          {/* Search Header */}
          <View style={styles.searchBarRow}>
            <View style={styles.inputWrapper}>
              <Ionicons name="search-outline" size={20} color={theme.colors.textMuted} />
              <TextInput
                style={styles.input}
                placeholder="Search brands, sales, collections..."
                placeholderTextColor={theme.colors.textMuted}
                value={query}
                onChangeText={setQuery}
                autoFocus={true}
                returnKeyType="search"
              />
              {query.length > 0 && (
                <TouchableOpacity onPress={() => setQuery('')} style={styles.clearBtn}>
                  <Ionicons name="close-circle" size={18} color={theme.colors.textMuted} />
                </TouchableOpacity>
              )}
            </View>

            <TouchableOpacity onPress={closeSearch} style={styles.cancelBtn}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>

          {/* Body */}
          <ScrollView 
            style={styles.scrollContainer} 
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* If no query, show trending / quick tags */}
            {query.length === 0 && (
              <View style={styles.trendingContainer}>
                <Text style={styles.sectionTitle}>Popular Searches</Text>
                <View style={styles.chipsWrap}>
                  {POPULAR_SEARCHES.map((item, idx) => (
                    <TouchableOpacity
                      key={idx}
                      style={styles.trendingChip}
                      onPress={() => setQuery(item)}
                    >
                      <Ionicons name="trending-up-outline" size={13} color={theme.colors.primary} />
                      <Text style={styles.trendingChipText}>{item}</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Quick Brand Shortcuts */}
                <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Explore Top Brands</Text>
                <View style={styles.brandQuickGrid}>
                  {BRANDS.slice(0, 6).map(b => (
                    <TouchableOpacity
                      key={b.id}
                      style={styles.quickBrandItem}
                      onPress={() => {
                        closeSearch();
                        openBrandModal(b.id);
                      }}
                    >
                      <Image source={{ uri: b.logoUrl }} style={styles.quickBrandLogo} />
                      <Text style={styles.quickBrandName}>{b.name}</Text>
                      {b.currentSaleStatus?.isLive && (
                        <Text style={styles.quickBrandSale}>{b.currentSaleStatus.discountText}</Text>
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* If query has results */}
            {query.length > 0 && totalResults > 0 && (
              <View>
                {/* 1. Brands Result Section */}
                {results.brands.length > 0 && (
                  <View style={styles.resultsSection}>
                    <Text style={styles.resultsSectionTitle}>
                      Brands ({results.brands.length})
                    </Text>
                    {results.brands.map(brand => (
                      <TouchableOpacity
                        key={brand.id}
                        style={styles.resultItemRow}
                        onPress={() => {
                          closeSearch();
                          openBrandModal(brand.id);
                        }}
                      >
                        <Image source={{ uri: brand.logoUrl }} style={styles.resultItemLogo} />
                        <View style={{ flex: 1 }}>
                          <Text style={styles.resultItemTitle}>{brand.name}</Text>
                          <Text style={styles.resultItemSub}>{brand.tagline}</Text>
                        </View>
                        {brand.currentSaleStatus?.isLive && (
                          <View style={styles.saleTagMini}>
                            <Text style={styles.saleTagMiniText}>{brand.currentSaleStatus.discountText}</Text>
                          </View>
                        )}
                        <Ionicons name="chevron-forward" size={16} color={theme.colors.textMuted} />
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {/* 2. Sales Result Section */}
                {results.sales.length > 0 && (
                  <View style={styles.resultsSection}>
                    <Text style={styles.resultsSectionTitle}>
                      Sales & Discounts ({results.sales.length})
                    </Text>
                    {results.sales.map(sale => (
                      <TouchableOpacity
                        key={sale.id}
                        style={styles.resultItemRow}
                        onPress={() => {
                          closeSearch();
                          openSaleModal(sale.id);
                        }}
                      >
                        <Image source={{ uri: sale.brandLogo }} style={styles.resultItemLogo} />
                        <View style={{ flex: 1 }}>
                          <Text style={styles.resultItemTitle}>{sale.title}</Text>
                          <Text style={styles.resultItemSub}>{sale.brandName} • {sale.discountTag}</Text>
                        </View>
                        <TouchableOpacity
                          style={styles.shopPillBtn}
                          onPress={(e) => {
                            e.stopPropagation?.();
                            openShopUrl(sale.shopUrl, sale.brandName);
                          }}
                        >
                          <Text style={styles.shopPillText}>Shop</Text>
                        </TouchableOpacity>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {/* 3. Collections Result Section */}
                {results.collections.length > 0 && (
                  <View style={styles.resultsSection}>
                    <Text style={styles.resultsSectionTitle}>
                      Collections & Lookbooks ({results.collections.length})
                    </Text>
                    {results.collections.map(col => (
                      <TouchableOpacity
                        key={col.id}
                        style={styles.resultItemRow}
                        onPress={() => {
                          closeSearch();
                          openBrandModal(col.brandId);
                        }}
                      >
                        <Image source={{ uri: col.coverImage }} style={styles.resultItemThumb} />
                        <View style={{ flex: 1 }}>
                          <Text style={styles.resultItemTitle}>{col.title}</Text>
                          <Text style={styles.resultItemSub}>{col.brandName} • {col.season}</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={16} color={theme.colors.textMuted} />
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {/* 4. Events Result Section */}
                {results.events.length > 0 && (
                  <View style={styles.resultsSection}>
                    <Text style={styles.resultsSectionTitle}>
                      Calendar Events ({results.events.length})
                    </Text>
                    {results.events.map(ev => (
                      <View key={ev.id} style={styles.resultItemRow}>
                        <View style={styles.eventMiniDate}>
                          <Text style={styles.eventMiniDay}>{ev.day}</Text>
                          <Text style={styles.eventMiniMonth}>SEP</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.resultItemTitle}>{ev.title}</Text>
                          <Text style={styles.resultItemSub}>{ev.brandName} • {ev.discountOrInfo}</Text>
                        </View>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            )}

            {/* If query has no results */}
            {query.length > 0 && totalResults === 0 && (
              <View style={styles.noResultsBox}>
                <Ionicons name="search-outline" size={48} color={theme.colors.textMuted} />
                <Text style={styles.noResultsTitle}>No matches found for "{query}"</Text>
                <Text style={styles.noResultsSub}>
                  Try searching for brand names like "Sapphire", "Khaadi", or categories like "Lawn", "Pret", or "Shoes".
                </Text>
              </View>
            )}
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
  searchBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: 10,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    gap: 10,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceSecondary,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: 12,
    height: 44,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: theme.colors.textPrimary,
    marginLeft: 8,
  },
  clearBtn: {
    padding: 4,
  },
  cancelBtn: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: theme.spacing.lg,
    paddingBottom: 32,
  },
  trendingContainer: {
    paddingTop: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    marginBottom: 12,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  trendingChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: 6,
  },
  trendingChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },
  brandQuickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
  },
  quickBrandItem: {
    width: '31%',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  quickBrandLogo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginBottom: 6,
  },
  quickBrandName: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },
  quickBrandSale: {
    fontSize: 10,
    fontWeight: '800',
    color: theme.colors.saleRed,
    marginTop: 2,
  },
  resultsSection: {
    marginBottom: 20,
  },
  resultsSectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: theme.colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  resultItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: 12,
  },
  resultItemLogo: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  resultItemThumb: {
    width: 44,
    height: 44,
    borderRadius: theme.borderRadius.md,
  },
  resultItemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  resultItemSub: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  saleTagMini: {
    backgroundColor: theme.colors.saleRedLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: theme.borderRadius.sm,
  },
  saleTagMiniText: {
    fontSize: 11,
    fontWeight: '800',
    color: theme.colors.saleRed,
  },
  shopPillBtn: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.sm,
  },
  shopPillText: {
    color: theme.colors.textWhite,
    fontSize: 12,
    fontWeight: '700',
  },
  eventMiniDate: {
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
    alignItems: 'center',
    minWidth: 36,
  },
  eventMiniDay: {
    fontSize: 14,
    fontWeight: '800',
    color: theme.colors.primary,
  },
  eventMiniMonth: {
    fontSize: 8,
    fontWeight: '800',
    color: theme.colors.primary,
  },
  noResultsBox: {
    alignItems: 'center',
    padding: theme.spacing.xxl,
    marginTop: 40,
  },
  noResultsTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    marginTop: 12,
    textAlign: 'center',
  },
  noResultsSub: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
});
