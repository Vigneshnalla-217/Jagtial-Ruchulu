export type Language = 'en' | 'te';

export type DietaryType = 'veg' | 'non-veg';

export type MenuCategoryId =
  | 'all'
  | 'biryani-starters'
  | 'telangana-specials'
  | 'non-vegetarian'
  | 'rice-main-course'
  | 'snacks-specialities'
  | 'sweets';

export interface MenuCategory {
  id: Exclude<MenuCategoryId, 'all'>;
  code: string;
  name: string;
  nameTe: string;
  subtitle: string;
  subtitleTe: string;
}

export interface MenuItem {
  id: string;
  name: string;
  nameTe: string;
  category: Exclude<MenuCategoryId, 'all'>;
  dietary: DietaryType;
  description: string;
  descriptionTe: string;
  priceInr: number | null;
  featured: boolean;
  specialLabel?: string;
  specialLabelTe?: string;
  image: string | null;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt: string;
  imageAltTe: string;
  photoCredit?: string | null;
  photoLicense?: string | null;
}

export interface FounderProfile {
  id: string;
  index: string;
  indexTe: string;
  name: string;
  nameTe: string;
  position: string;
  positionTe: string;
  photo: string;
  photoWidth: number;
  photoHeight: number;
  photoAlt: string;
  bio: string;
  bioTe: string;
  instagramUrl?: string;
  instagramHandle?: string;
  phone?: string;
  email?: string;
}

export interface ExperienceItem {
  id: string;
  number: string;
  title: string;
  titleTe: string;
  kicker: string;
  kickerTe: string;
  description: string;
  descriptionTe: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
}

export type GalleryCategory = 'all' | 'food' | 'interior' | 'events';

export interface GalleryItem {
  id: string;
  title: string;
  titleTe: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  categoryLabelTe: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  aspectClass: string;
  caption: string;
  captionTe: string;
  credit?: string;
}

export interface ReservationFormData {
  customerName: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
}

export interface SiteConfig {
  brandName: string;
  brandSubtitle: string;
  tagline: string;
  cityRegion: string;
  contact: {
    cityLine: string;
    reservationPhoneDisplay: string;
    reservationPhoneHref: string;
    whatsappNumberE164: string;
    serviceNote: string;
    instagramUrl: string;
    instagramHandle: string;
    mapsQueryUrl: string;
    mapsEmbedUrl: string;
  };
}
