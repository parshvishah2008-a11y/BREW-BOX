export type Page = 'home' | 'menu' | 'gifting' | 'story' | 'contact';

export type MenuCategoryId = 
  | 'signature'
  | 'hot'
  | 'cold'
  | 'matcha'
  | 'protein'
  | 'bites';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  categoryName: string;
  description: string;
  price: number; // in INR
  image: string;
  badge?: 'Signature' | 'New' | 'Seasonal' | 'Bestseller' | 'Popular';
  caffeine: 'High' | 'Medium' | 'Low' | 'Caffeine-Free';
  temperature: 'Iced' | 'Hot' | 'Both';
  milkOptions: string[];
  dietary: ('Vegan' | 'Dairy-Free' | 'Sugar-Free' | 'High-Protein' | 'Gluten-Free' | 'Vegetarian')[];
  tastingNotes: string[];
  origin?: string;
  calories?: string;
}

export interface GiftItem {
  id: string;
  name: string;
  collection: 'gift-boxes' | 'gift-cards' | 'date-sets' | 'samplers' | 'tumblers' | 'corporate';
  collectionName: string;
  description: string;
  price: number; // in INR
  image: string;
  badge?: 'Popular' | 'Limited' | 'Handcrafted' | 'Corporate Pick' | 'Bestseller';
  contents: string[];
  customizable: boolean;
}

export interface CartItem {
  id: string; // unique item instance id
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  customization?: {
    milk?: string;
    temperature?: string;
    sweetness?: string;
    giftNote?: string;
  };
}

export interface CafeLocation {
  id: string;
  city: string;
  name: string;
  neighborhood: string;
  address: string;
  phone: string;
  hours: string;
  featured: boolean;
  image: string;
}

export interface StoryPillar {
  title: string;
  subtitle: string;
  description: string;
}
