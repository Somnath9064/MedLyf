import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Star, ArrowRight, Zap, AlertCircle, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';

// Mock Data
const categories = [
  { id: '1', name: 'Medicines', icon: '💊', color: 'bg-blue-100' },
  { id: '2', name: 'Fever & Cold', icon: '🤒', color: 'bg-orange-100' },
  { id: '3', name: 'Diabetes', icon: '🌡️', color: 'bg-purple-100' },
  { id: '4', name: 'Heart Care', icon: '❤️', color: 'bg-red-100' },
  { id: '5', name: 'Personal', icon: '🧴', color: 'bg-green-100' },
  { id: '6', name: 'Wellness', icon: '🌿', color: 'bg-emerald-100' },
  { id: '7', name: 'Baby Care', icon: '🍼', color: 'bg-pink-100' },
  { id: '8', name: 'Devices', icon: '🩺', color: 'bg-gray-100' },
];

const popularItems = [
  { id: '101', name: 'Dolo 650', price: 30, discount: 10, image: 'https://picsum.photos/seed/dolo/200/200', count: '15 Tabs' },
  { id: '102', name: 'Volini Gel', price: 120, discount: 5, image: 'https://picsum.photos/seed/volini/200/200', count: '50g' },
  { id: '103', name: 'Shelcal 500', price: 110, discount: 15, image: 'https://picsum.photos/seed/shelcal/200/200', count: '15 Tabs' },
  { id: '104', name: 'Digene', price: 150, discount: 0, image: 'https://picsum.photos/seed/digene/200/200', count: '200ml' },
];

const pharmacies = [
  { name: 'Apollo Pharmacy', dist: '0.8 km', time: '10 mins', rating: 4.8 },
  { name: 'MedPlus', dist: '1.2 km', time: '14 mins', rating: 4.5 },
];

