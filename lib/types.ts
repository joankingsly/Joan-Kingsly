export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  image: string;
  category?: string;
}

export interface CartItem {
  id: string;
  quantity: number;
  name: string;
  price: number;
  image: string;
}
