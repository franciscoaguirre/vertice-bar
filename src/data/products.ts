export interface Product {
  id: string;
  name: string;
  flavor: string;
  description: string;
  price: number;
  image: string;
  category: 'keto' | 'with-carbs' | 'vegan';
  nutrition: {
    protein: number;
    carbs: number;
    fat: number;
    calories: number;
    sugar: number;
  };
  ingredients: string[];
  benefits: string[];
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: 'chocomaní',
    name: 'Chocomaní',
    flavor: 'Dark Chocolate & Peanut',
    description: 'Rich dark chocolate with roasted peanuts for the perfect indulgent yet healthy treat.',
    price: 890,
    image: '/images/chocomaní.jpg',
    category: 'keto',
    nutrition: {
      protein: 28,
      carbs: 8,
      fat: 14,
      calories: 250,
      sugar: 0
    },
    ingredients: [
      'Pea protein isolate',
      'Organic peanut butter',
      'Cocoa powder',
      'Coconut oil',
      'Stevia extract',
      'Sea salt'
    ],
    benefits: [
      'High protein content',
      'Keto-friendly',
      'No added sugar',
      'Gluten-free'
    ],
    inStock: true
  },
  {
    id: 'maníbite',
    name: 'Maníbite',
    flavor: 'Classic Peanut Butter',
    description: 'Pure peanut butter bliss with a smooth, creamy texture that satisfies your cravings.',
    price: 890,
    image: '/images/maníbite.jpg',
    category: 'keto',
    nutrition: {
      protein: 28,
      carbs: 6,
      fat: 16,
      calories: 260,
      sugar: 0
    },
    ingredients: [
      'Pea protein isolate',
      'Organic peanut butter',
      'Coconut oil',
      'Natural flavoring',
      'Stevia extract',
      'Sea salt'
    ],
    benefits: [
      'High protein content',
      'Keto-friendly',
      'No added sugar',
      'Natural ingredients only'
    ],
    inStock: true
  },
  {
    id: 'berrybite',
    name: 'Berrybite',
    flavor: 'Mixed Berry & Almond',
    description: 'A delightful blend of mixed berries and almonds for a fruity, nutritious experience.',
    price: 920,
    image: '/images/berrybite.jpg',
    category: 'with-carbs',
    nutrition: {
      protein: 26,
      carbs: 15,
      fat: 12,
      calories: 260,
      sugar: 8
    },
    ingredients: [
      'Pea protein isolate',
      'Dried mixed berries',
      'Almond butter',
      'Coconut oil',
      'Date paste',
      'Vanilla extract'
    ],
    benefits: [
      'High protein content',
      'Natural fruit sugars',
      'Antioxidant-rich',
      'Gluten-free'
    ],
    inStock: true
  },
  {
    id: 'almondbite',
    name: 'Almondbite',
    flavor: 'Vanilla Almond',
    description: 'Creamy vanilla with crunchy almonds - a classic combination that never gets old.',
    price: 920,
    image: '/images/almondbite.jpg',
    category: 'vegan',
    nutrition: {
      protein: 25,
      carbs: 12,
      fat: 14,
      calories: 250,
      sugar: 6
    },
    ingredients: [
      'Pea protein isolate',
      'Almond butter',
      'Coconut oil',
      'Date paste',
      'Vanilla extract',
      'Sea salt'
    ],
    benefits: [
      'Vegan-friendly',
      'High protein content',
      'Natural sweeteners',
      'Gluten-free'
    ],
    inStock: true
  }
];

export const categories = [
  { id: 'all', name: 'All Products', count: products.length },
  { id: 'keto', name: 'Keto', count: products.filter(p => p.category === 'keto').length },
  { id: 'with-carbs', name: 'With Carbs', count: products.filter(p => p.category === 'with-carbs').length },
  { id: 'vegan', name: 'Vegan', count: products.filter(p => p.category === 'vegan').length }
];