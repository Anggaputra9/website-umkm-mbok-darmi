import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { MenuItem } from './MenuItem';

const Menu = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    axios.get('http://localhost:3001/menu') // Ganti dengan URL backend kamu
      .then(res => setMenuItems(res.data))
      .catch(err => console.error('Gagal memuat menu:', err));
  }, []);

  return (
    <section id="menu" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#222] mb-4">Menu Favorit Kami</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Nikmati berbagai pilihan ayam geprek dan kremes dengan bumbu rahasia khas Mbok Darmi yang bikin ketagihan!
          </p>
        </div>


        <div className="flex justify-center">
          <div className="grid grid-cols-[repeat(auto-fit,_minmax(275px,_1fr))] justify-items-center gap-8 gap-y-10 max-w-6xl w-full">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 min-h-[400px] flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    {item.isPopular && (
                      <div className="absolute top-0 right-0 bg-[#D62828] text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                        POPULER
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-[#222] mb-2">{item.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                  </div>
                </div>
                <div className="px-4 pb-4 flex justify-between items-center mt-auto">
                  <p className="font-bold text-[#D62828] text-lg">Rp {item.price.toLocaleString()}</p>
                  <a
                    href={`https://wa.me/085712345678?text=Halo, saya mau pesan ${item.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#F7C948] hover:bg-[#e6ba42] text-[#222] font-medium py-2 px-4 rounded-full text-sm transition-all duration-300"
                  >
                    Pesan
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>


        <div className="mt-12 flex justify-center">
          <div className="bg-[#F7C948] bg-opacity-20 border border-[#F7C948] rounded-lg p-6 max-w-2xl">
            <h3 className="font-bold text-lg text-[#222] mb-3">Catatan Menu:</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Semua menu tersedia untuk dine-in dan take away</li>
              <li>Level kepedasan bisa disesuaikan (level 1-5)</li>
              <li>Harga dapat berubah sewaktu-waktu</li>
              <li>Untuk pesanan besar, harap hubungi kami minimal 2 jam sebelumnya</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
