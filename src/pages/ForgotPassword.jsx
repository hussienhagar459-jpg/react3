import React from 'react';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/reset-password');
  };

  return (
    <div className="flex flex-col items-center w-full pb-12">
            <div 
        className="w-full h-[350px] bg-cover bg-center relative"
        style={{ backgroundImage: 'url("/library-bg.png")' }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

            <div className="w-full max-w-md px-6 pt-12 text-center">
        <h2 className="text-primary font-semibold text-lg mb-2">
          Forget Password?
        </h2>
        <p className="text-gray-400 text-xs mb-8">
          Enter your email to reset your password
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 text-left">
                    <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input 
              type="email" 
              placeholder="example@gmail.com" 
              className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
            />
          </div>

                    <button 
            type="submit" 
            className="w-full bg-primary text-white py-2.5 rounded-md font-medium hover:bg-pink-700 transition-colors shadow-sm"
          >
            Send reset code
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
