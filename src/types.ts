export type MattressSize = 'Twin' | 'Twin XL' | 'Full' | 'Queen' | 'King' | 'Cal King';

export type FirmnessLevel = 'Soft' | 'Medium Soft' | 'Medium' | 'Medium Firm' | 'Firm';

export type MaterialType = 'Hybrid Coil' | 'Memory Foam' | 'Natural Latex' | 'Organic Cotton' | 'Gel Foam';

export type SleepPosition = 'Side' | 'Back' | 'Stomach' | 'Combination';

export interface SizeOption {
  name: MattressSize;
  dimensions: string; // e.g. "60\" x 80\""
  priceMultiplier: number;
}

export interface Review {
  id: string;
  mattressId: string;
  author: string;
  rating: number;
  date: string;
  verified: boolean;
  position: SleepPosition;
  title: string;
  comment: string;
  helpfulCount: number;
}

export interface Mattress {
  id: string;
  name: string;
  tagline: string;
  badge?: string;
  basePrice: number; // Price for Queen
  originalPrice: number; // Discount reference
  firmnessRating: number; // 1-10
  firmnessLevel: FirmnessLevel;
  primaryMaterial: MaterialType;
  heightInches: number;
  trialDays: number;
  warrantyYears: number;
  rating: number;
  reviewCount: number;
  image: string;
  secondaryImages?: string[];
  features: string[];
  layersDescription: {
    name: string;
    description: string;
  }[];
  motionIsolation: number; // 1-5 rating
  coolingScore: number; // 1-5 rating
  edgeSupport: number; // 1-5 rating
  idealPositions: SleepPosition[];
  idealForBackPain: boolean;
  idealForHotSleepers: boolean;
  inStock: boolean;
}

export interface CartItem {
  id: string; // unique cart entry id
  mattressId: string;
  mattressName: string;
  size: MattressSize;
  price: number;
  image: string;
  firmnessLevel: FirmnessLevel;
  quantity: number;
}

export interface QuizState {
  sleepPosition?: SleepPosition;
  firmnessPreference?: FirmnessLevel | 'Unsure';
  budgetRange?: 'budget' | 'mid' | 'luxury' | 'any';
  hasBackPain?: boolean;
  isHotSleeper?: boolean;
  hasPartner?: boolean;
}

export interface FilterState {
  size: MattressSize;
  firmness: string; // 'all' or specific
  material: string; // 'all' or specific
  minPrice: number;
  maxPrice: number;
  idealForPain: boolean;
  coolingOnly: boolean;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating';
}
