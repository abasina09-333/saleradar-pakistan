import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  FlatList 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { Header } from '../components/Header';
import { BrandCard } from '../components/BrandCard';
import { SaleCard } from '../components/SaleCard';
import { useApp } from '../context/AppContext';
import { BRANDS } from '../data/brands';
import { SALES } from '../data/sales';

export const FavoritesScreen: React.FC = () => {
  const { 
    followedBrandIds, 
    savedSaleIds, 
    setActiveTab, 
    openBrandModal 
  } = useApp();

  const [activeSegment, setActiveSegment] = useState<'brands' | 'sales'>('brands');

  const followedBrands = BRANDS.filter(b => followedBrandIds.includes(b.id));
  const savedSales = SALES.filter(s => savedSaleIds.includes(s.id));
  const otherSuggestedBrands = BRANDS.filter(b => !followedBrandIds.includes(b.id));

  return (
    <View style={styles.container}>
      <Header title="❤️ Your Favorites" showGreeting={false} showSearch={true} />

      {/* Segmented Control */}
      <View style={styles.segmentWrapper}>
        <View style={styles.segmentContainer}>
          <TouchableOpacity
            style={[styles.segmentBtn, activeSegment === 'brands' && styles.segmentBtnActive]}
            onPress={() => setActiveSegment('brands')}
            activeOpacity={0.8}
          >
            <Ionicons
              name={activeSegment === 'brands' ? 'heart' : 'heart-outline'}
              size={16}
              color={activeSegment === 'brands' ? theme.colors.saleRed : theme.colors.textMuted}
            />
            <Text style={[styles.segmentText, activeSegment === 'brands' && styles.segmentTextActive]}>
              My Brands ({followedBrands.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.segmentBtn, activeSegment === 'sales' && styles.segmentBtnActive]}
            onPress={() => setActiveSegment('sales')}
            activeOpacity={0.8}
          >
            <Ionicons
              name={activeSegment === 'sales' ? 'bookmark' : 'bookmark-outline'}
              size={16}
              color={activeSegment === 'sales' ? theme.colors.primary : theme.colors.textMuted}
            />
            <Text style={[styles.segmentText, activeSegment === 'sales' && styles.segmentTextActive]}>
              Saved Sales ({savedSales.length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content based on segment */}
      {activeSegment === 'brands' ? (
        <ScrollView 
          style={styles.contentScroll} 
          contentContainerStyle={styles.contentScrollInner}
          showsVerticalScrollIndicator={false}
        >
          {followedBrands.length > 0 ? (
            <View>
              <View style={styles.infoBanner}>
                <Ionicons name="information-circle-outline" size={16} color={theme.colors.primary} />
                <Text style={styles.infoBannerText}>
                  You'll automatically receive notifications whenever these brands launch sales or drops.
                </Text>
              </View>

              {followedBrands.map(brand => (
                <BrandCard key={brand.id} brand={brand} variant="row" />
              ))}
            </View>
          ) : (
            <View style={styles.emptyCard}>
              <Ionicons name="heart-outline" size={48} color={theme.colors.textMuted} />
              <Text style={styles.emptyTitle}>No Brands Followed Yet</Text>
              <Text style={styles.emptySubtitle}>
                Follow your favorite Pakistani fashion brands to receive personalized sale alerts without spam.
              </Text>
            </View>
          )}

          {/* Suggested Brands Section */}
          {otherSuggestedBrands.length > 0 && (
            <View style={styles.suggestedSection}>
              <Text style={styles.suggestedTitle}>Suggested Brands to Follow</Text>
              <Text style={styles.suggestedSubtitle}>Tap follow to get their live sale updates</Text>

              <View style={{ marginTop: 10 }}>
                {otherSuggestedBrands.slice(0, 4).map(brand => (
                  <BrandCard key={brand.id} brand={brand} variant="row" />
                ))}
              </View>
            </View>
          )}
        </ScrollView>
      ) : (
        <ScrollView 
          style={styles.contentScroll} 
          contentContainerStyle={styles.contentScrollInner}
          showsVerticalScrollIndicator={false}
        >
          {savedSales.length > 0 ? (
            savedSales.map(sale => (
              <SaleCard key={sale.id} sale={sale} />
            ))
          ) : (
            <View style={styles.emptyCard}>
              <Ionicons name="bookmark-outline" size={48} color={theme.colors.textMuted} />
              <Text style={styles.emptyTitle}>No Saved Sales</Text>
              <Text style={styles.emptySubtitle}>
                Tap the heart or save button on any sale to bookmark it for later shopping.
              </Text>
              <TouchableOpacity 
                style={styles.browseSalesBtn}
                onPress={() => setActiveTab('sales')}
                activeOpacity={0.8}
              >
                <Ionicons name="flame" size={16} color={theme.colors.textWhite} style={{ marginRight: 6 }} />
                <Text style={styles.browseSalesBtnText}>Browse Live Sales</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  segmentWrapper: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  segmentContainer: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surfaceSecondary,
    borderRadius: theme.borderRadius.lg,
    padding: 4,
  },
  segmentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: theme.borderRadius.md,
    gap: 6,
  },
  segmentBtnActive: {
    backgroundColor: theme.colors.surface,
    ...theme.shadows.subtle,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.textMuted,
  },
  segmentTextActive: {
    color: theme.colors.textPrimary,
    fontWeight: '700',
  },
  contentScroll: {
    flex: 1,
  },
  contentScrollInner: {
    padding: theme.spacing.lg,
    paddingBottom: 28,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primaryLight,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    gap: 8,
  },
  infoBannerText: {
    fontSize: 12,
    color: theme.colors.primary,
    flex: 1,
    lineHeight: 16,
    fontWeight: '500',
  },
  emptyCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xxl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginVertical: 20,
    ...theme.shadows.subtle,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    marginTop: 12,
  },
  emptySubtitle: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
    paddingHorizontal: 16,
  },
  browseSalesBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: theme.borderRadius.md,
    marginTop: 18,
  },
  browseSalesBtnText: {
    color: theme.colors.textWhite,
    fontSize: 13,
    fontWeight: '700',
  },
  suggestedSection: {
    marginTop: theme.spacing.xl,
  },
  suggestedTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  suggestedSubtitle: {
    fontSize: 12,
    color: theme.colors.textMuted,
    marginTop: 2,
  },
});
