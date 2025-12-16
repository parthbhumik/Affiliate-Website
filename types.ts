export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  imageUrl: string;
  amazonLink: string;
  isPrime: boolean;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum FilterCategory {
  ALL = 'All',
  TECH = 'Tech',
  HOME = 'Home',
  FASHION = 'Fashion',
  OUTDOORS = 'Outdoors',
}

export interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  resetProducts: () => void;
}
