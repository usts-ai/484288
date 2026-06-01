export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  colors: string[];
}

export interface Category {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
}

export const categories: Category[] = [
  {
    id: 'femmes',
    title: 'Femmes',
    subtitle: 'Élégance contemporaine',
    image:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80',
    link: '#femmes',
  },
  {
    id: 'hommes',
    title: 'Hommes',
    subtitle: 'Style affirmé',
    image:
      'https://images.unsplash.com/photo-1617137984095-74e4b4b44a28?w=800&q=80',
    link: '#hommes',
  },
  {
    id: 'enfants',
    title: 'Enfants',
    subtitle: 'Confort et couleur',
    image:
      'https://images.unsplash.com/photo-1514099211275-7faaf7a45648?w=800&q=80',
    link: '#enfants',
  },
];

export const featuredProducts: Product[] = [
  {
    id: 1,
    name: 'Robe fluide satinée',
    category: 'Femmes',
    price: 89,
    originalPrice: 129,
    image:
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
    badge: 'Nouveau',
    colors: ['#E60023', '#000000', '#FFC0CB'],
  },
  {
    id: 2,
    name: 'Blazer structuré',
    category: 'Hommes',
    price: 149,
    image:
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80',
    badge: 'Best-seller',
    colors: ['#333333', '#002D62'],
  },
  {
    id: 3,
    name: 'Ensemble enfant coton bio',
    category: 'Enfants',
    price: 45,
    image:
      'https://images.unsplash.com/photo-1503341455253-b2e723bb3ad8?w=600&q=80',
    colors: ['#4CAF50', '#FF6F00', '#87CEEB'],
  },
  {
    id: 4,
    name: 'Manteau longue ligne',
    category: 'Femmes',
    price: 199,
    originalPrice: 249,
    image:
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80',
    badge: '-20%',
    colors: ['#000000', '#7D7D7D'],
  },
  {
    id: 5,
    name: 'Pantalon chino premium',
    category: 'Hommes',
    price: 79,
    image:
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
    colors: ['#355E3B', '#7D7D7D', '#000000'],
  },
  {
    id: 6,
    name: 'Veste légère imprimée',
    category: 'Enfants',
    price: 55,
    image:
      'https://images.unsplash.com/photo-1519238263530-822bdd3e1caf?w=600&q=80',
    badge: 'Tendance',
    colors: ['#FF6F00', '#E60023', '#FFC0CB'],
  },
];

export const stats = [
  { value: '12K+', label: 'Clients satisfaits' },
  { value: '850+', label: 'Références mode' },
  { value: '48h', label: 'Livraison express' },
  { value: '4.9', label: 'Note moyenne' },
];

export const testimonials = [
  {
    id: 1,
    name: 'Sophie M.',
    text: 'Une qualité exceptionnelle et des coupes parfaites. Ma garde-robe a été transformée.',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
  },
  {
    id: 2,
    name: 'Thomas L.',
    text: 'Le style masculin enfin accessible en ligne. Livraison rapide et emballage soigné.',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  },
  {
    id: 3,
    name: 'Marie-Claire D.',
    text: 'Les vêtements enfants sont adorables et résistent aux lavages. Je recommande vivement.',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  },
];
