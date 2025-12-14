export type SweetCategory = 'chocolate' | 'candy' | 'gummy' | 'lollipop' | 'pastry' | 'other';

export interface Sweet {
  id: string;
  name: string;
  description: string | null;
  category: SweetCategory;
  price: number;
  quantity: number;
  image_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  email: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserRole {
  id: string;
  user_id: string;
  role: 'admin' | 'user';
}

export interface Purchase {
  id: string;
  user_id: string;
  sweet_id: string;
  quantity: number;
  total_price: number;
  created_at: string;
}

export interface PurchaseWithSweet extends Purchase {
  sweets: Sweet;
}
