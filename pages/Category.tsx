import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Filter, SlidersHorizontal, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';

const mockProducts: Product[] = [
  { 
    id: 'p1', name: 'Paracetamol 650mg', brand: 'Dolo', price: 30, mrp: 35, discount: 14, 
    image: 'https://picsum.photos/seed/p1/200/200', rating: 4.8, deliveryTime: '10 mins', 
    category: 'Fever', prescriptionRequired: false, count: '15 Tablets',
    description: 'Effective for fever and mild pain relief.'
  },
  { 
    id: 'p2', name: 'Cough Syrup', brand: 'Benadryl', price: 110, mrp: 125, discount: 12, 
    image: 'https://picsum.photos/seed/p2/200/200', rating: 4.5, deliveryTime: '12 mins', 
    category: 'Cold', prescriptionRequired: false, count: '150ml',
    description: 'Relieves dry cough and throat irritation.'
  },
  { 
    id: 'p3', name: 'Azithromycin 500', brand: 'Azithral', price: 120, mrp: 150, discount: 20, 
    image: 'https://picsum.photos/seed/p3/200/200', rating: 4.9, deliveryTime: '15 mins', 
    category: 'Antibiotic', prescriptionRequired: true, count: '5 Tablets',
    description: 'Antibiotic used to treat various types of infections.'
  },
  { 
    id: 'p4', name: 'Vitamin C', brand: 'Limcee', price: 25, mrp: 30, discount: 16, 
    image: 'https://picsum.photos/seed/p4/200/200', rating: 4.7, deliveryTime: '10 mins', 
    category: 'Supplements', prescriptionRequired: false, count: '15 Tablets',
    description: 'Boosts immunity and helps in skin health.'
  },
];

const Category = () => {
  const navigate = useNavigate();
  const { addToCart } = useStore();

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white sticky top-0 z-30 shadow-sm">
        <div className="flex items-center p-4">
          <button onClick={() => navigate(-1)} className="mr-3">
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-gray-900">Medicines</h1>
            <p className="text-xs text-gray-500">128 Products near you</p>
          </div>
        </div>
        
        {/* Filters */}
        <div className="flex items-center space-x-3 p-4 pt-0 overflow-x-auto no-scrollbar">
           <button className="flex items-center space-x-1 border border-gray-200 rounded-full px-3 py-1.5 text-xs font-medium bg-white whitespace-nowrap">
             <SlidersHorizontal size={14} /> <span>Sort</span>
           </button>
           <button className="flex items-center space-x-1 border border-gray-200 rounded-full px-3 py-1.5 text-xs font-medium bg-white whitespace-nowrap">
             <Filter size={14} /> <span>Brand</span>
           </button>
           <button className="border border-medblue-100 bg-medblue-50 text-medblue-700 rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap">
             Fast Delivery
           </button>
           <button className="border border-gray-200 rounded-full px-3 py-1.5 text-xs font-medium bg-white whitespace-nowrap">
             Under ₹100
           </button>
        </div>
      </div>

      {/* Product List */}
      <div className="p-4 grid grid-cols-2 gap-4">
        {mockProducts.map((product) => (
          <div 
            key={product.id} 
            onClick={() => navigate(`/product/${product.id}`, { state: { product } })}
            className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex flex-col h-full"
          >
            <div className="relative h-32 mb-3 bg-gray-50 rounded-lg overflow-hidden">
               <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply" />
               {product.prescriptionRequired && (
                 <div className="absolute bottom-0 left-0 right-0 bg-yellow-100 text-yellow-800 text-[9px] font-bold text-center py-0.5">
                   Rx Required
                 </div>
               )}
            </div>
            
            <div className="flex-1">
                <div className="text-xs text-gray-500 font-medium mb-0.5">{product.brand}</div>
                <h3 className="font-bold text-gray-900 text-sm leading-tight mb-1">{product.name}</h3>
                <p className="text-xs text-gray-400 mb-2">{product.count}</p>
            </div>

            <div className="flex items-end justify-between mt-2">
              <div>
                <span className="text-xs text-gray-400 line-through mr-1">₹{product.mrp}</span>
                <span className="font-bold text-gray-900">₹{product.price}</span>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product);
                }}
                className="bg-white border border-medblue-600 text-medblue-600 rounded-lg p-1.5 active:bg-medblue-50"
              >
                <Plus size={16} strokeWidth={3} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;