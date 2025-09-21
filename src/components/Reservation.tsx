import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Reservation: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  // Dates disponibles pour la démo (prochains jours)
  const availableDates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date.toISOString().split('T')[0];
  });

  // Heures disponibles pour la démo
  const availableTimes = [
    '09:00', '10:00', '11:00', '14:00', '15:00', '16:00'
  ];

  return (
    <section id="réservations" className="py-20 bg-green-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Réservez une Visite</h2>
          <div className="h-1 w-20 bg-green-600 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg">
            Planifiez une visite de notre ferme, participez à nos ateliers ou réservez une consultation personnalisée.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image de la ferme */}
          <motion.div 
            className="rounded-xl overflow-hidden shadow-xl"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img 
              src="https://images.pexels.com/photos/1112080/pexels-photo-1112080.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
              alt="Visite de la ferme" 
              className="w-full h-[400px] object-cover"
            />
          </motion.div>

          {/* Système de réservation */}
          <motion.div 
            className="bg-white rounded-xl shadow-xl p-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">
              Choisissez une date et un créneau
            </h3>
            
            <div className="mb-6">
              <label htmlFor="visit-type" className="block text-gray-700 font-medium mb-2">
                Type de visite
              </label>
              <select 
                id="visit-type" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="farm-tour">Visite de la ferme</option>
                <option value="workshop">Atelier découverte</option>
                <option value="consultation">Consultation personnalisée</option>
                <option value="tasting">Dégustation de produits</option>
              </select>
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">
                Date
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {availableDates.slice(0, 8).map((date, index) => {
                  const formattedDate = new Date(date).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'short'
                  });
                  return (
                    <motion.button
                      key={date}
                      className={`p-2 border rounded-md text-sm ${
                        selectedDate === date
                          ? 'bg-green-600 text-white border-green-600'
                          : 'border-gray-300 hover:border-green-400'
                      }`}
                      onClick={() => setSelectedDate(date)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                    >
                      {formattedDate}
                    </motion.button>
                  );
                })}
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">
                Heure
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-3 gap-2">
                {availableTimes.map((time, index) => (
                  <motion.button
                    key={time}
                    className={`p-2 border rounded-md text-sm ${
                      selectedTime === time
                        ? 'bg-green-600 text-white border-green-600'
                        : 'border-gray-300 hover:border-green-400'
                    }`}
                    onClick={() => setSelectedTime(time)}
                    disabled={!selectedDate}
                    whileHover={selectedDate ? { scale: 1.05 } : {}}
                    whileTap={selectedDate ? { scale: 0.95 } : {}}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.05 }}
                  >
                    {time}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="participants" className="block text-gray-700 font-medium mb-2">
                Nombre de participants
              </label>
              <select 
                id="participants" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>

            <motion.button 
              className="w-full py-3 bg-green-600 text-white font-medium rounded-lg shadow-lg hover:bg-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!selectedDate || !selectedTime}
              whileHover={selectedDate && selectedTime ? { scale: 1.02 } : {}}
              whileTap={selectedDate && selectedTime ? { scale: 0.98 } : {}}
            >
              Réserver maintenant
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
