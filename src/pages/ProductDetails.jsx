import React, { useState } from 'react';
import { Icon } from '@iconify/react';

const ProductDetails = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedThumb, setSelectedThumb] = useState(0);

  const thumbnails = [
    "/93e9747c9160601f7f3a7a57420103fe4025b18a.png",
    "/28aba63bdc086aa49f1169be9ff5208128b5a8af.jpg",
    "/0d3a1ade0d5cf7e267b48d4ad0b355bac73a3db0.jpg",
  ];

  return (
    <div className="flex flex-col w-full min-h-screen bg-gray-50 pb-20">

      <div
        className="w-full h-[220px] bg-cover bg-center relative flex items-center justify-center pt-16"
        style={{ backgroundImage: 'url("/library-bg.png")' }}
      >
        <div className="absolute inset-0 bg-[#382E45]/85"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-white text-3xl font-bold tracking-wide">Product details</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 w-full">

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            <div className="flex flex-col items-center">
              <div className="w-full max-w-[300px] h-[400px] bg-gray-100 rounded-lg overflow-hidden shadow-md">
                <img
                  src={thumbnails[selectedThumb]}
                  alt="Rich Dad And Poor Dad"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-center space-x-3 mt-4">
                {thumbnails.map((thumb, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedThumb(idx)}
                    className={`w-16 h-20 rounded overflow-hidden border-2 cursor-pointer transition-all ${
                      selectedThumb === idx ? 'border-[#D81B60] shadow-md' : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <img src={thumb} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col">

              <div className="flex items-start justify-between">
                <h2 className="text-2xl font-bold text-gray-800">Rich Dad And Poor Dad</h2>
                <div className="flex items-center space-x-2 text-gray-400">
                  <button className="hover:text-[#1877F2] transition-colors cursor-pointer bg-transparent border-0 p-1">
                    <Icon icon="mdi:facebook" className="text-lg" />
                  </button>
                  <button className="hover:text-[#E4405F] transition-colors cursor-pointer bg-transparent border-0 p-1">
                    <Icon icon="mdi:instagram" className="text-lg" />
                  </button>
                  <button className="hover:text-[#E60023] transition-colors cursor-pointer bg-transparent border-0 p-1">
                    <Icon icon="mdi:pinterest" className="text-lg" />
                  </button>
                  <button className="hover:text-[#D81B60] transition-colors cursor-pointer bg-transparent border-0 p-1">
                    <Icon icon="ph:share-network-bold" className="text-lg" />
                  </button>
                </div>
              </div>

              <p className="text-gray-400 text-xs leading-relaxed mt-3">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo. Aliquam in justo varius, sagittis neque ut, malesuada leo.
              </p>

              <div className="grid grid-cols-5 gap-3 mt-5 text-[11px]">
                <div>
                  <p className="text-gray-400 mb-0.5">Author</p>
                  <p className="text-gray-700 font-semibold">Robert T. Kiyosaki</p>
                </div>
                <div>
                  <p className="text-gray-400 mb-0.5">Publication Date</p>
                  <p className="text-gray-700 font-semibold">1997</p>
                </div>
                <div>
                  <p className="text-gray-400 mb-0.5">Rate</p>
                  <p className="text-gray-700 font-semibold">1 of 1</p>
                </div>
                <div>
                  <p className="text-gray-400 mb-0.5">Pages</p>
                  <p className="text-gray-700 font-semibold">336</p>
                </div>
                <div>
                  <p className="text-gray-400 mb-0.5">Language</p>
                  <p className="text-gray-700 font-semibold">English</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 mt-5">
                <div className="flex items-center space-x-1">
                  <div className="flex items-center text-yellow-400 text-sm space-x-0.5">
                    <Icon icon="ph:star-fill" />
                    <Icon icon="ph:star-fill" />
                    <Icon icon="ph:star-fill" />
                    <Icon icon="ph:star-fill" />
                    <Icon icon="ph:star-half-fill" />
                  </div>
                  <span className="text-gray-400 text-[11px] ml-1">(210 Reviews)</span>
                </div>
                <span className="text-[11px] text-gray-400">Rate: 4.2</span>
              </div>

              <div className="flex items-center space-x-3 mt-4">
                <span className="flex items-center space-x-1 text-green-500 text-xs font-medium">
                  <Icon icon="ph:check-circle-fill" className="text-sm" />
                  <span>In stock</span>
                </span>
                <span className="flex items-center space-x-1 text-blue-500 text-xs font-medium">
                  <Icon icon="ph:truck-bold" className="text-sm" />
                  <span>Free Shipping if buy</span>
                </span>
              </div>

              <div className="flex items-baseline space-x-3 mt-5">
                <span className="text-3xl font-black text-gray-800">$40.00</span>
                <span className="text-sm text-gray-400 line-through">$40.00</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-5">
                <div className="flex items-center border border-gray-200 rounded-md overflow-hidden">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-8 h-9 flex items-center justify-center text-[#D81B60] hover:bg-pink-50 transition bg-white border-0 cursor-pointer text-lg"
                  >
                    <Icon icon="ph:minus-bold" className="text-xs" />
                  </button>
                  <span className="w-8 h-9 flex items-center justify-center text-sm font-semibold text-gray-800 border-x border-gray-200 bg-gray-50">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-8 h-9 flex items-center justify-center text-[#D81B60] hover:bg-pink-50 transition bg-white border-0 cursor-pointer text-lg"
                  >
                    <Icon icon="ph:plus-bold" className="text-xs" />
                  </button>
                </div>

                <span className="bg-amber-50 border border-amber-200 text-amber-600 font-semibold text-[10px] px-2.5 py-1.5 rounded whitespace-nowrap">
                  Discount code: Naz212
                </span>

                <button className="bg-[#D81B60] text-white px-5 py-2 rounded text-xs font-semibold hover:bg-pink-700 transition flex items-center space-x-1.5 cursor-pointer border-0 shadow-sm">
                  <span>Add to Cart</span>
                  <Icon icon="ph:shopping-cart-simple-fill" className="text-sm" />
                </button>

                <button className="border border-gray-200 text-gray-400 p-2 rounded hover:text-[#D81B60] hover:border-[#D81B60] transition cursor-pointer bg-white">
                  <Icon icon="ph:heart" className="text-lg" />
                </button>
              </div>

            </div>
          </div>
        </div>

        <div className="mt-10">
          <div className="flex items-center space-x-8 border-b border-gray-200">
            <span className="pb-3 text-sm font-semibold text-gray-800 border-b-2 border-[#D81B60]">
              Product Details
            </span>
            <span className="pb-3 text-sm font-semibold text-gray-400 border-b-2 border-transparent">
              Customer Reviews
            </span>
            <span className="pb-3 text-sm font-semibold text-gray-400 border-b-2 border-transparent">
              Recommended For You
            </span>
          </div>

          <div className="mt-6">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="space-y-3 text-sm">
                <div className="flex">
                  <span className="w-48 text-gray-800 font-semibold">Book Title :</span>
                  <span className="text-gray-600">Rich Dad And Poor Dad</span>
                </div>
                <div className="flex">
                  <span className="w-48 text-gray-800 font-semibold">Author :</span>
                  <span className="text-gray-600">Robert T. Kiyosaki</span>
                </div>
                <div className="flex">
                  <span className="w-48 text-gray-800 font-semibold">Publication Date :</span>
                  <span className="text-gray-600">1997</span>
                </div>
                <div className="flex">
                  <span className="w-48 text-gray-800 font-semibold">ASIN :</span>
                  <span className="text-gray-600">B091W5RMCB</span>
                </div>
                <div className="flex">
                  <span className="w-48 text-gray-800 font-semibold">Language :</span>
                  <span className="text-gray-600">English</span>
                </div>
                <div className="flex">
                  <span className="w-48 text-gray-800 font-semibold">Publisher :</span>
                  <span className="text-gray-600">Printer</span>
                </div>
                <div className="flex">
                  <span className="w-48 text-gray-800 font-semibold">Pages :</span>
                  <span className="text-gray-600">336</span>
                </div>
                <div className="flex">
                  <span className="w-48 text-gray-800 font-semibold">Book Format :</span>
                  <span className="text-gray-600">Hard Cover</span>
                </div>
                <div className="flex">
                  <span className="w-48 text-gray-800 font-semibold">Best Seller Rank :</span>
                  <span className="text-gray-600">#3</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;
