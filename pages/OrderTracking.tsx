import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, MessageSquare, Check, MapPin, Package, User } from 'lucide-react';

const OrderTracking = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  useEffect(() => {
    // Simulate progress
    const timer1 = setTimeout(() => setStep(2), 2000); // Confirmed
    const timer2 = setTimeout(() => setStep(3), 5000); // Rider Assigned
    const timer3 = setTimeout(() => setStep(4), 8000); // Picked Up

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const steps = [
    { label: 'Order Placed', time: '10:00 AM' },
    { label: 'Pharmacy Confirmed', time: '10:01 AM' },
    { label: 'Rider Assigned', time: '10:03 AM' },
    { label: 'Out for Delivery', time: '10:05 AM' },
    { label: 'Delivered', time: '10:10 AM' }
  ];

  return (
    <div className="bg-gray-50 min-h-screen relative flex flex-col">
       {/* Map Placeholder Background */}
       <div className="absolute top-0 left-0 right-0 h-1/2 bg-gray-200 flex items-center justify-center text-gray-400 z-0">
          <div className="text-center">
            <MapPin size={48} className="mx-auto mb-2 opacity-50" />
            <p className="text-xs font-bold">LIVE MAP VIEW</p>
          </div>
          {/* Back Button */}
          <button 
            onClick={() => navigate('/')} 
            className="absolute top-4 left-4 bg-white p-2 rounded-full shadow-md z-10 text-gray-800"
          >
            <ArrowLeft size={20} />
          </button>
       </div>

       {/* Bottom Sheet */}
       <div className="mt-auto bg-white rounded-t-3xl shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.1)] z-10 p-6 min-h-[60vh] relative">
          <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6"></div>

          <div className="flex justify-between items-end mb-6">
            <div>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Estimated Arrival</p>
              <h1 className="text-3xl font-bold text-gray-900">8 mins</h1>
            </div>
            <img src="https://picsum.photos/seed/rider/100/100" alt="rider" className="w-12 h-12 rounded-full border-2 border-white shadow-md" />
          </div>

          {/* Rider Card */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-white p-2 rounded-full shadow-sm">
                <User size={20} className="text-gray-700" />
              </div>
              <div>
                <p className="font-bold text-sm">Ramesh Kumar</p>
                <p className="text-xs text-gray-500">Vaccinated • 4.9 ⭐</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button className="bg-white p-2 rounded-full text-medblue-600 shadow-sm"><MessageSquare size={18} /></button>
              <button className="bg-medblue-600 p-2 rounded-full text-white shadow-sm"><Phone size={18} /></button>
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-0 relative pl-2">
            <div className="absolute left-[11px] top-2 bottom-4 w-0.5 bg-gray-200"></div>
            {steps.map((s, idx) => {
              const isActive = idx < step;
              const isCurrent = idx === step;
              
              return (
                <div key={idx} className="flex items-start space-x-4 relative pb-6 last:pb-0">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 z-10 bg-white ${isActive || isCurrent ? 'border-medblue-600 bg-medblue-600 text-white' : 'border-gray-300 text-gray-300'}`}>
                    {isActive ? <Check size={12} strokeWidth={4} /> : <div className={`w-2 h-2 rounded-full ${isCurrent ? 'bg-medblue-600' : 'bg-gray-300'}`}></div>}
                  </div>
                  <div>
                    <p className={`text-sm font-bold ${isActive || isCurrent ? 'text-gray-900' : 'text-gray-400'}`}>{s.label}</p>
                    <p className="text-xs text-gray-400">{s.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
       </div>
    </div>
  );
};

export default OrderTracking;