import { MapPin, Clock, Phone, Navigation } from 'lucide-react';
import { Button } from '@/components/Button';

export function Location() {
  return (
    <section id="location" className="py-24 bg-dark-surface">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Info Side */}
          <div className="space-y-12">
            <div>
              <h2 className="text-gold-500 text-sm font-bold tracking-[0.2em] uppercase mb-2">Visit Us</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-white mb-8">Location & Hours</h3>
              <p className="text-stone-300 leading-relaxed max-w-md">
                Located in the heart of the city, we offer a sanctuary for the modern gentleman. 
                Stop by for a cut, a shave, or just to relax.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-gold-500 mt-1 shrink-0" />
                <div>
                  <h4 className="text-white font-serif text-lg mb-1">Address</h4>
                  <p className="text-stone-400">123 Culinary Avenue<br />San Francisco, CA 94103</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="text-gold-500 mt-1 shrink-0" />
                <div>
                  <h4 className="text-white font-serif text-lg mb-1">Hours</h4>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-stone-400">
                    <span>Mon - Thu</span>
                    <span>10am - 8pm</span>
                    <span>Fri - Sat</span>
                    <span>9am - 9pm</span>
                    <span>Sun</span>
                    <span>11am - 6pm</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="text-gold-500 mt-1 shrink-0" />
                <div>
                  <h4 className="text-white font-serif text-lg mb-1">Contact</h4>
                  <p className="text-stone-400">(555) 123-4567</p>
                  <p className="text-stone-400">hello@regalgrooming.com</p>
                </div>
              </div>
            </div>

            <Button 
              className="w-full sm:w-auto gap-2"
              onClick={() => window.open('https://maps.google.com', '_blank')}
            >
              <Navigation size={18} />
              Get Directions
            </Button>
          </div>

          {/* Map Side */}
          <div className="h-[500px] w-full bg-stone-800 rounded-sm overflow-hidden shadow-xl border border-white/5 relative group">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.063684122376!2d-122.40641768468196!3d37.78468397975769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808c68f12345%3A0x1234567890abcdef!2sUnion%20Square%2C%20San%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(85%)' }} 
              allowFullScreen={false} 
              loading="lazy"
              title="Barbershop Location"
              className="group-hover:filter-none transition-all duration-500"
            ></iframe>
            
            {/* Overlay to make map darker initially */}
            <div className="absolute inset-0 bg-gold-900/10 pointer-events-none mix-blend-overlay" />
          </div>

        </div>
      </div>
    </section>
  );
}
