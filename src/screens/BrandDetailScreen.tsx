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
import { BRANDS } from '../data/brands';
import { SALES } from '../data/sales';
import { COLLECTIONS } from '../data/collections';
import { CALENDAR_EVENTS } from '../data/calendarEvents';

export const BrandDetailScreen: React.FC = () => {
  const { 
    selectedBrandId, 
    closeBrandModal, 
    toggleFollowBrand, 
    isFollowingBrand, 
    openSaleModal, 
    openShopUrl, 
    toggleReminder, 
    hasReminder 
  } = useApp();

  if (!selectedBrandId) return null;

  const brand = BRANDS.find(b => b.id === selectedBrandId) || BRANDS[0];
  const isFollowing = isFollowingBrand(brand.id);

  // Brand specific items
  const brandSales = SALES.filter(s => s.brandId === brand.id);
  const brandCollections = COLLECTIONS.filter(c => c.brandId === brand.id);
  const brandEvents = CALENDAR_EVENTS.filter(e => e.brandId === brand.id);

  return (
    <Modal
      visible={!!selectedBrandId}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={closeBrandModal}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          {/* Top Bar */}
          <View style={styles.topBar}>
            <TouchableOpacity onPress={closeBrandModal} style={styles.closeBtn}>
              <Ionicons name="close" size={24} color={theme.colors.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.topBarTitle}>{brand.name}</Text>
            <TouchableOpacity 
              onPress={() => toggleFollowBrand(brand.id)} 
              style={[styles.topFollowBtn, isFollowing && styles.topFollowingBtn]}
            >
              <Ionicons 
                name={isFollowing ? 'heart' : 'heart-outline'} 
                size={18} 
                color={isFollowing ? theme.colors.saleRed : theme.colors.textPrimary} 
              />
            </TouchableOpacity>
          </View>

          <ScrollView 
            style={styles.scrollContainer} 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Hero Cover Banner */}
            <View style={styles.coverWrapper}>
              <Image source={{ uri: brand.coverUrl }} style={styles.coverImage} />
              <View style={styles.coverOverlay} />

              <View style={styles.avatarWrapper}>
                <Image source={{ uri: brand.logoUrl }} style={styles.brandLogo} />
              </View>
            </View>

            {/* Brand Information Header */}
            <View style={styles.profileHeader}>
              <View style={styles.titleRow}>
                <Text style={styles.brandName}>{brand.name}</Text>
                {brand.isVerified && (
                  <Ionicons name="checkmark-circle" size={20} color={theme.colors.primary} style={{ marginLeft: 6 }} />
                )}
              </View>

              <Text style={styles.brandTagline}>{brand.tagline}</Text>
              <Text style={styles.followersText}>
                {brand.followersCount.toLocaleString()} Pakistani shoppers following
              </Text>

              {/* Follow Button */}
              <TouchableOpacity
                style={[styles.bigFollowBtn, isFollowing && styles.bigFollowingBtn]}
                onPress={() => toggleFollowBrand(brand.id)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={isFollowing ? 'heart' : 'heart-outline'}
                  size={18}
                  color={isFollowing ? theme.colors.saleRed : theme.colors.textWhite}
                />
                <Text style={[styles.bigFollowText, isFollowing && styles.bigFollowingText]}>
                  {isFollowing ? 'Following Brand' : 'Follow for Sale Alerts'}
                </Text>
              </TouchableOpacity>

              {/* Social & Web Links */}
              <View style={styles.linksRow}>
                <TouchableOpacity
                  style={styles.linkChip}
                  onPress={() => openShopUrl(brand.websiteUrl, brand.name)}
                >
                  <Ionicons name="globe-outline" size={14} color={theme.colors.primary} />
                  <Text style={styles.linkChipText}>Official Website</Text>
                  <Ionicons name="open-outline" size={12} color={theme.colors.textMuted} />
                </TouchableOpacity>

                <View style={styles.linkChip}>
                  <Ionicons name="logo-instagram" size={14} color="#E1306C" />
                  <Text style={styles.linkChipText}>{brand.instagramHandle}</Text>
                </View>
              </View>

              {/* Category Pills */}
              <View style={styles.categoriesRow}>
                {brand.categories.map((cat, i) => (
                  <View key={i} style={styles.catPill}>
                    <Text style={styles.catPillText}>{cat}</Text>
                  </View>
                ))}
              </View>

              {/* Description */}
              <Text style={styles.descriptionText}>{brand.description}</Text>
            </View>

            <View style={styles.divider} />

            {/* Section: 🔥 Current Sales */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>🔥 Current Sales</Text>
                {brandSales.length > 0 && (
                  <View style={styles.saleBadge}>
                    <Text style={styles.saleBadgeText}>LIVE NOW</Text>
                  </View>
                )}
              </View>

              {brandSales.length > 0 ? (
                brandSales.map(sale => (
                  <View key={sale.id} style={styles.brandSaleCard}>
                    <View style={styles.brandSaleHeader}>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.brandSaleTitle}>{sale.title}</Text>
                        <Text style={styles.brandSaleDiscount}>{sale.discountTag}</Text>
                      </View>
                      <View style={styles.daysBadge}>
                        <Ionicons name="time-outline" size={12} color={theme.colors.saleRed} />
                        <Text style={styles.daysBadgeText}>{sale.daysLeft} days left</Text>
                      </View>
                    </View>

                    <Text style={styles.brandSaleDesc} numberOfLines={2}>{sale.description}</Text>

                    <View style={styles.brandSaleFooter}>
                      <TouchableOpacity
                        style={styles.detailBtn}
                        onPress={() => {
                          closeBrandModal();
                          openSaleModal(sale.id);
                        }}
                      >
                        <Text style={styles.detailBtnText}>View Details</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.brandShopBtn}
                        onPress={() => openShopUrl(sale.shopUrl, brand.name)}
                      >
                        <Text style={styles.brandShopText}>Shop Now</Text>
                        <Ionicons name="arrow-forward" size={14} color={theme.colors.textWhite} style={{ marginLeft: 4 }} />
                      </TouchableOpacity>
                    </View>
                  </View>
                ))
              ) : (
                <View style={styles.emptySubSection}>
                  <Text style={styles.emptySubTitle}>No active public sale right now</Text>
                  <Text style={styles.emptySubText}>
                    Make sure you're following {brand.name} to receive a push notification as soon as the next sale starts!
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.divider} />

            {/* Section: 📅 Upcoming Events */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>📅 Upcoming Drops & Events</Text>
              
              {brandEvents.length > 0 ? (
                brandEvents.map(event => {
                  const isReminded = hasReminder(event.id);
                  return (
                    <View key={event.id} style={styles.eventRowCard}>
                      <View style={styles.eventDateBox}>
                        <Text style={styles.eventDateDay}>{event.day}</Text>
                        <Text style={styles.eventDateMonth}>SEP</Text>
                      </View>

                      <View style={{ flex: 1 }}>
                        <Text style={styles.eventRowTitle}>{event.title}</Text>
                        <Text style={styles.eventRowInfo}>{event.discountOrInfo}</Text>
                      </View>

                      <TouchableOpacity
                        style={[styles.eventRemindBtn, isReminded && styles.eventRemindBtnActive]}
                        onPress={() => toggleReminder(event.id, `${brand.name} ${event.title}`)}
                      >
                        <Ionicons 
                          name={isReminded ? 'notifications' : 'notifications-outline'} 
                          size={14} 
                          color={isReminded ? theme.colors.textWhite : theme.colors.primary} 
                        />
                        <Text style={[styles.eventRemindText, isReminded && styles.eventRemindTextActive]}>
                          {isReminded ? 'Saved' : 'Remind'}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  );
                })
              ) : (
                <View style={styles.eventRowCard}>
                  <View style={styles.eventDateBox}>
                    <Text style={styles.eventDateDay}>15</Text>
                    <Text style={styles.eventDateMonth}>SEP</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.eventRowTitle}>Autumn Preview Exhibition</Text>
                    <Text style={styles.eventRowInfo}>Coming soon across nationwide outlets</Text>
                  </View>
                  <View style={styles.eventRemindBtn}>
                    <Text style={styles.eventRemindText}>Coming Soon</Text>
                  </View>
                </View>
              )}
            </View>

            <View style={styles.divider} />

            {/* Section: ✨ Latest Collection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>✨ Latest Collections & Lookbook</Text>
              
              {brandCollections.length > 0 ? (
                brandCollections.map(col => (
                  <View key={col.id} style={styles.collectionContainer}>
                    <Image source={{ uri: col.coverImage }} style={styles.collectionCover} />
                    <View style={styles.collectionTextWrap}>
                      <Text style={styles.collectionTitleText}>{col.title}</Text>
                      <Text style={styles.collectionSeasonText}>{col.season} • Released {col.launchDate}</Text>
                      <Text style={styles.collectionDescText}>{col.description}</Text>

                      <TouchableOpacity
                        style={styles.viewColBtn}
                        onPress={() => openShopUrl(col.shopUrl, brand.name)}
                      >
                        <Text style={styles.viewColBtnText}>View Collection Catalog ↗</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))
              ) : (
                <TouchableOpacity 
                  style={styles.genericLookbookBox}
                  onPress={() => openShopUrl(brand.websiteUrl, brand.name)}
                >
                  <Ionicons name="sparkles-outline" size={24} color={theme.colors.primary} />
                  <Text style={styles.genericLookbookTitle}>Explore {brand.name} New Arrivals</Text>
                  <Text style={styles.genericLookbookSub}>Visit the official catalog to browse latest lookbook</Text>
                </TouchableOpacity>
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
  topBarTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  topFollowBtn: {
    padding: 6,
  },
  topFollowingBtn: {
    backgroundColor: theme.colors.saleRedLight,
    borderRadius: theme.borderRadius.full,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  coverWrapper: {
    height: 140,
    width: '100%',
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  coverOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  avatarWrapper: {
    position: 'absolute',
    bottom: -32,
    left: 20,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: theme.colors.surface,
    backgroundColor: theme.colors.surface,
    ...theme.shadows.card,
  },
  brandLogo: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  profileHeader: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: 40,
    backgroundColor: theme.colors.surface,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandName: {
    fontSize: 24,
    fontWeight: '900',
    color: theme.colors.textPrimary,
  },
  brandTagline: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  followersText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.textMuted,
    marginTop: 4,
  },
  bigFollowBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    borderRadius: theme.borderRadius.lg,
    marginTop: 14,
    gap: 8,
    ...theme.shadows.subtle,
  },
  bigFollowingBtn: {
    backgroundColor: theme.colors.saleRedLight,
    borderWidth: 1,
    borderColor: theme.colors.saleRed,
  },
  bigFollowText: {
    fontSize: 14,
    fontWeight: '800',
    color: theme.colors.textWhite,
  },
  bigFollowingText: {
    color: theme.colors.saleRed,
  },
  linksRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  linkChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceSecondary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: 6,
  },
  linkChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  categoriesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  catPill: {
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: theme.borderRadius.sm,
  },
  catPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.primary,
    textTransform: 'capitalize',
  },
  descriptionText: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    lineHeight: 18,
    marginTop: 12,
    marginBottom: 16,
  },
  divider: {
    height: 8,
    backgroundColor: theme.colors.surfaceSecondary,
  },
  section: {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    marginBottom: 12,
  },
  saleBadge: {
    backgroundColor: theme.colors.saleRed,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: theme.borderRadius.sm,
  },
  saleBadgeText: {
    color: theme.colors.textWhite,
    fontSize: 10,
    fontWeight: '900',
  },
  brandSaleCard: {
    backgroundColor: theme.colors.surfaceSecondary,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 12,
  },
  brandSaleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  brandSaleTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  brandSaleDiscount: {
    fontSize: 14,
    fontWeight: '900',
    color: theme.colors.saleRed,
    marginTop: 2,
  },
  daysBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.saleRedLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.full,
    gap: 4,
  },
  daysBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.saleRed,
  },
  brandSaleDesc: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 6,
    lineHeight: 16,
  },
  brandSaleFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  detailBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  detailBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.textSecondary,
  },
  brandShopBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: theme.borderRadius.md,
  },
  brandShopText: {
    color: theme.colors.textWhite,
    fontSize: 12,
    fontWeight: '800',
  },
  emptySubSection: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surfaceSecondary,
    borderRadius: theme.borderRadius.md,
  },
  emptySubTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  emptySubText: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  eventRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceSecondary,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: 8,
    gap: 12,
  },
  eventDateBox: {
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: theme.borderRadius.sm,
    alignItems: 'center',
    minWidth: 42,
  },
  eventDateDay: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.primary,
  },
  eventDateMonth: {
    fontSize: 9,
    fontWeight: '800',
    color: theme.colors.primary,
  },
  eventRowTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  eventRowInfo: {
    fontSize: 11,
    color: theme.colors.textSecondary,
    marginTop: 1,
  },
  eventRemindBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.md,
    gap: 4,
  },
  eventRemindBtnActive: {
    backgroundColor: theme.colors.primary,
  },
  eventRemindText: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  eventRemindTextActive: {
    color: theme.colors.textWhite,
  },
  collectionContainer: {
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: theme.colors.surfaceSecondary,
    marginBottom: 12,
  },
  collectionCover: {
    width: '100%',
    height: 160,
    resizeMode: 'cover',
  },
  collectionTextWrap: {
    padding: theme.spacing.md,
  },
  collectionTitleText: {
    fontSize: 15,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  collectionSeasonText: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.colors.textMuted,
    marginTop: 2,
    marginBottom: 6,
  },
  collectionDescText: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    lineHeight: 16,
    marginBottom: 10,
  },
  viewColBtn: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: theme.borderRadius.md,
  },
  viewColBtnText: {
    color: theme.colors.textWhite,
    fontSize: 12,
    fontWeight: '700',
  },
  genericLookbookBox: {
    backgroundColor: theme.colors.surfaceSecondary,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
  },
  genericLookbookTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.textPrimary,
    marginTop: 6,
  },
  genericLookbookSub: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
});
