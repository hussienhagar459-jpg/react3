import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex flex-col items-center w-full">
            <div 
        className="w-full h-[350px] bg-cover bg-center relative"
        style={{ backgroundImage: 'url("/library-bg.png")' }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

            <div className="w-full max-w-md px-6 py-12 mt-4">
        <h2 className="text-center text-primary font-medium text-xl mb-8">
          Welcome Back!
        </h2>

        <form className="space-y-6">
                    <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input 
              type="email" 
              placeholder="example@gmail.com" 
              className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
            />
          </div>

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
          </div>

                    <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary h-4 w-4" />
              <span className="text-gray-600">Remember me</span>
            </label>
            <Link to="/forgot-password" className="text-primary hover:underline font-medium">
              Forgot password?
            </Link>
          </div>

                    <button 
            type="submit" 
            className="w-full bg-primary text-white py-2.5 rounded-md font-medium hover:bg-pink-700 transition-colors shadow-sm"
          >
            Log in
          </button>
        </form>

                <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="text-primary font-medium hover:underline">
            Signup
          </Link>
        </p>

                <div className="flex items-center justify-center my-6">
          <div className="h-px bg-gray-200 flex-grow"></div>
          <span className="px-3 text-xs text-gray-400 bg-white relative z-10 -my-3">or</span>
          <div className="h-px bg-gray-200 flex-grow"></div>
        </div>

                <div className="space-y-3">
          <button className="w-full flex items-center justify-center space-x-2 border border-gray-300 rounded-md py-2.5 hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
            <Icon icon="logos:google-icon" className="text-lg" />
            <span>Login with Google</span>
          </button>
          <button className="w-full flex items-center justify-center space-x-2 border border-gray-300 rounded-md py-2.5 hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
            <Icon icon="logos:facebook" className="text-lg" />
            <span>Login with Facebook</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
