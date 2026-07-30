import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Gift } from 'lucide-react';

const PromoPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if the user has already seen the promo
    const hasSeenPromo = localStorage.getItem('af_salon_promo_seen');
    
    if (!hasSeenPromo) {
      // Show popup after 3 seconds for better UX
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const closePopup = () => {
    setIsOpen(false);
    localStorage.setItem('af_salon_promo_seen', 'true');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div 
        className="bg-luxury-black border border-luxury-gold/30 rounded-2xl p-8 max-w-md w-full relative shadow-[0_0_40px_rgba(212,175,55,0.15)] animate-[wiggle_0.3s_ease-in-out]"
        style={{ animationName: 'zoomIn' }}
      >
        <button 
          onClick={closePopup}
          className="absolute top-4 right-4 text-gray-400 hover:text-luxury-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
        
        <div className="text-center">
          <div className="bg-luxury-gold/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Gift className="w-8 h-8 text-luxury-gold" />
          </div>
          
          <h2 className="text-3xl font-playfair font-bold text-luxury-gold mb-2">Wait!</h2>
          <h3 className="text-xl font-playfair text-luxury-white mb-4">Grab 40% OFF Your First Visit</h3>
          
          <p className="text-gray-400 font-poppins text-sm mb-8">
            Experience premium luxury without the premium price tag. Book any signature service today and claim your exclusive welcome discount.
          </p>
          
          <div className="flex flex-col gap-3">
            <Link 
              to="/book" 
              onClick={closePopup}
              className="btn-gold w-full text-center text-lg py-3"
            >
              Claim 40% OFF Now
            </Link>
            <button 
              onClick={closePopup}
              className="text-gray-500 hover:text-luxury-white transition-colors text-sm underline underline-offset-4 mt-2"
            >
              No thanks, I prefer paying full price
            </button>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes zoomIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default PromoPopup;
