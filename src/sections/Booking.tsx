import React, { useState } from 'react';
import { Calendar, Clock, User, Scissors, CheckCircle } from 'lucide-react';
import { Button } from '@/components/Button';
import { motion } from 'motion/react';

export function Booking() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <section id="book" className="py-24 bg-dark-bg relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-stone-900/20 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-gold-500 text-sm font-bold tracking-[0.2em] uppercase mb-2">Appointments</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-white">Book Your Visit</h3>
            <div className="w-24 h-1 bg-gold-500 mx-auto mt-6" />
          </div>

          <div className="bg-dark-surface p-8 md:p-12 rounded-sm border border-white/5 shadow-2xl">
            {formState === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="text-green-500 w-10 h-10" />
                </div>
                <h4 className="text-2xl font-serif text-white mb-4">Booking Request Received!</h4>
                <p className="text-stone-400 mb-8 max-w-md mx-auto">
                  Thank you for choosing Regal Grooming. We've received your request and will confirm your appointment via SMS shortly.
                </p>
                <Button onClick={() => setFormState('idle')}>Book Another</Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Personal Info */}
                  <div className="space-y-6">
                    <h4 className="text-white font-serif text-lg border-b border-white/10 pb-2">Your Details</h4>
                    
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-stone-500">Full Name</label>
                      <input 
                        required 
                        type="text" 
                        className="w-full bg-dark-bg border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                        placeholder="John Doe"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-stone-500">Contact Info</label>
                      <input 
                        required 
                        type="text" 
                        className="w-full bg-dark-bg border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                        placeholder="Phone or Email"
                      />
                    </div>
                  </div>

                  {/* Appointment Info */}
                  <div className="space-y-6">
                    <h4 className="text-white font-serif text-lg border-b border-white/10 pb-2">Appointment</h4>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-wider text-stone-500 flex items-center gap-1">
                          <Calendar size={12} /> Date
                        </label>
                        <input 
                          required 
                          type="date" 
                          className="w-full bg-dark-bg border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-wider text-stone-500 flex items-center gap-1">
                          <Clock size={12} /> Time
                        </label>
                        <select className="w-full bg-dark-bg border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors">
                          <option>10:00 AM</option>
                          <option>11:00 AM</option>
                          <option>12:00 PM</option>
                          <option>1:00 PM</option>
                          <option>2:00 PM</option>
                          <option>3:00 PM</option>
                          <option>4:00 PM</option>
                          <option>5:00 PM</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-stone-500 flex items-center gap-1">
                        <Scissors size={12} /> Service
                      </label>
                      <select className="w-full bg-dark-bg border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors">
                        <option>Men's Haircut</option>
                        <option>Shave</option>
                        <option>Buzz Cut</option>
                        <option>Beard Trim</option>
                        <option>Skin Fade</option>
                        <option>The Full Works</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-stone-500 flex items-center gap-1">
                        <User size={12} /> Barber (Optional)
                      </label>
                      <select className="w-full bg-dark-bg border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors">
                        <option>Any Available</option>
                        <option>Jay</option>
                        <option>Mike</option>
                        <option>Sarah</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-6 flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-white/10">
                  <span className="text-stone-500 text-sm italic">
                    * Cancellation policy applies
                  </span>
                  <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                    <Button 
                      type="button" 
                      variant="ghost" 
                      onClick={() => window.open('https://booksy.com', '_blank')}
                    >
                      Book via External Link
                    </Button>
                    <Button 
                      type="submit" 
                      disabled={formState === 'submitting'}
                      className="min-w-[150px]"
                    >
                      {formState === 'submitting' ? 'Processing...' : 'Confirm Booking'}
                    </Button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
