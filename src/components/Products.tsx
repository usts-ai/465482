import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
}

const Products: React.FC = () => {
  const categories = ['Tous', 'Fruits', 'Légumes', 'Produits laitiers', 'Viandes'];
  const [activeCategory, setActiveCategory] = useState('Tous');

  const products: Product[] = [
    {
      id: 1,
      name: 'Pommes Bio',
      category: 'Fruits',
      price: 3.50,
      image: 'https://images.pexels.com/photos/1510392/pexels-photo-1510392.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Pommes cultivées en agriculture biologique, sans pesticides ni produits chimiques.'
    },
    {
      id: 2,
      name: 'Carottes Fraîches',
      category: 'Légumes',
      price: 2.20,
      image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Carottes fraîchement récoltées de nos champs, riches en vitamines et minéraux.'
    },
    {
      id: 3,
      name: 'Fromage de Chèvre',
      category: 'Produits laitiers',
      price: 5.90,
      image: 'https://images.pexels.com/photos/773253/pexels-photo-773253.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Fromage artisanal fabriqué avec le lait de nos chèvres élevées en plein air.'
    },
    {
      id: 4,
      name: 'Steak de Bœuf',
      category: 'Viandes',
      price: 15.90,
      image: 'https://images.pexels.com/photos/618775/pexels-photo-618775.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Viande de bœuf de qualité supérieure provenant de notre élevage en plein air.'
    },
    {
      id: 5,
      name: 'Tomates Cerises',
      category: 'Légumes',
      price: 3.80,
      image: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Tomates cerises cultivées sous serre, parfaites pour les salades et apéritifs.'
    },
    {
      id: 6,
      name: 'Poires Williams',
      category: 'Fruits',
      price: 4.20,
      image: 'https://images.pexels.com/photos/568471/pexels-photo-568471.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Poires juteuses et sucrées, récoltées à maturité dans nos vergers.'
    },
  ];

  const filteredProducts = activeCategory === 'Tous' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <section id="produits" className="py-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Nos Produits Agricoles</h2>
          <div className="h-1 w-20 bg-green-600 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg">
            Découvrez notre sélection de produits frais et de qualité, directement de notre ferme à votre table.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <motion.button
              key={index}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'bg-green-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="h-56 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-medium bg-green-100 text-green-800 py-1 px-2 rounded-full">
                    {product.category}
                  </span>
                  <span className="font-bold text-xl text-green-700">{product.price.toFixed(2)} €</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="flex justify-between items-center">
                  <motion.button
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Ajouter au panier
                  </motion.button>
                  <button className="text-green-600 hover:text-green-800">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <motion.a
            href="#"
            className="inline-block px-8 py-3 bg-green-600 text-white font-medium rounded-lg shadow-lg hover:bg-green-700 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tous les produits
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Products;
