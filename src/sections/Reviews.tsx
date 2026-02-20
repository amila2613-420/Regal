import { Star } from 'lucide-react';
import { Button } from '@/components/Button';

const reviews = [
  {
    id: 1,
    name: "Jonathan Chow",
    rating: 5,
    quote: "Super punctual, attentive and easy to talk to. Will definitely be going back to get a regular clean up with him at Throne Barbershop."
  },
  {
    id: 2,
    name: "Pedro Vicente",
    rating: 5,
    quote: "J Diamante, an excellent barber, who kindly accommodated me after a long travel is professional and precise as it gets. The service, the staff and the vibe make Throne my one and only choice in Toronto."
  },
  {
    id: 3,
    name: "Michael Ross",
    rating: 5,
    quote: "Best fade in the city. The attention to detail is unmatched. Great atmosphere and friendly staff."
  },
  {
    id: 4,
    name: "David Chen",
    rating: 5,
    quote: "Been coming here for 2 years. Consistent quality every time. Highly recommend the hot towel shave."
  },
  {
    id: 5,
    name: "Sarah Jenkins",
    rating: 5,
    quote: "Took my son for his first haircut. They were so patient and did an amazing job. He looks sharp!"
  },
  {
    id: 6,
    name: "Alex Thompson",
    rating: 5,
    quote: "Professional, clean, and skilled. Exactly what you want in a barbershop. 10/10 service."
  }
];

export function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-gold-500 text-sm font-bold tracking-[0.2em] uppercase mb-2">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-white">What People Are Saying</h3>
          <div className="w-24 h-1 bg-gold-500 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="bg-dark-surface p-8 border border-white/5 hover:border-gold-500/30 transition-colors duration-300 rounded-sm flex flex-col h-full"
            >
              <div className="flex gap-1 mb-4 text-gold-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <h4 className="text-white font-serif text-lg mb-4">{review.name}</h4>
              <p className="text-stone-400 text-sm leading-relaxed italic flex-grow">
                "{review.quote}"
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button 
            variant="outline" 
            onClick={() => window.open('https://google.com', '_blank')}
            className="border-white/20 text-stone-300 hover:text-white hover:border-white"
          >
            Read more on Google
          </Button>
        </div>
      </div>
    </section>
  );
}
