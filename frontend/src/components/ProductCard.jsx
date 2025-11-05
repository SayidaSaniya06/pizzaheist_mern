import React, { useContext } from 'react';
import { GoPlus } from "react-icons/go";

export default function ProductCard({ product }) {

  return (
    <div className="bg-white rounded-xl shadow-md flex items-center justify-between p-4 hover:shadow-lg transition-shadow ">
      {/* Image Section */}
      <div className="flex items-center space-x-4">
        <div className="relative w-24 h-24 flex-shrink-0">
          {product.badgeText && (
            <div className="absolute top-1 left-1 bg-orange-500 text-white text-[10px] px-2 py-[2px] rounded">
              {product.badgeText}
            </div>
          )}
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover rounded-lg"
          />
        </div>

        {/* Details Section */}
        <div>
          <div className="font-semibold text-lg">{product.name}</div>
          <div className="mt-1 flex items-center space-x-2">
            {product.oldPrice > 0 && (
              <span className="text-gray-400 line-through text-sm">₹{product.oldPrice}</span>
            )}
            <span className="text-orange-600 font-bold text-base">₹{product.newPrice}</span>
          </div>
        </div>
      </div>

      {/* Add Button */}
      <button
        className="border-orange-500 border-2 flex items-center gap-1 text-orange-500 px-4 py-2 rounded-lg hover:bg-orange-600 hover:border-white hover:text-white transition-colors"
      >
        ADD <GoPlus />
      </button>
    </div>
  );
}
