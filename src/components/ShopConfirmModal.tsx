import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { useApp } from '../context/AppContext';

export const ShopConfirmModal: React.FC = () => {
  const { shopPrompt, confirmOpenShopUrl, cancelOpenShopUrl } = useApp();

  if (!shopPrompt) return null;

  return (
    <Modal
      visible={!!shopPrompt}
      transparent
      animationType="fade"
      onRequestClose={cancelOpenShopUrl}
    >
      <View style={styles.backdrop}>
        <View style={styles.dialog}>
          <View style={styles.iconCircle}>
            <Ionicons name="bag-check-outline" size={32} color={theme.colors.primary} />
          </View>

          <Text style={styles.title}>Official Brand Store</Text>
          <Text style={styles.subtitle}>
            You are leaving SaleRadar to visit <Text style={styles.boldText}>{shopPrompt.brandName}'s</Text> official online store:
          </Text>

          <View style={styles.urlBox}>
            <Ionicons name="link-outline" size={16} color={theme.colors.textMuted} />
            <Text style={styles.urlText} numberOfLines={1}>{shopPrompt.url}</Text>
          </View>

          <View style={styles.guaranteeRow}>
            <Ionicons name="shield-checkmark" size={16} color={theme.colors.success} />
            <Text style={styles.guaranteeText}>Verified Official Retailer Portal</Text>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity 
              style={styles.cancelBtn} 
              onPress={cancelOpenShopUrl}
              activeOpacity={0.8}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.confirmBtn} 
              onPress={confirmOpenShopUrl}
              activeOpacity={0.8}
            >
              <Text style={styles.confirmBtnText}>Shop Now</Text>
              <Ionicons name="open-outline" size={16} color={theme.colors.textWhite} style={{ marginLeft: 6 }} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: theme.colors.backdrop,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
  },
  dialog: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xl,
    width: '100%',
    maxWidth: 420,
    alignItems: 'center',
    ...theme.shadows.floating,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: theme.spacing.md,
  },
  boldText: {
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  urlBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceSecondary,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 10,
    borderRadius: theme.borderRadius.md,
    width: '100%',
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  urlText: {
    fontSize: 12,
    color: theme.colors.primary,
    fontWeight: '600',
    marginLeft: 8,
    flex: 1,
  },
  guaranteeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
    gap: 6,
  },
  guaranteeText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.success,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    width: '100%',
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.surfaceSecondary,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.textSecondary,
  },
  confirmBtn: {
    flex: 1.5,
    flexDirection: 'row',
    paddingVertical: 12,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: theme.colors.textWhite,
  },
});
