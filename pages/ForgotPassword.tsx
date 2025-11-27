import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, AlertCircle } from 'lucide-react';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Logic to send reset link
  };

  return (
    <div className="min-h-screen bg-white p-6">
      <button onClick={() => navigate(-1)} className="mb-8">
        <ArrowLeft size={24} className="text-gray-700" />
      </button>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Forgot Password?</h1>
        <p className="text-gray-500 text-sm">
          Don't worry! It happens. Please enter the email associated with your account.
        </p>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2 uppercase">Email Address</label>
            <div className="flex items-center border border-gray-300 rounded-xl p-3 focus-within:border-medblue-600 focus-within:ring-1 focus-within:ring-medblue-600 transition">
              <Mail size={20} className="text-gray-400 mr-2" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 focus:outline-none font-medium text-gray-900 placeholder-gray-400"
                placeholder="john@example.com"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-medblue-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-medblue-700 transition"
          >
            Send Reset Link
          </button>
          
          <div className="bg-blue-50 p-4 rounded-xl flex items-start space-x-3 text-xs text-blue-700">
             <AlertCircle size={16} className="shrink-0 mt-0.5" />
             <p>Use OTP Login for faster access if you don't remember your password.</p>
          </div>
        </form>
      ) : (
        <div className="text-center pt-8">
           <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600 text-2xl">
             ✓
           </div>
           <h3 className="font-bold text-lg text-gray-900 mb-2">Check your mail</h3>
           <p className="text-gray-500 text-sm mb-6">We have sent password recovery instructions to your email.</p>
           <button 
             onClick={() => navigate('/login')}
             className="text-medblue-600 font-bold"
           >
             Back to Login
           </button>
        </div>
      )}
    </div>
  );
};

export default ForgotPassword;
