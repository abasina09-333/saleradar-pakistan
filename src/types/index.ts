export type CategoryType = 
  | 'all'
  | 'women'
  | 'men'
  | 'kids'
  | 'shoes'
  | 'accessories'
  | 'fragrances';

export type SortOption = 
  | 'latest'
  | 'ending_soon'
  | 'highest_discount'
  | 'popular';

export interface Brand {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  logoUrl: string;
  coverUrl: string;
  websiteUrl: string;
  instagramHandle: string;
  categories: CategoryType[];
  isVerified: boolean;
  followersCount: number;
  currentSaleStatus?: {
    isLive: boolean;
    discountText: string;
    saleTitle?: string;
    startsTomorrow?: boolean;
    hasNewCollection?: boolean;
  };
}

export interface Sale {
  id: string;
  brandId: string;
  brandName: string;
  brandLogo: string;
  title: string;
  discountTag: string; // e.g., "UP TO 50% OFF", "FLAT 40% OFF"
  discountPercent: number; // for numeric sorting
  categoryTags: string[]; // e.g. ["Women's", "Ready to Wear", "Unstitched"]
  primaryCategory: CategoryType;
  startsAt: string; // "Sep 5, 2026"
  endsAt: string; // "Sep 15, 2026"
  daysLeft: number;
  status: 'live' | 'upcoming' | 'ending_soon';
  shopUrl: string;
  promoCode?: string;
  description: string;
  inStoreAndOnline: boolean;
  bannerImage: string;
  popularScore: number;
}

export interface Collection {
  id: string;
  brandId: string;
  brandName: string;
  brandLogo: string;
  title: string;
  season: string;
  launchDate: string;
  coverImage: string;
  description: string;
  lookbookImages: string[];
  shopUrl: string;
  category: CategoryType;
}

export interface CalendarEvent {
  id: string;
  brandId: string;
  brandName: string;
  brandLogo: string;
  day: number; // e.g. 5 for Sep 5
  month: number; // 9 for September
  year: number; // 2026
  dateFormatted: string; // "September 5, 2026"
  type: 'sale' | 'collection' | 'flash_sale';
  title: string;
  discountOrInfo: string;
  shopUrl: string;
  category: CategoryType;
}

export interface NotificationItem {
  id: string;
  type: 'sale_live' | 'upcoming' | 'ending_soon' | 'new_collection' | 'reminder';
  brandId: string;
  brandName: string;
  brandLogo: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  targetType: 'sale' | 'brand' | 'calendar';
  targetId?: string;
}

export type TabType = 'home' | 'sales' | 'calendar' | 'favorites' | 'profile';
