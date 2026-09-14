import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image, 
  FlatList,
  Platform 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { SaleCard } from '../components/SaleCard';
import { BrandCard } from '../components/BrandCard';
import { EventCard } from '../components/EventCard';
import { BRANDS } from '../data/brands';
import { SALES } from '../data/sales';
import { COLLECTIONS } from '../data/collections';
import { CALENDAR_EVENTS } from '../data/calendarEvents';

export const HomeScreen: React.FC = () => {
  const { 
    setActiveTab, 
    followedBrandIds, 
    openBrandModal, 
    openSaleModal, 
    openShopUrl,
    sales = SALES,
    brands = BRANDS,
    calendarEvents = CALENDAR_EVENTS
  } = useApp();

  const liveSales = sales.filter(s => s.status === 'live' || s.status === 'ending_soon');
  const comingSoonEvents = calendarEvents.filter(e => e.day <= 10);
  const followedBrands = brands.filter(b => followedBrandIds.includes(b.id));

  return (
    <View style={styles.container}>
      <Header showGreeting={true} showSearch={true} />

      <ScrollView 
        style={styles.scrollContainer} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Urgent Live Sale Ticker Banner */}
        <TouchableOpacity 
          style={styles.urgentBanner}
          onPress={() => setActiveTab('sales')}
          activeOpacity={0.9}
        >
          <View style={styles.urgentBannerLeft}>
            <View style={styles.firePulse}>
              <Ionicons name="flame" size={20} color={theme.colors.saleRed} />
            </View>
            <View>
              <Text style={styles.urgentBannerTitle}>🔥 10+ MEGA SALES LIVE NOW</Text>
              <Text style={styles.urgentBannerSubtitle}>Up to 60% OFF across Pakistan's top designer brands</Text>
            </View>
          </View>
          <Ionicons name="arrow-forward" size={18} color={theme.colors.saleRed} />
        </TouchableOpacity>

        {/* Section 1: 🔥 Live Sales */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Text style={styles.sectionTitle}>🔥 Live Sales</Text>
              <View style={styles.liveTag}>
                <Text style={styles.liveTagText}>ACTIVE</Text>
              </View>
            </View>

            <TouchableOpacity 
              onPress={() => setActiveTab('sales')}
              style={styles.viewAllBtn}
            >
              <Text style={styles.viewAllText}>View All</Text>
              <Ionicons name="chevron-forward" size={14} color={theme.colors.primary} />
            </TouchableOpacity>
          </View>

          {/* Quick Sale Strip Table per user request */}
          <View style={styles.quickSalesTable}>
            {liveSales.slice(0, 4).map(sale => (
              <TouchableOpacity
                key={sale.id}
                style={styles.quickSaleRow}
                onPress={() => openSaleModal(sale.id)}
                activeOpacity={0.7}
              >
                <View style={styles.quickSaleBrand}>
                  <Image source={{ uri: sale.brandLogo }} style={styles.quickSaleLogo} />
                  <Text style={styles.quickSaleBrandName}>{sale.brandName}</Text>
                </View>

                <View style={styles.quickSaleRight}>
                  <View style={styles.quickSaleDiscountBadge}>
                    <Text style={styles.quickSaleDiscountText}>{sale.discountTag}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.quickShopBtn}
                    onPress={(e) => {
                      e.stopPropagation?.();
                      openShopUrl(sale.shopUrl, sale.brandName);
                    }}
                  >
                    <Text style={styles.quickShopBtnText}>Shop Now</Text>
                    <Ionicons name="open-outline" size={12} color={theme.colors.textWhite} style={{ marginLeft: 3 }} />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Horizontal Featured Cards */}
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalCardScroll}
          >
            {liveSales.map(sale => (
              <SaleCard key={sale.id} sale={sale} compact={true} />
            ))}
          </ScrollView>
        </View>

        {/* Section 2: 📅 Coming Soon */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Text style={styles.sectionTitle}>📅 Coming Soon</Text>
              <Text style={styles.sectionSub}>Drops & flash launches</Text>
            </View>

            <TouchableOpacity 
              onPress={() => setActiveTab('calendar')}
              style={styles.viewAllBtn}
            >
              <Text style={styles.viewAllText}>Calendar</Text>
              <Ionicons name="chevron-forward" size={14} color={theme.colors.primary} />
            </TouchableOpacity>
          </View>

          {comingSoonEvents.slice(0, 2).map(event => (
            <EventCard key={event.id} event={event} compact={true} />
          ))}
        </View>

        {/* Section 3: ✨ New Collections */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Text style={styles.sectionTitle}>✨ New Collections</Text>
              <Text style={styles.sectionSub}>Fresh seasonal edits</Text>
            </View>
          </View>

          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.collectionsScroll}
          >
            {COLLECTIONS.map(item => (
              <TouchableOpacity
                key={item.id}
                style={styles.collectionCard}
                onPress={() => openBrandModal(item.brandId)}
                activeOpacity={0.85}
              >
                <Image source={{ uri: item.coverImage }} style={styles.collectionImage} />
                <View style={styles.collectionOverlay} />

                <View style={styles.collectionBrandTag}>
                  <Image source={{ uri: item.brandLogo }} style={styles.collectionLogo} />
                  <Text style={styles.collectionBrandName}>{item.brandName}</Text>
                </View>

                <View style={styles.collectionBottomInfo}>
                  <Text style={styles.collectionSeason}>{item.season}</Text>
                  <Text style={styles.collectionTitle} numberOfLines={2}>{item.title}</Text>
                  
                  <TouchableOpacity
                    style={styles.collectionActionBtn}
                    onPress={(e) => {
                      e.stopPropagation?.();
                      openShopUrl(item.shopUrl, item.brandName);
                    }}
                  >
                    <Text style={styles.collectionActionText}>Explore Lookbook</Text>
                    <Ionicons name="arrow-forward" size={12} color={theme.colors.textWhite} style={{ marginLeft: 4 }} />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Section 4: ❤️ Your Brands */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Text style={styles.sectionTitle}>❤️ Your Brands</Text>
              <Text style={styles.sectionSub}>Followed labels</Text>
            </View>

            <TouchableOpacity 
              onPress={() => setActiveTab('favorites')}
              style={styles.viewAllBtn}
            >
              <Text style={styles.viewAllText}>Manage</Text>
              <Ionicons name="chevron-forward" size={14} color={theme.colors.primary} />
            </TouchableOpacity>
          </View>

          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.brandsAvatarScroll}
          >
            {followedBrands.map(brand => (
              <BrandCard key={brand.id} brand={brand} variant="avatar" />
            ))}

            {/* Explore More Brands Button */}
            <TouchableOpacity 
              style={styles.addBrandAvatar}
              onPress={() => setActiveTab('favorites')}
              activeOpacity={0.7}
            >
              <View style={styles.addBrandCircle}>
                <Ionicons name="add" size={24} color={theme.colors.primary} />
              </View>
              <Text style={styles.addBrandText}>More</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Bottom Pakistan fashion aggregate badge */}
        <View style={styles.officialAggregatorCard}>
          <Ionicons name="shield-checkmark" size={20} color={theme.colors.primary} />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.aggregatorTitle}>100% Verified Official Pakistani Retailers</Text>
            <Text style={styles.aggregatorSub}>
              SaleRadar never sells replicas. Every "Shop Now" outlink connects directly to the brand's genuine e-commerce website.
            </Text>
          </View>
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
    paddingBottom: 28,
  },
  urgentBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFF1F2',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: 12,
    marginHorizontal: theme.spacing.lg,
    marginTop: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: '#FECDD3',
  },
  urgentBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  firePulse: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FFE4E6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  urgentBannerTitle: {
    fontSize: 12,
    fontWeight: '900',
    color: theme.colors.saleRed,
    letterSpacing: 0.3,
  },
  urgentBannerSubtitle: {
    fontSize: 11,
    color: theme.colors.textSecondary,
    marginTop: 1,
  },
  section: {
    marginTop: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  sectionSub: {
    fontSize: 12,
    color: theme.colors.textMuted,
    fontWeight: '500',
  },
  liveTag: {
    backgroundColor: theme.colors.saleRed,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
  },
  liveTagText: {
    color: theme.colors.textWhite,
    fontSize: 9,
    fontWeight: '900',
  },
  viewAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllText: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.primary,
    marginRight: 2,
  },

  // Quick Sales Table
  quickSalesTable: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.md,
    ...theme.shadows.subtle,
  },
  quickSaleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
  },
  quickSaleBrand: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quickSaleLogo: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 10,
  },
  quickSaleBrandName: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  quickSaleRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  quickSaleDiscountBadge: {
    backgroundColor: theme.colors.saleRedLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  quickSaleDiscountText: {
    fontSize: 11,
    fontWeight: '800',
    color: theme.colors.saleRed,
  },
  quickShopBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.borderRadius.sm,
  },
  quickShopBtnText: {
    color: theme.colors.textWhite,
    fontSize: 11,
    fontWeight: '700',
  },

  horizontalCardScroll: {
    paddingVertical: 4,
  },

  // Collections
  collectionsScroll: {
    paddingVertical: 4,
  },
  collectionCard: {
    width: 240,
    height: 310,
    borderRadius: theme.borderRadius.xl,
    overflow: 'hidden',
    marginRight: theme.spacing.md,
    position: 'relative',
    ...theme.shadows.card,
  },
  collectionImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  collectionOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.38)',
  },
  collectionBrandTag: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.full,
  },
  collectionLogo: {
    width: 18,
    height: 18,
    borderRadius: 9,
    marginRight: 6,
  },
  collectionBrandName: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  collectionBottomInfo: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
  },
  collectionSeason: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.goldLight,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  collectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: theme.colors.textWhite,
    marginVertical: 4,
  },
  collectionActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.md,
    marginTop: 4,
  },
  collectionActionText: {
    color: theme.colors.textWhite,
    fontSize: 11,
    fontWeight: '700',
  },

  // Brands Avatar Scroll
  brandsAvatarScroll: {
    paddingVertical: 6,
  },
  addBrandAvatar: {
    alignItems: 'center',
    width: 60,
  },
  addBrandCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: theme.colors.surfaceSecondary,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBrandText: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.colors.primary,
    marginTop: 6,
  },

  officialAggregatorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    marginHorizontal: theme.spacing.lg,
    marginTop: theme.spacing.xxl,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  aggregatorTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  aggregatorSub: {
    fontSize: 11,
    color: theme.colors.textSecondary,
    marginTop: 2,
    lineHeight: 16,
  },
});
