import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Grid, PlusSquare, ShoppingCart, User, Search, MapPin, Bell } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart } = useStore();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Grid, label: 'Categories', path: '/categories' },
    { icon: PlusSquare, label: 'Upload', path: '/upload' },
    { icon: ShoppingCart, label: 'Cart', path: '/cart', badge: cartCount },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-4 flex justify-between items-center z-50 pb-safe">
      {navItems.map((item) => (
        <button
          key={item.label}
          onClick={() => navigate(item.path)}
          className={`flex flex-col items-center space-y-1 w-1/5 ${
            isActive(item.path) ? 'text-medblue-600' : 'text-gray-500'
          }`}
        >
          <div className="relative">
            <item.icon size={24} strokeWidth={isActive(item.path) ? 2.5 : 2} />
            {item.badge ? (
              <span className="absolute -top-1 -right-2 bg-medred text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {item.badge}
              </span>
            ) : null}
          </div>
          <span className="text-[10px] font-medium">{item.label}</span>
        </button>
      ))}
    </div>
  );
};

export const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useStore();
  const isHome = location.pathname === '/';

  if (!isHome) return null;

  return (
    <div className="bg-medblue-600 text-white p-4 pb-6 rounded-b-[24px] shadow-md sticky top-0 z-40">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-2">
          <MapPin className="text-medblue-100" size={20} />
          <div>
            <div className="flex items-center space-x-1">
              <span className="font-bold text-sm">{user ? 'Home' : 'Select Location'}</span>
              <span className="text-medblue-200 text-xs">▼</span>
            </div>
            <p className="text-xs text-medblue-100 truncate max-w-[200px]">
              {user ? user.addresses[0]?.details : 'Enable location for better service'}
            </p>
          </div>
        </div>
        <div className="relative">
            <Bell size={22} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-medred rounded-full border border-medblue-600"></span>
        </div>
      </div>
      
      <button 
        onClick={() => navigate('/search')}
        className="w-full bg-white text-gray-500 py-3 px-4 rounded-xl flex items-center space-x-3 shadow-sm"
      >
        <Search size={18} className="text-gray-400" />
        <span className="text-sm font-medium">Search medicines or health products...</span>
      </button>
    </div>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const hideNavRoutes = ['/login', '/signup', '/otp', '/forgot-password'];
  const shouldHideNav = hideNavRoutes.includes(location.pathname);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {!shouldHideNav && <Header />}
      {children}
      {!shouldHideNav && <BottomNav />}
    </div>
  );
};
