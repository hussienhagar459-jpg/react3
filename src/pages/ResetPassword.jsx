import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const ResetPassword = () => {
  const [code, setCode] = useState(['', '', '', '']);
  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const navigate = useNavigate();

  const handleChange = (index, value) => {

    if (value && !/^\d+$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value !== '' && index < 3) {
      inputRefs[index + 1].current.focus();
    }
  };

  const handleKeyDown = (index, e) => {

    if (e.key === 'Backspace' && code[index] === '' && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted code:', code.join(''));
    navigate('/create-new-password');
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
          Reset your password!
        </h2>
        <p className="text-gray-400 text-xs mb-8">
          Enter the 4 digits code that you received on your email
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col items-center space-y-8">
                    <div className="flex space-x-4 justify-center">
            {code.map((digit, index) => (
              <input
                key={index}
                ref={inputRefs[index]}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-12 h-12 text-center border border-gray-300 rounded-md text-lg focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary shadow-sm"
              />
            ))}
          </div>

                    <button 
            type="submit" 
            className="w-full max-w-[200px] bg-primary text-white py-2.5 rounded-md font-medium hover:bg-pink-700 transition-colors shadow-sm"
          >
            Reset password
          </button>
        </form>

                <p className="text-center text-sm text-gray-600 mt-6">
          Didn't receive a code?{' '}
          <a href="#" className="text-primary font-medium hover:underline">
            Send again
          </a>
        </p>
      </div>
    </div>
  );
};

export default ResetPassword;
