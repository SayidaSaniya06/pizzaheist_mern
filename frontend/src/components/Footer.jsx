import React from 'react';
import dilevry from '../assets/delivery.svg';
import payment from '../assets/payment.svg';
import support from '../assets/support.svg';
import { AiFillInstagram } from "react-icons/ai";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 py-6">
      <div className="container flex flex-col items-center justify-between mx-auto px-4 text-center text-white">
      {/* Footer First Section */}
      <div className='flex flex-col md:flex-row justify-between border-b border-gray-600 pb-5 w-full gap-6 md:gap-0'>
        <div className='flex items-center flex-col'>
          <img src={dilevry} alt="Free Dilevry" />
          <h2>Free delivery</h2>
          <p className='text-gray-300 text-sm'>Delivery happens within: 30-60 minutes</p>
        </div>
        <div className='flex items-center flex-col'>
          <img src={payment} alt="Free Dilevry" />
          <h2>Payment options</h2>
          <p className='text-gray-300 text-sm'>Cash on delivery and online payment</p>
        </div>
        <div className='flex items-center flex-col'>
          <img src={support} alt="Free Dilevry" />
          <h2>Customer support</h2>
          <p className='text-gray-300 text-sm'>pizzaheist.com@gmail.com</p>
        </div>
        </div>
        {/* Footer Second Section */}
        <div className='flex flex-col items-center gap-2 justify-between border-b border-gray-600 py-5 w-full'>
        <h1 className='text-gray-300 text-sm tracking-wide'>STORE DETAILS</h1>
        <p className='font-medium'>Pizza Heist</p>  
        <p>Pukhrayan Kanpur Dehat Uttar Pradesh</p>
        </div> 
        {/* Footer Third Section */}
        <div className='flex flex-col items-center justify-between pt-5'>
          <h1 className='text-gray-300 text-sm tracking-wide'>FOLLOW US</h1>
          <p className=''><AiFillInstagram className='text-white inline' /> Instagram</p>
        </div>
      </div>
    </footer>
  );
}
