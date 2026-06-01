import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const PromoBanner: React.FC = () => {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <section ref={ref} className="relative py-20 sm:py-28 overflow-hidden">
      <motion.div style={{ x }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b495a99b5a?w=1920&q=80"
          alt="Promotion boutique mode"
          className="w-[110%] h-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#E60023]/95 via-[#E60023]/85 to-[#FF6F00]/90" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 bg-white/20 text-white text-xs font-bold uppercase tracking-[0.3em] rounded-full mb-6">
              Offre limitée
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
              Jusqu&apos;à -30%
              <br />
              <span className="text-[#FFC0CB]">sur la nouvelle collection</span>
            </h2>
            <p className="mt-6 text-white/90 text-lg max-w-md">
              Profitez de réductions exceptionnelles sur une sélection de pièces
              femmes, hommes et enfants. Offre valable jusqu&apos;au 30 juin.
            </p>
            <motion.a
              href="#produits"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-white text-[#E60023] font-bold uppercase tracking-wider text-sm rounded-full shadow-2xl"
            >
              Profiter de l&apos;offre
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="w-64 h-64 rounded-full border-2 border-dashed border-white/30"
              />
              <div className="absolute inset-8 rounded-full overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80"
                  alt="Mode tendance"
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-white text-[#E60023] font-black text-3xl w-20 h-20 rounded-full flex items-center justify-center shadow-xl"
              >
                -30%
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 overflow-hidden py-4 bg-black/20">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="flex whitespace-nowrap"
        >
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-12 px-6">
              {['LIVRAISON GRATUITE', 'RETOURS FACILES', 'QUALITÉ PREMIUM', 'MODE DURABLE', 'PAIEMENT SÉCURISÉ'].map(
                (text) => (
                  <span
                    key={`${i}-${text}`}
                    className="text-white/60 text-sm font-bold uppercase tracking-[0.4em]"
                  >
                    {text} •
                  </span>
                )
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PromoBanner;
