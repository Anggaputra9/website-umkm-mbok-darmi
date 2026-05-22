import React from 'react';
import { MapPin, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../utils/constants';

const Location = () => {
  return (
    <section id="location" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#222] mb-4">Lokasi & Jam Buka</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Temukan Ayam Geprek & Kremes Mbok Darmi di pusat kuliner Kembaran, Purwokerto
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/2">
            <div className="bg-white rounded-lg overflow-hidden shadow-md h-full">
              <div className="h-72 md:h-96 w-full">
                <iframe 
                  src={BUSINESS_INFO.mapUrl}
                  className="w-full h-full border-0" 
                  allowFullScreen 
                  loading="lazy"
                  title="Google Maps Location"
                ></iframe>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <div className="bg-white rounded-lg shadow-md p-8 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-3 mb-6">
                  <MapPin size={24} className="text-[#D62828] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-xl text-[#222] mb-2">Alamat</h3>
                    <p className="text-gray-700">{BUSINESS_INFO.address}</p>
                    <p className="text-gray-600 mt-2">
                      Lokasi strategis di jalan utama Kembaran, dekat dengan pusat perbelanjaan dan area perkantoran.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 mb-6">
                  <Clock size={24} className="text-[#D62828] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-xl text-[#222] mb-2">Jam Operasional</h3>
                    <p className="text-gray-700">{BUSINESS_INFO.hours}</p>
                    <p className="text-gray-600 mt-2">
                      Buka setiap hari termasuk hari libur dan tanggal merah.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#F7C948] bg-opacity-20 rounded-lg p-6 mt-6">
                <h3 className="font-bold text-lg text-[#222] mb-3">Informasi Tambahan:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Tersedia area parkir motor dan mobil</li>
                  <li>Ruang makan AC dan non-AC</li>
                  <li>Wi-Fi gratis untuk pelanggan</li>
                  <li>Dapat menerima reservasi untuk acara</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;