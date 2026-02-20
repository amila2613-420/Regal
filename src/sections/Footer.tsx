import { Facebook, Instagram, Twitter, Scissors } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Scissors className="w-6 h-6 text-gold-500 -rotate-45" />
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold tracking-widest text-white leading-none">REGAL</span>
                <span className="text-[0.6rem] uppercase tracking-[0.2em] text-gold-500">Grooming Lounge</span>
              </div>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">
              Elevating the standard of men's grooming. Traditional techniques, modern style, and an atmosphere of pure relaxation.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-stone-400 hover:bg-gold-500 hover:text-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-stone-400 hover:bg-gold-500 hover:text-black transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-stone-400 hover:bg-gold-500 hover:text-black transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-stone-400 text-sm">
              <li><a href="#hero" className="hover:text-gold-500 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-gold-500 transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-gold-500 transition-colors">Gallery</a></li>
              <li><a href="#book" className="hover:text-gold-500 transition-colors">Book Appointment</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6">Contact</h4>
            <ul className="space-y-3 text-stone-400 text-sm">
              <li>123 Culinary Avenue</li>
              <li>San Francisco, CA 94103</li>
              <li>(555) 123-4567</li>
              <li>hello@regalgrooming.com</li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6">Opening Hours</h4>
            <ul className="space-y-3 text-stone-400 text-sm">
              <li className="flex justify-between">
                <span>Mon - Thu</span>
                <span>10am - 8pm</span>
              </li>
              <li className="flex justify-between">
                <span>Fri - Sat</span>
                <span>9am - 9pm</span>
              </li>
              <li className="flex justify-between">
                <span>Sun</span>
                <span>11am - 6pm</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-stone-500 text-xs uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Regal Grooming Lounge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
