import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const OTP = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useStore();
  
  const { phone, name, type } = location.state || { phone: '', type: 'login' };
  
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const [timer, setTimer] = useState(30);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    const countdown = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(countdown);
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next
    if (value && index < 3) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    if (otp.join('').length === 4) {
      setVerifying(true);
      setTimeout(() => {
        login({ phone: phone, name: name || 'User' });
        setVerifying(false);
        navigate('/');
      }, 1000);
    } else {
      alert("Please enter a valid 4-digit OTP");
    }
  };

  return (
    <div className="min-h-screen bg-white p-6">
      <button onClick={() => navigate(-1)} className="mb-8">
        <ArrowLeft size={24} className="text-gray-700" />
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">Verify Phone</h1>
      <p className="text-gray-500 text-sm mb-8">
        We've sent a code to <span className="font-bold text-gray-800">+91 {phone}</span>
      </p>

      <div className="flex justify-between space-x-4 mb-8">
        {otp.map((digit, idx) => (
          <input
            key={idx}
            ref={el => inputs.current[idx] = el}
            type="tel"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            className="w-14 h-14 border border-gray-300 rounded-xl text-center text-2xl font-bold focus:border-medblue-600 focus:ring-1 focus:ring-medblue-600 outline-none transition"
            autoFocus={idx === 0}
          />
        ))}
      </div>

      <button 
        onClick={handleVerify}
        disabled={verifying}
        className="w-full bg-medblue-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-medblue-700 transition flex items-center justify-center"
      >
        {verifying ? (
          <>
            <Loader2 size={20} className="animate-spin mr-2" /> Verifying...
          </>
        ) : (
          "Verify & Continue"
        )}
      </button>

      <div className="mt-8 text-center">
        {timer > 0 ? (
          <p className="text-sm text-gray-500">Resend code in <span className="font-bold text-medblue-600">00:{timer < 10 ? `0${timer}` : timer}</span></p>
        ) : (
          <button 
            onClick={() => setTimer(30)}
            className="text-sm font-bold text-medblue-600 hover:text-medblue-700"
          >
            Resend Code
          </button>
        )}
      </div>
    </div>
  );
};

export default OTP;
