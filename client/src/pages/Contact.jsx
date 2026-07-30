import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setTimeout(() => setSent(false), 5000);
      e.target.reset();
    }, 1500);
  };

  return (
    <div className="bg-luxury-black min-h-screen pb-20">
      {/* Hero */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden mb-16">
        <div className="absolute inset-0 z-0">
          <img src="/images/salon3.jpg" alt="Contact Us" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4 mt-20">
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-luxury-gold mb-4">Contact Us</h1>
          <p className="text-luxury-white text-lg font-poppins max-w-2xl mx-auto">We'd love to hear from you. Get in touch with our team.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-playfair text-luxury-white mb-8">Get In Touch</h2>
            <p className="text-gray-400 font-poppins mb-10 leading-relaxed">
              Whether you have a question about our services, need help booking an appointment, or want to discuss a bridal package, our team is ready to answer all your questions.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-luxury-gold/10 p-3 rounded-full mr-4 text-luxury-gold">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-luxury-white font-playfair text-xl mb-1">Our Location</h4>
                  <p className="text-gray-400 font-poppins text-sm">3/6, 2nd B Main Rd, Nanjappa Layout<br/>Adugodi, Bengaluru, Karnataka 560030</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-luxury-gold/10 p-3 rounded-full mr-4 text-luxury-gold">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-luxury-white font-playfair text-xl mb-1">Phone Number</h4>
                  <p className="text-gray-400 font-poppins text-sm">+91 98765 43210<br/>+91 80 4123 4567</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-luxury-gold/10 p-3 rounded-full mr-4 text-luxury-gold">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-luxury-white font-playfair text-xl mb-1">Email Address</h4>
                  <p className="text-gray-400 font-poppins text-sm">hello@afsalon.in<br/>bookings@afsalon.in</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-luxury-gold/10 p-3 rounded-full mr-4 text-luxury-gold">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-luxury-white font-playfair text-xl mb-1">Working Hours</h4>
                  <p className="text-gray-400 font-poppins text-sm">Mon - Sat: 10:00 AM - 08:00 PM<br/>Sunday: 10:00 AM - 06:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-panel p-8 rounded-3xl border border-luxury-gold/20 relative">
            <h3 className="text-2xl font-playfair text-luxury-white mb-6">Send a Message</h3>
            
            {sent && (
              <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 text-green-400 rounded-lg text-sm text-center font-semibold">
                Thank you! Your message has been sent successfully.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-300 text-sm mb-2">First Name</label>
                  <input type="text" required className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-luxury-gold transition-colors" />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Last Name</label>
                  <input type="text" required className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-luxury-gold transition-colors" />
                </div>
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm mb-2">Email Address</label>
                <input type="email" required className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-luxury-gold transition-colors" />
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm mb-2">Phone Number</label>
                <input type="tel" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-luxury-gold transition-colors" />
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm mb-2">Message</label>
                <textarea required rows="4" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-luxury-gold transition-colors"></textarea>
              </div>
              
              <button type="submit" disabled={loading} className="w-full btn-gold flex justify-center items-center">
                {loading ? (
                  <span className="animate-spin h-5 w-5 border-2 border-black border-t-transparent rounded-full"></span>
                ) : (
                  <>Send Message <Send className="w-4 h-4 ml-2" /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
