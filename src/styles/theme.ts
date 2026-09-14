export const theme = {
  colors: {
    // Brand identity
    primary: '#0E4D34',       // Pakistani Emerald Green
    primaryDark: '#073322',
    primaryLight: '#E8F5EF',
    primaryMuted: '#1D6F4E',
    
    // Urgent / Sale accents
    saleRed: '#E53935',       // Urgent Sale Alert Red
    saleRedLight: '#FEE2E2',
    saleOrange: '#F97316',
    
    // Luxury accents
    gold: '#C5A059',
    goldLight: '#FEF9C3',
    
    // Neutrals
    background: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceSecondary: '#F1F5F9',
    surfaceMuted: '#E2E8F0',
    
    // Text colors
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    textMuted: '#94A3B8',
    textLight: '#F8FAFC',
    textWhite: '#FFFFFF',
    
    // Functional
    success: '#10B981',
    warning: '#F59E0B',
    info: '#3B82F6',
    border: '#E2E8F0',
    borderLight: '#F1F5F9',
    backdrop: 'rgba(15, 23, 42, 0.65)',
  },
  
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    hero: 32,
  },
  
  borderRadius: {
    sm: 6,
    md: 10,
    lg: 14,
    xl: 20,
    full: 9999,
  },
  
  shadows: {
    subtle: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    card: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.07,
      shadowRadius: 10,
      elevation: 3,
    },
    floating: {
      shadowColor: '#0E4D34',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.16,
      shadowRadius: 14,
      elevation: 6,
    },
    urgent: {
      shadowColor: '#E53935',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 4,
    },
  },
};
