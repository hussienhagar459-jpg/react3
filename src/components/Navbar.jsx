import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 flex items-center justify-between px-10 py-6 text-white border-b border-white/20">
      <div className="flex items-center space-x-12">
                <Link to="/" className="flex items-center space-x-2">
          <Icon icon="ph:book-bookmark-fill" className="text-3xl" />
          <span className="text-xl font-semibold">Bookshop</span>
        </Link>

                <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <Link to="/books" className="hover:text-primary transition-colors">Books</Link>
          <Link to="/todo" className="hover:text-primary transition-colors">To-Do</Link>
          <Link to="/about" className="hover:text-primary transition-colors">About us</Link>
        </div>
      </div>

            <div className="flex items-center space-x-4">
        <Link 
          to="/login" 
          className="bg-primary text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-pink-700 transition-colors shadow-md"
        >
          Log In
        </Link>
        <Link 
          to="/signup" 
          className="bg-white text-primary px-6 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors shadow-md"
        >
          Sign Up
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
