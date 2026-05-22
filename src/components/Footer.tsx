import React from 'react';
import { Facebook, Instagram, Share2 } from 'lucide-react';
import { BUSINESS_INFO } from '../utils/constants';

const Footer = () => {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: BUSINESS_INFO.name,
          text: BUSINESS_INFO.description,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      const shareUrl = `https://wa.me/?text=${encodeURIComponent(
        `${BUSINESS_INFO.name} - ${BUSINESS_INFO.description} ${window.location.href}`
      )}`;
      window.open(shareUrl, '_blank');
    }
  };

  return (
    <footer className="bg-[#222] text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between mb-8">
          <div className="mb-8 md:mb-0">
            <h3 className="text-2xl font-bold mb-4">{BUSINESS_INFO.name}</h3>
            <p className="max-w-md text-gray-400 mb-4">{BUSINESS_INFO.description}</p>
            <p className="flex items-start gap-2 text-gray-400">
              <span>📍</span>
              <span>{BUSINESS_INFO.address}</span>
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Ikuti Kami</h4>
            <div className="flex gap-4">
              <a 
                href="#" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white bg-opacity-10 hover:bg-opacity-20 p-3 rounded-full transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="#" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white bg-opacity-10 hover:bg-opacity-20 p-3 rounded-full transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <button 
                onClick={handleShare}
                className="bg-white bg-opacity-10 hover:bg-opacity-20 p-3 rounded-full transition-all duration-300"
                aria-label="Share"
              >
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 mt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Ayam Geprek & Kremes Mbok Darmi. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Kebijakan Privasi</a>
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;