import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Search, Phone, Navigation, Clock, Star, Filter } from 'lucide-react';
import { MedicalFacility } from '../types';

const mockFacilities: MedicalFacility[] = [
  {
    id: 'f1', name: 'Apollo Pharmacy', type: 'pharmacy', distance: '0.8 km', rating: 4.8, 
    address: '12th Cross, Indiranagar', image: 'https://picsum.photos/seed/pharm1/100/100', 
    isOpen: true, services: ['Medicines', 'FMCG'], phone: '080-12345678'
  },
  {
    id: 'f2', name: 'Manipal Hospital', type: 'hospital', distance: '2.5 km', rating: 4.6, 
    address: 'Old Airport Road', image: 'https://picsum.photos/seed/hosp1/100/100', 
    isOpen: true, services: ['Emergency', 'OPD', 'Lab'], phone: '080-98765432'
  },
  {
    id: 'f3', name: 'MedPlus', type: 'pharmacy', distance: '1.2 km', rating: 4.3, 
    address: 'CMH Road', image: 'https://picsum.photos/seed/pharm2/100/100', 
    isOpen: false, services: ['Medicines'], phone: '080-11223344'
  },
  {
    id: 'f4', name: 'City Clinic', type: 'clinic', distance: '0.5 km', rating: 4.9, 
    address: 'Double Road', image: 'https://picsum.photos/seed/clinic1/100/100', 
    isOpen: true, services: ['Doctor Consultation'], phone: '080-55667788'
  }
];

const NearbyStores = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'all' | 'pharmacy' | 'hospital'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = mockFacilities.filter(f => {
    const matchesTab = activeTab === 'all' || f.type === activeTab || (activeTab === 'hospital' && f.type === 'clinic');
    const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleAction = (action: string, name: string) => {
    alert(`${action} for ${name} initiated.`);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white sticky top-0 z-20 shadow-sm">
        <div className="p-4 flex items-center space-x-3">
          <button onClick={() => navigate(-1)}><ArrowLeft className="text-gray-700" /></button>
          <div className="flex-1 bg-gray-100 rounded-lg flex items-center px-3 py-2">
            <Search size={16} className="text-gray-400 mr-2" />
            <input 
              type="text" 
              placeholder="Search hospitals or pharmacies..." 
              className="bg-transparent text-sm focus:outline-none w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        {/* Tabs */}
        <div className="flex px-4 pb-2 space-x-6 overflow-x-auto no-scrollbar border-b border-gray-100">
          {[
            { id: 'all', label: 'All' },
            { id: 'pharmacy', label: 'Pharmacies' },
            { id: 'hospital', label: 'Hospitals' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-2 text-sm font-bold whitespace-nowrap relative ${
                activeTab === tab.id ? 'text-medblue-600' : 'text-gray-500'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-medblue-600 rounded-t-full"></span>}
            </button>
          ))}
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="h-48 bg-gray-200 flex items-center justify-center relative group cursor-pointer overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/Mapbox_Streets.png')] bg-cover bg-center"></div>
        <div className="z-10 bg-white px-4 py-2 rounded-full shadow-lg flex items-center text-sm font-bold text-gray-700 group-hover:scale-105 transition">
          <MapPin size={16} className="mr-2 text-medblue-600" /> View on Map
        </div>
      </div>

      {/* List */}
      <div className="p-4 space-y-4 pb-24">
        <div className="flex justify-between items-center">
            <h3 className="font-bold text-gray-800">Nearby Centers ({filtered.length})</h3>
            <button className="flex items-center text-xs text-gray-500 font-medium bg-white border border-gray-200 px-2 py-1 rounded-md hover:bg-gray-50">
                <Filter size={12} className="mr-1" /> Filter
            </button>
        </div>

        {filtered.map(facility => (
          <div key={facility.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:border-medblue-100 transition">
            <div className="flex space-x-4">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                <img src={facility.image} alt={facility.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                   <h3 className="font-bold text-gray-900 leading-tight mb-1">{facility.name}</h3>
                   <span className="bg-green-50 text-green-700 text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center">
                     {facility.rating} <Star size={8} className="ml-0.5 fill-current" />
                   </span>
                </div>
                <p className="text-xs text-gray-500 mb-2">{facility.address} • {facility.distance}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {facility.services.map(s => (
                    <span key={s} className="text-[10px] bg-gray-50 text-gray-600 px-1.5 py-0.5 rounded border border-gray-100">{s}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex space-x-3 mt-1 pt-3 border-t border-gray-50">
               <button 
                 onClick={() => handleAction('Call', facility.name)}
                 className="flex-1 bg-medblue-50 text-medblue-700 py-2 rounded-lg text-xs font-bold flex items-center justify-center hover:bg-medblue-100 transition"
               >
                 <Phone size={14} className="mr-1" /> Call
               </button>
               <button 
                 onClick={() => handleAction('Navigation', facility.name)}
                 className="flex-1 bg-medblue-50 text-medblue-700 py-2 rounded-lg text-xs font-bold flex items-center justify-center hover:bg-medblue-100 transition"
               >
                 <Navigation size={14} className="mr-1" /> Navigate
               </button>
               {facility.type === 'pharmacy' && (
                 <button 
                    onClick={() => navigate('/categories')}
                    className="flex-1 bg-medblue-600 text-white py-2 rounded-lg text-xs font-bold hover:bg-medblue-700 transition"
                 >
                   Order
                 </button>
               )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NearbyStores;