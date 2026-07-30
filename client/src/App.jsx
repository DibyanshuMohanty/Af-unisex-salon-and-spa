import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Book from './pages/Book';
import Pricing from './pages/Pricing';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

import PromoPopup from './components/PromoPopup';

const Navbar = ({ backendStatus }) => {
  return (
    <nav className="fixed w-full z-50 glass-panel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-luxury-gold font-playfair text-4xl font-bold mr-2">AF</Link>
            <span className="text-luxury-white font-poppins text-base font-medium tracking-wide hidden sm:block pt-1">Unisex Salon & Spa</span>
            {/* Backend Status Indicator */}
            <div className="ml-4 flex items-center" title={backendStatus ? "Backend Connected" : "Backend Disconnected"}>
              <div className={`w-2 h-2 rounded-full ${backendStatus ? 'bg-green-500' : 'bg-red-500'}`}></div>
            </div>
          </div>
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-lg font-medium tracking-wide text-luxury-white hover:text-luxury-gold transition-colors">Home</Link>
            <Link to="/about" className="text-lg font-medium tracking-wide text-luxury-white hover:text-luxury-gold transition-colors">About</Link>
            <Link to="/services" className="text-lg font-medium tracking-wide text-luxury-white hover:text-luxury-gold transition-colors">Services</Link>
            <Link to="/gallery" className="text-lg font-medium tracking-wide text-luxury-white hover:text-luxury-gold transition-colors">Gallery</Link>
            <Link to="/pricing" className="text-lg font-medium tracking-wide text-luxury-white hover:text-luxury-gold transition-colors">Pricing</Link>
            <Link to="/blog" className="text-lg font-medium tracking-wide text-luxury-white hover:text-luxury-gold transition-colors">Blog</Link>
            <Link to="/contact" className="text-lg font-medium tracking-wide text-luxury-white hover:text-luxury-gold transition-colors">Contact</Link>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex flex-col items-center mt-1">
              <button className="text-luxury-gold hover:text-luxury-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 0C5.388 0 0 5.388 0 12.031c0 2.128.552 4.195 1.6 6.007L.182 24l6.115-1.604A11.954 11.954 0 0012.031 24c6.643 0 12.031-5.388 12.031-12.031S18.674 0 12.031 0zM17.43 16.592c-.225.632-1.282 1.206-1.782 1.261-.439.049-1.02.133-3.327-.822-2.775-1.15-4.57-4.004-4.707-4.186-.137-.183-1.124-1.498-1.124-2.855 0-1.357.705-2.023.955-2.296.25-.274.542-.343.725-.343.183 0 .366.002.527.009.167.008.391-.065.611.465.23.553.76 1.854.829 1.99.069.137.115.297.023.48-.092.183-.138.297-.275.457-.137.16-.29.351-.413.48-.137.145-.286.305-.126.58.16.275.711 1.173 1.528 1.9.1.58.077 1.054.344 1.343.518.252.686.252.923.114.237-.137 1.024-1.19 1.299-1.602.275-.411.55-.343 1.054-.16 5.04.183 1.815.869 2.052 1.281.237.411.237 1.28-.153 2.062z"/></svg>
              </button>
              <span className="text-[9px] text-luxury-gold/70 mt-1 uppercase tracking-widest">Chat</span>
            </div>
            <div className="flex flex-col items-center">
              <Link to="/book" className="btn-gold text-sm py-2 px-6">Book Now</Link>
              <span className="text-[9px] text-gray-400 mt-1 uppercase tracking-widest">Instant Confirm</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-luxury-black text-luxury-white pt-16 pb-8 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="mb-4">
              <span className="text-luxury-gold font-playfair text-3xl font-bold mr-2">AF</span>
              <span className="text-luxury-white font-poppins text-sm">Unisex Salon & Spa</span>
            </div>
            <p className="text-gray-400 text-sm">Style. Beauty. Confidence. Premium salon experience designed to bring out your natural glow.</p>
          </div>
          <div>
            <h4 className="text-luxury-gold font-playfair text-xl mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/about" className="hover:text-luxury-gold transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-luxury-gold transition-colors">Services</Link></li>
              <li><Link to="/gallery" className="hover:text-luxury-gold transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-luxury-gold transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-luxury-gold font-playfair text-xl mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/services" className="hover:text-luxury-gold transition-colors">Hair Care</Link></li>
              <li><Link to="/services" className="hover:text-luxury-gold transition-colors">Skin & Facials</Link></li>
              <li><Link to="/services" className="hover:text-luxury-gold transition-colors">Bridal Makeup</Link></li>
              <li><Link to="/services" className="hover:text-luxury-gold transition-colors">Spa & Massage</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-luxury-gold font-playfair text-xl mb-4">Newsletter</h4>
            <div className="flex">
              <input type="email" placeholder="Email Address" className="bg-white/5 border border-white/10 rounded-l-md px-4 py-2 w-full focus:outline-none focus:border-luxury-gold text-sm" />
              <button className="bg-luxury-gold text-luxury-black px-4 py-2 rounded-r-md font-semibold text-sm hover:bg-luxury-gold-light transition-colors">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2026 AF Unisex Salon & Spa. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            {/* Social Icons Placeholders */}
            <a href="#" className="hover:text-luxury-gold transition-colors">Instagram</a>
            <a href="#" className="hover:text-luxury-gold transition-colors">Facebook</a>
            <a href="#" className="hover:text-luxury-gold transition-colors">YouTube</a>
          </div>
        </div>
      </div>
      {/* Giant watermark */}
      <div className="absolute bottom-[-10%] left-1/2 transform -translate-x-1/2 font-playfair font-bold text-[300px] text-luxury-gold/5 pointer-events-none z-0 select-none leading-none">
        AF
      </div>
    </footer>
  );
};

function App() {
  const [backendStatus, setBackendStatus] = useState(false);

  useEffect(() => {
    // Check backend connection on mount
    axios.get('/api/status')
      .then(res => {
        if (res.data.status === 'success') {
          setBackendStatus(true);
        }
      })
      .catch(err => {
        console.error("Backend connection failed:", err);
        setBackendStatus(false);
      });
  }, []);

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-luxury-black text-luxury-white">
        <PromoPopup />
        <Navbar backendStatus={backendStatus} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/book" element={<Book />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
