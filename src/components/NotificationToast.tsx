import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { useApp } from '../context/AppContext';

export const NotificationToast: React.FC = () => {
  const { toastMessage, hideToast } = useApp();

  if (!toastMessage) return null;

  const getIcon = () => {
    switch (toastMessage.type) {
      case 'success':
        return <Ionicons name="checkmark-circle" size={22} color={theme.colors.success} />;
      case 'sale':
        return <Ionicons name="flame" size={22} color={theme.colors.saleRed} />;
      default:
        return <Ionicons name="information-circle" size={22} color={theme.colors.primary} />;
    }
  };

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity 
        style={styles.container} 
        onPress={hideToast}
        activeOpacity={0.9}
      >
        <View style={styles.iconBox}>{getIcon()}</View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{toastMessage.title}</Text>
          <Text style={styles.message} numberOfLines={2}>{toastMessage.message}</Text>
        </View>
        <TouchableOpacity style={styles.closeBtn} onPress={hideToast}>
          <Ionicons name="close" size={18} color={theme.colors.textMuted} />
        </TouchableOpacity>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 20,
    left: 16,
    right: 16,
    zIndex: 9999,
    alignItems: 'center',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: theme.borderRadius.lg,
    width: '100%',
    maxWidth: 500,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.floating,
  },
  iconBox: {
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  message: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  closeBtn: {
    padding: 4,
    marginLeft: 6,
  },
});
