export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'Men' | 'Women' | 'Shoes' | 'Accessories';
  images: string[];
  sizes?: string[];
  colors?: string[];
  isFeatured?: boolean;
  isNew?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}
