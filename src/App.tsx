import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Location from './components/Location';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { BUSINESS_INFO } from './utils/constants';

function App() {
  useEffect(() => {
    // Update document title for SEO
    document.title = "Ayam Geprek Mbok Darmi – Kembaran Purwokerto";
    
    // Add meta description for SEO
    const metaDescription = document.createElement('meta');
    metaDescription.name = 'description';
    metaDescription.content = 'Warung Ayam Geprek & Kremes terenak di Kembaran, bisa pesan via WhatsApp. Cek menu & lokasi sekarang!';
    document.head.appendChild(metaDescription);
    
    // Add Open Graph tags
    const ogTitle = document.createElement('meta');
    ogTitle.property = 'og:title';
    ogTitle.content = 'Ayam Geprek Mbok Darmi – Kembaran Purwokerto';
    document.head.appendChild(ogTitle);
    
    const ogDescription = document.createElement('meta');
    ogDescription.property = 'og:description';
    ogDescription.content = BUSINESS_INFO.description;
    document.head.appendChild(ogDescription);
    
    const ogImage = document.createElement('meta');
    ogImage.property = 'og:image';
    ogImage.content = 'https://images.pexels.com/photos/6210876/pexels-photo-6210876.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1';
    document.head.appendChild(ogImage);
    
    // Add WhatsApp-specific meta tags
    const waTitle = document.createElement('meta');
    waTitle.property = 'og:site_name';
    waTitle.content = BUSINESS_INFO.name;
    document.head.appendChild(waTitle);
    
    return () => {
      // Clean up added meta tags on component unmount
      document.head.removeChild(metaDescription);
      document.head.removeChild(ogTitle);
      document.head.removeChild(ogDescription);
      document.head.removeChild(ogImage);
      document.head.removeChild(waTitle);
    };
  }, []);

  return (
    <div className="font-[Nunito,sans-serif]">
      <Header />
      <Hero />
      <Menu />
      <Location />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;