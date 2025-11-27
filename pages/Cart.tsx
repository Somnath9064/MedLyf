import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, Plus, Minus, Zap, Truck, AlertTriangle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, cartTotal } = useStore();
  const [deliveryMode, setDeliveryMode] = useState<'express' | 'standard'>('express');

  const deliveryFee = deliveryMode === 'express' ? 39 : 19;
  const grandTotal = cartTotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-4 text-gray-400">
          <Truck size={40} />
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
        <button onClick={() => navigate('/')} className="bg-medblue-600 text-white px-6 py-3 rounded-xl font-bold">
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-32">
      <div className="bg-white p-4 flex items-center sticky top-0 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="mr-3">
          <ArrowLeft size={24} className="text-gray-700" />
        </button>
        <h1 className="font-bold text-lg">Your Cart ({cart.length})</h1>
      </div>

      <div className="p-4 space-y-6">
        {/* Items */}
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex space-x-3">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-contain bg-gray-50 rounded-lg mix-blend-multiply" />
              <div className="flex-1 flex flex-col justify-between">
                <div>
                   <h3 className="font-bold text-gray-800 text-sm">{item.name}</h3>
                   <p className="text-xs text-gray-500">{item.count}</p>
                </div>
                <div className="flex justify-between items-center">
                  <div className="font-bold text-gray-900">₹{item.price * item.quantity}</div>
                  <div className="flex items-center space-x-3 bg-gray-50 rounded-lg p-1">
                    <button onClick={() => updateQuantity(item.id, -1)} className="bg-white p-1 rounded shadow-sm text-gray-600">
                      {item.quantity === 1 ? <Trash2 size={14} className="text-red-500" /> : <Minus size={14} />}
                    </button>
                    <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="bg-white p-1 rounded shadow-sm text-medblue-600">
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Prescription Alert */}
        {cart.some(i => i.prescriptionRequired) && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 flex items-start space-x-3">
            <AlertTriangle className="text-yellow-600 shrink-0" size={20} />
            <div>
              <p className="text-sm font-bold text-yellow-800">Prescription Required</p>
              <p className="text-xs text-yellow-700 mb-2">Some items in your cart need a doctor's prescription.</p>
              <button onClick={() => navigate('/upload')} className="bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1.5 rounded-lg border border-yellow-300">
                Upload Now
              </button>
            </div>
          </div>
        )}

        {/* Delivery Options */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gray-50 px-4 py-2 text-xs font-bold text-gray-500 uppercase tracking-wide">Choose Delivery</div>
          <div 
            onClick={() => setDeliveryMode('express')}
            className={`p-4 flex items-center justify-between cursor-pointer border-b border-gray-100 ${deliveryMode === 'express' ? 'bg-blue-50/50' : ''}`}
          >
             <div className="flex items-center space-x-3">
               <div className={`p-2 rounded-full ${deliveryMode === 'express' ? 'bg-medblue-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                 <Zap size={20} fill={deliveryMode === 'express' ? 'currentColor' : 'none'} />
               </div>
               <div>
                 <p className="font-bold text-gray-800 text-sm">Express Delivery</p>
                 <p className="text-xs text-gray-500">In 10-15 minutes</p>
               </div>
             </div>
             <div className="font-bold text-gray-800">₹39</div>
          </div>
          <div 
            onClick={() => setDeliveryMode('standard')}
            className={`p-4 flex items-center justify-between cursor-pointer ${deliveryMode === 'standard' ? 'bg-blue-50/50' : ''}`}
          >
             <div className="flex items-center space-x-3">
               <div className={`p-2 rounded-full ${deliveryMode === 'standard' ? 'bg-medblue-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                 <Truck size={20} />
               </div>
               <div>
                 <p className="font-bold text-gray-800 text-sm">Standard Delivery</p>
                 <p className="text-xs text-gray-500">30-45 minutes</p>
               </div>
             </div>
             <div className="font-bold text-gray-800">₹19</div>
          </div>
        </div>

        {/* Bill Details */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 space-y-2 text-sm">
          <h3 className="font-bold text-gray-800 mb-2">Bill Details</h3>
          <div className="flex justify-between text-gray-500">
            <span>Item Total</span>
            <span>₹{cartTotal}</span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>Delivery Fee</span>
            <span>₹{deliveryFee}</span>
          </div>
          <div className="flex justify-between text-green-600">
            <span>Discount Applied</span>
            <span>- ₹0</span>
          </div>
          <div className="border-t border-gray-100 pt-2 mt-2 flex justify-between font-bold text-lg text-gray-900">
            <span>To Pay</span>
            <span>₹{grandTotal}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-xl z-20 pb-safe">
        <button 
          onClick={() => navigate('/checkout')}
          className="w-full bg-medblue-600 text-white font-bold py-3.5 rounded-xl shadow-lg hover:bg-medblue-700 transition flex justify-between px-6"
        >
          <span>₹{grandTotal}</span>
          <span>Proceed to Checkout &rarr;</span>
        </button>
      </div>
    </div>
  );
};

export default Cart;