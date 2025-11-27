import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Product, CartItem, Order, User } from '../types';

interface LoginData {
  phone: string;
  name?: string;
  email?: string;
}

interface StoreContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  cartTotal: number;
  activeOrder: Order | null;
  placeOrder: () => void;
  
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  login: (data: LoginData) => void;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  
  // User State with LocalStorage Persistence
  const [user, setUser] = useState<User | null>(() => {
    try {
      const savedUser = localStorage.getItem('medlyf_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      return null;
    }
  });

  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  // Sync user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('medlyf_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('medlyf_user');
    }
  }, [user]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const clearCart = () => setCart([]);

  const placeOrder = () => {
    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      items: [...cart],
      total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
      status: 'placed',
      timestamp: Date.now()
    };
    setActiveOrder(newOrder);
    clearCart();
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Auth Methods
  const login = (data: LoginData) => {
    // Check if user exists in 'database' (mock) or create new
    const newUser: User = {
      name: data.name || 'User',
      phone: data.phone,
      email: data.email || '',
      addresses: [
        { id: '1', label: 'Home', details: 'Flat 402, Sunshine Apts, Indiranagar', isDefault: true }
      ],
      isPrime: false
    };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
    setCart([]); // Optional: clear cart on logout
    setActiveOrder(null);
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  return (
    <StoreContext.Provider value={{ 
      cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal,
      activeOrder, placeOrder, 
      user, isAuthenticated: !!user, login, logout, updateProfile
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};
