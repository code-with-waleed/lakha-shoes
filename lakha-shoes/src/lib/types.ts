export interface ProductImage {
  id: string;
  src: string;
  alt: string;
}

export interface ProductVariant {
  color: string;
  colorHex: string;
  images: ProductImage[];
  sizes: { size: string; inStock: boolean }[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string;
  category: string;
  subcategory: string;
  gender: 'men' | 'women' | 'kids';
  description: string;
  price: number;
  comparePrice: number | null;
  variants: ProductVariant[];
  tags: string[];
  isNew: boolean;
  isSale: boolean;
  isBestSeller: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  variantIndex: number;
  size: string;
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  gender?: 'men' | 'women' | 'kids';
}
