import { Brand, Sale, CalendarEvent, NotificationItem } from '../types';
import { BRANDS } from '../data/brands';
import { SALES } from '../data/sales';
import { CALENDAR_EVENTS } from '../data/calendarEvents';
import { INITIAL_NOTIFICATIONS } from '../data/notifications';
import { Platform } from 'react-native';

// Standard local API address depending on platform
// For Android emulator: 10.0.2.2 points to host machine
// For iOS simulator and Web: localhost
const getApiBaseUrl = () => {
  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:4000/api';
  }
  return 'http://localhost:4000/api';
};

const API_BASE = getApiBaseUrl();

export const mobileApi = {
  // Fetch Brands from Backend
  async getBrands(): Promise<Brand[]> {
    try {
      const res = await fetch(`${API_BASE}/brands`, { method: 'GET' });
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        return json.data.map((b: any) => ({
          id: b.id,
          name: b.name,
          slug: b.slug,
          tagline: b.tagline || `${b.name} Official Collections`,
          description: b.description || '',
          logoUrl: b.logo,
          coverUrl: b.coverImage || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000',
          websiteUrl: b.websiteUrl,
          instagramHandle: b.instagramUrl ? b.instagramUrl.replace(/^https?:\/\/(www\.)?instagram\.com\//, '@') : '@' + b.slug,
          categories: b.categories ? b.categories.split(',') : ['women'],
          isVerified: b.isVerified ?? true,
          followersCount: b.followersCount || 10000,
          currentSaleStatus: b.sales && b.sales.length > 0 ? {
            isLive: true,
            discountText: b.sales[0].discountTag,
            saleTitle: b.sales[0].title,
          } : undefined,
        }));
      }
      return BRANDS;
    } catch (e) {
      // Offline fallback
      return BRANDS;
    }
  },

  // Fetch Sales from Backend
  async getSales(): Promise<Sale[]> {
    try {
      const res = await fetch(`${API_BASE}/sales`, { method: 'GET' });
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        return json.data.map((s: any) => ({
          id: s.id,
          brandId: s.brandId,
          brandName: s.brand?.name || 'Brand',
          brandLogo: s.brand?.logo || 'https://images.unsplash.com/photo-1544441893-675973e31985?w=200',
          title: s.title,
          discountTag: s.discountTag,
          discountPercent: s.discountPercentage || 50,
          categoryTags: s.categoryTags ? s.categoryTags.split(',').map((t: string) => t.trim()) : ["Women's"],
          primaryCategory: s.primaryCategory || 'women',
          startsAt: s.startDate,
          endsAt: s.endDate,
          daysLeft: s.status === 'Active' ? 3 : 7,
          status: s.status === 'Upcoming' ? 'upcoming' : 'live',
          shopUrl: s.officialUrl,
          promoCode: s.promoCode,
          description: s.description || '',
          inStoreAndOnline: s.inStoreAndOnline ?? true,
          bannerImage: s.image || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800',
          popularScore: s.popularScore || 80,
        }));
      }
      return SALES;
    } catch (e) {
      // Offline fallback
      return SALES;
    }
  },

  // Fetch Calendar Events from Backend
  async getEvents(): Promise<CalendarEvent[]> {
    try {
      const res = await fetch(`${API_BASE}/events`, { method: 'GET' });
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        return json.data.map((e: any) => ({
          id: e.id,
          brandId: e.brandId,
          brandName: e.brand?.name || 'Brand',
          brandLogo: e.brand?.logo || 'https://images.unsplash.com/photo-1544441893-675973e31985?w=200',
          day: e.day || 15,
          month: e.month || 9,
          year: e.year || 2026,
          dateFormatted: e.eventDate || 'September 15, 2026',
          type: e.type.toLowerCase().includes('collection') ? 'collection' : e.type.toLowerCase().includes('flash') ? 'flash_sale' : 'sale',
          title: e.title,
          discountOrInfo: e.discountOrInfo,
          shopUrl: e.officialUrl || '',
          category: e.category || 'women',
        }));
      }
      return CALENDAR_EVENTS;
    } catch (e) {
      return CALENDAR_EVENTS;
    }
  },

  // Fetch Notifications from Backend
  async getNotifications(): Promise<NotificationItem[]> {
    try {
      const res = await fetch(`${API_BASE}/notifications`, { method: 'GET' });
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        return json.data.map((n: any, idx: number) => ({
          id: n.id || `notif-${idx}`,
          type: n.type || 'sale_live',
          brandId: n.brandName ? n.brandName.toLowerCase().replace(/\s+/g, '') : 'sapphire',
          brandName: n.brandName || 'Brand',
          brandLogo: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=200',
          title: n.title,
          message: n.message,
          timestamp: 'Live from Server',
          read: false,
          targetType: 'sale',
        }));
      }
      return INITIAL_NOTIFICATIONS;
    } catch (e) {
      return INITIAL_NOTIFICATIONS;
    }
  },
};
