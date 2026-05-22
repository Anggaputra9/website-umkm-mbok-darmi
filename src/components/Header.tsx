import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../utils/constants';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center">
          <h1 className={`font-bold transition-all duration-300 ${
            isScrolled ? 'text-[#222] text-xl' : 'text-white text-2xl'
          }`}>
            Mbok Darmi
          </h1>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className={`p-2 rounded-md ${
              isScrolled ? 'text-[#222]' : 'text-white'
            }`}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <a 
            href="#menu" 
            className={`font-medium transition-colors duration-300 ${
              isScrolled ? 'text-[#222] hover:text-[#D62828]' : 'text-white hover:text-[#F7C948]'
            }`}
          >
            Menu
          </a>
          <a 
            href="#location" 
            className={`font-medium transition-colors duration-300 ${
              isScrolled ? 'text-[#222] hover:text-[#D62828]' : 'text-white hover:text-[#F7C948]'
            }`}
          >
            Lokasi
          </a>
          <a 
            href={`https://wa.me/${BUSINESS_INFO.phone}`} 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#D62828] hover:bg-[#b52121] text-white font-medium py-2 px-4 rounded-full transition-all duration-300 transform hover:scale-105"
          >
            <Phone size={16} />
            <span>Order Sekarang</span>
          </a>
        </nav>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg py-4">
          <div className="container mx-auto px-4 flex flex-col space-y-4">
            <a 
              href="#menu" 
              onClick={toggleMenu}
              className="font-medium text-[#222] hover:text-[#D62828] py-2"
            >
              Menu
            </a>
            <a 
              href="#location" 
              onClick={toggleMenu}
              className="font-medium text-[#222] hover:text-[#D62828] py-2"
            >
              Lokasi
            </a>
            <a 
              href={`https://wa.me/${BUSINESS_INFO.phone}`} 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#D62828] hover:bg-[#b52121] text-white font-medium py-3 px-4 rounded-full transition-all duration-300"
            >
              <Phone size={18} />
              <span>Order Sekarang</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;