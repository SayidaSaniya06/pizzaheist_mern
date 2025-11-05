import React from "react";
import { CiSearch } from "react-icons/ci";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full sm:w-3/4 md:w-2/3 lg:w-1/2 mb-4 sm:mb-0 mx-auto">
      {/* Search Icon */}
      <CiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-xl" />

      {/* Input Field */}
      <input
        type="text"
        className="w-full pl-10 pr-4 py-2 border-none rounded-md focus:outline-none bg-stone-100 placeholder:font-normal placeholder:text-stone-600"
        placeholder="Search for products..."
      />
    </div>
  );
}
