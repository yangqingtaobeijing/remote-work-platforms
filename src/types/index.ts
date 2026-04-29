export type Region = 'domestic' | 'international';

export type Pricing = 'free' | 'paid' | 'freemium';

export type Category =
  | 'tech'
  | 'design'
  | 'writing'
  | 'data'
  | 'customer-service'
  | 'product'
  | 'marketing'
  | 'other';

export interface Platform {
  id: string;
  name: string;
  url: string;
  logo?: string;
  description: string;
  region: Region;
  categories: Category[];
  pricing: Pricing;
}

export interface FilterState {
  region: Region | 'all';
  category: Category | 'all';
  pricing: Pricing | 'all';
  search: string;
}
