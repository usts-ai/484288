import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { featuredProducts } from '../data/products';

const filters = ['Tous', 'Femmes', 'Hommes', 'Enfants'];

const FeaturedProducts: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('Tous');
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filtered =
    activeFilter === 'Tous'
      ? featuredProducts
      : featuredProducts.filter((p) => p.category === activeFilter);

  return (
    <section id="produits" className="py-20 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12"
        >
          <div>
            <span className="text-[#FF6F00] text-sm font-bold uppercase tracking-[0.3em]">
              Sélection
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-black text-black">
              Produits phares
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <motion.button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-black text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {filter}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, index) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onMouseEnter={() => setHoveredId(product.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative"
              >
                <div className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-[3/4]">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    animate={{ scale: hoveredId === product.id ? 1.08 : 1 }}
                    transition={{ duration: 0.6 }}
                  />

                  {product.badge && (
                    <span
                      className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full text-white ${
                        product.badge.includes('%')
                          ? 'bg-[#4CAF50]'
                          : product.badge === 'Nouveau'
                          ? 'bg-[#E60023]'
                          : product.badge === 'Best-seller'
                          ? 'bg-[#FF6F00]'
                          : 'bg-black'
                      }`}
                    >
                      {product.badge}
                    </span>
                  )}

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                      opacity: hoveredId === product.id ? 1 : 0,
                      y: hoveredId === product.id ? 0 : 20,
                    }}
                    className="absolute bottom-4 left-4 right-4 flex gap-2"
                  >
                    <button className="flex-1 py-3 bg-white text-black font-bold text-sm uppercase tracking-wider rounded-xl hover:bg-[#E60023] hover:text-white transition-colors">
                      Ajouter
                    </button>
                    <button
                      className="w-12 h-12 bg-white rounded-xl flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                      aria-label="Favoris"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  </motion.div>

                  <div className="absolute top-4 right-4 flex flex-col gap-1.5">
                    {product.colors.map((color) => (
                      <span
                        key={color}
                        className="w-4 h-4 rounded-full border-2 border-white shadow-md"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs text-gray-500 uppercase tracking-widest">
                    {product.category}
                  </p>
                  <h3 className="text-lg font-bold text-black mt-1 group-hover:text-[#E60023] transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xl font-black text-black">
                      {product.price}€
                    </span>
                    {product.originalPrice && (
                      <span className="text-gray-400 line-through text-sm">
                        {product.originalPrice}€
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-10 py-4 border-2 border-black text-black font-bold uppercase tracking-wider text-sm rounded-full hover:bg-black hover:text-white transition-colors"
          >
            Voir tout le catalogue
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
