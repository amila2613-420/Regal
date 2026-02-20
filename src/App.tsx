import { Navbar } from '@/components/Navbar';
import { Hero } from '@/sections/Hero';
import { Services } from '@/sections/Services';
import { Gallery } from '@/sections/Gallery';
import { Reviews } from '@/sections/Reviews';
import { Location } from '@/sections/Location';
import { Booking } from '@/sections/Booking';
import { Footer } from '@/sections/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-stone-200 font-sans selection:bg-gold-500 selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Reviews />
        <Location />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}
