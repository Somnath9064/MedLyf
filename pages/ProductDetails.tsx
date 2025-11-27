import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Clock, ShieldCheck, Star, Share2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';

const ProductDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useStore();
  
  // In a real app, fetch by ID. Here use state passed from navigation or fallback
  const product: Product = location.state?.product || {
    id: 'p1', name: 'Paracetamol 650mg', brand: 'Dolo', price: 30, mrp: 35, discount: 14, 
    image: 'https://picsum.photos/seed/p1/200/200', rating: 4.8, deliveryTime: '10 mins', 
    category: 'Fever', prescriptionRequired: false, count: '15 Tablets',
    description: 'Effective for fever and mild pain relief. Widely used and trusted.'
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Navbar */}
      <div className="flex justify-between items-center p-4 sticky top-0 bg-white z-20">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft className="text-gray-700" />
        </button>
        <div className="flex space-x-4">
          <Share2 className="text-gray-700" size={20} />
          <Heart className="text-gray-700" size={20} />
        </div>
      </div>

      {/* Image */}
      <div className="h-64 bg-gray-50 flex items-center justify-center p-8">
        <img src={product.image} alt={product.name} className="h-full object-contain mix-blend-multiply" />
      </div>

      {/* Basic Info */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-1">
          <span className="text-medblue-600 font-bold text-xs bg-medblue-50 px-2 py-1 rounded">
            {product.brand}
          </span>
          <div className="flex items-center text-yellow-500 text-xs font-bold">
            <Star size={12} className="fill-current mr-1" /> {product.rating}
          </div>
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-1">{product.name}</h1>
        <p className="text-gray-500 text-sm mb-4">{product.count}</p>

        <div className="flex items-center space-x-3 mb-6">
          <span className="text-2xl font-bold">₹{product.price}</span>
          <span className="text-gray-400 line-through text-sm">₹{product.mrp}</span>
          <span className="text-green-600 text-sm font-bold">{product.discount}% OFF</span>
        </div>

        {/* Delivery Info */}
        <div className="bg-blue-50 rounded-xl p-4 flex items-center space-x-3 mb-6">
          <div className="bg-white p-2 rounded-full text-medblue-600 shadow-sm">
            <Clock size={20} />
          </div>
          <div>
            <p className="font-bold text-sm text-gray-800">Get it in {product.deliveryTime}</p>
            <p className="text-xs text-gray-500">Superfast delivery to your location</p>
          </div>
        </div>

        <hr className="border-gray-100 my-4" />

        {/* Details */}
        <div className="space-y-4">
          <h3 className="font-bold text-gray-800">Description</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
          
          <h3 className="font-bold text-gray-800 mt-4">Safety Information</h3>
           <ul className="text-gray-600 text-sm list-disc pl-5 space-y-1">
             <li>Read the label carefully before use.</li>
             <li>Keep out of reach of children.</li>
             <li>Do not exceed recommended dose.</li>
           </ul>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 flex items-center justify-between z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
         <div className="flex flex-col">
            <span className="text-xs text-gray-500">Total Price</span>
            <span className="font-bold text-lg">₹{product.price}</span>
         </div>
         <button 
           onClick={() => {
             addToCart(product);
             navigate('/cart');
           }}
           className="bg-medblue-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:bg-medblue-700 transition"
         >
           Add to Cart
         </button>
      </div>
    </div>
  );
};

export default ProductDetails;