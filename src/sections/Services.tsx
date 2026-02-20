import { useState } from 'react';
import { motion } from 'motion/react';
import { Modal } from '@/components/Modal';
import { Button } from '@/components/Button';

const services = [
  {
    id: 'haircut',
    title: "Men's Haircut",
    description: "Traditional men's cuts to Modern new school men's cuts.",
    price: "$45",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop",
    details: "Includes consultation, precision cut, hot towel finish, and styling advice. Perfect for maintaining your signature look or trying something new."
  },
  {
    id: 'shave',
    title: "Hot Towel Shave",
    description: "Full beard trims with straight blade to full hot shaves.",
    price: "$35",
    image: "https://images.unsplash.com/photo-1532710093739-9470acff878f?q=80&w=800&auto=format&fit=crop",
    details: "Experience the ultimate relaxation with our hot towel shave. We use premium oils and creams to ensure a smooth, irritation-free finish."
  },
  {
    id: 'beard',
    title: "Beard Sculpting",
    description: "Sculpting and shaping for the perfect beard.",
    price: "$30",
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=800&auto=format&fit=crop",
    details: "Expert shaping to compliment your face structure. Includes line-up, trimming of stray hairs, and beard oil application."
  },
  {
    id: 'fade',
    title: "Skin Fade",
    description: "Seamless gradient from skin to hair.",
    price: "$50",
    image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=800&auto=format&fit=crop",
    details: "Our specialty. A precise, smooth transition that looks sharp and clean. Requires high skill and attention to detail."
  }
];

export function Services() {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  return (
    <section id="services" className="py-24 bg-dark-bg relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-gold-500 text-sm font-bold tracking-[0.2em] uppercase mb-2">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-white">Premium Services</h3>
          <div className="w-24 h-1 bg-gold-500 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-80 cursor-pointer overflow-hidden rounded-sm shadow-lg"
              onClick={() => setSelectedService(service)}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90" />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 text-center">
                <h4 className="text-2xl font-serif text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {service.title}
                </h4>
                <div className="w-12 h-[1px] bg-gold-500 mx-auto mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" />
                <p className="text-stone-300 text-sm opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  {service.description}
                </p>
                <span className="mt-4 text-gold-500 font-medium text-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-200">
                  {service.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <Modal
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
        title={selectedService?.title}
      >
        {selectedService && (
          <div className="space-y-6">
            <div className="aspect-video w-full overflow-hidden rounded-sm">
              <img
                src={selectedService.image}
                alt={selectedService.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <span className="text-stone-400 uppercase tracking-wider text-sm">Price</span>
                <span className="text-2xl font-serif text-gold-500">{selectedService.price}</span>
              </div>
              <p className="text-stone-300 leading-relaxed">
                {selectedService.details}
              </p>
              <div className="pt-4">
                <Button className="w-full" onClick={() => {
                  setSelectedService(null);
                  document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
                }}>
                  Book This Service
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
