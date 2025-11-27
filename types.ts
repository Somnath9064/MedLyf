export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  mrp: number;
  discount: number;
  image: string;
  rating: number;
  deliveryTime: string;
  category: string;
  prescriptionRequired: boolean;
  description: string;
  count?: string; // e.g. "10 Tablets"
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'placed' | 'confirmed' | 'picked_up' | 'arriving' | 'delivered';
  timestamp: number;
}

export interface User {
  name: string;
  phone: string;
  email?: string;
  addresses: Address[];
  isPrime?: boolean;
}

export interface Address {
  id: string;
  label: string;
  details: string;
  isDefault: boolean;
}

export interface MedicalFacility {
  id: string;
  name: string;
  type: 'pharmacy' | 'hospital' | 'clinic';
  distance: string;
  rating: number;
  address: string;
  image: string;
  isOpen: boolean;
  services: string[];
  phone: string;
}
