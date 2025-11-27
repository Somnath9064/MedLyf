import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, User, Phone, CheckCircle, Loader2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Signup = () => {
  const navigate = useNavigate();
  const { login } = useStore();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    agreed: false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Validation
    if (!formData.name.trim()) {
       setError('Please enter your full name');
       return;
    }
    if (formData.phone.length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    if (!formData.agreed) {
      setError('You must agree to the Terms & Privacy Policy');
      return;
    }

    setLoading(true);
    // Simulate network delay for better UX
    setTimeout(() => {
        setLoading(false);
        // Navigate to OTP with data
        navigate('/otp', { state: { ...formData, type: 'signup' } });
    }, 800);
  };

  const handleSocialSignup = (provider: 'Google' | 'Facebook') => {
    setLoading(true);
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
      <div>
        <div className="mt-4 mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Create Account</h1>
            <p className="text-gray-500 text-sm">Sign up to get started with MedLyf.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name-input" className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Full Name</label>
            <div className={`flex items-center border rounded-xl p-3 focus-within:ring-1 transition bg-gray-50/50 ${error && !formData.name ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300 focus-within:border-medblue-600 focus-within:ring-medblue-600'}`}>
              <User size={20} className="text-gray-400 mr-2" />
              <input 
                id="name-input"
                type="text" 
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="flex-1 focus:outline-none font-medium text-gray-900 placeholder-gray-400 bg-transparent"
                placeholder="John Doe"
                autoComplete="name"
              />
            </div>
          </div>

          <div>
            <label htmlFor="phone-input" className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Mobile Number</label>
            <div className={`flex items-center border rounded-xl p-3 focus-within:ring-1 transition bg-gray-50/50 ${error && formData.phone.length < 10 ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300 focus-within:border-medblue-600 focus-within:ring-medblue-600'}`}>
              <Phone size={20} className="text-gray-400 mr-2" />
              <span className="text-gray-500 font-bold mr-2">+91</span>
              <input 
                id="phone-input"
                type="tel" 
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                className="flex-1 focus:outline-none font-medium text-gray-900 placeholder-gray-400 bg-transparent"
                placeholder="98765 43210"
                autoComplete="tel"
              />
              {formData.phone.length === 10 && <CheckCircle size={18} className="text-green-500" />}
            </div>
          </div>

          {/* Terms Checkbox */}
          <div className="flex items-start space-x-2">
            <input 
                id="terms" 
                type="checkbox" 
                checked={formData.agreed}
                onChange={(e) => handleChange('agreed', e.target.checked)}
                className="mt-1 w-4 h-4 text-medblue-600 border-gray-300 rounded focus:ring-medblue-500"
            />
            <label htmlFor="terms" className="text-xs text-gray-500 leading-tight">
                I agree to the <span className="text-medblue-600 font-bold">Terms of Service</span> and <span className="text-medblue-600 font-bold">Privacy Policy</span>.
            </label>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 text-xs px-3 py-2 rounded-lg flex items-center animate-shake">
                <span className="font-bold mr-1">Error:</span> {error}
            </div>
          )}

          <button 
            type="submit"
            disabled={loading}
            className={`w-full bg-medblue-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-medblue-700 transition flex justify-center items-center mt-4 ${loading ? 'opacity-80 cursor-wait' : ''}`}
          >
            {loading ? <Loader2 size={20} className="animate-spin" /> : <span className="flex items-center">Verify Phone <ArrowRight size={18} className="ml-2" /></span>}
          </button>
        </form>

        {/* Social Sign Up Section */}
        <div className="mt-8 relative flex py-2 items-center">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink-0 mx-4 text-gray-400 text-xs font-medium">Or sign up with</span>
            <div className="flex-grow border-t border-gray-200"></div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
             <button 
                type="button"
                onClick={() => handleSocialSignup('Google')}
                disabled={loading}
                className="flex items-center justify-center py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition space-x-2 group active:scale-95"
             >
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5 group-hover:scale-110 transition-transform" alt="G" />
                <span className="text-sm font-bold text-gray-700">Google</span>
             </button>
             <button 
                type="button"
                onClick={() => handleSocialSignup('Facebook')}
                disabled={loading}
                className="flex items-center justify-center py-3 border border-gray-200 rounded-xl hover:bg-blue-50 hover:border-blue-100 transition space-x-2 text-blue-600 group active:scale-95"
             >
                <span className="font-bold text-lg group-hover:scale-110 transition-transform">f</span>
                <span className="text-sm font-bold text-gray-700">Facebook</span>
             </button>
        </div>
      </div>

      <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
              Already have an account? <span onClick={() => navigate('/login')} className="text-medblue-600 font-bold cursor-pointer hover:underline">Login</span>
          </p>
      </div>
    </div>
  );
};

export default Signup;
