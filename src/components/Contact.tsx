import React from 'react';
import { Phone, MessageCircle, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../utils/constants';

const Contact = () => {
  return (
    <section className="py-16 bg-[#D62828] text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Hubungi Kami</h2>
          <p className="max-w-2xl mx-auto opacity-90">
            Pesan langsung melalui WhatsApp atau hubungi kami untuk reservasi dan informasi lebih lanjut
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white bg-opacity-10 rounded-lg p-6 flex flex-col items-center text-center hover:bg-opacity-15 transition-all duration-300">
              <Phone size={40} className="mb-4" />
              <h3 className="font-bold text-xl mb-2">Telepon/WhatsApp</h3>
              <p className="opacity-90 mb-4">Hubungi atau pesan via WhatsApp</p>
              <a 
                href={`https://wa.me/${BUSINESS_INFO.phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline hover:text-[#F7C948] transition-colors"
              >
                {BUSINESS_INFO.phone}
              </a>
            </div>

            <div className="bg-white bg-opacity-10 rounded-lg p-6 flex flex-col items-center text-center hover:bg-opacity-15 transition-all duration-300">
              <MessageCircle size={40} className="mb-4" />
              <h3 className="font-bold text-xl mb-2">Pesan Online</h3>
              <p className="opacity-90 mb-4">Pesan melalui aplikasi online favorit</p>
              <div className="flex gap-4 mt-2">
                <a 
                  href="#" 
                  className="bg-white text-[#D62828] rounded-full p-2 hover:bg-[#F7C948] transition-colors"
                  aria-label="GoFood"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                  </svg>
                </a>
                <a 
                  href="#" 
                  className="bg-white text-[#D62828] rounded-full p-2 hover:bg-[#F7C948] transition-colors"
                  aria-label="GrabFood"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                    <line x1="9" y1="9" x2="9.01" y2="9"></line>
                    <line x1="15" y1="9" x2="15.01" y2="9"></line>
                  </svg>
                </a>
              </div>
            </div>

            <div className="bg-white bg-opacity-10 rounded-lg p-6 flex flex-col items-center text-center hover:bg-opacity-15 transition-all duration-300">
              <Clock size={40} className="mb-4" />
              <h3 className="font-bold text-xl mb-2">Jam Operasional</h3>
              <p className="opacity-90 mb-4">Buka setiap hari</p>
              <p className="font-bold">{BUSINESS_INFO.hours}</p>
            </div>
          </div>

          <div className="mt-12 bg-white bg-opacity-10 rounded-lg p-8">
            <h3 className="font-bold text-xl mb-6 text-center">Pesan Sekarang!</h3>
            
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <a 
                href={`https://wa.me/${BUSINESS_INFO.phone}?text=Halo, saya mau pesan Ayam Geprek`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#F7C948] hover:bg-[#e6ba42] text-[#222] font-bold py-4 px-8 rounded-full transition-all duration-300 text-center flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                <span>Pesan Ayam Geprek</span>
              </a>
              
              <a 
                href={`https://wa.me/${BUSINESS_INFO.phone}?text=Halo, saya mau pesan Ayam Kremes`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-gray-100 text-[#222] font-bold py-4 px-8 rounded-full transition-all duration-300 text-center flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                <span>Pesan Ayam Kremes</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;