import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  image: string;
  rating: number;
}

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Pierre Durand',
      role: 'Maraîcher',
      content: 'Grâce à mon site web, j\'ai pu développer ma clientèle locale et augmenter mes ventes de 30%. La réservation en ligne a simplifié mon organisation et mes clients adorent !',
      image: 'https://images.pexels.com/photos/1933873/pexels-photo-1933873.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      rating: 5
    },
    {
      id: 2,
      name: 'Marie Lambert',
      role: 'Éleveuse de chèvres',
      content: 'L\'équipe d\'AgriConnect a parfaitement compris mes besoins. Mon site web a transformé mon activité en permettant aux clients de réserver des visites et d\'acheter mes fromages en ligne.',
      image: 'https://images.pexels.com/photos/3214756/pexels-photo-3214756.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      rating: 5
    },
    {
      id: 3,
      name: 'Thomas Petit',
      role: 'Viticulteur',
      content: 'J\'étais sceptique au début, mais le site web a vraiment aidé à valoriser mon domaine viticole. Les réservations de dégustations ont explosé et la gestion des stocks est un jeu d\'enfant.',
      image: 'https://images.pexels.com/photos/976866/pexels-photo-976866.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      rating: 4
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeTestimonial = testimonials[activeIndex];

  const nextTestimonial = () => {
    setActiveIndex((activeIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((activeIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Ce que disent nos clients</h2>
          <div className="h-1 w-20 bg-green-600 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg">
            Découvrez comment notre solution aide les agriculteurs à développer leur activité grâce au digital.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <motion.div
                key={`image-${activeTestimonial.id}`}
                className="rounded-xl overflow-hidden shadow-lg h-[400px] lg:h-[500px] w-full"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.6 }}
              >
                <img 
                  src={activeTestimonial.image} 
                  alt={activeTestimonial.name}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <motion.div 
                key={`content-${activeTestimonial.id}`}
                className="bg-white p-8 rounded-xl shadow-lg relative"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.6 }}
              >
                <svg className="text-green-600 w-12 h-12 mb-4 opacity-20" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                  <path d="M464 256h-80v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8c-88.4 0-160 71.6-160 160v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48zm-288 0H96v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8C71.6 32 0 103.6 0 192v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48z"></path>
                </svg>
                
                <p className="text-gray-700 text-lg mb-6 italic">
                  {activeTestimonial.content}
                </p>
                
                <div>
                  <div className="flex mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className={`w-5 h-5 ${
                          star <= activeTestimonial.rating ? 'text-yellow-500' : 'text-gray-300'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <div className="font-semibold text-xl text-gray-800">{activeTestimonial.name}</div>
                  <div className="text-gray-600">{activeTestimonial.role}</div>
                </div>
              </motion.div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center mt-8 space-x-4">
              <motion.button 
                onClick={prevTestimonial}
                className="p-3 rounded-full bg-gray-200 text-gray-600 hover:bg-green-600 hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
              </motion.button>
              
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button 
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-3 h-3 rounded-full ${
                      index === activeIndex ? 'bg-green-600' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
              
              <motion.button 
                onClick={nextTestimonial}
                className="p-3 rounded-full bg-gray-200 text-gray-600 hover:bg-green-600 hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
