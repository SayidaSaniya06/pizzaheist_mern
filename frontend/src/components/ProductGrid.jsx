import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({ products }) {
  // Display message if product list is empty
  if (!products || products.length === 0)
    return <p className="text-gray-500 text-center">No products available in this category.</p>;

  return (
    // Container for the product cards
    <div className="flex flex-col space-y-6">
      {products.map(p => (
        // Render each product using ProductCard
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  );
}
