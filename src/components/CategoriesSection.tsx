import React from 'react';
import { motion } from 'framer-motion';
import { categories } from '../data/products';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' as const },
  },
};

const CategoriesSection: React.FC = () => {
  return (
    <section id="collections" className="py-20 sm:py-32 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-[#E60023] text-sm font-bold uppercase tracking-[0.3em]">
            Nos univers
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-black text-black">
            Choisissez votre style
          </h2>
          <p className="mt-4 text-gray-600 max-w-xl mx-auto text-lg">
            Femmes, hommes et enfants — chaque collection est pensée pour sublimer votre quotidien.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6"
        >
          {categories.map((cat, index) => (
            <motion.a
              key={cat.id}
              id={cat.id}
              href={cat.link}
              variants={item}
              whileHover={{ y: -8 }}
              className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl ${
                index === 0 ? 'md:col-span-1 md:row-span-1' : ''
              } ${index === 0 ? 'aspect-[3/4] md:aspect-[4/5]' : 'aspect-[3/4]'}`}
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-0 bg-[#E60023]/0 group-hover:bg-[#E60023]/20 transition-colors duration-500" />

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <motion.span
                  className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs uppercase tracking-widest rounded-full mb-3"
                >
                  {cat.subtitle}
                </motion.span>
                <h3 className="text-3xl sm:text-4xl font-black text-white mb-2">
                  {cat.title}
                </h3>
                <span className="inline-flex items-center gap-2 text-white font-semibold text-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  Découvrir
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>

              <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 scale-0 group-hover:scale-100 transition-all duration-300">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CategoriesSection;
