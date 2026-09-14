import React from 'react';
import { StyleSheet, View, SafeAreaView, Platform, StatusBar as RNStatusBar } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { AppProvider, useApp } from './src/context/AppContext';
import { HomeScreen } from './src/screens/HomeScreen';
import { SalesScreen } from './src/screens/SalesScreen';
import { CalendarScreen } from './src/screens/CalendarScreen';
import { FavoritesScreen } from './src/screens/FavoritesScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { BrandDetailScreen } from './src/screens/BrandDetailScreen';
import { SaleDetailScreen } from './src/screens/SaleDetailScreen';
import { SearchScreen } from './src/screens/SearchScreen';
import { NotificationsScreen } from './src/screens/NotificationsScreen';
import { TabBar } from './src/components/TabBar';
import { ShopConfirmModal } from './src/components/ShopConfirmModal';
import { NotificationToast } from './src/components/NotificationToast';
import { theme } from './src/styles/theme';

const MainNavigator: React.FC = () => {
  const { isOnboarded, activeTab } = useApp();

  if (!isOnboarded) {
    return <OnboardingScreen />;
  }

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'sales':
        return <SalesScreen />;
      case 'calendar':
        return <CalendarScreen />;
      case 'favorites':
        return <FavoritesScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'home':
      default:
        return <HomeScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.appShell}>
        {/* Active Screen */}
        <View style={styles.screenContainer}>
          {renderActiveScreen()}
        </View>

        {/* Global Bottom Tab Bar */}
        <TabBar />

        {/* Global Modals & Overlays */}
        <BrandDetailScreen />
        <SaleDetailScreen />
        <SearchScreen />
        <NotificationsScreen />
        <ShopConfirmModal />
        <NotificationToast />
      </View>
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <AppProvider>
      <View style={styles.rootContainer}>
        <StatusBar style="dark" />
        <MainNavigator />
      </View>
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: '#0F172A', // Dark elegant outer border for web responsiveness
    alignItems: 'center',
    justifyContent: 'center',
  },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: Platform.OS === 'web' ? 500 : undefined, // App-like presentation on desktop web
    backgroundColor: theme.colors.surface,
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0,
  },
  appShell: {
    flex: 1,
    backgroundColor: theme.colors.background,
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
  },
  screenContainer: {
    flex: 1,
  },
});
