import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, Image, FileText, CheckCircle, X } from 'lucide-react';

const UploadPrescription = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white p-4 flex items-center sticky top-0 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="mr-3">
          <ArrowLeft size={24} className="text-gray-700" />
        </button>
        <h1 className="font-bold text-lg">Upload Prescription</h1>
      </div>

      <div className="p-4 space-y-6">
        {/* Main Instruction */}
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
          <h3 className="text-medblue-800 font-bold text-sm mb-2">Valid Prescription Guide:</h3>
          <ul className="text-xs text-medblue-700 space-y-1">
            <li>• Doctor's details must be clear.</li>
            <li>• Patient name and date should be visible.</li>
            <li>• Medicine names shouldn't be cropped.</li>
          </ul>
        </div>

        {/* Upload Buttons */}
        {!file ? (
          <div className="grid grid-cols-2 gap-4">
             <label className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center space-y-3 cursor-pointer hover:border-medblue-400 transition">
               <div className="bg-gray-100 p-3 rounded-full text-medblue-600">
                 <Camera size={28} />
               </div>
               <span className="font-bold text-sm text-gray-700">Camera</span>
               <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFileChange} />
             </label>

             <label className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center space-y-3 cursor-pointer hover:border-medblue-400 transition">
               <div className="bg-gray-100 p-3 rounded-full text-purple-600">
                 <Image size={28} />
               </div>
               <span className="font-bold text-sm text-gray-700">Gallery</span>
               <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
             </label>

             <label className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center space-y-3 cursor-pointer hover:border-medblue-400 transition col-span-2">
               <div className="bg-gray-100 p-3 rounded-full text-red-500">
                 <FileText size={28} />
               </div>
               <span className="font-bold text-sm text-gray-700">Upload PDF</span>
               <input type="file" accept="application/pdf" className="hidden" onChange={handleFileChange} />
             </label>
          </div>
        ) : (
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
             <div className="flex justify-between items-start mb-4">
               <div className="flex items-center space-x-3">
                 <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <FileText className="text-gray-500" />
                 </div>
                 <div>
                   <p className="font-bold text-sm text-gray-800 truncate max-w-[150px]">{file.name}</p>
                   <p className="text-xs text-green-600 flex items-center"><CheckCircle size={10} className="mr-1"/> Uploaded</p>
                 </div>
               </div>
               <button onClick={() => setFile(null)} className="text-gray-400 hover:text-red-500">
                 <X size={20} />
               </button>
             </div>
             <textarea 
               className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-medblue-500" 
               placeholder="Add a note for the pharmacist (optional)..."
               rows={3}
             ></textarea>
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 pb-safe">
        <button 
          disabled={!file}
          className={`w-full py-3 rounded-xl font-bold text-white shadow-lg ${file ? 'bg-medblue-600 hover:bg-medblue-700' : 'bg-gray-300 cursor-not-allowed'}`}
          onClick={() => {
            // Mock submission
            alert("Prescription submitted!");
            navigate('/');
          }}
        >
          Submit Prescription
        </button>
      </div>
    </div>
  );
};

export default UploadPrescription;