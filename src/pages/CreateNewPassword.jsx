import React, { useState } from 'react';
import { Icon } from '@iconify/react';

const CreateNewPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="flex flex-col items-center w-full pb-12">
            <div 
        className="w-full h-[350px] bg-cover bg-center relative"
        style={{ backgroundImage: 'url("/library-bg.png")' }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

            <div className="w-full max-w-md px-6 pt-12 text-center">
        <h2 className="text-primary font-semibold text-lg mb-1">
          Create new password!
        </h2>
        <p className="text-gray-400 text-xs mb-1">
          Create a strong password
        </p>
        <p className="text-gray-400 text-xs mb-8">
          Your new password must be different from previous one
        </p>

        <form className="space-y-5 text-left">
                    <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Enter password" 
                className="w-full border border-gray-300 rounded-md px-4 py-2.5 pr-10 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <Icon icon={showPassword ? "ph:eye-slash" : "ph:eye"} className="text-xl" />
              </button>
            </div>
            <p className="text-[10px] text-gray-400 mt-1">Must be at least 8 characters</p>
          </div>

                    <div className="space-y-1 pt-2">
            <label className="block text-sm font-medium text-gray-700">Confirm password</label>
            <div className="relative">
              <input 
                type={showConfirmPassword ? "text" : "password"} 
                placeholder="Confirm password" 
                className="w-full border border-gray-300 rounded-md px-4 py-2.5 pr-10 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
              />
              <button 
                type="button" 
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <Icon icon={showConfirmPassword ? "ph:eye-slash" : "ph:eye"} className="text-xl" />
              </button>
            </div>
          </div>

                    <div className="flex items-center text-sm pt-2">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary h-4 w-4" />
              <span className="text-gray-600">Remember me</span>
            </label>
          </div>

                    <button 
            type="submit" 
            className="w-full bg-primary text-white py-2.5 rounded-md font-medium hover:bg-pink-700 transition-colors shadow-sm mt-4"
          >
            Reset password
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateNewPassword;
