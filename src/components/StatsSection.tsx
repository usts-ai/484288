import React from 'react';
import { motion } from 'framer-motion';
import { stats } from '../data/products';

const StatsSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center group"
            >
              <motion.p
                className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-[#E60023] via-[#FF6F00] to-[#FFC0CB] bg-clip-text text-transparent"
                whileHover={{ scale: 1.1 }}
              >
                {stat.value}
              </motion.p>
              <p className="mt-2 text-gray-400 text-sm sm:text-base uppercase tracking-widest group-hover:text-white transition-colors">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