const Home = () => {
  const navigate = useNavigate();
  const { addToCart, user } = useStore();

  return (
    <div className="p-4 space-y-6 animate-fade-in">
      {!user && (
         <div onClick={() => navigate('/login')} className="bg-yellow-50 border border-yellow-200 p-3 rounded-xl flex justify-between items-center cursor-pointer hover:bg-yellow-100 transition">
            <div>
               <p className="font-bold text-sm text-yellow-800">Login to MedLyf</p>
               <p className="text-xs text-yellow-600">Sync orders & get exclusive offers</p>
            </div>
            <button className="text-xs font-bold bg-yellow-400 text-yellow-900 px-3 py-1.5 rounded-lg">Login</button>
         </div>
      )}

      {/* Upload Prescription Banner */}
      <div 
        onClick={() => navigate('/upload')}
        className="bg-gradient-to-r from-medblue-500 to-medblue-700 rounded-2xl p-5 text-white flex items-center justify-between shadow-lg relative overflow-hidden cursor-pointer active:scale-98 transition"
      >
        <div className="z-10 w-2/3">
          <div className="flex items-center space-x-2 mb-1">
             <div className="bg-white/20 p-1 rounded-md"><Zap size={16} /></div>
             <span className="text-xs font-bold uppercase tracking-wide">Quick Order</span>
          </div>
          <h2 className="text-xl font-bold leading-tight mb-2">Upload Your Prescription</h2>
          <p className="text-medblue-100 text-xs mb-3">Get doctor-prescribed meds in 10 minutes.</p>
          <button className="bg-white text-medblue-700 text-xs font-bold px-4 py-2 rounded-full shadow-sm">
            Upload Now
          </button>
        </div>
        <img src="https://picsum.photos/seed/prescription/100/100" className="absolute -right-4 -bottom-4 w-32 h-32 object-contain opacity-40 rotate-12" alt="rx" />
      </div>

      {/* Emergency Mode */}
      <div className="bg-red-50 border border-red-100 rounded-xl p-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-red-100 p-2 rounded-full text-medred">
            <AlertCircle size={20} />
          </div>
          <div>
            <h3 className="text-medred font-bold text-sm">Emergency Mode</h3>
            <p className="text-red-600 text-[10px]">Fastest delivery for urgent needs</p>
          </div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" value="" className="sr-only peer" />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-medred"></div>
        </label>
      </div>

      {/* Express Delivery */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-gray-800 text-lg flex items-center">
            <Zap className="text-yellow-500 mr-1 fill-yellow-500" size={18} />
            10-Min Delivery
          </h3>
          <span 
            onClick={() => navigate('/nearby')}
            className="text-xs text-medblue-600 font-medium cursor-pointer"
          >
            Find Stores
          </span>
        </div>
        <div className="flex space-x-3 overflow-x-auto no-scrollbar pb-1">
          {pharmacies.map((pharm, idx) => (
            <div key={idx} className="min-w-[220px] bg-white border border-gray-100 p-3 rounded-xl shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div className="font-bold text-gray-800">{pharm.name}</div>
                <div className="flex items-center bg-green-50 px-1.5 py-0.5 rounded text-[10px] text-green-700 font-bold">
                  {pharm.rating} <Star size={8} className="ml-0.5 fill-current" />
                </div>
              </div>
              <div className="flex items-center text-xs text-gray-500 space-x-2 mb-3">
                <span>{pharm.dist}</span>
                <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                <span className="text-medblue-600 font-bold flex items-center">
                  <Clock size={10} className="mr-1" /> {pharm.time}
                </span>
              </div>
              <button className="w-full bg-medblue-50 text-medblue-600 text-xs font-bold py-2 rounded-lg hover:bg-medblue-100 transition">
                Order Here
              </button>
            </div>
          ))}
          {/* Find More Card */}
          <div 
             onClick={() => navigate('/nearby')}
             className="min-w-[100px] bg-gray-50 border border-gray-200 border-dashed p-3 rounded-xl shadow-sm flex flex-col items-center justify-center cursor-pointer text-gray-500 hover:bg-gray-100 transition"
          >
             <MapPin size={24} className="mb-2" />
             <span className="text-xs font-bold text-center">View All Stores</span>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="font-bold text-gray-800 text-lg mb-3">Categories</h3>
        <div className="grid grid-cols-4 gap-4">
          {categories.map((cat) => (
            <div 
              key={cat.id} 
              onClick={() => navigate('/categories')}
              className="flex flex-col items-center space-y-2 cursor-pointer"
            >
              <div className={`w-14 h-14 ${cat.color} rounded-full flex items-center justify-center text-2xl shadow-sm`}>
                {cat.icon}
              </div>
              <span className="text-[10px] font-medium text-center text-gray-600 leading-tight">
                {cat.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Offers */}
      <div className="flex space-x-3 overflow-x-auto no-scrollbar">
         <div className="min-w-[260px] bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl p-4 text-white relative overflow-hidden">
             <div className="font-bold text-lg">Flat 15% OFF</div>
             <div className="text-xs opacity-80 mb-2">On your first medicine order</div>
             <button className="bg-white text-purple-600 px-3 py-1 rounded text-xs font-bold">Code: NEW15</button>
             <div className="absolute right-0 bottom-0 text-6xl opacity-20">🎁</div>
         </div>
         <div className="min-w-[260px] bg-gradient-to-r from-teal-500 to-emerald-600 rounded-xl p-4 text-white relative overflow-hidden">
             <div className="font-bold text-lg">MedLyf Prime</div>
             <div className="text-xs opacity-80 mb-2">Free delivery on all orders</div>
             <button className="bg-white text-teal-600 px-3 py-1 rounded text-xs font-bold">Join Now</button>
             <div className="absolute right-0 bottom-0 text-6xl opacity-20">⚡</div>
         </div>
      </div>

      {/* Popular Medicines */}
      <div>
        <h3 className="font-bold text-gray-800 text-lg mb-3">Popular Essentials</h3>
        <div className="flex space-x-4 overflow-x-auto no-scrollbar pb-2">
          {popularItems.map((item) => (
            <div key={item.id} className="min-w-[140px] bg-white border border-gray-100 rounded-xl p-3 shadow-sm flex flex-col">
              <div className="h-24 bg-gray-50 rounded-lg mb-2 flex items-center justify-center relative">
                 <img src={item.image} alt={item.name} className="h-full w-full object-cover rounded-lg mix-blend-multiply" />
                 {item.discount > 0 && (
                   <div className="absolute top-1 left-1 bg-medblue-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                     {item.discount}% OFF
                   </div>
                 )}
              </div>
              <div className="font-medium text-sm text-gray-800 truncate">{item.name}</div>
              <div className="text-xs text-gray-500 mb-1">{item.count}</div>
              <div className="flex justify-between items-center mt-auto">
                <div className="text-sm font-bold">₹{item.price}</div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart({
                        ...item, mrp: item.price * 1.1, rating: 4.5, deliveryTime: '10 mins', category: 'Medicine', prescriptionRequired: false, description: 'Popular medicine.'
                    });
                  }}
                  className="bg-medblue-50 text-medblue-600 p-1.5 rounded-lg hover:bg-medblue-100"
                >
                  <ArrowRight size={14} strokeWidth={3} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
