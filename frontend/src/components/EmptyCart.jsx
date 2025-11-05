import React from 'react';
import cartEmpty from '../assets/cart-empty.png';

export default function EmptyCart() {
  return (
    <>
      {/* Cart Section Title */}
      <h1 className='pl-3 font-semibold text-lg'>Cart</h1>

      {/* Empty Cart Placeholder */}
      <div className='flex flex-col items-center justify-center'>
        {/* Image representing empty cart */}
        <img src={cartEmpty} alt="cartEmpty" />

        {/* Informative message */}
        <h2 className='font-bold'>Your cart is empty</h2>
        <p className='text-gray-500 text-wrap'>
          Looks like you haven't made your choice yet.
        </p>
      </div>
    </>
  );
}
