import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, CheckCircle } from 'lucide-react';

const Book = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(3); // Success step
    }, 1500);
  };

  return (
    <div className="bg-luxury-black min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-luxury-gold mb-4">Book an Appointment</h1>
          <p className="text-gray-400 font-poppins">Secure your time with our expert stylists. Instant confirmation.</p>
        </div>

        <div className="glass-panel rounded-3xl p-8 border border-luxury-gold/20 shadow-2xl relative overflow-hidden">
          
          {/* Progress Bar */}
          {step < 3 && (
            <div className="flex mb-10 border-b border-white/10 pb-6">
              <div className={`flex-1 text-center font-playfair ${step >= 1 ? 'text-luxury-gold' : 'text-gray-600'}`}>
                1. Select Service & Time
              </div>
              <div className={`flex-1 text-center font-playfair ${step >= 2 ? 'text-luxury-gold' : 'text-gray-600'}`}>
                2. Your Details
              </div>
            </div>
          )}

          {step === 1 && (
            <form onSubmit={() => setStep(2)} className="space-y-6 animate-fade-in">
              <div>
                <label className="block text-luxury-white mb-2 font-medium">Select Service</label>
                <select required className="w-full bg-black/50 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-luxury-gold transition-colors appearance-none">
                  <option value="">-- Choose a service --</option>
                  <option value="haircut">Advanced Hair Cut</option>
                  <option value="color">Global Hair Color</option>
                  <option value="facial">Signature Facial</option>
                  <option value="massage">Swedish Massage</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-luxury-white mb-2 font-medium">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                    <input type="date" required className="w-full bg-black/50 border border-white/10 rounded-lg p-4 pl-12 text-white focus:outline-none focus:border-luxury-gold transition-colors [color-scheme:dark]" />
                  </div>
                </div>
                <div>
                  <label className="block text-luxury-white mb-2 font-medium">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                    <select required className="w-full bg-black/50 border border-white/10 rounded-lg p-4 pl-12 text-white focus:outline-none focus:border-luxury-gold transition-colors appearance-none">
                      <option value="">-- Select Time --</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:30">11:30 AM</option>
                      <option value="14:00">02:00 PM</option>
                      <option value="16:00">04:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <button type="submit" className="w-full btn-gold mt-4">Continue</button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-luxury-white mb-2 font-medium">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                    <input type="text" required placeholder="John Doe" className="w-full bg-black/50 border border-white/10 rounded-lg p-4 pl-12 text-white focus:outline-none focus:border-luxury-gold transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-luxury-white mb-2 font-medium">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                    <input type="tel" required placeholder="+91 98765 43210" className="w-full bg-black/50 border border-white/10 rounded-lg p-4 pl-12 text-white focus:outline-none focus:border-luxury-gold transition-colors" />
                  </div>
                </div>
              </div>
              
              <div>
                <label className="block text-luxury-white mb-2 font-medium">Special Requests (Optional)</label>
                <textarea rows="3" placeholder="Any specific stylist or allergy info?" className="w-full bg-black/50 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-luxury-gold transition-colors"></textarea>
              </div>

              <div className="flex gap-4 mt-4">
                <button type="button" onClick={() => setStep(1)} className="flex-1 btn-outline">Back</button>
                <button type="submit" disabled={loading} className="flex-1 btn-gold flex justify-center items-center">
                  {loading ? (
                    <span className="animate-spin h-5 w-5 border-2 border-black border-t-transparent rounded-full"></span>
                  ) : (
                    "Confirm Booking"
                  )}
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="text-center py-10 animate-fade-in">
              <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
              <h2 className="text-3xl font-playfair text-luxury-gold mb-4">Booking Confirmed!</h2>
              <p className="text-gray-300 mb-8 max-w-md mx-auto">
                Thank you! Your appointment has been successfully scheduled. We've sent a confirmation SMS to your number.
              </p>
              <button onClick={() => setStep(1)} className="btn-outline">Book Another</button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Book;
