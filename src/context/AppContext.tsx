import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Linking, Platform } from 'react-native';
import { Brand, Sale, Collection, CalendarEvent, NotificationItem, CategoryType, TabType } from '../types';
import { BRANDS } from '../data/brands';
import { SALES } from '../data/sales';
import { COLLECTIONS } from '../data/collections';
import { CALENDAR_EVENTS } from '../data/calendarEvents';
import { INITIAL_NOTIFICATIONS } from '../data/notifications';
import { mobileApi } from '../services/api';

interface NotificationSettings {
  salesAlerts: boolean;
  upcomingReminders: boolean;
  endingSoonAlerts: boolean;
  newCollections: boolean;
}

interface AppContextType {
  // State
  isOnboarded: boolean;
  activeTab: TabType;
  userInterests: CategoryType[];
  followedBrandIds: string[];
  savedSaleIds: string[];
  reminders: Record<string, boolean>;
  notifications: NotificationItem[];
  notificationSettings: NotificationSettings;
  unreadNotificationsCount: number;
  brands: Brand[];
  sales: Sale[];
  calendarEvents: CalendarEvent[];
  
  // Navigation / Modals
  selectedBrandId: string | null;
  selectedSaleId: string | null;
  isSearchOpen: boolean;
  isNotificationsOpen: boolean;
  shopPrompt: { url: string; brandName: string } | null;
  toastMessage: { title: string; message: string; type?: 'success' | 'info' | 'sale' } | null;

