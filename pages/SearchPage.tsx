import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Clock, TrendingUp } from 'lucide-react';

const SearchPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen">
      <div className="p-4 flex items-center space-x-3 border-b border-gray-100 sticky top-0 bg-white z-10">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft className="text-gray-700" />
        </button>
        <div className="flex-1 relative">
           <input 
             autoFocus
             type="text" 
             placeholder="Search medicines, brands..." 
             className="w-full bg-gray-100 rounded-lg py-2 pl-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-medblue-500"
           />
           <Search size={16} className="absolute right-3 top-2.5 text-gray-400" />
        </div>
      </div>

      <div className="p-4">
        {/* Recent */}
        <div className="mb-6">
          <h3 className="font-bold text-gray-800 text-sm mb-3">Recent Searches</h3>
          <div className="flex flex-wrap gap-2">
            {['Dolo 650', 'Thermometer', 'Mask'].map(item => (
              <button key={item} className="flex items-center space-x-1 border border-gray-200 rounded-full px-3 py-1.5 text-xs text-gray-600">
                <Clock size={12} /> <span>{item}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Trending */}
        <div>
           <h3 className="font-bold text-gray-800 text-sm mb-3">Trending Now</h3>
           <div className="space-y-3">
             {['Vitamin C Supplements', 'Diabetes Care', 'Baby Diapers', 'Protein Powder'].map((item, idx) => (
               <div key={idx} className="flex items-center space-x-3 cursor-pointer text-gray-600 hover:text-medblue-600">
                 <TrendingUp size={16} className="text-gray-400" />
                 <span className="text-sm">{item}</span>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;