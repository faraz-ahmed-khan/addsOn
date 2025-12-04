export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'men' | 'women' | 'accessories';
  image: string;
  hoverImage: string;
  description: string;
  tags: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}
