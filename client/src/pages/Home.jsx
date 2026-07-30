import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Phone, MapPin, Clock, Star, Users, Briefcase, Smile, Tag, ArrowRight } from 'lucide-react';

const TypewriterText = () => {
  const texts = ["Style. Beauty. Confidence.", "Your Best Look Awaits.", "Premium Salon Experience."];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === texts[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 2000);
      return;
    }
    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % texts.length);
      return;
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, Math.max(reverse ? 50 : 100, parseInt(Math.random() * 150)));
    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  return <span className="text-luxury-gold">{`${texts[index].substring(0, subIndex)}|`}</span>;
};

const Home = () => {
  return (
    <div className="bg-luxury-black min-h-screen">
      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/salon3.jpg" alt="Salon Background" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-luxury-black"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 mt-20 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6 text-luxury-white h-32 md:h-24">
            <TypewriterText />
          </h1>
          <p className="text-gray-300 text-lg md:text-2xl mb-10 max-w-3xl mx-auto font-poppins">
            Luxury hair & beauty services designed to bring out your natural glow.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-8 sm:gap-6 mt-8">
            <div className="flex flex-col items-center">
              <Link to="/book" className="btn-gold text-lg px-10 py-4 w-full sm:w-auto text-center">Book Now</Link>
              <span className="text-gray-300/70 text-sm mt-2 font-poppins tracking-wide">Secure your slot instantly</span>
            </div>
            <div className="flex flex-col items-center">
              <Link to="/services" className="btn-outline text-lg px-10 py-4 w-full sm:w-auto text-center">Explore Services</Link>
              <span className="text-gray-300/70 text-sm mt-2 font-poppins tracking-wide">View our premium treatments</span>
            </div>
          </div>
        </div>

        {/* Floating Cards */}
        <div className="hidden md:flex absolute bottom-12 left-12 glass-panel p-4 rounded-2xl items-center gap-4 z-20 shadow-[0_0_20px_rgba(212,175,55,0.1)] hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all">
          <div className="flex -space-x-4">
            {[1,2,3,4].map(i => (
              <img key={i} src={`https://picsum.photos/seed/ava${i}/40/40`} className="w-10 h-10 rounded-full border-2 border-luxury-black" alt="Client" />
            ))}
          </div>
          <div>
            <div className="flex text-luxury-gold text-sm"><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/></div>
            <p className="text-luxury-white text-sm font-semibold">800+ Happy Clients</p>
          </div>
        </div>

        <div className="hidden md:block absolute bottom-12 right-12 glass-panel p-4 rounded-2xl z-20 text-right shadow-[0_0_20px_rgba(212,175,55,0.1)] hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all">
          <p className="text-luxury-gold text-2xl font-playfair font-bold">10+ Years</p>
          <p className="text-luxury-white text-sm font-poppins">of Excellence</p>
        </div>
      </section>

      {/* MARQUEE TICKER */}
      <div className="bg-luxury-gold py-4 overflow-hidden relative">
        <div className="whitespace-nowrap flex animate-[marquee_20s_linear_infinite]">
          {[1, 2, 3].map((set) => (
            <span key={set} className="text-luxury-black font-playfair font-bold text-2xl mx-4 flex items-center">
              ✦ Hair Cut <span className="mx-8">✦</span> 
              Hair Spa <span className="mx-8">✦</span> 
              Bridal Makeup <span className="mx-8">✦</span> 
              Skin Facial <span className="mx-8">✦</span> 
              Nail Art <span className="mx-8">✦</span> 
              Body Massage <span className="mx-8">✦</span> 
              AF Unisex Salon & Spa <span className="mx-8"></span> 
            </span>
          ))}
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-luxury-gray-dark px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-playfair text-luxury-gold text-center mb-16">Why Choose AF Salon?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                icon: <Briefcase className="w-8 h-8"/>, 
                title: 'Experienced Stylists', 
                desc: '10+ years of expertise',
                details: 'Our handpicked team of master stylists brings over a decade of industry experience, ensuring you receive personalized care and trend-setting styles tailored to your unique personality.'
              },
              { 
                icon: <Star className="w-8 h-8"/>, 
                title: 'Premium Products', 
                desc: 'International grade products',
                details: 'We exclusively use high-end, cruelty-free, and internationally acclaimed salon products to guarantee the best results while maintaining the health and integrity of your hair and skin.'
              },
              { 
                icon: <Tag className="w-8 h-8"/>, 
                title: 'Affordable Pricing', 
                desc: 'Luxury at honest prices',
                details: 'Experience a five-star luxury salon environment without the exorbitant price tag. We believe that premium beauty services should be accessible and transparently priced.'
              },
              { 
                icon: <Users className="w-8 h-8"/>, 
                title: 'Certified Professionals', 
                desc: 'Trained & certified team',
                details: 'Every member of our staff undergoes rigorous training and holds advanced certifications in modern cosmetology, ensuring safe, hygienic, and expertly executed services every time.'
              },
              { 
                icon: <Smile className="w-8 h-8"/>, 
                title: 'Modern Equipment', 
                desc: 'Latest salon technology',
                details: 'Our salon is equipped with state-of-the-art beauty technology and ergonomic seating to provide maximum comfort and the most advanced treatments available in the industry.'
              },
              { 
                icon: <Calendar className="w-8 h-8"/>, 
                title: 'Online Booking', 
                desc: 'Book anytime, anywhere',
                details: 'Enjoy the convenience of our seamless online booking platform. Schedule, modify, or cancel your appointments 24/7 with instant confirmation and automated reminders.'
              }
            ].map((feature, i) => (
              <div key={i} className="luxury-card group">
                <div className="bg-luxury-gold/10 w-16 h-16 rounded-full flex items-center justify-center text-luxury-gold mb-6 group-hover:bg-luxury-gold group-hover:text-luxury-black transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-playfair font-bold mb-2">{feature.title}</h3>
                <p className="text-luxury-gold font-poppins text-sm mb-3 font-medium">{feature.desc}</p>
                <p className="text-gray-400 font-poppins text-sm leading-relaxed">{feature.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNATURE SERVICES */}
      <section className="py-24 bg-luxury-black px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-4xl md:text-5xl font-playfair text-luxury-gold">Our Signature Services</h2>
            <Link to="/services" className="text-luxury-white hover:text-luxury-gold hidden md:flex items-center gap-2 transition-colors">
              View All Services <ArrowRight className="w-4 h-4"/>
            </Link>
          </div>
          <div className="flex space-x-6 overflow-x-auto pb-8 snap-x scrollbar-hide">
            {[
              { name: 'Hair Cut', img: '/images/blog_haircare.jpg' },
              { name: 'Hair Coloring', img: '/images/blog_hairstyling.jpg' },
              { name: 'Facial', img: '/images/blog_skincare.jpg' },
              { name: 'Bridal Makeup', img: '/images/gallery9.jpg' },
              { name: 'Nail Art', img: '/images/gallery6.jpg' },
              { name: 'Body Massage', img: '/images/blog_massage.jpg' }
            ].map((srv, i) => (
              <div key={i} className="min-w-[300px] flex-shrink-0 bg-luxury-gray-dark rounded-2xl overflow-hidden group snap-center border border-white/5 hover:border-luxury-gold/50 transition-colors">
                <div className="h-48 overflow-hidden">
                  <img src={srv.img} alt={srv.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-playfair mb-2">{srv.name}</h3>
                  <p className="text-sm text-luxury-gold font-semibold mb-4">from ₹499</p>
                  <Link to="/book" className="text-sm font-semibold underline decoration-luxury-gold underline-offset-4 hover:text-luxury-gold transition-colors">Book Now</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED OFFERS */}
      <section className="py-24 bg-luxury-gray-light px-4 sm:px-6 lg:px-8 text-luxury-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-playfair text-luxury-black text-center mb-16">Exclusive Deals for You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { badge: 'Limited', title: '20% OFF', desc: 'First Visit Discount', timer: true },
              { badge: 'Special', title: 'Hair Spa', desc: '₹499 only' },
              { badge: 'Premium', title: 'Bridal Package', desc: 'Starting ₹4999' },
              { badge: 'Combo', title: 'Cut + Color + Spa', desc: 'Save 30%' }
            ].map((offer, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-xl border border-luxury-gold/20 relative overflow-hidden group hover:-translate-y-2 transition-all">
                <div className="absolute top-0 right-0 bg-luxury-gold text-luxury-black text-xs font-bold px-3 py-1 rounded-bl-lg">
                  {offer.badge}
                </div>
                <h3 className="text-2xl font-playfair font-bold mt-4 mb-2">{offer.title}</h3>
                <p className="text-gray-600 mb-6">{offer.desc}</p>
                {offer.timer && (
                  <div className="text-red-500 text-sm font-semibold mb-4">Ends in: 72:00:00</div>
                )}
                <button className="w-full py-2 bg-luxury-black text-luxury-white rounded-full font-semibold group-hover:bg-luxury-gold group-hover:text-luxury-black transition-colors">
                  Grab Offer
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS (Placeholder for carousel) */}
      <section className="py-24 bg-luxury-black px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-playfair text-luxury-gold mb-12">Hear from Our Family</h2>
          <div className="bg-luxury-gray-dark p-10 rounded-3xl relative border border-luxury-gold/20">
            <div className="flex justify-center text-luxury-gold mb-6"><Star className="fill-current"/><Star className="fill-current"/><Star className="fill-current"/><Star className="fill-current"/><Star className="fill-current"/></div>
            <p className="text-2xl font-playfair italic mb-8">"Amazing service! Nisha transformed my hair completely. Best salon experience I've ever had."</p>
            <div className="flex items-center justify-center gap-4">
              <img src="https://picsum.photos/seed/rev1/50/50" className="w-12 h-12 rounded-full" alt="Priya M." />
              <div className="text-left">
                <h4 className="font-bold">Priya M.</h4>
                <p className="text-xs text-luxury-gold">Client since 2023</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT STRIP */}
      <section className="bg-luxury-gray-dark border-t border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <MapPin className="text-luxury-gold w-8 h-8 mb-4" />
            <h4 className="font-playfair text-xl text-luxury-white mb-2">Location</h4>
            <p className="text-gray-400">3/6, 2nd B Main Rd, Nanjappa Layout<br/>Adugodi, Bengaluru</p>
          </div>
          <div className="flex flex-col items-center md:items-start border-y md:border-y-0 md:border-x border-white/10 py-8 md:py-0 md:px-8">
            <Phone className="text-luxury-gold w-8 h-8 mb-4" />
            <h4 className="font-playfair text-xl text-luxury-white mb-2">Contact</h4>
            <p className="text-gray-400">+91 98765 43210<br/>hello@afsalon.in</p>
          </div>
          <div className="flex flex-col items-center md:items-start">
            <Clock className="text-luxury-gold w-8 h-8 mb-4" />
            <h4 className="font-playfair text-xl text-luxury-white mb-2">Hours</h4>
            <p className="text-gray-400">Mon–Sat: 10 AM – 8 PM<br/>Sun: 10 AM – 6 PM</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
