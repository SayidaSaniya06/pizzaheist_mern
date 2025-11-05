import React from 'react';
import logo from '../assets/logo.png';
import { FiShoppingBag } from "react-icons/fi";
import { BiCategory } from "react-icons/bi";
import { IoPersonOutline } from "react-icons/io5";
import SearchBar from '../components/SearchBar';

export default function Header() {
  return (
    <>
      {/* Header Top Section */}
      <header className="bg-white shadow-sm py-4 sticky top-0 z-40">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-10">
          
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img src={logo} alt="Pizza Heist Logo" className="w-12 h-12 rounded-md" />
            <div className="text-xl font-semibold text-nowrap">Pizza Heist</div>
          </div>

          {/* Search bar */}
          <div className="hidden sm:block w-full sm:w-[600px] md:w-[700px]">
            <SearchBar />
          </div>

          {/* Icons for large screens */}
          <div className="hidden sm:flex items-center space-x-6 text-gray-700 text-base">
            <button className="flex items-center space-x-1 hover:bg-stone-100 px-3 py-2 hover:rounded-full">
              <BiCategory className="text-lg mr-1" />
              <span>Category</span>
            </button>

            <button className="flex items-center space-x-1 hover:bg-stone-100 px-3 py-2 hover:rounded-full relative">
              <FiShoppingBag className="text-lg mr-1" />
              <span>Cart</span>
            </button>

            <button className="flex items-center space-x-1 hover:bg-stone-100 px-3 py-2 hover:rounded-full">
              <IoPersonOutline className="text-lg mr-1" />
              <span>Account</span>
            </button>
          </div>
        </div>
      </header>

      {/* Bottom Navigation for mobile */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-3 shadow-md z-50">
        <button className="flex flex-col items-center text-gray-700">
          <BiCategory className="text-2xl" />
          <span className="text-xs">Category</span>
        </button>

        <button className="flex flex-col items-center text-gray-700 relative">
          <FiShoppingBag className="text-2xl" />
          <span className="text-xs">Cart</span>
        </button>

        <button className="flex flex-col items-center text-gray-700">
          <IoPersonOutline className="text-2xl" />
          <span className="text-xs">Account</span>
        </button>
      </div>
    </>
  );
}
