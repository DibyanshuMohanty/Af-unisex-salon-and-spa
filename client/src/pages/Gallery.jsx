import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';

const Gallery = () => {
  const images = [
    "/images/salon1.jpg",
    "/images/salon2.jpg",
    "/images/salon3.jpg",
    "/images/salon4.jpg",
    "/images/gallery5.jpg",
    "/images/gallery6.jpg",
    "/images/gallery7.jpg",
    "/images/gallery8.jpg",
    "/images/gallery9.jpg"
  ];

  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="bg-luxury-black min-h-screen pb-20">
      {/* Hero */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden mb-16">
        <div className="absolute inset-0 z-0">
          <img src="/images/salon2.jpg" alt="Salon Gallery" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4 mt-20">
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-luxury-gold mb-4">Our Gallery</h1>
          <p className="text-luxury-white text-lg font-poppins max-w-2xl mx-auto">Take a glimpse into our world of luxury transformations.</p>
        </div>
      </section>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((src, idx) => (
            <div key={idx} className="relative group overflow-hidden rounded-2xl cursor-pointer h-80" onClick={() => setSelectedImg(src)}>
              <img src={src} alt={`Gallery image ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-luxury-black/0 group-hover:bg-luxury-black/40 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <Maximize2 className="text-luxury-gold w-10 h-10" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImg && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setSelectedImg(null)}>
          <button className="absolute top-8 right-8 text-white hover:text-luxury-gold transition-colors" onClick={() => setSelectedImg(null)}>
            <X className="w-10 h-10" />
          </button>
          <img src={selectedImg} alt="Enlarged view" className="max-w-full max-h-[90vh] rounded-lg shadow-2xl" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
};

export default Gallery;
