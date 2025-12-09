export interface Project {
  id: string;
  title: string;
  client: string;
  category: 'Corporate' | 'Events' | 'Retail' | 'Rush';
  image: string;
  stats: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: number;
  priceAnnual: number;
  features: string[];
  isPopular?: boolean;
  color: 'standard' | 'elite' | 'god';
}

export enum MaterialType {
  Matte = 'Matte',
  Gloss = 'Gloss',
  Velvet = 'Velvet',
  Metal = 'Metal',
  Fabric = 'Fabric'
}

export interface QuoteRequest {
  width: number;
  height: number;
  quantity: number;
  material: MaterialType;
  turnaround: '7d' | '3d' | '24h';
}
