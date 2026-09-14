import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Brand } from '../types';
import { theme } from '../styles/theme';
import { useApp } from '../context/AppContext';

interface BrandCardProps {
  brand: Brand;
  variant?: 'row' | 'avatar' | 'card';
}

export const BrandCard: React.FC<BrandCardProps> = ({ brand, variant = 'card' }) => {
  const { 
    openBrandModal, 
    toggleFollowBrand, 
    isFollowingBrand 
  } = useApp();

  const isFollowing = isFollowingBrand(brand.id);

  if (variant === 'avatar') {
    return (
      <TouchableOpacity
        style={styles.avatarContainer}
        onPress={() => openBrandModal(brand.id)}
        activeOpacity={0.8}
      >
        <View style={[
          styles.avatarWrapper, 
          brand.currentSaleStatus?.isLive && styles.avatarWithSale
        ]}>
          <Image source={{ uri: brand.logoUrl }} style={styles.avatarImage} />
          {brand.currentSaleStatus?.isLive && (
            <View style={styles.avatarSaleDot}>
              <Ionicons name="flame" size={10} color={theme.colors.textWhite} />
            </View>
          )}
        </View>
        <Text style={styles.avatarName} numberOfLines={1}>{brand.name}</Text>
        {brand.currentSaleStatus?.discountText ? (
          <Text style={styles.avatarSaleText}>{brand.currentSaleStatus.discountText}</Text>
        ) : (
          <Text style={styles.avatarCategoryText}>{brand.categories[0] || 'Fashion'}</Text>
        )}
      </TouchableOpacity>
    );
  }

  if (variant === 'row') {
    return (
      <TouchableOpacity
        style={styles.rowContainer}
        onPress={() => openBrandModal(brand.id)}
        activeOpacity={0.85}
      >
        <Image source={{ uri: brand.logoUrl }} style={styles.rowLogo} />
        
        <View style={styles.rowInfo}>
          <View style={styles.rowTitleWrap}>
            <Text style={styles.rowBrandName}>{brand.name}</Text>
            {brand.isVerified && (
              <Ionicons name="checkmark-circle" size={15} color={theme.colors.primary} style={{ marginLeft: 4 }} />
            )}
          </View>
          
          {brand.currentSaleStatus?.isLive ? (
            <View style={styles.liveSaleRow}>
              <Ionicons name="flame" size={14} color={theme.colors.saleRed} />
              <Text style={styles.liveSaleStatusText}>
                {brand.currentSaleStatus.saleTitle || 'Sale Live'} • {brand.currentSaleStatus.discountText}
              </Text>
            </View>
          ) : brand.currentSaleStatus?.startsTomorrow ? (
            <View style={styles.upcomingRow}>
              <Ionicons name="calendar-outline" size={13} color={theme.colors.warning} />
              <Text style={styles.upcomingStatusText}>Sale starts tomorrow</Text>
            </View>
          ) : brand.currentSaleStatus?.hasNewCollection ? (
            <View style={styles.newColRow}>
              <Ionicons name="sparkles" size={13} color={theme.colors.gold} />
              <Text style={styles.newColStatusText}>New Collection</Text>
            </View>
          ) : (
            <Text style={styles.rowTagline} numberOfLines={1}>{brand.tagline}</Text>
          )}
        </View>

        <TouchableOpacity
          style={[styles.followButtonSmall, isFollowing && styles.followingButtonSmall]}
          onPress={(e) => {
            e.stopPropagation?.();
            toggleFollowBrand(brand.id);
          }}
          activeOpacity={0.8}
        >
          <Ionicons 
            name={isFollowing ? 'heart' : 'heart-outline'} 
            size={14} 
            color={isFollowing ? theme.colors.saleRed : theme.colors.textSecondary} 
          />
          <Text style={[styles.followButtonTextSmall, isFollowing && styles.followingButtonTextSmall]}>
            {isFollowing ? 'Following' : 'Follow'}
          </Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={styles.cardContainer}
      onPress={() => openBrandModal(brand.id)}
      activeOpacity={0.85}
    >
      <Image source={{ uri: brand.coverUrl }} style={styles.cardCover} />
      <View style={styles.cardCoverOverlay} />

      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Image source={{ uri: brand.logoUrl }} style={styles.cardLogo} />
          <TouchableOpacity
            style={[styles.followIconBtn, isFollowing && styles.followingIconBtn]}
            onPress={(e) => {
              e.stopPropagation?.();
              toggleFollowBrand(brand.id);
            }}
          >
            <Ionicons
              name={isFollowing ? 'heart' : 'heart-outline'}
              size={18}
              color={isFollowing ? theme.colors.saleRed : theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.cardDetails}>
          <View style={styles.nameVerifiedRow}>
            <Text style={styles.cardName}>{brand.name}</Text>
            {brand.isVerified && (
              <Ionicons name="checkmark-circle" size={16} color={theme.colors.primary} style={{ marginLeft: 4 }} />
            )}
          </View>
          <Text style={styles.cardTagline} numberOfLines={1}>{brand.tagline}</Text>
          
          {brand.currentSaleStatus?.isLive && (
            <View style={styles.saleBadge}>
              <Ionicons name="flame" size={12} color={theme.colors.textWhite} />
              <Text style={styles.saleBadgeText}>
                {brand.currentSaleStatus.discountText}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  // Avatar / Story style
  avatarContainer: {
    alignItems: 'center',
    width: 76,
    marginRight: theme.spacing.md,
  },
  avatarWrapper: {
    width: 58,
    height: 58,
    borderRadius: 29,
    padding: 2,
    borderWidth: 2,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarWithSale: {
    borderColor: theme.colors.saleRed,
  },
  avatarImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  avatarSaleDot: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: theme.colors.saleRed,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: theme.colors.surface,
  },
  avatarName: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.textPrimary,
    marginTop: 6,
    textAlign: 'center',
  },
  avatarSaleText: {
    fontSize: 10,
    fontWeight: '800',
    color: theme.colors.saleRed,
    marginTop: 1,
  },
  avatarCategoryText: {
    fontSize: 10,
    color: theme.colors.textMuted,
    marginTop: 1,
    textTransform: 'capitalize',
  },

  // Row Style (Used in Favorites list & Brand search)
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
    ...theme.shadows.subtle,
  },
  rowLogo: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: theme.spacing.md,
  },
  rowInfo: {
    flex: 1,
  },
  rowTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowBrandName: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  rowTagline: {
    fontSize: 12,
    color: theme.colors.textMuted,
    marginTop: 2,
  },
  liveSaleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  liveSaleStatusText: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.saleRed,
    marginLeft: 4,
  },
  upcomingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  upcomingStatusText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.warning,
    marginLeft: 4,
  },
  newColRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  newColStatusText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.gold,
    marginLeft: 4,
  },
  followButtonSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceSecondary,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  followingButtonSmall: {
    backgroundColor: theme.colors.saleRedLight,
    borderColor: 'transparent',
  },
  followButtonTextSmall: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.textSecondary,
    marginLeft: 4,
  },
  followingButtonTextSmall: {
    color: theme.colors.saleRed,
  },

  // Card Variant
  cardContainer: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    overflow: 'hidden',
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  cardCover: {
    width: '100%',
    height: 100,
    resizeMode: 'cover',
  },
  cardCoverOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 100,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  cardContent: {
    padding: theme.spacing.md,
    paddingTop: 0,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: -25,
    marginBottom: 8,
  },
  cardLogo: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 3,
    borderColor: theme.colors.surface,
    backgroundColor: theme.colors.surface,
  },
  followIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  followingIconBtn: {
    backgroundColor: theme.colors.saleRedLight,
  },
  cardDetails: {
    marginTop: 2,
  },
  nameVerifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardName: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  cardTagline: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 2,
    marginBottom: 6,
  },
  saleBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.saleRed,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: theme.borderRadius.sm,
  },
  saleBadgeText: {
    color: theme.colors.textWhite,
    fontSize: 11,
    fontWeight: '800',
    marginLeft: 3,
  },
});
