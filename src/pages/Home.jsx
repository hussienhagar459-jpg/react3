import React from 'react';
import { Icon } from '@iconify/react';

const Home = () => {
  return (
    <div className="flex flex-col w-full pb-20">

            <div
        className="w-full h-[600px] bg-cover bg-center relative flex items-center justify-center"
        style={{ backgroundImage: 'url("/library-bg.png")' }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

                <div className="relative z-10 w-full max-w-2xl px-6">
          <div className="flex w-full bg-white rounded-md overflow-hidden shadow-lg">
            <div className="pl-4 flex items-center justify-center text-gray-400">
              <Icon icon="ph:magnifying-glass" className="text-xl" />
            </div>
            <input
              type="text"
              placeholder="Search"
              className="flex-grow py-4 px-4 focus:outline-none text-gray-700"
            />
            <button className="bg-primary text-white px-8 flex items-center justify-center hover:bg-pink-700 transition-colors">
              <Icon icon="ph:magnifying-glass" className="text-xl" />
            </button>
          </div>
        </div>
      </div>

            <div className="max-w-7xl mx-auto px-10 py-16 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="flex flex-col space-y-2">
            <Icon icon="ph:truck-light" className="text-4xl text-gray-700" />
            <h3 className="font-semibold text-gray-800">Fast & Reliable Shipping</h3>
            <p className="text-xs text-gray-400 leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo.</p>
          </div>
                    <div className="flex flex-col space-y-2">
            <Icon icon="ph:credit-card-light" className="text-4xl text-gray-700" />
            <h3 className="font-semibold text-gray-800">Secure Payment</h3>
            <p className="text-xs text-gray-400 leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo.</p>
          </div>
                    <div className="flex flex-col space-y-2">
            <Icon icon="ph:arrow-u-up-left-light" className="text-4xl text-gray-700" />
            <h3 className="font-semibold text-gray-800">Easy Returns</h3>
            <p className="text-xs text-gray-400 leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo.</p>
          </div>
                    <div className="flex flex-col space-y-2">
            <Icon icon="ph:headset-light" className="text-4xl text-gray-700" />
            <h3 className="font-semibold text-gray-800">24/7 Customer Support</h3>
            <p className="text-xs text-gray-400 leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo.</p>
          </div>
        </div>
      </div>

            <div className="bg-[#2A2333] w-full py-16">
        <div className="max-w-7xl mx-auto px-10 text-center">
          <h2 className="text-white text-2xl font-semibold mb-2">Best Seller</h2>
          <p className="text-gray-400 text-sm mb-10 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo.
          </p>
                    <div className="flex justify-between items-end gap-4 overflow-x-auto pb-4 hide-scrollbar">
            <img src="/93e9747c9160601f7f3a7a57420103fe4025b18a.png" alt="Book 1" className="h-[200px] object-cover rounded shadow-md" />
            <img src="/0d3a1ade0d5cf7e267b48d4ad0b355bac73a3db0.jpg" alt="Book 2" className="h-[230px] object-cover rounded shadow-md" />
            <img src="/e7a63dace18f214af63005731d2c8a3964cc30ae.png" alt="Book 3" className="h-[200px] object-cover rounded shadow-md" />
            <img src="/6d9d091de0e9c20b618cba0b9f935885da4cdb82.jpg" alt="Book 4" className="h-[230px] object-cover rounded shadow-md" />
            <img src="/28aba63bdc086aa49f1169be9ff5208128b5a8af.jpg" alt="Book 5" className="h-[260px] object-cover rounded shadow-md border-2 border-primary" />
            <img src="/71cd2100a54a321ee4e0f9170a9485f8f2d1f3d2.jpg" alt="Book 6" className="h-[230px] object-cover rounded shadow-md" />
            <img src="/03e6a888f25ecc86e317e35c9f91c8c30c64b35e.jpg" alt="Book 7" className="h-[200px] object-cover rounded shadow-md" />
            <img src="/84c641b61f0b01a81c58e362400f0110095da7e8.png" alt="Book 8" className="h-[230px] object-cover rounded shadow-md" />
          </div>

          <button className="mt-12 bg-primary text-white px-8 py-2.5 rounded-md font-medium hover:bg-pink-700 transition-colors">
            Shop now
          </button>
        </div>
      </div>

            <div className="max-w-7xl mx-auto px-10 py-16 w-full">
        <div className="flex justify-between items-start mb-10">
          <div className="max-w-lg">
            <h2 className="text-2xl font-semibold mb-2">Flash Sale</h2>
            <p className="text-gray-400 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo.
            </p>
          </div>
                    <div className="w-20 h-20 rounded-full border-2 border-gray-200 flex items-center justify-center relative">
            <div className="absolute top-0 right-0 w-full h-full border-t-2 border-r-2 border-primary rounded-full transform rotate-45"></div>
            <span className="font-semibold text-sm">30:00:00</span>
          </div>
        </div>

                <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
                    <button className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-400 hidden md:flex">
            <Icon icon="ph:caret-left" />
          </button>

                    <div className="bg-[#382E45] rounded-lg p-6 flex gap-6 text-white w-full max-w-lg">
            <img src="/93e9747c9160601f7f3a7a57420103fe4025b18a.png" alt="Rich Dad" className="w-32 object-cover rounded shadow-md bg-gray-500" />
            <div className="flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-semibold text-lg">Rich Dad And Poor Dad</h3>
                <p className="text-gray-400 text-xs mt-1">Author: Robert T. Kiyosaki</p>
                <div className="flex items-center text-xs mt-2 text-yellow-400 space-x-1">
                  <Icon icon="ph:star-fill" /><Icon icon="ph:star-fill" /><Icon icon="ph:star-fill" /><Icon icon="ph:star-fill" /><Icon icon="ph:star-half-fill" />
                  <span className="text-gray-400 ml-2">(120 Reviews) Rate: 4.2</span>
                </div>
                <div className="flex items-center space-x-3 mt-3">
                  <span className="text-gray-400 line-through text-sm">$45.00</span>
                  <span className="text-xl font-bold">$30.00</span>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-xs text-gray-400 mb-1">4 books left</p>
                <div className="w-full bg-gray-600 h-1.5 rounded-full mb-3">
                  <div className="bg-orange-400 h-1.5 rounded-full w-[20%]"></div>
                </div>
                <div className="flex justify-end">
                  <button className="bg-primary text-white p-2 rounded hover:bg-pink-700 transition">
                    <Icon icon="ph:shopping-cart-simple-fill" className="text-lg" />
                  </button>
                </div>
              </div>
            </div>
          </div>

                    <div className="bg-[#382E45] rounded-lg p-6 flex gap-6 text-white w-full max-w-lg">
            <img src="/28aba63bdc086aa49f1169be9ff5208128b5a8af.jpg" alt="Rich Dad" className="w-32 object-cover rounded shadow-md bg-gray-500" />
            <div className="flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-semibold text-lg">Rich Dad And Poor Dad</h3>
                <p className="text-gray-400 text-xs mt-1">Author: Robert T. Kiyosaki</p>
                <div className="flex items-center text-xs mt-2 text-yellow-400 space-x-1">
                  <Icon icon="ph:star-fill" /><Icon icon="ph:star-fill" /><Icon icon="ph:star-fill" /><Icon icon="ph:star-fill" /><Icon icon="ph:star-half-fill" />
                  <span className="text-gray-400 ml-2">(120 Reviews) Rate: 4.2</span>
                </div>
                <div className="flex items-center space-x-3 mt-3">
                  <span className="text-gray-400 line-through text-sm">$45.00</span>
                  <span className="text-xl font-bold">$30.00</span>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-xs text-gray-400 mb-1">4 books left</p>
                <div className="w-full bg-gray-600 h-1.5 rounded-full mb-3">
                  <div className="bg-orange-400 h-1.5 rounded-full w-[20%]"></div>
                </div>
                <div className="flex justify-end">
                  <button className="bg-primary text-white p-2 rounded hover:bg-pink-700 transition">
                    <Icon icon="ph:shopping-cart-simple-fill" className="text-lg" />
                  </button>
                </div>
              </div>
            </div>
          </div>

                    <button className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-400 hidden md:flex">
            <Icon icon="ph:caret-right" />
          </button>
        </div>
      </div>

            <div className="max-w-7xl mx-auto px-10 py-16 w-full bg-gray-50/50">
        <h2 className="text-2xl font-semibold mb-10">Recomended For You</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white rounded-lg p-6 flex gap-6 shadow-sm border border-gray-100">
            <img src="/93e9747c9160601f7f3a7a57420103fe4025b18a.png" alt="Rich Dad" className="w-32 object-cover rounded shadow-sm bg-gray-200" />
            <div className="flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-semibold text-lg text-gray-800">Rich Dad And Poor Dad</h3>
                <p className="text-gray-500 text-xs mt-1">Author: Robert T. Kiyosaki</p>
                <p className="text-gray-400 text-[10px] mt-2 leading-relaxed line-clamp-3">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo. Aliquam in justo varius, sagittis neque ut.
                </p>
                <div className="flex items-center text-[10px] mt-2 text-yellow-400 space-x-1">
                  <Icon icon="ph:star-fill" /><Icon icon="ph:star-fill" /><Icon icon="ph:star-fill" /><Icon icon="ph:star-fill" /><Icon icon="ph:star-half-fill" />
                  <span className="text-gray-400 ml-1">(120 Reviews) Rate: 4.2</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="text-xl font-bold text-gray-800">$30.00</span>
                <div className="flex items-center space-x-2">
                  <button className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-pink-700 transition flex items-center space-x-2">
                    <span>Add To Cart</span>
                    <Icon icon="ph:shopping-cart-simple" />
                  </button>
                  <button className="border border-pink-200 text-primary p-2 rounded-md hover:bg-pink-50 transition">
                    <Icon icon="ph:heart" className="text-lg" />
                  </button>
                </div>
              </div>
            </div>
          </div>

                    <div className="bg-white rounded-lg p-6 flex gap-6 shadow-sm border border-gray-100">
            <img src="/93e9747c9160601f7f3a7a57420103fe4025b18a.png" alt="Design Of Books" className="w-32 object-cover rounded shadow-sm bg-gray-200" />
            <div className="flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-semibold text-lg text-gray-800">The Design Of Books</h3>
                <p className="text-gray-500 text-xs mt-1">Author: Debbie Bomo</p>
                <p className="text-gray-400 text-[10px] mt-2 leading-relaxed line-clamp-3">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo. Aliquam in justo varius, sagittis neque ut.
                </p>
                <div className="flex items-center text-[10px] mt-2 text-yellow-400 space-x-1">
                  <Icon icon="ph:star-fill" /><Icon icon="ph:star-fill" /><Icon icon="ph:star-fill" /><Icon icon="ph:star-fill" /><Icon icon="ph:star-half-fill" />
                  <span className="text-gray-400 ml-1">(210 Reviews) Rate: 4.2</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="text-xl font-bold text-gray-800">$40.00</span>
                <div className="flex items-center space-x-2">
                  <button className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-pink-700 transition flex items-center space-x-2">
                    <span>Add To Cart</span>
                    <Icon icon="ph:shopping-cart-simple" />
                  </button>
                  <button className="border border-pink-200 text-primary p-2 rounded-md hover:bg-pink-50 transition">
                    <Icon icon="ph:heart" className="text-lg" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;
