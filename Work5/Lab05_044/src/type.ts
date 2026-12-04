export interface FoodItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

export interface FoodCategory {
  id: string;
  name: string;
  emoji: string;
}

export interface CartItem extends FoodItem {
  quantity: number;
}