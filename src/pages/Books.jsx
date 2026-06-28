import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

const CATEGORIES = [
  { name: "All Categories", count: 1944 },
  { name: "Business", count: 1117 },
  { name: "Kids", count: 800 },
  { name: "Art", count: 153 },
  { name: "History", count: 309 },
  { name: "Romance", count: 801 },
  { name: "Fantasy", count: 47 },
  { name: "Self Help", count: 1121 },
  { name: "Cooking", count: 64 },
  { name: "Sports", count: 701 },
];

const QUICK_CATEGORIES = [
  "Business", "Self Help", "History", "Romance", "Fantasy", "Art", "Kids", "Music", "Cooking"
];

const PUBLISHERS = [
  "All Publishers",
  "EraaSoft Publishing",
  "Penguin Books",
  "HarperCollins",
  "Oxford Press"
];

const YEARS = [
  "All Years",
  "1997",
  "2005",
  "2010",
  "2015",
  "2020",
  "2021",
  "2022"
];

const Books = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedQuickCategory, setSelectedQuickCategory] = useState("Business");
  const [selectedPublisher, setSelectedPublisher] = useState("All Publishers");
  const [selectedYear, setSelectedYear] = useState("All Years");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [isPublisherOpen, setIsPublisherOpen] = useState(true);
  const [isYearOpen, setIsYearOpen] = useState(true);

  const BookCard = () => (
    <div className="bg-white rounded-lg p-5 flex flex-col md:flex-row gap-5 shadow-sm border border-gray-100">
      <Link to="/product-details" className="w-full md:w-[130px] h-[190px] flex-shrink-0 rounded overflow-hidden bg-gray-100 block hover:opacity-90 transition-opacity">
        <img
          src="/93e9747c9160601f7f3a7a57420103fe4025b18a.png"
          alt="Rich Dad And Poor Dad"
          className="w-full h-full object-cover"
        />
      </Link>

      <div className="flex flex-col justify-between flex-grow">
        <div>
          <div className="flex items-center justify-between mb-1">
            <Link to="/product-details" className="font-semibold text-lg text-gray-800 hover:text-[#D81B60] transition-colors">Rich Dad And Poor Dad</Link>
            <span className="bg-amber-50 border border-amber-200 text-amber-600 font-semibold text-[10px] px-2 py-0.5 rounded whitespace-nowrap hidden md:inline-block">
              25% Discount code: Naz212
            </span>
          </div>

          <p className="text-gray-400 text-[11px] leading-relaxed mt-1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Mauris et ultricies est. Aliquam in justo varius, sagittis
            neque ut, malesuada leo. Aliquam in justo varius, sagittis
            neque ut, malesuada leo.
          </p>

          <div className="flex items-center mt-2 space-x-1">
            <div className="flex items-center text-yellow-400 text-xs space-x-0.5">
              <Icon icon="ph:star-fill" />
              <Icon icon="ph:star-fill" />
              <Icon icon="ph:star-fill" />
              <Icon icon="ph:star-fill" />
              <Icon icon="ph:star-half-fill" />
            </div>
            <span className="text-gray-400 text-[11px] ml-1">(210 Reviews)</span>
          </div>

          <p className="text-[11px] text-gray-400 mt-1">Rate: 4.2</p>

          <div className="flex items-center space-x-8 mt-2 text-[11px] text-gray-500">
            <span>Author: <strong className="text-gray-700">Robert T. Kiyosaki</strong></span>
            <span>Year: <strong className="text-gray-700">1997</strong></span>
          </div>
        </div>
      </div>

      <div className="flex flex-row md:flex-col justify-between items-center md:items-end md:min-w-[130px] pt-2 md:pt-0">
        <span className="text-2xl font-bold text-gray-800">$40.00</span>

        <div className="flex items-center space-x-2 mt-auto">
          <button className="bg-[#D81B60] text-white px-4 py-2 rounded text-xs font-semibold hover:bg-pink-700 transition flex items-center space-x-1.5 cursor-pointer border-0">
            <span>Add To Cart</span>
            <Icon icon="ph:shopping-cart-simple-fill" className="text-sm" />
          </button>
          <button className="border border-gray-200 text-gray-400 p-2 rounded hover:text-[#D81B60] hover:border-[#D81B60] transition cursor-pointer bg-white">
            <Icon icon="ph:heart" className="text-lg" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col w-full min-h-screen bg-gray-50 pb-20">

      <div
        className="w-full h-[220px] bg-cover bg-center relative flex items-center justify-center pt-16"
        style={{ backgroundImage: 'url("/library-bg.png")' }}
      >
        <div className="absolute inset-0 bg-[#382E45]/85"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-white text-3xl font-bold tracking-wide">Books</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 w-full grid grid-cols-1 lg:grid-cols-4 gap-8">

        <div className="flex flex-col space-y-5">

          <div className="flex items-center space-x-2 text-[#382E45] border-b border-gray-200 pb-3">
            <Icon icon="ph:sliders-horizontal-bold" className="text-xl text-[#D81B60]" />
            <h2 className="font-semibold text-base">Filter</h2>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-[#D81B60] text-xs mb-3 uppercase tracking-wider">Categories</h3>
            <div className="space-y-2.5">
              {CATEGORIES.map(cat => (
                <label key={cat.name} className="flex items-center justify-between cursor-pointer group text-sm">
                  <div className="flex items-center space-x-2.5">
                    <input
                      type="checkbox"
                      checked={selectedCategory === cat.name}
                      onChange={() => setSelectedCategory(cat.name)}
                      className="rounded border-gray-300 text-[#D81B60] focus:ring-[#D81B60] h-3.5 w-3.5"
                    />
                    <span className={`text-[13px] transition-colors ${selectedCategory === cat.name ? 'text-[#D81B60] font-semibold' : 'text-gray-600 group-hover:text-[#D81B60]'}`}>
                      {cat.name}
                    </span>
                  </div>
                  <span className="text-[11px] text-gray-400">({cat.count})</span>
                </label>
              ))}
            </div>
            <button className="mt-4 text-[#D81B60] text-xs font-semibold hover:underline flex items-center space-x-1 bg-transparent border-0 cursor-pointer">
              <span>Load More</span>
              <Icon icon="ph:caret-down-bold" className="text-[10px]" />
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <button
              onClick={() => setIsPublisherOpen(!isPublisherOpen)}
              className="w-full flex items-center justify-between p-4 font-semibold text-gray-800 text-sm text-left hover:bg-gray-50/50 transition-colors bg-transparent border-0 cursor-pointer"
            >
              <span>Publisher</span>
              <Icon
                icon="ph:caret-down-bold"
                className={`transform transition-transform text-gray-400 text-xs ${isPublisherOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {isPublisherOpen && (
              <div className="px-4 pb-4 space-y-2.5 border-t border-gray-50">
                {PUBLISHERS.map(pub => (
                  <label key={pub} className="flex items-center space-x-2.5 text-sm cursor-pointer group mt-2">
                    <input
                      type="radio"
                      name="publisher"
                      checked={selectedPublisher === pub}
                      onChange={() => setSelectedPublisher(pub)}
                      className="border-gray-300 text-[#D81B60] focus:ring-[#D81B60] h-3.5 w-3.5"
                    />
                    <span className={`text-[13px] transition-colors ${selectedPublisher === pub ? 'text-[#D81B60] font-semibold' : 'text-gray-600 group-hover:text-[#D81B60]'}`}>
                      {pub}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <button
              onClick={() => setIsYearOpen(!isYearOpen)}
              className="w-full flex items-center justify-between p-4 font-semibold text-gray-800 text-sm text-left hover:bg-gray-50/50 transition-colors bg-transparent border-0 cursor-pointer"
            >
              <span>Year</span>
              <Icon
                icon="ph:caret-down-bold"
                className={`transform transition-transform text-gray-400 text-xs ${isYearOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {isYearOpen && (
              <div className="px-4 pb-4 space-y-2.5 border-t border-gray-50">
                {YEARS.map(yr => (
                  <label key={yr} className="flex items-center space-x-2.5 text-sm cursor-pointer group mt-2">
                    <input
                      type="radio"
                      name="year"
                      checked={selectedYear === yr}
                      onChange={() => setSelectedYear(yr)}
                      className="border-gray-300 text-[#D81B60] focus:ring-[#D81B60] h-3.5 w-3.5"
                    />
                    <span className={`text-[13px] transition-colors ${selectedYear === yr ? 'text-[#D81B60] font-semibold' : 'text-gray-600 group-hover:text-[#D81B60]'}`}>
                      {yr}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col space-y-5">

          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-grow max-w-md">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                <Icon icon="ph:magnifying-glass" className="text-lg" />
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search"
                className="w-full bg-white border border-gray-200 rounded-md pl-10 pr-10 py-2.5 text-sm focus:outline-none focus:border-[#D81B60] transition-all text-gray-700 shadow-sm"
              />
              <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
                <Icon icon="ph:microphone" className="text-lg" />
              </span>
            </div>

            <div className="relative min-w-[160px]">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">Sort by</span>
              <select className="w-full bg-white border border-gray-200 rounded-md pl-14 pr-6 py-2.5 text-xs font-semibold text-gray-700 shadow-sm appearance-none cursor-pointer focus:outline-none focus:border-[#D81B60]">
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Top Rated</option>
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                <Icon icon="ph:caret-down-bold" className="text-xs" />
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-1 hide-scrollbar">
            {QUICK_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedQuickCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border cursor-pointer transition-all ${
                  selectedQuickCategory === cat
                    ? 'bg-[#D81B60] text-white border-[#D81B60]'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-[#D81B60] hover:text-[#D81B60]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-5">
            <BookCard />
            <BookCard />
            <BookCard />
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between pt-6 border-t border-gray-200 gap-3">
            <span className="text-xs text-gray-400">
              1-20 of 5000 · Book available
            </span>

            <div className="flex items-center space-x-1.5">
              <button className="px-3 py-1.5 rounded text-xs font-medium text-gray-400 bg-white border border-gray-200 cursor-pointer hover:text-[#D81B60] hover:border-[#D81B60] transition-all">
                &lt; Previous
              </button>

              {[1, 2, 3].map(num => (
                <button
                  key={num}
                  onClick={() => setCurrentPage(num)}
                  className={`w-7 h-7 rounded text-xs font-bold border cursor-pointer transition-all ${
                    currentPage === num
                      ? 'bg-[#D81B60] text-white border-[#D81B60]'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-[#D81B60] hover:text-[#D81B60]'
                  }`}
                >
                  {num}
                </button>
              ))}

              <span className="text-gray-400 text-xs px-1">...</span>

              <button className="px-3 py-1.5 rounded text-xs font-medium text-[#D81B60] bg-white border border-gray-200 cursor-pointer hover:bg-pink-50 hover:border-[#D81B60] transition-all">
                Next &gt;
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Books;
