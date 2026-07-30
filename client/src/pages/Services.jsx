import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, Sparkles, Droplet } from 'lucide-react';

const Services = () => {
  const serviceCategories = [
    {
      title: "Hair Care",
      icon: <Scissors className="w-6 h-6" />,
      items: [
        { name: "Advanced Hair Cut", price: "₹499", time: "45 mins", desc: "Expert styling tailored to your face shape." },
        { name: "Global Hair Color", price: "₹2499", time: "120 mins", desc: "Premium ammonia-free coloring." },
        { name: "Keratin Treatment", price: "₹3999", time: "180 mins", desc: "Frizz-free, smooth, and shiny hair." },
        { name: "Hair Spa", price: "₹999", time: "60 mins", desc: "Deep conditioning and scalp massage." }
      ]
    },
    {
      title: "Skin & Beauty",
      icon: <Sparkles className="w-6 h-6" />,
      items: [
        { name: "Signature Facial", price: "₹1499", time: "60 mins", desc: "Rejuvenating facial for glowing skin." },
        { name: "Bridal Makeup", price: "₹4999", time: "180 mins", desc: "Complete bridal makeover package." },
        { name: "Threading & Waxing", price: "from ₹99", time: "30 mins", desc: "Gentle and hygienic hair removal." },
        { name: "Manicure & Pedicure", price: "₹899", time: "60 mins", desc: "Luxury nail care and massage." }
      ]
    },
    {
      title: "Spa & Wellness",
      icon: <Droplet className="w-6 h-6" />,
      items: [
        { name: "Swedish Massage", price: "₹1999", time: "60 mins", desc: "Relaxing full body massage." },
        { name: "Deep Tissue Massage", price: "₹2499", time: "60 mins", desc: "Relieves severe tension in muscle." },
        { name: "Aromatherapy", price: "₹2199", time: "60 mins", desc: "Essential oil wellness therapy." },
        { name: "Body Polishing", price: "₹2999", time: "90 mins", desc: "Exfoliation and hydration for soft skin." }
      ]
    }
  ];

  return (
    <div className="bg-luxury-black min-h-screen pb-20">
      {/* Hero */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden mb-16">
        <div className="absolute inset-0 z-0">
          <img src="/images/salon1.jpg" alt="Salon Services" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4 mt-20">
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-luxury-gold mb-4">Our Services</h1>
          <p className="text-luxury-white text-lg font-poppins max-w-2xl mx-auto">Discover our premium range of hair, skin, and wellness treatments.</p>
        </div>
      </section>

      {/* Services Menu */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {serviceCategories.map((category, idx) => (
          <div key={idx} className="mb-20">
            <div className="flex items-center gap-4 mb-8 pb-4 border-b border-luxury-gold/30">
              <div className="bg-luxury-gold text-luxury-black p-3 rounded-full">
                {category.icon}
              </div>
              <h2 className="text-3xl font-playfair text-luxury-white">{category.title}</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {category.items.map((item, i) => (
                <div key={i} className="glass-panel p-6 rounded-2xl flex justify-between items-center group hover:border-luxury-gold/50 transition-colors">
                  <div>
                    <h3 className="text-xl font-playfair font-bold text-luxury-white mb-1 group-hover:text-luxury-gold transition-colors">{item.name}</h3>
                    <p className="text-sm text-gray-400 font-poppins mb-2">{item.desc}</p>
                    <span className="text-xs text-luxury-gold/70 uppercase tracking-widest">{item.time}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-playfair text-luxury-gold font-bold mb-2">{item.price}</p>
                    <Link to="/book" className="text-sm font-semibold text-luxury-white hover:text-luxury-gold transition-colors underline underline-offset-4 decoration-luxury-gold/50">Book Now</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      {/* CTA */}
      <section className="mt-12 text-center bg-luxury-gray-dark py-16 px-4">
        <h2 className="text-3xl font-playfair text-luxury-white mb-4">Not sure what you need?</h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">Book a free consultation with our expert stylists to find the perfect treatment tailored just for you.</p>
        <Link to="/book" className="btn-gold">Book Consultation</Link>
      </section>
    </div>
  );
};

export default Services;
