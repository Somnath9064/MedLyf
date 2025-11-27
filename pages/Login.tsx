import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Phone, Loader2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useStore();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setLoading(true);
    // Simulate check
    setTimeout(() => {
        setLoading(false);
        navigate('/otp', { state: { phone, type: 'login' } });
    }, 600);
  };

  const handleSocialLogin = (provider: 'Google' | 'Facebook') => {
    setLoading(true);
    // Simulate Social Auth popup delay
    setTimeout(() => {
        const mockData = provider === 'Google' 
            ? { name: 'Google User', phone: '9876543210', email: 'user@gmail.com' }
            : { name: 'Facebook User', phone: '9876543210', email: 'user@facebook.com' };
        
        login(mockData);
        setLoading(false);
        navigate('/');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between p-6">
      {loading && (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
           <div className="flex flex-col items-center">
             <Loader2 size={40} className="text-medblue-600 animate-spin mb-2" />
             <p className="text-sm font-bold text-gray-600">Authenticating...</p>
           </div>
        </div>
      )}

      <div>
        <div className="mt-8 mb-8">
            <div className="h-12 w-12 bg-medblue-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl mb-4 shadow-lg shadow-medblue-200">
              M
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-500 text-sm">Login with your phone number to continue.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="mobile-input" className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Mobile Number</label>
            <div className={`flex items-center border rounded-xl p-3 transition-colors ${error ? 'border-red-500 bg-red-50' : 'border-gray-300 focus-within:border-medblue-600 focus-within:ring-1 focus-within:ring-medblue-600'}`}>
              <span className="text-gray-500 font-bold mr-2">+91</span>
              <input 
                id="mobile-input"
                type="tel" 
                value={phone}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                  setPhone(val);
                  if (val.length === 10) setError('');
                }}
                className="flex-1 focus:outline-none font-medium text-gray-900 placeholder-gray-400 bg-transparent"
                placeholder="98765 43210"
                autoFocus
              />
            </div>
            {error && <p className="text-red-500 text-xs mt-1 font-medium flex items-center animate-pulse">{error}</p>}
          </div>

          <button 
            type="submit"
            disabled={phone.length < 10}
            className={`w-full font-bold py-4 rounded-xl shadow-lg transition flex justify-center items-center ${phone.length === 10 ? 'bg-medblue-600 text-white hover:bg-medblue-700 hover:shadow-xl' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
          >
            Continue <ArrowRight size={18} className="ml-2" />
          </button>
        </form>

        <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
                Don't have an account? <span onClick={() => navigate('/signup')} className="text-medblue-600 font-bold cursor-pointer hover:underline">Sign Up</span>
            </p>
        </div>
      </div>

      <div className="text-center pb-4">
        <p className="text-xs text-gray-400 mb-4">Or continue with</p>
        <div className="flex justify-center space-x-4">
           {/* Mock Social Logins */}
           <button 
             onClick={() => handleSocialLogin('Google')}
             className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition active:scale-90"
            >
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-6 h-6" alt="G" />
            </button>
           <button 
             onClick={() => handleSocialLogin('Facebook')}
             className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-blue-600 font-bold text-xl hover:bg-blue-50 transition active:scale-90"
            >
                f
            </button>
        </div>
        <p 
            onClick={() => navigate('/forgot-password')}
            className="text-xs text-gray-400 mt-6 cursor-pointer hover:text-medblue-600 transition underline"
        >
            Trouble signing in? / Forgot Password
        </p>
        <p className="text-[10px] text-gray-400 mt-4">By continuing, you agree to our Terms & Privacy Policy.</p>
      </div>
    </div>
  );
};

export default Login;