  // Actions
  setActiveTab: (tab: TabType) => void;
  completeOnboarding: (interests: CategoryType[], brandIds: string[]) => void;
  resetOnboarding: () => void;
  toggleFollowBrand: (brandId: string) => void;
  isFollowingBrand: (brandId: string) => boolean;
  toggleSaveSale: (saleId: string) => void;
  isSaleSaved: (saleId: string) => boolean;
  toggleReminder: (eventId: string, eventTitle?: string) => void;
  hasReminder: (eventId: string) => boolean;
  openBrandModal: (brandId: string) => void;
  closeBrandModal: () => void;
  openSaleModal: (saleId: string) => void;
  closeSaleModal: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openNotifications: () => void;
  closeNotifications: () => void;
  markNotificationsAsRead: () => void;
  simulateNotification: (type?: 'sale_live' | 'upcoming' | 'ending_soon' | 'new_collection') => void;
  openShopUrl: (url: string, brandName: string) => void;
  confirmOpenShopUrl: () => void;
  cancelOpenShopUrl: () => void;
  setUserInterests: (interests: CategoryType[]) => void;
  updateNotificationSettings: (settings: Partial<NotificationSettings>) => void;
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'sale') => void;
  hideToast: () => void;
  refreshLiveBackendData: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  ONBOARDED: '@saleradar_onboarded',
  FOLLOWED_BRANDS: '@saleradar_followed_brands',
  SAVED_SALES: '@saleradar_saved_sales',
  USER_INTERESTS: '@saleradar_user_interests',
  REMINDERS: '@saleradar_reminders',
  NOTIF_SETTINGS: '@saleradar_notif_settings',
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOnboarded, setIsOnboarded] = useState<boolean>(true); // start ready, but can trigger onboarding
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [userInterests, setUserInterestsState] = useState<CategoryType[]>(['women', 'men', 'shoes']);
  const [followedBrandIds, setFollowedBrandIds] = useState<string[]>(['sapphire', 'khaadi', 'j', 'gulahmed']);
  const [savedSaleIds, setSavedSaleIds] = useState<string[]>(['sale-sapphire-end-of-season']);
  const [reminders, setReminders] = useState<Record<string, boolean>>({
    'cal-event-sapphire-sep5': true,
  });
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [brands, setBrands] = useState<Brand[]>(BRANDS);
  const [sales, setSales] = useState<Sale[]>(SALES);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(CALENDAR_EVENTS);
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    salesAlerts: true,
    upcomingReminders: true,
    endingSoonAlerts: true,
    newCollections: true,
  });

  // Modals & Popups
  const [selectedBrandId, setSelectedBrandId] = useState<string | null>(null);
  const [selectedSaleId, setSelectedSaleId] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);
  const [shopPrompt, setShopPrompt] = useState<{ url: string; brandName: string } | null>(null);
  const [toastMessage, setToastMessage] = useState<{ title: string; message: string; type?: 'success' | 'info' | 'sale' } | null>(null);

  const refreshLiveBackendData = async () => {
    try {
      const [liveB, liveS, liveE, liveN] = await Promise.all([
        mobileApi.getBrands(),
        mobileApi.getSales(),
        mobileApi.getEvents(),
        mobileApi.getNotifications(),
      ]);
      setBrands(liveB);
      setSales(liveS);
      setCalendarEvents(liveE);
      setNotifications(liveN);
    } catch (e) {
      console.log('Using offline cached dataset', e);
    }
  };

  // Load persistent state on boot
  useEffect(() => {
    const loadState = async () => {
      try {
        const storedOnboarded = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDED);
        if (storedOnboarded !== null) {
          setIsOnboarded(storedOnboarded === 'true');
        } else {
          // First time opening app: show onboarding
          setIsOnboarded(false);
        }

        const storedFollows = await AsyncStorage.getItem(STORAGE_KEYS.FOLLOWED_BRANDS);
        if (storedFollows) setFollowedBrandIds(JSON.parse(storedFollows));

        const storedSaved = await AsyncStorage.getItem(STORAGE_KEYS.SAVED_SALES);
        if (storedSaved) setSavedSaleIds(JSON.parse(storedSaved));

        const storedInterests = await AsyncStorage.getItem(STORAGE_KEYS.USER_INTERESTS);
        if (storedInterests) setUserInterestsState(JSON.parse(storedInterests));

        const storedReminders = await AsyncStorage.getItem(STORAGE_KEYS.REMINDERS);
        if (storedReminders) setReminders(JSON.parse(storedReminders));

        const storedSettings = await AsyncStorage.getItem(STORAGE_KEYS.NOTIF_SETTINGS);
        if (storedSettings) setNotificationSettings(JSON.parse(storedSettings));
      } catch (e) {
        console.error('Error loading stored state:', e);
      }
    };
    loadState();
    refreshLiveBackendData();
  }, []);

  const showToast = (title: string, message: string, type: 'success' | 'info' | 'sale' = 'info') => {
    setToastMessage({ title, message, type });
    setTimeout(() => {
      setToastMessage(prev => (prev?.title === title ? null : prev));
    }, 3800);
  };

  const hideToast = () => {
    setToastMessage(null);
  };

  const completeOnboarding = async (interests: CategoryType[], brandIds: string[]) => {
    try {
      setIsOnboarded(true);
      setUserInterestsState(interests);
      setFollowedBrandIds(brandIds);
      await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDED, 'true');
      await AsyncStorage.setItem(STORAGE_KEYS.USER_INTERESTS, JSON.stringify(interests));
      await AsyncStorage.setItem(STORAGE_KEYS.FOLLOWED_BRANDS, JSON.stringify(brandIds));
      showToast('Welcome to SaleRadar!', 'Your personalized fashion sale feed is ready 🎉', 'success');
    } catch (e) {
      console.error(e);
    }
  };

  const resetOnboarding = async () => {
    try {
      setIsOnboarded(false);
      await AsyncStorage.removeItem(STORAGE_KEYS.ONBOARDED);
    } catch (e) {
      console.error(e);
    }
  };

  const toggleFollowBrand = async (brandId: string) => {
    const brand = BRANDS.find(b => b.id === brandId);
    const brandName = brand ? brand.name : 'Brand';
    let updated: string[];

    if (followedBrandIds.includes(brandId)) {
      updated = followedBrandIds.filter(id => id !== brandId);
      showToast('Unfollowed', `You will no longer receive alerts for ${brandName}`, 'info');
    } else {
      updated = [...followedBrandIds, brandId];
      showToast('Following ❤️', `Sale & collection alerts enabled for ${brandName}`, 'success');
    }

    setFollowedBrandIds(updated);
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.FOLLOWED_BRANDS, JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const isFollowingBrand = (brandId: string) => followedBrandIds.includes(brandId);

  const toggleSaveSale = async (saleId: string) => {
    const sale = SALES.find(s => s.id === saleId);
    let updated: string[];

    if (savedSaleIds.includes(saleId)) {
      updated = savedSaleIds.filter(id => id !== saleId);
      showToast('Removed', 'Sale removed from your saved list', 'info');
    } else {
      updated = [...savedSaleIds, saleId];
      showToast('Saved to Favorites ❤️', `${sale ? sale.title : 'Sale'} saved!`, 'success');
    }

    setSavedSaleIds(updated);
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.SAVED_SALES, JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const isSaleSaved = (saleId: string) => savedSaleIds.includes(saleId);

  const toggleReminder = async (eventId: string, eventTitle?: string) => {
    const newReminders = { ...reminders, [eventId]: !reminders[eventId] };
    const isNowActive = newReminders[eventId];
    setReminders(newReminders);

    if (isNowActive) {
      showToast('Reminder Set ⏰', `We'll alert you 24 hours before ${eventTitle || 'the event'} starts!`, 'sale');
    } else {
      showToast('Reminder Cancelled', `Reminder removed for ${eventTitle || 'the event'}`, 'info');
    }

    try {
      await AsyncStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(newReminders));
    } catch (e) {
      console.error(e);
    }
  };

  const hasReminder = (eventId: string) => !!reminders[eventId];

  const openBrandModal = (brandId: string) => setSelectedBrandId(brandId);
  const closeBrandModal = () => setSelectedBrandId(null);

  const openSaleModal = (saleId: string) => setSelectedSaleId(saleId);
  const closeSaleModal = () => setSelectedSaleId(null);

  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => setIsSearchOpen(false);

  const openNotifications = () => setIsNotificationsOpen(true);
  const closeNotifications = () => setIsNotificationsOpen(false);

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const simulateNotification = (type: 'sale_live' | 'upcoming' | 'ending_soon' | 'new_collection' = 'sale_live') => {
    const followedBrands = BRANDS.filter(b => followedBrandIds.includes(b.id));
    const randomBrand = followedBrands.length > 0 
      ? followedBrands[Math.floor(Math.random() * followedBrands.length)]
      : BRANDS[0];

    let title = '';
    let message = '';
    let targetType: 'sale' | 'brand' | 'calendar' = 'sale';

    switch (type) {
      case 'sale_live':
        title = `🔥 ${randomBrand.name} Sale is LIVE!`;
        message = `Up to ${randomBrand.currentSaleStatus?.discountText || '50% OFF'}! Tap to shop the official catalog now.`;
        targetType = 'sale';
        break;
      case 'upcoming':
        title = `⏰ ${randomBrand.name} Sale starts tomorrow!`;
        message = 'Set your wishlist ready! Discounts drop at midnight.';
        targetType = 'calendar';
        break;
      case 'ending_soon':
        title = `⚠️ ${randomBrand.name} Sale ends tonight!`;
        message = 'Last chance to grab items before prices revert back.';
        targetType = 'sale';
        break;
      case 'new_collection':
        title = `✨ ${randomBrand.name} just launched a new collection!`;
        message = 'Discover the freshest seasonal lookbook and new arrivals.';
        targetType = 'brand';
        break;
    }

    const newNotification: NotificationItem = {
      id: `notif-sim-${Date.now()}`,
      type,
      brandId: randomBrand.id,
      brandName: randomBrand.name,
      brandLogo: randomBrand.logoUrl,
      title,
      message,
      timestamp: 'Just now',
      read: false,
      targetType,
    };

    setNotifications(prev => [newNotification, ...prev]);
    showToast(title, message, type === 'ending_soon' ? 'sale' : 'info');
  };

  const openShopUrl = (url: string, brandName: string) => {
    setShopPrompt({ url, brandName });
  };

  const confirmOpenShopUrl = async () => {
    if (shopPrompt?.url) {
      const targetUrl = shopPrompt.url;
      setShopPrompt(null);
      try {
        const supported = await Linking.canOpenURL(targetUrl);
        if (supported || Platform.OS === 'web') {
          await Linking.openURL(targetUrl);
        } else {
          showToast('Could not open link', `Unable to open ${targetUrl}`, 'info');
        }
      } catch (err) {
        console.error('An error occurred opening URL', err);
      }
    }
  };

  const cancelOpenShopUrl = () => {
    setShopPrompt(null);
  };

  const setUserInterests = async (interests: CategoryType[]) => {
    setUserInterestsState(interests);
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_INTERESTS, JSON.stringify(interests));
    } catch (e) {
      console.error(e);
    }
  };

  const updateNotificationSettings = async (settings: Partial<NotificationSettings>) => {
    const updated = { ...notificationSettings, ...settings };
    setNotificationSettings(updated);
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.NOTIF_SETTINGS, JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        isOnboarded,
        activeTab,
        userInterests,
        followedBrandIds,
        savedSaleIds,
        reminders,
        notifications,
        notificationSettings,
        unreadNotificationsCount,
        selectedBrandId,
        selectedSaleId,
        isSearchOpen,
        isNotificationsOpen,
        shopPrompt,
        toastMessage,
        setActiveTab,
        completeOnboarding,
        resetOnboarding,
        toggleFollowBrand,
        isFollowingBrand,
        toggleSaveSale,
        isSaleSaved,
        toggleReminder,
        hasReminder,
        openBrandModal,
        closeBrandModal,
        openSaleModal,
        closeSaleModal,
        openSearch,
        closeSearch,
        openNotifications,
        closeNotifications,
        markNotificationsAsRead,
        simulateNotification,
        openShopUrl,
        confirmOpenShopUrl,
        cancelOpenShopUrl,
        setUserInterests,
        updateNotificationSettings,
        showToast,
        hideToast,
        brands,
        sales,
        calendarEvents,
        refreshLiveBackendData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
