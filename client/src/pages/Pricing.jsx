import React from 'react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const plans = [
    {
      name: "Silver Member",
      price: "₹4,999",
      period: "/ month",
      desc: "Perfect for regular grooming and maintenance.",
      features: [
        "2 Haircuts & Styling",
        "1 Basic Facial",
        "10% off on all products",
        "Priority Booking",
        "Complimentary Beverages"
      ]
    },
    {
      name: "Gold Member",
      price: "₹9,999",
      period: "/ month",
      isPopular: true,
      desc: "Our most popular package for complete care.",
      features: [
        "Unlimited Haircuts",
        "2 Signature Facials",
        "1 Spa/Massage Session",
        "20% off on all products",
        "VIP Lounge Access",
        "Free Consultations"
      ]
    },
    {
      name: "Platinum Elite",
      price: "₹19,999",
      period: "/ month",
      desc: "The ultimate luxury salon experience.",
      features: [
        "Unlimited Services (Hair & Skin)",
        "Weekly Spa Sessions",
        "30% off on all products",
        "Personal Dedicated Stylist",
        "Valet Parking",
        "Bring a Guest (1/month)"
      ]
    }
  ];

  return (
    <div className="bg-luxury-black min-h-screen pb-20">
      {/* Hero */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden mb-16">
        <div className="absolute inset-0 z-0">
          <img src="/images/salon2.jpg" alt="Pricing" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4 mt-20">
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-luxury-gold mb-4">Memberships</h1>
          <p className="text-luxury-white text-lg font-poppins max-w-2xl mx-auto">Exclusive perks, priority access, and unparalleled luxury.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div key={idx} className={`glass-panel rounded-3xl p-8 relative transition-all duration-300 hover:-translate-y-2 ${plan.isPopular ? 'border-luxury-gold shadow-[0_0_30px_rgba(212,175,55,0.15)]' : 'border-white/10'}`}>
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-luxury-gold text-luxury-black px-4 py-1 rounded-full text-sm font-bold tracking-wide">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-2xl font-playfair text-luxury-white mb-2">{plan.name}</h3>
              <p className="text-gray-400 font-poppins text-sm mb-6 h-10">{plan.desc}</p>
              <div className="mb-8">
                <span className="text-4xl font-playfair font-bold text-luxury-gold">{plan.price}</span>
                <span className="text-gray-500 text-sm ml-2">{plan.period}</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-300 text-sm">
                    <Check className="w-5 h-5 text-luxury-gold mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 rounded-full font-semibold transition-colors ${plan.isPopular ? 'bg-luxury-gold text-luxury-black hover:bg-luxury-gold-light' : 'border-2 border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black'}`}>
                Choose Plan
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
          <p className="text-gray-400 mb-4">Looking for one-off service prices?</p>
          <Link to="/services" className="text-luxury-gold hover:text-luxury-white underline underline-offset-4 transition-colors">View our detailed service menu</Link>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
