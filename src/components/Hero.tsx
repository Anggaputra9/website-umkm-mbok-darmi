import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../utils/constants';

const Hero = () => {
  return (
    <div className="relative h-screen min-h-[500px] overflow-hidden">
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url(https://images.pexels.com/photos/6210876/pexels-photo-6210876.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1)'
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center items-center text-center px-4">
        <div className="animate-fadeIn">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            {BUSINESS_INFO.name}
          </h1>
          <p className="text-xl md:text-2xl text-[#F7C948] font-medium mb-6">
            {BUSINESS_INFO.tagline}
          </p>
          <p className="text-white text-lg md:text-xl max-w-2xl mx-auto mb-10">
            {BUSINESS_INFO.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#menu" 
              className="bg-[#FFDD00] hover:bg-[#DDDDDD] text-white font-medium py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <span>Lihat Menu</span>
              <ArrowRight size={18} />
            </a>
            <a 
              href={`https://wa.me/${BUSINESS_INFO.phone}`}
              target="_blank"
              rel="noopener noreferrer" 
              className="bg-white hover:bg-gray-100 text-[#222] font-medium py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Order via WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <p className="text-white text-sm mb-2">Scroll</p>
        <svg 
          className="w-6 h-6 text-white" 
          fill="none" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth="2" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;