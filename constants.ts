import { Project, PricingTier, MaterialType } from './types';

export const PORTFOLIO_ITEMS: Project[] = [
  {
    id: '1',
    title: 'Neon Apocalypse',
    client: 'Cyberdyne Systems',
    category: 'Corporate',
    image: 'https://picsum.photos/800/1000?random=1',
    stats: '+420% Engagement'
  },
  {
    id: '2',
    title: 'Golden Gala',
    client: 'Royal Treasury',
    category: 'Events',
    image: 'https://picsum.photos/800/1000?random=2',
    stats: 'Sold Out'
  },
  {
    id: '3',
    title: 'Void Walker',
    client: 'SpaceX Event',
    category: 'Retail',
    image: 'https://picsum.photos/800/1000?random=3',
    stats: 'Best in Show'
  },
  {
    id: '4',
    title: 'Rush Hour',
    client: 'F1 Global',
    category: 'Rush',
    image: 'https://picsum.photos/800/1000?random=4',
    stats: '3hr Delivery'
  },
  {
    id: '5',
    title: 'Magma Core',
    client: 'Volcano Tech',
    category: 'Corporate',
    image: 'https://picsum.photos/800/1000?random=5',
    stats: 'Viral Campaign'
  },
  {
    id: '6',
    title: 'Ice Age',
    client: 'Glacier Water',
    category: 'Retail',
    image: 'https://picsum.photos/800/1000?random=6',
    stats: '+200% Sales'
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'standard',
    name: 'Dragon Standard',
    price: 299,
    priceAnnual: 2992,
    color: 'standard',
    features: [
      'Basic Posters (A3 Max)',
      '7-Day Turnaround',
      'Standard Materials',
      'Email Support',
      '1 Design Revision'
    ]
  },
  {
    id: 'elite',
    name: 'Dragon Elite',
    price: 799,
    priceAnnual: 7992,
    color: 'elite',
    isPopular: true,
    features: [
      'Large Format (24x36)',
      'Rush Printing (3-Day)',
      'Premium Materials',
      'Phone Support',
      'Free Revisions x2',
      'Foil Stamping'
    ]
  },
  {
    id: 'god',
    name: 'God-Tier',
    price: 1999,
    priceAnnual: 19992,
    color: 'god',
    features: [
      'Unlimited Sizes',
      'Same-Day Rush',
      'White-Glove Delivery',
      'Dedicated Rep',
      'Unlimited Revisions',
      'VIP Metal/Fabric Prints',
      'Custom Installation'
    ]
  }
];

export const MATERIAL_MULTIPLIERS: Record<MaterialType, number> = {
  [MaterialType.Matte]: 1.0,
  [MaterialType.Gloss]: 1.2,
  [MaterialType.Velvet]: 1.5,
  [MaterialType.Metal]: 2.5,
  [MaterialType.Fabric]: 1.8
};
