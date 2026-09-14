import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Image, 
  SafeAreaView, 
  Platform 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { useApp } from '../context/AppContext';
import { CategoryType } from '../types';
import { BRANDS } from '../data/brands';

interface OnboardingScreenProps {
  onComplete?: () => void;
}

const INTEREST_OPTIONS: { id: CategoryType; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { id: 'women', label: "Women's Fashion", icon: 'woman-outline' },
  { id: 'men', label: "Men's Fashion", icon: 'man-outline' },
  { id: 'kids', label: 'Kids & Juniors', icon: 'happy-outline' },
  { id: 'shoes', label: 'Shoes & Footwear', icon: 'footsteps-outline' },
  { id: 'accessories', label: 'Bags & Accessories', icon: 'bag-handle-outline' },
  { id: 'fragrances', label: 'Fragrances & Attars', icon: 'flask-outline' },
];

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const { completeOnboarding } = useApp();
  const [step, setStep] = useState<number>(1);
  const [selectedInterests, setSelectedInterests] = useState<CategoryType[]>(['women', 'men', 'shoes']);
  const [selectedBrands, setSelectedBrands] = useState<string[]>(['sapphire', 'khaadi', 'j', 'gulahmed', 'outfitters']);

  const toggleInterest = (id: CategoryType) => {
    if (selectedInterests.includes(id)) {
      setSelectedInterests(prev => prev.filter(i => i !== id));
    } else {
      setSelectedInterests(prev => [...prev, id]);
    }
  };

  const toggleBrand = (id: string) => {
    if (selectedBrands.includes(id)) {
      setSelectedBrands(prev => prev.filter(b => b !== id));
    } else {
      setSelectedBrands(prev => [...prev, id]);
    }
  };

  const handleFinish = () => {
    completeOnboarding(
      selectedInterests.length > 0 ? selectedInterests : ['women', 'men'],
      selectedBrands.length > 0 ? selectedBrands : ['sapphire', 'khaadi']
    );
    if (onComplete) onComplete();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Progress indicator */}
        <View style={styles.progressRow}>
          {[1, 2, 3, 4].map(idx => (
            <View 
              key={idx} 
              style={[
                styles.progressBar, 
                step >= idx ? styles.progressBarActive : styles.progressBarInactive
              ]} 
            />
          ))}
        </View>

        {/* Top skip link if past step 1 */}
        <View style={styles.headerNav}>
          {step > 1 ? (
            <TouchableOpacity onPress={() => setStep(step - 1)} style={styles.backBtn}>
              <Ionicons name="chevron-back" size={24} color={theme.colors.textPrimary} />
            </TouchableOpacity>
          ) : <View style={{ width: 24 }} />}

          <TouchableOpacity onPress={handleFinish} style={styles.skipBtn}>
            <Text style={styles.skipBtnText}>Skip</Text>
          </TouchableOpacity>
        </View>

        {/* Step 1: Welcome */}
        {step === 1 && (
          <View style={styles.stepContainer}>
            <View style={styles.welcomeHero}>
              <View style={styles.radarLogoOuter}>
                <View style={styles.radarLogoInner}>
                  <Ionicons name="radio" size={40} color={theme.colors.textWhite} />
                </View>
              </View>

              <View style={styles.pakBadgeRow}>
                <View style={styles.pakFlagBadge}>
                  <Text style={styles.pakFlagText}>🇵🇰 PAKISTAN'S #1 SALE FINDER</Text>
                </View>
              </View>

              <Text style={styles.welcomeTitle}>Never Miss a Sale.</Text>
              <Text style={styles.welcomeSubtitle}>
                Discover sales, discounts, and new collections from Pakistan's favorite fashion brands — with personalized alerts.
              </Text>

              {/* Feature pills */}
              <View style={styles.featuresList}>
                <View style={styles.featureItem}>
                  <Ionicons name="flame" size={18} color={theme.colors.saleRed} />
                  <Text style={styles.featureItemText}>Live sales from Sapphire, Khaadi, Gul Ahmed & more</Text>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="notifications-outline" size={18} color={theme.colors.primary} />
                  <Text style={styles.featureItemText}>Instant alerts before discounts expire or start</Text>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="open-outline" size={18} color={theme.colors.gold} />
                  <Text style={styles.featureItemText}>1-tap direct links to verified official brand stores</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.primaryBtn} 
              onPress={() => setStep(2)}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBtnText}>Get Started</Text>
              <Ionicons name="arrow-forward" size={18} color={theme.colors.textWhite} style={{ marginLeft: 6 }} />
            </TouchableOpacity>
          </View>
        )}

        {/* Step 2: Interests */}
        {step === 2 && (
          <View style={styles.stepContainer}>
            <View style={styles.stepHeader}>
              <Text style={styles.stepTitle}>What are you interested in?</Text>
              <Text style={styles.stepDescription}>
                Select the fashion categories you love. We'll tailor your sales feed and alerts.
              </Text>
            </View>

            <ScrollView style={styles.optionsScroll} showsVerticalScrollIndicator={false}>
              {INTEREST_OPTIONS.map(option => {
                const isSelected = selectedInterests.includes(option.id);
                return (
                  <TouchableOpacity
                    key={option.id}
                    style={[styles.checkboxCard, isSelected && styles.checkboxCardSelected]}
                    onPress={() => toggleInterest(option.id)}
                    activeOpacity={0.8}
                  >
                    <View style={styles.checkboxCardLeft}>
                      <View style={[styles.optionIconBox, isSelected && styles.optionIconBoxSelected]}>
                        <Ionicons 
                          name={option.icon} 
                          size={20} 
                          color={isSelected ? theme.colors.primary : theme.colors.textSecondary} 
                        />
                      </View>
                      <Text style={[styles.checkboxLabel, isSelected && styles.checkboxLabelSelected]}>
                        {option.label}
                      </Text>
                    </View>

                    <View style={[styles.checkboxBox, isSelected && styles.checkboxBoxSelected]}>
                      {isSelected && <Ionicons name="checkmark" size={16} color={theme.colors.textWhite} />}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <TouchableOpacity 
              style={styles.primaryBtn} 
              onPress={() => setStep(3)}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBtnText}>Continue</Text>
              <Ionicons name="arrow-forward" size={18} color={theme.colors.textWhite} style={{ marginLeft: 6 }} />
            </TouchableOpacity>
          </View>
        )}

        {/* Step 3: Choose Brands */}
        {step === 3 && (
          <View style={styles.stepContainer}>
            <View style={styles.stepHeader}>
              <Text style={styles.stepTitle}>Choose your favorite brands</Text>
              <Text style={styles.stepDescription}>
                Follow the top Pakistani fashion labels you never want to miss discounts from.
              </Text>
            </View>

            <ScrollView style={styles.optionsScroll} showsVerticalScrollIndicator={false}>
              <View style={styles.brandsGrid}>
                {BRANDS.map(brand => {
                  const isSelected = selectedBrands.includes(brand.id);
                  return (
                    <TouchableOpacity
                      key={brand.id}
                      style={[styles.brandSelectCard, isSelected && styles.brandSelectCardSelected]}
                      onPress={() => toggleBrand(brand.id)}
                      activeOpacity={0.8}
                    >
                      <Image source={{ uri: brand.logoUrl }} style={styles.brandSelectLogo} />
                      <Text style={styles.brandSelectName} numberOfLines={1}>{brand.name}</Text>
                      
                      {brand.currentSaleStatus?.isLive && (
                        <View style={styles.brandSaleTinyBadge}>
                          <Text style={styles.brandSaleTinyText}>{brand.currentSaleStatus.discountText}</Text>
                        </View>
                      )}

                      <View style={[styles.brandCheckDot, isSelected && styles.brandCheckDotSelected]}>
                        <Ionicons 
                          name={isSelected ? 'checkmark' : 'add'} 
                          size={13} 
                          color={isSelected ? theme.colors.textWhite : theme.colors.textMuted} 
                        />
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>

            <TouchableOpacity 
              style={styles.primaryBtn} 
              onPress={() => setStep(4)}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBtnText}>Continue</Text>
              <Ionicons name="arrow-forward" size={18} color={theme.colors.textWhite} style={{ marginLeft: 6 }} />
            </TouchableOpacity>
          </View>
        )}

        {/* Step 4: Stay Updated / Notification Opt-in */}
        {step === 4 && (
          <View style={styles.stepContainer}>
            <View style={styles.notifStepHero}>
              <View style={styles.bellIconCircle}>
                <Ionicons name="notifications" size={44} color={theme.colors.primary} />
                <View style={styles.bellBadgeGlow}>
                  <Ionicons name="flame" size={16} color={theme.colors.textWhite} />
                </View>
              </View>

              <Text style={styles.stepTitle}>Stay Updated 🔔</Text>
              <Text style={styles.notifSubtitle}>
                We'll notify you when your favorite brands have:
              </Text>

              <View style={styles.notifBenefitsCard}>
                <View style={styles.benefitRow}>
                  <View style={[styles.benefitIconBox, { backgroundColor: theme.colors.saleRedLight }]}>
                    <Text style={{ fontSize: 18 }}>🔥</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.benefitHeading}>Live Sales & Flash Discounts</Text>
                    <Text style={styles.benefitSub}>Sapphire 50% OFF, Khaadi 40% OFF alerts immediately</Text>
                  </View>
                </View>

                <View style={styles.benefitRow}>
                  <View style={[styles.benefitIconBox, { backgroundColor: theme.colors.goldLight }]}>
                    <Text style={{ fontSize: 18 }}>✨</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.benefitHeading}>New Collections & Lookbooks</Text>
                    <Text style={styles.benefitSub}>Maria.B, Sana Safinaz luxury lawn & pret launches</Text>
                  </View>
                </View>

                <View style={styles.benefitRow}>
                  <View style={[styles.benefitIconBox, { backgroundColor: theme.colors.primaryLight }]}>
                    <Text style={{ fontSize: 18 }}>📅</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.benefitHeading}>Events & 24h Expiry Warnings</Text>
                    <Text style={styles.benefitSub}>Never miss sales that are ending tonight</Text>
                  </View>
                </View>
              </View>

              <View style={styles.antiSpamNotice}>
                <Ionicons name="shield-checkmark-outline" size={15} color={theme.colors.primary} />
                <Text style={styles.antiSpamText}>
                  Zero spam guarantee. Only updates for brands & categories you follow.
                </Text>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.primaryBtn} 
              onPress={handleFinish}
              activeOpacity={0.85}
            >
              <Ionicons name="notifications" size={18} color={theme.colors.textWhite} style={{ marginRight: 6 }} />
              <Text style={styles.primaryBtnText}>Enable Notifications</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  container: {
    flex: 1,
    paddingHorizontal: theme.spacing.xl,
    paddingTop: Platform.OS === 'ios' ? 8 : 16,
    paddingBottom: theme.spacing.lg,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 8,
  },
  progressBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  progressBarActive: {
    backgroundColor: theme.colors.primary,
  },
  progressBarInactive: {
    backgroundColor: theme.colors.surfaceMuted,
  },
  headerNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 36,
    marginBottom: 12,
  },
  backBtn: {
    padding: 4,
  },
  skipBtn: {
    padding: 6,
  },
  skipBtnText: {
    fontSize: 14,
    color: theme.colors.textMuted,
    fontWeight: '600',
  },
  stepContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  welcomeHero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 20,
  },
  radarLogoOuter: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  radarLogoInner: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.floating,
  },
  pakBadgeRow: {
    marginBottom: 12,
  },
  pakFlagBadge: {
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: theme.borderRadius.full,
  },
  pakFlagText: {
    fontSize: 11,
    fontWeight: '800',
    color: theme.colors.primary,
    letterSpacing: 0.5,
  },
  welcomeTitle: {
    fontSize: 30,
    fontWeight: '900',
    color: theme.colors.textPrimary,
    textAlign: 'center',
    marginBottom: 10,
    letterSpacing: -0.5,
  },
  welcomeSubtitle: {
    fontSize: 15,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  featuresList: {
    width: '100%',
    backgroundColor: theme.colors.surfaceSecondary,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    gap: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureItemText: {
    fontSize: 13,
    color: theme.colors.textPrimary,
    fontWeight: '600',
    flex: 1,
  },
  stepHeader: {
    marginBottom: 16,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    letterSpacing: -0.4,
  },
  stepDescription: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginTop: 6,
    lineHeight: 20,
  },
  optionsScroll: {
    flex: 1,
    marginBottom: 16,
  },
  checkboxCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    marginBottom: 10,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
  },
  checkboxCardSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  checkboxCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  optionIconBox: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: theme.colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionIconBoxSelected: {
    backgroundColor: theme.colors.surface,
  },
  checkboxLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  checkboxLabelSelected: {
    fontWeight: '700',
    color: theme.colors.primary,
  },
  checkboxBox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: theme.colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxBoxSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },

  // Brands Grid
  brandsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
  },
  brandSelectCard: {
    width: '48%',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    position: 'relative',
    ...theme.shadows.subtle,
  },
  brandSelectCardSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  brandSelectLogo: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginBottom: 8,
  },
  brandSelectName: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  brandSaleTinyBadge: {
    backgroundColor: theme.colors.saleRed,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
    marginTop: 4,
  },
  brandSaleTinyText: {
    color: theme.colors.textWhite,
    fontSize: 10,
    fontWeight: '800',
  },
  brandCheckDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: theme.colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandCheckDotSelected: {
    backgroundColor: theme.colors.primary,
  },

  // Notification Step
  notifStepHero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 16,
  },
  bellIconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    position: 'relative',
  },
  bellBadgeGlow: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: theme.colors.saleRed,
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: theme.colors.surface,
  },
  notifSubtitle: {
    fontSize: 15,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 20,
  },
  notifBenefitsCard: {
    width: '100%',
    backgroundColor: theme.colors.surfaceSecondary,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    gap: 14,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 16,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  benefitIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  benefitSub: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 1,
  },
  antiSpamNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
  },
  antiSpamText: {
    fontSize: 11,
    color: theme.colors.textSecondary,
    fontWeight: '500',
    flex: 1,
    textAlign: 'center',
  },
  primaryBtn: {
    flexDirection: 'row',
    backgroundColor: theme.colors.primary,
    paddingVertical: 14,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.floating,
  },
  primaryBtnText: {
    color: theme.colors.textWhite,
    fontSize: 16,
    fontWeight: '800',
  },
});
