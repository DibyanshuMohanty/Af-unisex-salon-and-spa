import React from 'react';
import { Award, Heart, Shield } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-luxury-black min-h-screen">
      {/* Hero */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/salon4.jpg" alt="Salon Interior" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4 mt-20">
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-luxury-gold mb-4">Our Story</h1>
          <p className="text-luxury-white text-lg font-poppins max-w-2xl mx-auto">Redefining luxury beauty and wellness.</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-playfair text-luxury-white mb-6">A Legacy of <span className="text-luxury-gold">Elegance</span></h2>
            <p className="text-gray-400 font-poppins mb-6 leading-relaxed">
              Founded over a decade ago, AF Unisex Salon & Spa has been at the forefront of the beauty industry in Bengaluru. We believe that everyone deserves to feel confident and beautiful in their own skin.
            </p>
            <p className="text-gray-400 font-poppins leading-relaxed mb-8">
              Our sanctuary is designed to provide you with an escape from the bustling city. From the moment you step through our doors, you are treated to a world-class experience, utilizing premium international products and the latest techniques.
            </p>
            <div className="flex gap-4">
               <div className="text-center p-4 bg-luxury-gray-dark rounded-xl border border-white/5">
                 <h4 className="text-luxury-gold text-3xl font-bold font-playfair">10+</h4>
                 <p className="text-xs text-gray-400 uppercase mt-1">Years Exp</p>
               </div>
               <div className="text-center p-4 bg-luxury-gray-dark rounded-xl border border-white/5">
                 <h4 className="text-luxury-gold text-3xl font-bold font-playfair">5k+</h4>
                 <p className="text-xs text-gray-400 uppercase mt-1">Happy Clients</p>
               </div>
            </div>
          </div>
          <div className="relative">
            <img src="/images/salon1.jpg" alt="Stylist at work" className="rounded-2xl shadow-2xl border border-luxury-gold/20" />
            <div className="absolute -bottom-8 -left-8 bg-luxury-gold text-luxury-black p-8 rounded-2xl max-w-xs shadow-xl hidden md:block">
              <p className="font-playfair font-bold text-xl mb-2">"Style is a reflection of your attitude and your personality."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-luxury-gray-dark px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-playfair text-luxury-gold mb-16">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8">
              <Award className="w-12 h-12 text-luxury-gold mx-auto mb-6" />
              <h3 className="text-2xl font-playfair mb-4">Excellence</h3>
              <p className="text-gray-400">We never compromise on quality. Our stylists undergo continuous training to master the latest global trends.</p>
            </div>
            <div className="p-8">
              <Heart className="w-12 h-12 text-luxury-gold mx-auto mb-6" />
              <h3 className="text-2xl font-playfair mb-4">Passion</h3>
              <p className="text-gray-400">Hair and beauty isn't just our job, it's our passion. We pour our hearts into making you look and feel incredible.</p>
            </div>
            <div className="p-8">
              <Shield className="w-12 h-12 text-luxury-gold mx-auto mb-6" />
              <h3 className="text-2xl font-playfair mb-4">Integrity</h3>
              <p className="text-gray-400">Honest pricing, transparent consultations, and a commitment to using safe, ethical products.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
