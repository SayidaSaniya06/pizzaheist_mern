import React from 'react';
import heroOne from '../assets/hero-1.png';
import heroTwo from '../assets/hero-2.png';
import heroThree from '../assets/hero-3.png';

/*
 - Hero Component
 - Displays a horizontal scrollable hero/banner section with promotional images.
 - Adjusts layout for mobile (scrollable) and larger screens (static grid).
 */
export default function Hero() {
  return (
    // Container for horizontal scroll on mobile and proper spacing
    <div className="flex justify-center gap-4 px-4 mt-5 overflow-x-auto sm:overflow-x-visible">
      {/* Inner container for hero images */}
      <div className="flex sm:justify-center gap-4">
        {/* Individual hero images */}
        <img 
          src={heroOne} 
          alt="Hero one" 
          className="w-72 sm:w-1/4 h-auto object-cover rounded-lg flex-shrink-0" 
        />
        <img 
          src={heroTwo} 
          alt="Hero two" 
          className="w-72 sm:w-1/4 h-auto object-cover rounded-lg flex-shrink-0" 
        />
        <img 
          src={heroThree} 
          alt="Hero three" 
          className="w-72 sm:w-1/4 h-auto object-cover rounded-lg flex-shrink-0" 
        />
      </div>
    </div>
  );
}
