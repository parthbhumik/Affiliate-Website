import { Product, FilterCategory } from './types';

export const APP_NAME = "Daily Buy Finds";

// Using picsum.photos for placeholders, but structured to look like products
export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
    category: FilterCategory.TECH,
    price: 348.00,
    originalPrice: 399.99,
    rating: 4.8,
    reviews: 12500,
    imageUrl: 'https://picsum.photos/id/1/600/600',
    amazonLink: 'https://www.amazon.com/s?k=Sony+WH-1000XM5',
    isPrime: true,
    description: "Industry-leading noise cancellation, crystal clear hands-free calling, and 30-hour battery life."
  },
  {
    id: '2',
    title: 'Minimalist Walnut Desk Organizer',
    category: FilterCategory.HOME,
    price: 45.99,
    rating: 4.6,
    reviews: 840,
    imageUrl: 'https://picsum.photos/id/20/600/600',
    amazonLink: 'https://www.amazon.com/s?k=walnut+desk+organizer',
    isPrime: true,
    description: "Elegant wood organizer for your pens, phone, and keys. Keep your workspace tidy."
  },
  {
    id: '3',
    title: 'Ergonomic Mesh Office Chair',
    category: FilterCategory.HOME,
    price: 189.99,
    originalPrice: 250.00,
    rating: 4.5,
    reviews: 3200,
    imageUrl: 'https://picsum.photos/id/3/600/600',
    amazonLink: 'https://www.amazon.com/s?k=ergonomic+office+chair',
    isPrime: false,
    description: "Breathable mesh back support with adjustable lumbar and armrests for all-day comfort."
  },
  {
    id: '4',
    title: 'Vintage Leather Weekend Bag',
    category: FilterCategory.FASHION,
    price: 129.50,
    rating: 4.7,
    reviews: 450,
    imageUrl: 'https://picsum.photos/id/4/600/600',
    amazonLink: 'https://www.amazon.com/s?k=leather+weekend+bag',
    isPrime: true,
    description: "Handcrafted full-grain leather duffel bag, perfect for short trips and gym visits."
  },
  {
    id: '5',
    title: '4K Ultra HD Smart Projector',
    category: FilterCategory.TECH,
    price: 899.00,
    originalPrice: 1200.00,
    rating: 4.4,
    reviews: 120,
    imageUrl: 'https://picsum.photos/id/5/600/600',
    amazonLink: 'https://www.amazon.com/s?k=4k+projector',
    isPrime: true,
    description: "Cinema-quality projection with built-in Android TV and premium sound."
  },
  {
    id: '6',
    title: 'Stainless Steel Travel Coffee Press',
    category: FilterCategory.OUTDOORS,
    price: 34.95,
    rating: 4.9,
    reviews: 2100,
    imageUrl: 'https://picsum.photos/id/6/600/600',
    amazonLink: 'https://www.amazon.com/s?k=travel+coffee+press',
    isPrime: true,
    description: "Brew delicious coffee anywhere. Double-walled vacuum insulation keeps drinks hot for hours."
  },
  {
    id: '7',
    title: 'Smart Home Security Camera System',
    category: FilterCategory.TECH,
    price: 249.99,
    originalPrice: 299.99,
    rating: 4.3,
    reviews: 5600,
    imageUrl: 'https://picsum.photos/id/7/600/600',
    amazonLink: 'https://www.amazon.com/s?k=security+camera+system',
    isPrime: true,
    description: "Wire-free installation, color night vision, and integrated spotlight."
  },
  {
    id: '8',
    title: 'Men\'s Waterproof Hiking Boots',
    category: FilterCategory.FASHION,
    price: 110.00,
    rating: 4.5,
    reviews: 890,
    imageUrl: 'https://picsum.photos/id/8/600/600',
    amazonLink: 'https://www.amazon.com/s?k=hiking+boots',
    isPrime: true,
    description: "Durable, waterproof boots designed for rugged terrain and all-day hiking comfort."
  },
  {
    id: '9',
    title: 'Ceramic Essential Oil Diffuser',
    category: FilterCategory.HOME,
    price: 28.00,
    rating: 4.2,
    reviews: 150,
    imageUrl: 'https://picsum.photos/id/9/600/600',
    amazonLink: 'https://www.amazon.com/s?k=ceramic+diffuser',
    isPrime: false,
    description: "Ultrasonic technology whispers quiet operation while filling your home with aroma."
  },
  {
    id: '10',
    title: 'Portable Solar Charger 20000mAh',
    category: FilterCategory.OUTDOORS,
    price: 49.99,
    originalPrice: 69.99,
    rating: 4.6,
    reviews: 3300,
    imageUrl: 'https://picsum.photos/id/10/600/600',
    amazonLink: 'https://www.amazon.com/s?k=solar+power+bank',
    isPrime: true,
    description: "Rugged solar power bank with built-in flashlight and compass for camping emergencies."
  },
  {
    id: '11',
    title: 'Mechanical Gaming Keyboard',
    category: FilterCategory.TECH,
    price: 79.99,
    rating: 4.7,
    reviews: 4100,
    imageUrl: 'https://picsum.photos/id/11/600/600',
    amazonLink: 'https://www.amazon.com/s?k=mechanical+keyboard',
    isPrime: true,
    description: "RGB backlit keys with blue switches for tactile feedback and ultimate gaming performance."
  },
  {
    id: '12',
    title: 'Cotton Knit Throw Blanket',
    category: FilterCategory.HOME,
    price: 55.00,
    rating: 4.8,
    reviews: 670,
    imageUrl: 'https://picsum.photos/id/12/600/600',
    amazonLink: 'https://www.amazon.com/s?k=knit+throw+blanket',
    isPrime: true,
    description: "Soft, cozy, 100% cotton knit throw. Adds texture and warmth to any sofa or bed."
  }
];