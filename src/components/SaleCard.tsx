import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Sale } from '../types';
import { theme } from '../styles/theme';
import { useApp } from '../context/AppContext';

interface SaleCardProps {
  sale: Sale;
  compact?: boolean;
}

export const SaleCard: React.FC<SaleCardProps> = ({ sale, compact = false }) => {
  const { 
    openSaleModal, 
    openShopUrl, 
    toggleSaveSale, 
    isSaleSaved 
  } = useApp();

  const isSaved = isSaleSaved(sale.id);

  if (compact) {
    return (
      <TouchableOpacity 
        style={styles.compactContainer}
        onPress={() => openSaleModal(sale.id)}
        activeOpacity={0.85}
      >
        <Image source={{ uri: sale.bannerImage }} style={styles.compactImage} />
        <View style={styles.compactDiscountTag}>
          <Text style={styles.compactDiscountText}>{sale.discountTag}</Text>
        </View>
        <View style={styles.compactContent}>
          <Text style={styles.compactBrandName}>{sale.brandName}</Text>
          <Text style={styles.compactTitle} numberOfLines={1}>{sale.title}</Text>
          <TouchableOpacity 
            style={styles.compactShopButton}
            onPress={(e) => {
              e.stopPropagation?.();
              openShopUrl(sale.shopUrl, sale.brandName);
            }}
          >
            <Text style={styles.compactShopButtonText}>Shop Now</Text>
            <Ionicons name="arrow-forward" size={12} color={theme.colors.textWhite} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => openSaleModal(sale.id)}
      activeOpacity={0.9}
    >
      {/* Top Banner Image with Badges */}
      <View style={styles.imageWrapper}>
        <Image source={{ uri: sale.bannerImage }} style={styles.bannerImage} />
        <View style={styles.imageOverlay} />

        {/* Brand Header overlay */}
        <View style={styles.bannerTopRow}>
          <View style={styles.brandBadge}>
            <Image source={{ uri: sale.brandLogo }} style={styles.brandLogoSmall} />
            <Text style={styles.brandBadgeName}>{sale.brandName}</Text>
            <Ionicons name="checkmark-circle" size={14} color={theme.colors.primary} />
          </View>

          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={(e) => {
              e.stopPropagation?.();
              toggleSaveSale(sale.id);
            }}
            activeOpacity={0.8}
            accessibilityLabel="Save Sale"
          >
            <Ionicons
              name={isSaved ? 'heart' : 'heart-outline'}
              size={20}
              color={isSaved ? theme.colors.saleRed : theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        {/* Discount & Urgency floating pills */}
        <View style={styles.discountPill}>
          <Text style={styles.discountPillText}>{sale.discountTag}</Text>
        </View>

        {sale.daysLeft <= 3 && (
          <View style={[
            styles.urgencyBadge,
            sale.daysLeft === 1 && styles.urgencyBadgeUrgent
          ]}>
            <Ionicons 
              name="time-outline" 
              size={13} 
              color={sale.daysLeft === 1 ? theme.colors.textWhite : theme.colors.saleRed} 
            />
            <Text style={[
              styles.urgencyText,
              sale.daysLeft === 1 && styles.urgencyTextUrgent
            ]}>
              {sale.daysLeft === 1 ? 'Ends tonight!' : `Ends in ${sale.daysLeft} days`}
            </Text>
          </View>
        )}
      </View>

      {/* Card Body */}
      <View style={styles.body}>
        <Text style={styles.saleTitle}>{sale.title}</Text>
        
        {/* Category tags */}
        <View style={styles.tagRow}>
          {sale.categoryTags.slice(0, 3).map((tag, idx) => (
            <View key={idx} style={styles.tagPill}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
          {sale.categoryTags.length > 3 && (
            <View style={styles.tagPill}>
              <Text style={styles.tagText}>+{sale.categoryTags.length - 3}</Text>
            </View>
          )}
        </View>

        {/* Dates & Actions */}
        <View style={styles.footerRow}>
          <View style={styles.dateInfo}>
            <Text style={styles.dateLabel}>Sale Period</Text>
            <Text style={styles.dateValue}>{sale.startsAt} - {sale.endsAt}</Text>
          </View>

          <TouchableOpacity
            style={styles.shopNowButton}
            onPress={(e) => {
              e.stopPropagation?.();
              openShopUrl(sale.shopUrl, sale.brandName);
            }}
            activeOpacity={0.8}
          >
            <Text style={styles.shopNowText}>Shop Now</Text>
            <Ionicons name="open-outline" size={14} color={theme.colors.textWhite} style={{ marginLeft: 4 }} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    overflow: 'hidden',
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
    ...theme.shadows.card,
  },
  imageWrapper: {
    position: 'relative',
    height: 180,
    width: '100%',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.18)',
  },
  bannerTopRow: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: theme.borderRadius.full,
  },
  brandLogoSmall: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 6,
  },
  brandBadgeName: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.textPrimary,
    marginRight: 4,
  },
  favoriteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.subtle,
  },
  discountPill: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: theme.colors.saleRed,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.urgent,
  },
  discountPillText: {
    color: theme.colors.textWhite,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  urgencyBadge: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.borderRadius.full,
  },
  urgencyBadgeUrgent: {
    backgroundColor: theme.colors.saleRed,
  },
  urgencyText: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.saleRed,
    marginLeft: 4,
  },
  urgencyTextUrgent: {
    color: theme.colors.textWhite,
  },
  body: {
    padding: theme.spacing.lg,
  },
  saleTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: theme.colors.textPrimary,
    marginBottom: 8,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 14,
  },
  tagPill: {
    backgroundColor: theme.colors.surfaceSecondary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  tagText: {
    fontSize: 11,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: theme.colors.borderLight,
  },
  dateInfo: {
    flex: 1,
  },
  dateLabel: {
    fontSize: 10,
    color: theme.colors.textMuted,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  dateValue: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    fontWeight: '600',
    marginTop: 1,
  },
  shopNowButton: {
    backgroundColor: theme.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.subtle,
  },
  shopNowText: {
    color: theme.colors.textWhite,
    fontSize: 13,
    fontWeight: '700',
  },

  // Compact Style (Used on Home screen horizontal scroll)
  compactContainer: {
    width: 200,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    marginRight: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  compactImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  compactDiscountTag: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: theme.colors.saleRed,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: theme.borderRadius.sm,
  },
  compactDiscountText: {
    color: theme.colors.textWhite,
    fontSize: 11,
    fontWeight: '800',
  },
  compactContent: {
    padding: theme.spacing.md,
  },
  compactBrandName: {
    fontSize: 11,
    color: theme.colors.textMuted,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  compactTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.textPrimary,
    marginTop: 2,
    marginBottom: 8,
  },
  compactShopButton: {
    backgroundColor: theme.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    borderRadius: theme.borderRadius.sm,
  },
  compactShopButtonText: {
    color: theme.colors.textWhite,
    fontSize: 11,
    fontWeight: '700',
    marginRight: 4,
  },
});
