import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, MapPin, Package, Bell, CreditCard, Globe, HelpCircle, LogOut, ChevronRight, Edit2, Check, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout, updateProfile } = useStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const startEditing = () => {
    if (user) {
        setEditName(user.name);
        setIsEditing(true);
    }
  };

  const saveProfile = () => {
    if (editName.trim()) {
        updateProfile({ name: editName });
        setIsEditing(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-medblue-100 rounded-full flex items-center justify-center mb-4 text-medblue-600">
          <User size={32} />
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">Guest User</h2>
        <p className="text-gray-500 mb-6">Log in to manage your orders and profile.</p>
        <button onClick={() => navigate('/login')} className="bg-medblue-600 text-white px-8 py-3 rounded-xl font-bold w-full max-w-xs shadow-lg">
          Login / Sign Up
        </button>
      </div>
    );
  }

  const menuItems = [
    { icon: MapPin, label: 'Saved Addresses', value: user.addresses?.length ? `${user.addresses.length} Saved` : 'Add' },
    { icon: Package, label: 'My Orders' },
    { icon: Bell, label: 'Notifications' },
    { icon: CreditCard, label: 'Payment Methods' },
    { icon: Globe, label: 'Language', value: 'English' },
    { icon: HelpCircle, label: 'Help & Support' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-white p-6 pb-8">
        <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-4 w-full">
              <div className="w-16 h-16 bg-medblue-100 rounded-full flex items-center justify-center text-medblue-600 shrink-0">
                <User size={32} />
              </div>
              <div className="flex-1">
                {isEditing ? (
                    <div className="flex items-center space-x-2">
                        <input 
                            type="text" 
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="w-full border-b-2 border-medblue-500 focus:outline-none text-xl font-bold text-gray-900 pb-1"
                            autoFocus
                        />
                    </div>
                ) : (
                    <h1 className="text-xl font-bold text-gray-900">{user.name}</h1>
                )}
                <p className="text-sm text-gray-500">+91 {user.phone}</p>
              </div>
            </div>
            
            {isEditing ? (
                <div className="flex space-x-2">
                    <button onClick={saveProfile} className="bg-green-100 p-2 rounded-full text-green-700 hover:bg-green-200">
                        <Check size={18} />
                    </button>
                    <button onClick={() => setIsEditing(false)} className="bg-red-100 p-2 rounded-full text-red-700 hover:bg-red-200">
                        <X size={18} />
                    </button>
                </div>
            ) : (
                <button onClick={startEditing} className="text-medblue-600 p-2 hover:bg-medblue-50 rounded-full transition">
                    <Edit2 size={18} />
                </button>
            )}
        </div>
      </div>

      <div className="p-4 -mt-4">
        {/* MedLyf Prime Banner */}
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl p-4 text-white flex justify-between items-center shadow-md mb-6">
          <div>
            <h3 className="font-bold text-lg">MedLyf Prime</h3>
            <p className="text-xs text-yellow-100">Free delivery & exclusive discounts</p>
          </div>
          <button className="bg-white text-yellow-600 text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
            {user.isPrime ? 'Active' : 'Upgrade'}
          </button>
        </div>

        {/* Menu */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {menuItems.map((item, idx) => (
            <div key={idx} className="p-4 flex items-center justify-between cursor-pointer border-b border-gray-100 last:border-0 hover:bg-gray-50 transition">
              <div className="flex items-center space-x-3">
                <item.icon size={20} className="text-gray-500" />
                <span className="text-sm font-medium text-gray-700">{item.label}</span>
              </div>
              <div className="flex items-center space-x-2">
                {item.value && <span className="text-xs text-gray-400">{item.value}</span>}
                <ChevronRight size={16} className="text-gray-400" />
              </div>
            </div>
          ))}
          <div 
            onClick={handleLogout}
            className="p-4 flex items-center justify-between cursor-pointer text-red-500 hover:bg-red-50 transition"
          >
             <div className="flex items-center space-x-3">
                <LogOut size={20} />
                <span className="text-sm font-medium">Logout</span>
             </div>
          </div>
        </div>
        
        <p className="text-center text-xs text-gray-400 mt-8">App Version 1.0.0</p>
      </div>
    </div>
  );
};

export default Profile;