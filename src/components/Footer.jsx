import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

const Footer = () => {
  return (
    <footer className="bg-[#382E45] text-white py-12 px-10 mt-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center border-b border-white/10 pb-8 mb-8">
        <div className="flex items-center space-x-12">
                    <Link to="/" className="flex items-center space-x-2">
            <Icon icon="ph:book-bookmark-fill" className="text-3xl" />
            <span className="text-xl font-semibold">Bookshop</span>
          </Link>

                    <div className="hidden md:flex items-center space-x-6 text-sm">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <Link to="/books" className="hover:text-primary transition-colors">Books</Link>
            <Link to="/about" className="hover:text-primary transition-colors">About Us</Link>
          </div>
        </div>

                <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-4">
            <a href="#" className="hover:text-primary transition-colors">
              <Icon icon="mdi:instagram" className="text-2xl" />
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              <Icon icon="mdi:youtube" className="text-2xl" />
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              <Icon icon="ri:twitter-x-line" className="text-2xl" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <p>&lt;Developed By: EraaSoft - All Copy Rights Reserved @2024&gt;</p>
        <div className="mt-4 md:mt-0 flex items-center space-x-2 border border-gray-600 rounded-md px-3 py-1 cursor-pointer hover:bg-gray-700 transition-colors">
          <Icon icon="mdi:earth" className="text-lg" />
          <span>English</span>
          <Icon icon="mdi:chevron-down" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
