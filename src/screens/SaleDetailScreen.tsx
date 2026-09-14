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
import { SALES } from '../data/sales';

export const SaleDetailScreen: React.FC = () => {
  const { 
    selectedSaleId, 
    closeSaleModal, 
    openShopUrl, 
    toggleSaveSale, 
    isSaleSaved, 
    openBrandModal,
    showToast 
  } = useApp();

  if (!selectedSaleId) return null;

  const sale = SALES.find(s => s.id === selectedSaleId) || SALES[0];
  const isSaved = isSaleSaved(sale.id);

  return (
    <Modal
      visible={!!selectedSaleId}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={closeSaleModal}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          {/* Top Navigation */}
          <View style={styles.topBar}>
            <TouchableOpacity onPress={closeSaleModal} style={styles.closeBtn}>
              <Ionicons name="close" size={24} color={theme.colors.textPrimary} />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.brandBadgeHeader}
              onPress={() => {
                closeSaleModal();
                openBrandModal(sale.brandId);
              }}
            >
              <Image source={{ uri: sale.brandLogo }} style={styles.brandHeaderLogo} />
              <Text style={styles.brandHeaderText}>{sale.brandName}</Text>
              <Ionicons name="chevron-forward" size={14} color={theme.colors.textMuted} />
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={() => toggleSaveSale(sale.id)}
              style={styles.saveIconBtn}
            >
              <Ionicons 
                name={isSaved ? 'heart' : 'heart-outline'} 
                size={22} 
                color={isSaved ? theme.colors.saleRed : theme.colors.textPrimary} 
              />
            </TouchableOpacity>
          </View>

          <ScrollView 
            style={styles.scrollContainer} 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Hero Image */}
            <View style={styles.heroImageWrapper}>
              <Image source={{ uri: sale.bannerImage }} style={styles.heroImage} />
              <View style={styles.heroOverlay} />

              <View style={styles.heroBrandRow}>
                <Image source={{ uri: sale.brandLogo }} style={styles.heroLogo} />
                <Text style={styles.heroBrandName}>{sale.brandName}</Text>
              </View>
            </View>

            {/* Simple Sale Headline Presentation per prompt */}
            <View style={styles.headlineCard}>
              <View style={styles.saleHeaderTagRow}>
                <Ionicons name="flame" size={18} color={theme.colors.saleRed} />
                <Text style={styles.brandTitleText}>{sale.brandName.toUpperCase()}</Text>
              </View>

              <Text style={styles.saleMainTitle}>{sale.title.toUpperCase()}</Text>

              <View style={styles.discountBlock}>
                <Text style={styles.upToText}>UP TO</Text>
                <Text style={styles.discountBigText}>{sale.discountPercent}% OFF</Text>
              </View>

              {/* Decorative separator line */}
              <View style={styles.hr} />

              {/* Category Tags */}
              <View style={styles.tagGrid}>
                {sale.categoryTags.map((tag, i) => (
                  <View key={i} style={styles.tagBadge}>
                    <Text style={styles.tagBadgeText}>{tag}</Text>
                  </View>
                ))}
              </View>

              {/* Dates */}
              <View style={styles.datesGrid}>
                <View style={styles.dateBox}>
                  <Text style={styles.dateTitle}>Starts:</Text>
                  <Text style={styles.dateText}>{sale.startsAt}</Text>
                </View>

                <View style={styles.dateBox}>
                  <Text style={styles.dateTitle}>Ends:</Text>
                  <Text style={[styles.dateText, { color: theme.colors.saleRed }]}>{sale.endsAt}</Text>
                </View>
              </View>

              {sale.promoCode && (
                <View style={styles.promoCodeBox}>
                  <Text style={styles.promoLabel}>Promo Code (if applicable):</Text>
                  <Text style={styles.promoCodeText}>{sale.promoCode}</Text>
                </View>
              )}

              {/* Primary Action: SHOP NOW */}
              <TouchableOpacity
                style={styles.shopNowMainBtn}
                onPress={() => openShopUrl(sale.shopUrl, sale.brandName)}
                activeOpacity={0.85}
              >
                <Ionicons name="flame" size={20} color={theme.colors.textWhite} style={{ marginRight: 8 }} />
                <Text style={styles.shopNowMainText}>🔥 SHOP NOW</Text>
                <Ionicons name="open-outline" size={18} color={theme.colors.textWhite} style={{ marginLeft: 8 }} />
              </TouchableOpacity>

              {/* Save & Remind Me Buttons */}
              <View style={styles.actionButtonsRow}>
                <TouchableOpacity
                  style={[styles.actionBtn, isSaved && styles.actionBtnSaved]}
                  onPress={() => toggleSaveSale(sale.id)}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={isSaved ? 'heart' : 'heart-outline'}
                    size={18}
                    color={isSaved ? theme.colors.saleRed : theme.colors.textPrimary}
                  />
                  <Text style={[styles.actionBtnText, isSaved && styles.actionBtnTextSaved]}>
                    {isSaved ? 'Saved' : 'Save'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionBtn}
                  onPress={() => {
                    showToast('Sale Alert Active ⏰', `You'll be alerted before ${sale.brandName}'s sale concludes!`, 'sale');
                  }}
                  activeOpacity={0.8}
                >
                  <Ionicons name="notifications-outline" size={18} color={theme.colors.primary} />
                  <Text style={styles.actionBtnText}>Remind Me</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Description & Terms */}
            <View style={styles.detailsCard}>
              <Text style={styles.detailsTitle}>About This Sale</Text>
              <Text style={styles.detailsBody}>{sale.description}</Text>

              <View style={styles.featureItemRow}>
                <Ionicons name="checkmark-circle" size={18} color={theme.colors.primary} />
                <Text style={styles.featureText}>
                  {sale.inStoreAndOnline ? 'Valid Nationwide across Retail Stores & Online' : 'Exclusive Online Clearance'}
                </Text>
              </View>

              <View style={styles.featureItemRow}>
                <Ionicons name="shield-checkmark" size={18} color={theme.colors.success} />
                <Text style={styles.featureText}>
                  Aggregated directly from {sale.brandName}'s official sales department
                </Text>
              </View>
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
  brandBadgeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  brandHeaderLogo: {
    width: 22,
    height: 22,
    borderRadius: 11,
  },
  brandHeaderText: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  saveIconBtn: {
    padding: 6,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  heroImageWrapper: {
    height: 180,
    width: '100%',
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  heroBrandRow: {
    position: 'absolute',
    bottom: 12,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.borderRadius.full,
  },
  heroLogo: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 6,
  },
  heroBrandName: {
    fontSize: 12,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  headlineCard: {
    backgroundColor: theme.colors.surface,
    margin: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  saleHeaderTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  brandTitleText: {
    fontSize: 16,
    fontWeight: '900',
    color: theme.colors.saleRed,
    letterSpacing: 1,
  },
  saleMainTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: theme.colors.textPrimary,
    textAlign: 'center',
    marginVertical: 6,
    letterSpacing: -0.3,
  },
  discountBlock: {
    alignItems: 'center',
    marginVertical: 10,
    backgroundColor: '#FFF1F2',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: theme.borderRadius.lg,
    width: '100%',
    borderWidth: 1,
    borderColor: '#FECDD3',
  },
  upToText: {
    fontSize: 13,
    fontWeight: '800',
    color: theme.colors.saleRed,
    letterSpacing: 1.5,
  },
  discountBigText: {
    fontSize: 34,
    fontWeight: '900',
    color: theme.colors.saleRed,
    letterSpacing: -0.5,
  },
  hr: {
    width: '100%',
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: 16,
  },
  tagGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
  },
  tagBadge: {
    backgroundColor: theme.colors.surfaceSecondary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  tagBadgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },
  datesGrid: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    marginBottom: 16,
    backgroundColor: theme.colors.surfaceSecondary,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
  },
  dateBox: {
    alignItems: 'center',
  },
  dateTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.textMuted,
    textTransform: 'uppercase',
  },
  dateText: {
    fontSize: 14,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    marginTop: 2,
  },
  promoCodeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: theme.borderRadius.md,
    marginBottom: 18,
    gap: 8,
  },
  promoLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.primary,
  },
  promoCodeText: {
    fontSize: 13,
    fontWeight: '800',
    color: theme.colors.primary,
  },
  shopNowMainBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.saleRed,
    width: '100%',
    paddingVertical: 15,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.urgent,
  },
  shopNowMainText: {
    color: theme.colors.textWhite,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginTop: 12,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surfaceSecondary,
    paddingVertical: 11,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: 6,
  },
  actionBtnSaved: {
    backgroundColor: theme.colors.saleRedLight,
    borderColor: 'transparent',
  },
  actionBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  actionBtnTextSaved: {
    color: theme.colors.saleRed,
  },
  detailsCard: {
    backgroundColor: theme.colors.surface,
    marginHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xl,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  detailsTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    marginBottom: 8,
  },
  detailsBody: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  featureItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 8,
  },
  featureText: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    flex: 1,
    fontWeight: '500',
  },
});
