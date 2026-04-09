// Database types for FlockForge

export type UserType = 'breeder' | 'buyer' | 'both' | 'mentor';

export type BirdStatus =
  | 'active_breeder'
  | 'grow_out'
  | 'sold'
  | 'retired'
  | 'deceased'
  | 'held_back'
  | 'for_sale';

export type BirdSex = 'male' | 'female' | 'unknown';

export type QualityTier = 'show' | 'breeder' | 'pet';

export type PairingStatus = 'active' | 'inactive' | 'completed';

export type ListingCategory =
  | 'live_birds'
  | 'chicks'
  | 'hatching_eggs'
  | 'started_growers'
  | 'pairs'
  | 'trios'
  | 'breeding_groups'
  | 'show_prospects'
  | 'pet_quality';

export type ListingStatus = 'draft' | 'active' | 'sold' | 'expired' | 'removed';

export type HatchQuality = 'poor' | 'fair' | 'good' | 'excellent';

export type EventType = 'show' | 'swap' | 'expo' | 'meetup' | 'seminar' | 'other';

export type InquiryLabel = 'available' | 'pending' | 'sold' | 'shipping' | 'breeding';

export interface Profile {
  id: string;
  user_id: string;
  farm_name: string;
  display_name: string;
  avatar_url: string | null;
  banner_url: string | null;
  bio: string | null;
  breeds: string[];
  location: string | null;
  years_breeding: number | null;
  user_type: UserType;
  created_at: string;
}

export interface Bird {
  id: string;
  owner_id: string;
  name: string | null;
  band_number: string | null;
  breed: string;
  variety: string | null;
  sex: BirdSex;
  hatch_date: string | null;
  sire_id: string | null;
  dam_id: string | null;
  source: string | null;
  status: BirdStatus;
  quality_tier: QualityTier | null;
  notes: string | null;
  traits: string[];
  temperament: string | null;
  faults: string | null;
  created_at: string;
}

export interface BirdPhoto {
  id: string;
  bird_id: string;
  url: string;
  is_primary: boolean;
  created_at: string;
}

export interface Pairing {
  id: string;
  owner_id: string;
  name: string;
  breed: string;
  male_id: string | null;
  start_date: string;
  end_date: string | null;
  trait_goals: string | null;
  status: PairingStatus;
  notes: string | null;
  created_at: string;
}

export interface EggLog {
  id: string;
  pairing_id: string;
  date: string;
  eggs_collected: number;
  eggs_set: number;
  eggs_damaged: number;
  notes: string | null;
}

export interface Incubation {
  id: string;
  pairing_id: string;
  start_date: string;
  candle_date: string | null;
  lockdown_date: string | null;
  expected_hatch: string;
  actual_hatch: string | null;
  eggs_set: number;
  fertile: number | null;
  early_quit: number | null;
  late_quit: number | null;
  hatched: number | null;
  notes: string | null;
}

export interface HatchResult {
  id: string;
  incubation_id: string;
  chicks_hatched: number;
  weak: number;
  retained: number;
  sold: number;
  quality_rating: HatchQuality | null;
  notes: string | null;
}

export interface Listing {
  id: string;
  seller_id: string;
  bird_id: string | null;
  title: string;
  category: ListingCategory;
  breed: string;
  variety: string | null;
  sex: BirdSex | null;
  age: string | null;
  quality_level: QualityTier | null;
  price: number;
  quantity: number;
  location: string | null;
  shipping: boolean;
  description: string | null;
  status: ListingStatus;
  created_at: string;
}

export interface Conversation {
  id: string;
  listing_id: string | null;
  created_at: string;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  image_url: string | null;
  read_at: string | null;
  created_at: string;
}

export interface CalendarEvent {
  id: string;
  creator_id: string;
  title: string;
  description: string | null;
  event_type: EventType;
  location: string | null;
  start_date: string;
  end_date: string | null;
  approved: boolean;
  created_at: string;
}
