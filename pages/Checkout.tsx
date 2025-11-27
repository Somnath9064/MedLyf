import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, CreditCard, Banknote, Wallet, ChevronRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Checkout = () => {
  const navigate = useNavigate();
  const { placeOrder, cartTotal } = useStore();
  const [selectedPayment, setSelectedPayment] = useState('upi');

  const grandTotal = cartTotal + 39; // Assuming express for now

  const handlePlaceOrder = () => {
    placeOrder();
    navigate('/tracking');
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-32">
       <div className="bg-white p-4 flex items-center sticky top-0 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="mr-3">
          <ArrowLeft size={24} className="text-gray-700" />
        </button>
        <h1 className="font-bold text-lg">Checkout</h1>
      </div>

      <div className="p-4 space-y-6">
        {/* Address */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-gray-800 text-sm">Delivery Address</h3>
            <span className="text-medblue-600 text-xs font-bold cursor-pointer">Change</span>
          </div>
          <div className="flex items-start space-x-3">
            <div className="bg-medblue-50 p-2 rounded-full text-medblue-600">
              <MapPin size={20} />
            </div>
            <div>
              <p className="font-bold text-sm text-gray-800">Home</p>
              <p className="text-xs text-gray-500 leading-relaxed">
                Flat 402, Sunshine Apartments, 12th Cross, Indiranagar, Bangalore - 560038
              </p>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div>
          <h3 className="font-bold text-gray-800 mb-3 px-1">Payment Options</h3>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {['UPI', 'Card', 'Wallet', 'COD'].map((method, idx) => {
              const id = method.toLowerCase();
              return (
                <div 
                  key={id}
                  onClick={() => setSelectedPayment(id)}
                  className={`p-4 flex items-center justify-between cursor-pointer border-b border-gray-100 last:border-0 ${selectedPayment === id ? 'bg-blue-50/50' : ''}`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="text-gray-500">
                      {id === 'upi' && <span className="font-bold text-lg">UPI</span>}
                      {id === 'card' && <CreditCard size={22} />}
                      {id === 'wallet' && <Wallet size={22} />}
                      {id === 'cod' && <Banknote size={22} />}
                    </div>
                    <span className="text-sm font-medium text-gray-700">{method === 'COD' ? 'Cash on Delivery' : method}</span>
                  </div>
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedPayment === id ? 'border-medblue-600 bg-medblue-600' : 'border-gray-300'}`}>
                    {selectedPayment === id && <div className="w-2 h-2 bg-white rounded-full"></div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <div className="flex justify-between font-bold text-gray-900 text-lg">
            <span>Total Payable</span>
            <span>₹{grandTotal}</span>
          </div>
        </div>
      </div>

      {/* Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-xl z-20 pb-safe">
        <button 
          onClick={handlePlaceOrder}
          className="w-full bg-medblue-600 text-white font-bold py-3.5 rounded-xl shadow-lg hover:bg-medblue-700 transition"
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Checkout;